#pragma once

#include <QObject>
#include <QString>
#include <QStringList>
#include <QVector>

class QProcess;

namespace symphony {

enum class BuildState {
  Idle,
  Configuring,
  Building,
  Succeeded,
  Failed,
  Cancelled,
};

enum class DiagnosticSeverity {
  Error,
  Warning,
  Note,
};

struct BuildDiagnostic {
  QString file;
  int line = 0;
  int column = 1;
  DiagnosticSeverity severity = DiagnosticSeverity::Error;
  QString message;
  QString raw;
};

struct BuildPlan {
  QString buildDir;
  QString configureProgram;
  QStringList configureArgs;
  QString buildProgram;
  QStringList buildArgs;
  QStringList cleanArgs;
  QString target;
};

// Non-blocking CMake configure + build. Compiler lines are parsed into
// diagnostics the editor can open. replay() feeds a log without a process.
class BuildRunner : public QObject {
  Q_OBJECT

 public:
  explicit BuildRunner(QObject* parent = nullptr);
  ~BuildRunner() override;

  void setProjectRoot(const QString& root);
  [[nodiscard]] QString projectRoot() const;
  void setBuildType(const QString& type);
  void setFlagsAllowed(bool allowed);
  [[nodiscard]] bool flagsAllowed() const;

  [[nodiscard]] BuildPlan plan(const QStringList& userArgs) const;
  [[nodiscard]] bool start(const QStringList& userArgs, QString* error);
  [[nodiscard]] bool clean(QString* error);
  void cancel();
  void replay(const QStringList& lines);

  [[nodiscard]] BuildState state() const;
  [[nodiscard]] QString stateName() const;
  [[nodiscard]] bool isBusy() const;
  [[nodiscard]] QVector<BuildDiagnostic> diagnostics() const;

  [[nodiscard]] static bool parseDiagnostic(const QString& line, BuildDiagnostic* out);
  [[nodiscard]] static QString severityName(DiagnosticSeverity severity);

 signals:
  void stateChanged(int state);
  void outputLine(int level, const QString& text);
  void diagnosticFound(const QString& file, int line, int column, const QString& message);
  void finished(bool success, const QString& summary);

 private:
  [[nodiscard]] QStringList acceptFlags(const QStringList& userArgs, QString* error) const;
  void launch(const QString& program, const QStringList& arguments);
  void noteLine(const QString& line);
  void setState(BuildState state);
  void onReadyRead();
  void onFinished(int code);
  void onStartError();

  QProcess* process_ = nullptr;
  QByteArray buffer_;
  QString root_;
  QString buildType_ = QStringLiteral("Release");
  bool flagsAllowed_ = false;
  bool stopRequested_ = false;
  bool cleanOnly_ = false;
  bool configuring_ = true;
  BuildState state_ = BuildState::Idle;
  BuildPlan plan_;
  QVector<BuildDiagnostic> diagnostics_;
};

}  // namespace symphony
