#include "lsp/LspClient.h"

#include "protocol/FrameCodec.h"

#include <QCoreApplication>
#include <QJsonDocument>
#include <QProcess>

namespace symphony {
namespace {

QJsonObject positionParams(const QString& uri, int line, int character) {
  return QJsonObject{
      {QStringLiteral("textDocument"), QJsonObject{{QStringLiteral("uri"), uri}}},
      {QStringLiteral("position"),
       QJsonObject{{QStringLiteral("line"), line}, {QStringLiteral("character"), character}}},
  };
}

}  // namespace

LspClient::LspClient(QObject* parent) : QObject(parent) {
  process_ = new QProcess(this);
  process_->setProcessChannelMode(QProcess::SeparateChannels);
  connect(process_, &QProcess::readyReadStandardOutput, this, &LspClient::onReadyRead);
  connect(process_, &QProcess::readyReadStandardError, this, [this] {
    const QByteArray err = process_->readAllStandardError();
    if (!err.isEmpty()) {
      emit logLine(QString::fromUtf8(err).trimmed());
    }
  });
  connect(process_, &QProcess::finished, this, [this](int code, QProcess::ExitStatus) { onFinished(code); });
  connect(process_, &QProcess::errorOccurred, this, [this](QProcess::ProcessError error) {
    if (error == QProcess::FailedToStart) {
      onStartError();
    }
  });
}

LspClient::~LspClient() {
  stop();
}

bool LspClient::start(const QString& program, const QStringList& arguments, QString* error) {
  if (program.trimmed().isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("lsp program is empty");
    }
    return false;
  }
  if (process_->state() != QProcess::NotRunning) {
    if (error != nullptr) {
      *error = QStringLiteral("lsp server is already running");
    }
    return false;
  }
  stopRequested_ = false;
  program_ = program;
  buffer_.clear();
  process_->start(program, arguments);
  emit logLine(QStringLiteral("lsp start ") + program);
  return true;
}

void LspClient::stop() {
  if (process_->state() == QProcess::NotRunning) {
    pending_.clear();
    return;
  }
  stopRequested_ = true;
  process_->kill();
  process_->waitForFinished(200);
  pending_.clear();
}

bool LspClient::isRunning() const {
  return process_->state() != QProcess::NotRunning;
}

QString LspClient::program() const {
  return program_;
}

int LspClient::pendingCount() const {
  return pending_.size();
}

QString LspClient::methodFor(qint64 id) const {
  return pending_.value(id);
}

QByteArray LspClient::previewRequest(const QString& method, const QJsonValue& params, qint64* id) {
  const qint64 assigned = nextId_++;
  if (id != nullptr) {
    *id = assigned;
  }
  pending_.insert(assigned, method);
  QJsonObject message{{QStringLiteral("jsonrpc"), QStringLiteral("2.0")},
                      {QStringLiteral("id"), assigned},
                      {QStringLiteral("method"), method}};
  if (!params.isUndefined()) {
    message.insert(QStringLiteral("params"), params);
  }
  const QByteArray bytes = QJsonDocument(message).toJson(QJsonDocument::Compact);
  const QByteArray framed = FrameCodec::encode(bytes);
  if (isRunning()) {
    process_->write(framed);
  }
  return framed;
}

void LspClient::sendNotification(const QString& method, const QJsonValue& params) {
  QJsonObject message{{QStringLiteral("jsonrpc"), QStringLiteral("2.0")}, {QStringLiteral("method"), method}};
  if (!params.isUndefined()) {
    message.insert(QStringLiteral("params"), params);
  }
  writeObject(message);
}

void LspClient::cancel(qint64 id) {
  if (!pending_.contains(id)) {
    return;
  }
  pending_.remove(id);
  sendNotification(QStringLiteral("$/cancelRequest"), QJsonObject{{QStringLiteral("id"), id}});
  emit logLine(QStringLiteral("lsp cancel ") + QString::number(id));
}

qint64 LspClient::initialize(const QString& rootUri, const QJsonObject& extraCapabilities) {
  QJsonObject textDocument{{QStringLiteral("synchronization"),
                            QJsonObject{{QStringLiteral("didSave"), true},
                                        {QStringLiteral("dynamicRegistration"), false}}},
                           {QStringLiteral("completion"),
                            QJsonObject{{QStringLiteral("completionItem"),
                                         QJsonObject{{QStringLiteral("snippetSupport"), false}}}}},
                           {QStringLiteral("hover"),
                            QJsonObject{{QStringLiteral("contentFormat"), QJsonArray{QStringLiteral("plaintext")}}}},
                           {QStringLiteral("definition"), QJsonObject{{QStringLiteral("linkSupport"), false}}},
                           {QStringLiteral("publishDiagnostics"),
                            QJsonObject{{QStringLiteral("relatedInformation"), false}}}};
  QJsonObject capabilities{{QStringLiteral("textDocument"), textDocument},
                           {QStringLiteral("workspace"), QJsonObject{{QStringLiteral("applyEdit"), false}}}};
  for (auto it = extraCapabilities.begin(); it != extraCapabilities.end(); ++it) {
    capabilities.insert(it.key(), it.value());
  }
  const QJsonObject params{
      {QStringLiteral("processId"), static_cast<qint64>(QCoreApplication::applicationPid())},
      {QStringLiteral("rootUri"), rootUri},
      {QStringLiteral("capabilities"), capabilities},
      {QStringLiteral("clientInfo"),
       QJsonObject{{QStringLiteral("name"), QStringLiteral("devnull-symphony")},
                   {QStringLiteral("version"), QStringLiteral(SYMPHONY_VERSION)}}},
  };
  qint64 id = 0;
  previewRequest(QStringLiteral("initialize"), params, &id);
  return id;
}

void LspClient::initialized() {
  sendNotification(QStringLiteral("initialized"), QJsonObject{});
}

void LspClient::didOpen(const QString& uri, const QString& languageId, int version, const QString& text) {
  const QJsonObject params{
      {QStringLiteral("textDocument"),
       QJsonObject{{QStringLiteral("uri"), uri},
                   {QStringLiteral("languageId"), languageId},
                   {QStringLiteral("version"), version},
                   {QStringLiteral("text"), text}}},
  };
  sendNotification(QStringLiteral("textDocument/didOpen"), params);
}

void LspClient::didChange(const QString& uri, int version, const QString& text) {
  const QJsonObject params{
      {QStringLiteral("textDocument"),
       QJsonObject{{QStringLiteral("uri"), uri}, {QStringLiteral("version"), version}}},
      {QStringLiteral("contentChanges"), QJsonArray{QJsonObject{{QStringLiteral("text"), text}}}},
  };
  sendNotification(QStringLiteral("textDocument/didChange"), params);
}

void LspClient::didClose(const QString& uri) {
  sendNotification(QStringLiteral("textDocument/didClose"),
                   QJsonObject{{QStringLiteral("textDocument"), QJsonObject{{QStringLiteral("uri"), uri}}}});
}

qint64 LspClient::completion(const QString& uri, int line, int character) {
  qint64 id = 0;
  previewRequest(QStringLiteral("textDocument/completion"), positionParams(uri, line, character), &id);
  return id;
}

qint64 LspClient::hover(const QString& uri, int line, int character) {
  qint64 id = 0;
  previewRequest(QStringLiteral("textDocument/hover"), positionParams(uri, line, character), &id);
  return id;
}

qint64 LspClient::definition(const QString& uri, int line, int character) {
  qint64 id = 0;
  previewRequest(QStringLiteral("textDocument/definition"), positionParams(uri, line, character), &id);
  return id;
}

qint64 LspClient::shutdown() {
  qint64 id = 0;
  previewRequest(QStringLiteral("shutdown"), QJsonValue(), &id);
  return id;
}

void LspClient::exitNotify() {
  sendNotification(QStringLiteral("exit"), QJsonValue());
}

void LspClient::reply(qint64 id, const QJsonValue& result) {
  QJsonObject message{{QStringLiteral("jsonrpc"), QStringLiteral("2.0")}, {QStringLiteral("id"), id}};
  if (result.isUndefined()) {
    message.insert(QStringLiteral("result"), QJsonValue::Null);
  } else {
    message.insert(QStringLiteral("result"), result);
  }
  writeObject(message);
}

void LspClient::replyError(qint64 id, int code, const QString& message) {
  const QJsonObject error{{QStringLiteral("code"), code}, {QStringLiteral("message"), message}};
  writeObject(QJsonObject{{QStringLiteral("jsonrpc"), QStringLiteral("2.0")},
                          {QStringLiteral("id"), id},
                          {QStringLiteral("error"), error}});
}

void LspClient::handleServerRequest(qint64 id, const QString& method, const QJsonValue& params) {
  Q_UNUSED(params);
  if (method == QStringLiteral("window/workDoneProgress/create") ||
      method == QStringLiteral("client/registerCapability") ||
      method == QStringLiteral("client/unregisterCapability") ||
      method == QStringLiteral("window/showMessageRequest")) {
    reply(id, QJsonValue::Null);
    return;
  }
  if (method == QStringLiteral("workspace/applyEdit")) {
    reply(id, QJsonObject{{QStringLiteral("applied"), false}});
    return;
  }
  if (method == QStringLiteral("workspace/configuration")) {
    reply(id, QJsonArray());
    return;
  }
  replyError(id, -32601, QStringLiteral("method not found: ") + method);
}

void LspClient::onReadyRead() {
  buffer_.append(process_->readAllStandardOutput());
  while (true) {
    QByteArray payload;
    QString error;
    const FrameStatus status = FrameCodec::takeFrame(&buffer_, &payload, &error);
    if (status == FrameStatus::NeedMore) {
      return;
    }
    if (status == FrameStatus::Corrupt) {
      emit logLine(error.isEmpty() ? QStringLiteral("lsp frame corrupt") : error);
      continue;
    }
    QJsonParseError parseError;
    const QJsonDocument doc = QJsonDocument::fromJson(payload, &parseError);
    if (parseError.error != QJsonParseError::NoError || !doc.isObject()) {
      emit logLine(QStringLiteral("lsp payload is not an object"));
      continue;
    }
    dispatch(doc.object());
  }
}

void LspClient::onFinished(int code) {
  buffer_.clear();
  pending_.clear();
  if (!stopRequested_) {
    emit logLine(QStringLiteral("lsp exited ") + QString::number(code));
  }
  emit serverExited(code);
}

void LspClient::onStartError() {
  emit logLine(QStringLiteral("lsp failed to start ") + program_);
  program_.clear();
}

void LspClient::dispatch(const QJsonObject& message) {
  const QString method = message.value(QStringLiteral("method")).toString();
  const bool hasId = message.contains(QStringLiteral("id")) && !message.value(QStringLiteral("id")).isNull();
  if (!method.isEmpty() && hasId) {
    const qint64 id = static_cast<qint64>(message.value(QStringLiteral("id")).toDouble());
    const QJsonValue params = message.value(QStringLiteral("params"));
    emit serverRequestReceived(id, method, params);
    handleServerRequest(id, method, params);
    return;
  }
  if (!method.isEmpty()) {
    const QJsonValue params = message.value(QStringLiteral("params"));
    if (method == QStringLiteral("textDocument/publishDiagnostics")) {
      const QJsonObject body = params.toObject();
      const int count = body.value(QStringLiteral("diagnostics")).toArray().size();
      emit diagnosticsReceived(body.value(QStringLiteral("uri")).toString(), count);
    }
    emit notificationReceived(method, params);
    return;
  }
  if (!hasId) {
    return;
  }
  const qint64 id = static_cast<qint64>(message.value(QStringLiteral("id")).toDouble());
  const QString pendingMethod = pending_.take(id);
  if (message.contains(QStringLiteral("error"))) {
    const QJsonObject error = message.value(QStringLiteral("error")).toObject();
    emit errorReceived(id, error.value(QStringLiteral("code")).toInt(),
                       error.value(QStringLiteral("message")).toString());
    return;
  }
  emit responseReceived(id, pendingMethod, message.value(QStringLiteral("result")));
}

void LspClient::writeObject(const QJsonObject& object) {
  const QByteArray bytes = QJsonDocument(object).toJson(QJsonDocument::Compact);
  const QByteArray framed = FrameCodec::encode(bytes);
  if (isRunning()) {
    process_->write(framed);
  }
}

}  // namespace symphony
