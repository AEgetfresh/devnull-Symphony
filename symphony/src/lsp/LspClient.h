#pragma once

#include <QHash>
#include <QJsonArray>
#include <QJsonObject>
#include <QJsonValue>
#include <QObject>
#include <QString>
#include <QStringList>

class QProcess;

namespace symphony {

// JSON-RPC 2.0 language client over stdio. Subclasses override handleServerRequest
// for client-handled methods; the base answers the common capability and UI requests.
class LspClient : public QObject {
  Q_OBJECT

 public:
  explicit LspClient(QObject* parent = nullptr);
  ~LspClient() override;

  [[nodiscard]] bool start(const QString& program, const QStringList& arguments, QString* error);
  void stop();
  [[nodiscard]] bool isRunning() const;
  [[nodiscard]] QString program() const;
  [[nodiscard]] int pendingCount() const;
  [[nodiscard]] QString methodFor(qint64 id) const;

  // Builds a request, remembers it, and returns the framed bytes.
  // If a server process is running the same bytes are written to stdin.
  [[nodiscard]] QByteArray previewRequest(const QString& method, const QJsonValue& params, qint64* id);
  void sendNotification(const QString& method, const QJsonValue& params);
  void cancel(qint64 id);

  qint64 initialize(const QString& rootUri, const QJsonObject& extraCapabilities = {});
  void initialized();
  void didOpen(const QString& uri, const QString& languageId, int version, const QString& text);
  void didChange(const QString& uri, int version, const QString& text);
  void didClose(const QString& uri);
  qint64 completion(const QString& uri, int line, int character);
  qint64 hover(const QString& uri, int line, int character);
  qint64 definition(const QString& uri, int line, int character);
  qint64 shutdown();
  void exitNotify();

  void reply(qint64 id, const QJsonValue& result);
  void replyError(qint64 id, int code, const QString& message);

 signals:
  void responseReceived(qint64 id, const QString& method, const QJsonValue& result);
  void errorReceived(qint64 id, int code, const QString& message);
  void notificationReceived(const QString& method, const QJsonValue& params);
  void serverRequestReceived(qint64 id, const QString& method, const QJsonValue& params);
  void diagnosticsReceived(const QString& uri, int count);
  void logLine(const QString& line);
  void serverExited(int code);

 protected:
  virtual void handleServerRequest(qint64 id, const QString& method, const QJsonValue& params);

 private:
  void onReadyRead();
  void onFinished(int code);
  void onStartError();
  void dispatch(const QJsonObject& message);
  void writeObject(const QJsonObject& object);

  QProcess* process_ = nullptr;
  QByteArray buffer_;
  qint64 nextId_ = 1;
  QHash<qint64, QString> pending_;
  QString program_;
  bool stopRequested_ = false;
};

}  // namespace symphony
