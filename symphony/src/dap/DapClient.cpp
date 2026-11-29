#include "dap/DapClient.h"

#include "protocol/FrameCodec.h"

#include <QJsonArray>
#include <QJsonDocument>
#include <QProcess>

namespace symphony {
namespace {

QJsonObject threadArgs(int threadId) {
  return QJsonObject{{QStringLiteral("threadId"), threadId}};
}

}  // namespace

DapClient::DapClient(QObject* parent) : QObject(parent) {
  process_ = new QProcess(this);
  process_->setProcessChannelMode(QProcess::SeparateChannels);
  connect(process_, &QProcess::readyReadStandardOutput, this, &DapClient::onReadyRead);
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

DapClient::~DapClient() {
  stop();
}

bool DapClient::start(const QString& program, const QStringList& arguments, QString* error) {
  if (program.trimmed().isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("dap program is empty");
    }
    return false;
  }
  if (process_->state() != QProcess::NotRunning) {
    if (error != nullptr) {
      *error = QStringLiteral("debug adapter is already running");
    }
    return false;
  }
  stopRequested_ = false;
  program_ = program;
  buffer_.clear();
  process_->start(program, arguments);
  emit logLine(QStringLiteral("dap start ") + program);
  return true;
}

void DapClient::stop() {
  if (process_->state() == QProcess::NotRunning) {
    pending_.clear();
    return;
  }
  stopRequested_ = true;
  process_->kill();
  process_->waitForFinished(200);
  pending_.clear();
}

bool DapClient::isRunning() const {
  return process_->state() != QProcess::NotRunning;
}

QString DapClient::program() const {
  return program_;
}

int DapClient::pendingCount() const {
  return pending_.size();
}

QString DapClient::commandFor(int seq) const {
  return pending_.value(seq);
}

QByteArray DapClient::previewRequest(const QString& command, const QJsonObject& arguments, int* seq) {
  const int assigned = nextSeq_++;
  if (seq != nullptr) {
    *seq = assigned;
  }
  pending_.insert(assigned, command);
  QJsonObject message{{QStringLiteral("seq"), assigned},
                      {QStringLiteral("type"), QStringLiteral("request")},
                      {QStringLiteral("command"), command}};
  if (!arguments.isEmpty()) {
    message.insert(QStringLiteral("arguments"), arguments);
  }
  const QByteArray bytes = QJsonDocument(message).toJson(QJsonDocument::Compact);
  const QByteArray framed = FrameCodec::encode(bytes);
  if (isRunning()) {
    process_->write(framed);
  }
  return framed;
}

void DapClient::sendResponse(int requestSeq, const QString& command, bool success, const QJsonObject& body,
                             const QString& message) {
  const int assigned = nextSeq_++;
  QJsonObject object{{QStringLiteral("seq"), assigned},
                     {QStringLiteral("type"), QStringLiteral("response")},
                     {QStringLiteral("request_seq"), requestSeq},
                     {QStringLiteral("success"), success},
                     {QStringLiteral("command"), command}};
  if (!body.isEmpty()) {
    object.insert(QStringLiteral("body"), body);
  }
  if (!message.isEmpty()) {
    object.insert(QStringLiteral("message"), message);
  }
  writeObject(object);
}

int DapClient::initialize(const QString& adapterId) {
  const QJsonObject arguments{{QStringLiteral("clientID"), QStringLiteral("devnull-symphony")},
                              {QStringLiteral("clientName"), QStringLiteral(SYMPHONY_APP_NAME)},
                              {QStringLiteral("adapterID"), adapterId},
                              {QStringLiteral("locale"), QStringLiteral("en-US")},
                              {QStringLiteral("linesStartAt1"), true},
                              {QStringLiteral("columnsStartAt1"), true},
                              {QStringLiteral("pathFormat"), QStringLiteral("path")},
                              {QStringLiteral("supportsVariableType"), true},
                              {QStringLiteral("supportsProgressReporting"), false}};
  int seq = 0;
  previewRequest(QStringLiteral("initialize"), arguments, &seq);
  return seq;
}

int DapClient::launch(const QJsonObject& arguments) {
  int seq = 0;
  previewRequest(QStringLiteral("launch"), arguments, &seq);
  return seq;
}

int DapClient::attach(const QJsonObject& arguments) {
  int seq = 0;
  previewRequest(QStringLiteral("attach"), arguments, &seq);
  return seq;
}

int DapClient::setBreakpoints(const QString& sourcePath, const QVector<int>& lines) {
  QJsonArray points;
  for (int line : lines) {
    points.append(QJsonObject{{QStringLiteral("line"), line}});
  }
  const QJsonObject arguments{{QStringLiteral("source"), QJsonObject{{QStringLiteral("path"), sourcePath}}},
                              {QStringLiteral("breakpoints"), points}};
  int seq = 0;
  previewRequest(QStringLiteral("setBreakpoints"), arguments, &seq);
  return seq;
}

int DapClient::configurationDone() {
  int seq = 0;
  previewRequest(QStringLiteral("configurationDone"), {}, &seq);
  return seq;
}

int DapClient::threads() {
  int seq = 0;
  previewRequest(QStringLiteral("threads"), {}, &seq);
  return seq;
}

int DapClient::stackTrace(int threadId) {
  int seq = 0;
  previewRequest(QStringLiteral("stackTrace"), threadArgs(threadId), &seq);
  return seq;
}

int DapClient::scopes(int frameId) {
  int seq = 0;
  previewRequest(QStringLiteral("scopes"), QJsonObject{{QStringLiteral("frameId"), frameId}}, &seq);
  return seq;
}

int DapClient::variables(int variablesReference) {
  int seq = 0;
  previewRequest(QStringLiteral("variables"),
                 QJsonObject{{QStringLiteral("variablesReference"), variablesReference}}, &seq);
  return seq;
}

int DapClient::continueThread(int threadId) {
  int seq = 0;
  previewRequest(QStringLiteral("continue"), threadArgs(threadId), &seq);
  return seq;
}

int DapClient::next(int threadId) {
  int seq = 0;
  previewRequest(QStringLiteral("next"), threadArgs(threadId), &seq);
  return seq;
}

int DapClient::stepIn(int threadId) {
  int seq = 0;
  previewRequest(QStringLiteral("stepIn"), threadArgs(threadId), &seq);
  return seq;
}

int DapClient::stepOut(int threadId) {
  int seq = 0;
  previewRequest(QStringLiteral("stepOut"), threadArgs(threadId), &seq);
  return seq;
}

int DapClient::pause(int threadId) {
  int seq = 0;
  previewRequest(QStringLiteral("pause"), threadArgs(threadId), &seq);
  return seq;
}

int DapClient::disconnect(bool terminateDebuggee) {
  int seq = 0;
  previewRequest(QStringLiteral("disconnect"),
                 QJsonObject{{QStringLiteral("terminateDebuggee"), terminateDebuggee}}, &seq);
  return seq;
}

void DapClient::onResponse(int requestSeq, const QString& command, bool success, const QJsonObject& body,
                           const QString& message) {
  emit responseReceived(requestSeq, command, success, body, message);
}

void DapClient::onEvent(const QString& event, const QJsonObject& body) {
  emit eventReceived(event, body);
}

void DapClient::onReadyRead() {
  buffer_.append(process_->readAllStandardOutput());
  while (true) {
    QByteArray payload;
    QString error;
    const FrameStatus status = FrameCodec::takeFrame(&buffer_, &payload, &error);
    if (status == FrameStatus::NeedMore) {
      return;
    }
    if (status == FrameStatus::Corrupt) {
      emit logLine(error.isEmpty() ? QStringLiteral("dap frame corrupt") : error);
      continue;
    }
    QJsonParseError parseError;
    const QJsonDocument doc = QJsonDocument::fromJson(payload, &parseError);
    if (parseError.error != QJsonParseError::NoError || !doc.isObject()) {
      emit logLine(QStringLiteral("dap payload is not an object"));
      continue;
    }
    dispatch(doc.object());
  }
}

void DapClient::onFinished(int code) {
  buffer_.clear();
  pending_.clear();
  if (!stopRequested_) {
    emit logLine(QStringLiteral("dap exited ") + QString::number(code));
  }
  emit adapterExited(code);
}

void DapClient::onStartError() {
  emit logLine(QStringLiteral("dap failed to start ") + program_);
  program_.clear();
}

void DapClient::dispatch(const QJsonObject& message) {
  const QString type = message.value(QStringLiteral("type")).toString();
  if (type == QStringLiteral("event")) {
    const QString event = message.value(QStringLiteral("event")).toString();
    onEvent(event, message.value(QStringLiteral("body")).toObject());
    return;
  }
  if (type == QStringLiteral("request")) {
    const QString command = message.value(QStringLiteral("command")).toString();
    emit logLine(QStringLiteral("dap reverse request ") + command);
    sendResponse(message.value(QStringLiteral("seq")).toInt(), command, false, {},
                 QStringLiteral("reverse requests are not implemented"));
    return;
  }
  if (type != QStringLiteral("response")) {
    emit logLine(QStringLiteral("dap ignored message"));
    return;
  }
  const int requestSeq = message.value(QStringLiteral("request_seq")).toInt();
  const QString command = pending_.take(requestSeq);
  const QString named = command.isEmpty() ? message.value(QStringLiteral("command")).toString() : command;
  const bool success = message.value(QStringLiteral("success")).toBool();
  onResponse(requestSeq, named, success, message.value(QStringLiteral("body")).toObject(),
             message.value(QStringLiteral("message")).toString());
}

void DapClient::writeObject(const QJsonObject& object) {
  const QByteArray bytes = QJsonDocument(object).toJson(QJsonDocument::Compact);
  const QByteArray framed = FrameCodec::encode(bytes);
  if (isRunning()) {
    process_->write(framed);
  }
}

}  // namespace symphony
