#pragma once

#include <QObject>
#include <QString>
#include <QStringList>

class QProcess;

namespace symphony {

enum class SelfState {
  Idle,
  Configuring,
  Compiling,
  Staged,
  Applied,
  Failed,
  Cancelled,
};

struct SelfPlan {
  QString stageDir;
  QString configureProgram;
  QStringList configureArgs;
  QString buildProgram;
  QStringList buildArgs;
  QString stagedBinary;
  QString manifestPath;
};

// Developer-only rebuild into build/self, sealed with SHA-256, then swapped
// onto the install target. stagePayload() seals bytes without invoking CMake.
class SelfUpdater : public QObject {
  Q_OBJECT

 public:
  explicit SelfUpdater(QObject* parent = nullptr);
  ~SelfUpdater() override;

  void setProjectRoot(const QString& root);
  [[nodiscard]] QString projectRoot() const;
  void setInstallTarget(const QString& path);
  void setAllowed(bool allowed);
  [[nodiscard]] bool allowed() const;

  [[nodiscard]] SelfPlan plan() const;
  [[nodiscard]] QString planText() const;
  [[nodiscard]] static QString canonicalManifest();

  [[nodiscard]] bool start(QString* error);
  void cancel();
  [[nodiscard]] bool stagePayload(const QByteArray& bytes, QString* error);
  [[nodiscard]] bool apply(QString* error);
  void snapshotLkg(const QString& label, const QByteArray& bytes);
  void setApplyGate(int problems, bool jsonOk);
  [[nodiscard]] bool rollback(QByteArray* restored, QString* error);
  [[nodiscard]] bool hasLkg() const;
  [[nodiscard]] QString lkgDigest() const;
  [[nodiscard]] QString lkgLabel() const;

  [[nodiscard]] SelfState state() const;
  [[nodiscard]] QString stateName() const;
  [[nodiscard]] bool isBusy() const;
  [[nodiscard]] QString digest() const;
  [[nodiscard]] QString stagedBinaryPath() const;

 signals:
  void stateChanged(int state);
  void outputLine(int level, const QString& text);
  void finished(bool success, const QString& summary);

 private:
  [[nodiscard]] QString stageDir() const;
  [[nodiscard]] bool seal(const QByteArray& bytes, bool writeBinary, QString* error);
  void launch(const QString& program, const QStringList& arguments);
  void setState(SelfState state);
  void onReadyRead();
  void onFinished(int code);
  void onStartError();

  QProcess* process_ = nullptr;
  QByteArray buffer_;
  QString root_;
  QString installTarget_;
  QString digest_;
  qint64 byteCount_ = 0;
  bool allowed_ = false;
  bool stopRequested_ = false;
  bool configuring_ = true;
  SelfState state_ = SelfState::Idle;
  SelfPlan plan_;
  QString lkgLabel_;
  QByteArray lkgBytes_;
  QString lkgDigest_;
  int gateProblems_ = 0;
  bool gateJsonOk_ = true;
};

}  // namespace symphony
