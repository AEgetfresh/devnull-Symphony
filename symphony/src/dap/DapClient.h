#pragma once

#include <QHash>
#include <QJsonObject>
#include <QObject>
#include <QString>
#include <QStringList>
#include <QVector>

class QProcess;

namespace symphony {

// Debug Adapter Protocol client. Requests carry a seq; responses and events
// are dispatched through virtual hooks so a concrete adapter can extend them.
class DapClient : public QObject {
  Q_OBJECT

 public:
  explicit DapClient(QObject* parent = nullptr);
  ~DapClient() override;

  [[nodiscard]] bool start(const QString& program, const QStringList& arguments, QString* error);
  void stop();
  [[nodiscard]] bool isRunning() const;
  [[nodiscard]] QString program() const;
  [[nodiscard]] int pendingCount() const;
  [[nodiscard]] QString commandFor(int seq) const;

  [[nodiscard]] QByteArray previewRequest(const QString& command, const QJsonObject& arguments, int* seq);
  void sendResponse(int requestSeq, const QString& command, bool success, const QJsonObject& body,
                    const QString& message);

  int initialize(const QString& adapterId);
  int launch(const QJsonObject& arguments);
  int attach(const QJsonObject& arguments);
  int setBreakpoints(const QString& sourcePath, const QVector<int>& lines);
  int configurationDone();
  int threads();
  int stackTrace(int threadId);
  int scopes(int frameId);
  int variables(int variablesReference);
  int continueThread(int threadId);
  int next(int threadId);
  int stepIn(int threadId);
  int stepOut(int threadId);
  int pause(int threadId);
  int disconnect(bool terminateDebuggee);

 signals:
  void responseReceived(int requestSeq, const QString& command, bool success, const QJsonObject& body,
                        const QString& message);
  void eventReceived(const QString& event, const QJsonObject& body);
  void logLine(const QString& line);
  void adapterExited(int code);

 protected:
  virtual void onResponse(int requestSeq, const QString& command, bool success, const QJsonObject& body,
                          const QString& message);
  virtual void onEvent(const QString& event, const QJsonObject& body);

 private:
  int send(const QString& command, const QJsonObject& arguments, int* seq, bool write);
  void onReadyRead();
  void onFinished(int code);
  void onStartError();
  void dispatch(const QJsonObject& message);
  void writeObject(const QJsonObject& object);

  QProcess* process_ = nullptr;
  QByteArray buffer_;
  int nextSeq_ = 1;
  QHash<int, QString> pending_;
  QString program_;
  bool stopRequested_ = false;
};

}  // namespace symphony
