#include "build/BuildRunner.h"

#include <QDir>
#include <QProcess>
#include <QRegularExpression>

namespace symphony {
namespace {

int levelFor(DiagnosticSeverity severity) {
  if (severity == DiagnosticSeverity::Error) {
    return 3;
  }
  if (severity == DiagnosticSeverity::Warning) {
    return 2;
  }
  return 0;
}

}  // namespace

BuildRunner::BuildRunner(QObject* parent) : QObject(parent) {
  process_ = new QProcess(this);
  process_->setProcessChannelMode(QProcess::SeparateChannels);
  connect(process_, &QProcess::readyReadStandardOutput, this, &BuildRunner::onReadyRead);
  connect(process_, &QProcess::readyReadStandardError, this, &BuildRunner::onReadyRead);
  connect(process_, &QProcess::finished, this, [this](int code, QProcess::ExitStatus) { onFinished(code); });
  connect(process_, &QProcess::errorOccurred, this, [this](QProcess::ProcessError error) {
    if (error == QProcess::FailedToStart) {
      onStartError();
    }
  });
}

BuildRunner::~BuildRunner() {
  stopRequested_ = true;
  if (process_->state() != QProcess::NotRunning) {
    process_->kill();
    process_->waitForFinished(200);
  }
}

void BuildRunner::setProjectRoot(const QString& root) {
  root_ = root.isEmpty() ? QString() : QDir(root).absolutePath();
}

QString BuildRunner::projectRoot() const {
  return root_;
}

void BuildRunner::setBuildType(const QString& type) {
  buildType_ = type.trimmed().isEmpty() ? QStringLiteral("Release") : type.trimmed();
}

void BuildRunner::setFlagsAllowed(bool allowed) {
  flagsAllowed_ = allowed;
}

bool BuildRunner::flagsAllowed() const {
  return flagsAllowed_;
}

QStringList BuildRunner::acceptFlags(const QStringList& userArgs, QString* error) const {
  QStringList flags;
  for (const QString& arg : userArgs) {
    if (!arg.startsWith(QStringLiteral("-D")) && !arg.startsWith(QStringLiteral("-W"))) {
      if (error != nullptr) {
        *error = QStringLiteral("unknown build argument: ") + arg;
      }
      return {};
    }
    if (!flagsAllowed_) {
      if (error != nullptr) {
        *error = QStringLiteral("compiler flags are off in this mode");
      }
      return {};
    }
    flags.push_back(arg);
  }
  return flags;
}

BuildPlan BuildRunner::plan(const QStringList& userArgs) const {
  QString ignored;
  const QStringList flags = acceptFlags(userArgs, &ignored);
  BuildPlan plan;
  const QString root = root_.isEmpty() ? QStringLiteral(".") : root_;
  plan.buildDir = QDir(root).filePath(QStringLiteral("build"));
  plan.target = QStringLiteral("devnull-symphony");
  plan.configureProgram = QStringLiteral("cmake");
  plan.configureArgs = {QStringLiteral("-S"),
                        root,
                        QStringLiteral("-B"),
                        plan.buildDir,
                        QStringLiteral("-G"),
                        QStringLiteral("Ninja"),
                        QStringLiteral("-DCMAKE_BUILD_TYPE=") + buildType_,
                        QStringLiteral("-DCMAKE_EXPORT_COMPILE_COMMANDS=ON")};
  plan.configureArgs += flags;
  plan.buildProgram = QStringLiteral("cmake");
  plan.buildArgs = {QStringLiteral("--build"), plan.buildDir, QStringLiteral("--parallel")};
  plan.cleanArgs = {QStringLiteral("--build"), plan.buildDir, QStringLiteral("--target"), QStringLiteral("clean")};
  return plan;
}

bool BuildRunner::start(const QStringList& userArgs, QString* error) {
  QString flagError;
  acceptFlags(userArgs, &flagError);
  if (!flagError.isEmpty()) {
    if (error != nullptr) {
      *error = flagError;
    }
    return false;
  }
  if (isBusy()) {
    if (error != nullptr) {
      *error = QStringLiteral("build already running");
    }
    return false;
  }
  if (root_.isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("no project root");
    }
    return false;
  }
  plan_ = plan(userArgs);
  diagnostics_.clear();
  buffer_.clear();
  stopRequested_ = false;
  cleanOnly_ = false;
  configuring_ = true;
  setState(BuildState::Configuring);
  launch(plan_.configureProgram, plan_.configureArgs);
  return true;
}

bool BuildRunner::clean(QString* error) {
  if (isBusy()) {
    if (error != nullptr) {
      *error = QStringLiteral("build already running");
    }
    return false;
  }
  if (root_.isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("no project root");
    }
    return false;
  }
  plan_ = plan({});
  diagnostics_.clear();
  buffer_.clear();
  stopRequested_ = false;
  cleanOnly_ = true;
  configuring_ = false;
  setState(BuildState::Building);
  launch(plan_.buildProgram, plan_.cleanArgs);
  return true;
}

void BuildRunner::cancel() {
  if (!isBusy() && process_->state() == QProcess::NotRunning) {
    return;
  }
  stopRequested_ = true;
  if (process_->state() != QProcess::NotRunning) {
    process_->kill();
    process_->waitForFinished(200);
  }
  if (state_ != BuildState::Cancelled) {
    setState(BuildState::Cancelled);
    emit finished(false, QStringLiteral("build cancelled"));
  }
}

void BuildRunner::replay(const QStringList& lines) {
  if (isBusy()) {
    cancel();
  }
  diagnostics_.clear();
  stopRequested_ = false;
  bool building = false;
  bool failed = false;
  setState(BuildState::Configuring);
  for (const QString& line : lines) {
    noteLine(line);
    if (!building && (line.contains(QStringLiteral("Build files have been written")) || line.startsWith(QLatin1Char('[')))) {
      building = true;
      setState(BuildState::Building);
    }
    BuildDiagnostic diagnostic;
    if (parseDiagnostic(line, &diagnostic) && diagnostic.severity == DiagnosticSeverity::Error) {
      failed = true;
    }
    if (line.contains(QStringLiteral("FAILED")) || line.contains(QStringLiteral("build stopped"))) {
      failed = true;
    }
  }
  if (failed) {
    setState(BuildState::Failed);
    emit finished(false, QStringLiteral("build failed"));
    return;
  }
  setState(BuildState::Succeeded);
  emit finished(true, QStringLiteral("build succeeded"));
}

BuildState BuildRunner::state() const {
  return state_;
}

QString BuildRunner::stateName() const {
  switch (state_) {
    case BuildState::Configuring:
      return QStringLiteral("configuring");
    case BuildState::Building:
      return QStringLiteral("building");
    case BuildState::Succeeded:
      return QStringLiteral("succeeded");
    case BuildState::Failed:
      return QStringLiteral("failed");
    case BuildState::Cancelled:
      return QStringLiteral("cancelled");
    case BuildState::Idle:
      break;
  }
  return QStringLiteral("idle");
}

bool BuildRunner::isBusy() const {
  return state_ == BuildState::Configuring || state_ == BuildState::Building;
}

QVector<BuildDiagnostic> BuildRunner::diagnostics() const {
  return diagnostics_;
}

QString BuildRunner::severityName(DiagnosticSeverity severity) {
  if (severity == DiagnosticSeverity::Warning) {
    return QStringLiteral("warning");
  }
  if (severity == DiagnosticSeverity::Note) {
    return QStringLiteral("note");
  }
  return QStringLiteral("error");
}

bool BuildRunner::parseDiagnostic(const QString& line, BuildDiagnostic* out) {
  if (out == nullptr) {
    return false;
  }
  const QString text = line.trimmed();
  const QRegularExpression gcc(
      QStringLiteral(R"(^(.+?):(\d+):(\d+):\s+(fatal error|error|warning|note):\s+(.+)$)"));
  const QRegularExpression gccNoColumn(QStringLiteral(R"(^(.+?):(\d+):\s+(fatal error|error|warning|note):\s+(.+)$)"));
  const QRegularExpression msvc(
      QStringLiteral(R"(^(.+)\((\d+),(\d+)\):\s+(error|warning|note)\b.*?:\s+(.+)$)"));
  const QRegularExpression msvcNoColumn(QStringLiteral(R"(^(.+)\((\d+)\):\s+(error|warning|note)\b.*?:\s+(.+)$)"));

  auto severityOf = [](const QString& word) {
    if (word.startsWith(QStringLiteral("warn"))) {
      return DiagnosticSeverity::Warning;
    }
    if (word == QStringLiteral("note")) {
      return DiagnosticSeverity::Note;
    }
    return DiagnosticSeverity::Error;
  };

  const QRegularExpressionMatch gnu = gcc.match(text);
  if (gnu.hasMatch()) {
    out->file = gnu.captured(1);
    out->line = gnu.captured(2).toInt();
    out->column = gnu.captured(3).toInt();
    out->severity = severityOf(gnu.captured(4));
    out->message = gnu.captured(5);
    out->raw = text;
    return out->line > 0;
  }
  const QRegularExpressionMatch gnuShort = gccNoColumn.match(text);
  if (gnuShort.hasMatch()) {
    out->file = gnuShort.captured(1);
    out->line = gnuShort.captured(2).toInt();
    out->column = 1;
    out->severity = severityOf(gnuShort.captured(3));
    out->message = gnuShort.captured(4);
    out->raw = text;
    return out->line > 0;
  }
  const QRegularExpressionMatch ms = msvc.match(text);
  if (ms.hasMatch()) {
    out->file = ms.captured(1);
    out->line = ms.captured(2).toInt();
    out->column = ms.captured(3).toInt();
    out->severity = severityOf(ms.captured(4));
    out->message = ms.captured(5);
    out->raw = text;
    return out->line > 0;
  }
  const QRegularExpressionMatch msShort = msvcNoColumn.match(text);
  if (msShort.hasMatch()) {
    out->file = msShort.captured(1);
    out->line = msShort.captured(2).toInt();
    out->column = 1;
    out->severity = severityOf(msShort.captured(3));
    out->message = msShort.captured(4);
    out->raw = text;
    return out->line > 0;
  }
  return false;
}

void BuildRunner::launch(const QString& program, const QStringList& arguments) {
  process_->setWorkingDirectory(root_);
  process_->start(program, arguments);
  emit outputLine(0, program + QLatin1Char(' ') + arguments.join(QLatin1Char(' ')));
}

void BuildRunner::noteLine(const QString& line) {
  if (line.isEmpty()) {
    return;
  }
  BuildDiagnostic diagnostic;
  if (!parseDiagnostic(line, &diagnostic)) {
    const int level = line.startsWith(QStringLiteral("built ")) || line.contains(QStringLiteral("Linking"))
                          ? 1
                          : 0;
    emit outputLine(level, line);
    return;
  }
  diagnostics_.push_back(diagnostic);
  emit outputLine(levelFor(diagnostic.severity), line);
  emit diagnosticFound(diagnostic.file, diagnostic.line, diagnostic.column, diagnostic.message);
}

void BuildRunner::setState(BuildState state) {
  if (state_ == state) {
    return;
  }
  state_ = state;
  emit stateChanged(static_cast<int>(state));
}

void BuildRunner::onReadyRead() {
  buffer_.append(process_->readAllStandardOutput());
  buffer_.append(process_->readAllStandardError());
  while (true) {
    const int split = buffer_.indexOf('\n');
    if (split < 0) {
      return;
    }
    QByteArray raw = buffer_.left(split);
    buffer_.remove(0, split + 1);
    if (raw.endsWith('\r')) {
      raw.chop(1);
    }
    noteLine(QString::fromUtf8(raw));
  }
}

void BuildRunner::onFinished(int code) {
  if (!buffer_.isEmpty()) {
    noteLine(QString::fromUtf8(buffer_));
    buffer_.clear();
  }
  if (stopRequested_) {
    stopRequested_ = false;
    if (state_ != BuildState::Cancelled) {
      setState(BuildState::Cancelled);
      emit finished(false, QStringLiteral("build cancelled"));
    }
    return;
  }
  if (code != 0) {
    setState(BuildState::Failed);
    emit finished(false, QStringLiteral("build failed"));
    return;
  }
  if (configuring_ && !cleanOnly_) {
    configuring_ = false;
    setState(BuildState::Building);
    launch(plan_.buildProgram, plan_.buildArgs);
    return;
  }
  setState(BuildState::Succeeded);
  emit finished(true, cleanOnly_ ? QStringLiteral("clean succeeded") : QStringLiteral("build succeeded"));
}

void BuildRunner::onStartError() {
  stopRequested_ = false;
  setState(BuildState::Failed);
  emit outputLine(3, QStringLiteral("cmake failed to start"));
  emit finished(false, QStringLiteral("build failed"));
}

}  // namespace symphony
