#include "update/SelfUpdater.h"

#include "crypto/Sha256.h"

#include <QCoreApplication>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QProcess>

namespace symphony {
namespace {

QString binaryName() {
#ifdef Q_OS_WIN
  return QStringLiteral("devnull-symphony.exe");
#else
  return QStringLiteral("devnull-symphony");
#endif
}

}  // namespace

SelfUpdater::SelfUpdater(QObject* parent) : QObject(parent) {
  process_ = new QProcess(this);
  process_->setProcessChannelMode(QProcess::SeparateChannels);
  connect(process_, &QProcess::readyReadStandardOutput, this, &SelfUpdater::onReadyRead);
  connect(process_, &QProcess::readyReadStandardError, this, &SelfUpdater::onReadyRead);
  connect(process_, &QProcess::finished, this, [this](int code, QProcess::ExitStatus) { onFinished(code); });
  connect(process_, &QProcess::errorOccurred, this, [this](QProcess::ProcessError error) {
    if (error == QProcess::FailedToStart) {
      onStartError();
    }
  });
}

SelfUpdater::~SelfUpdater() {
  stopRequested_ = true;
  if (process_->state() != QProcess::NotRunning) {
    process_->kill();
    process_->waitForFinished(200);
  }
}

void SelfUpdater::setProjectRoot(const QString& root) {
  root_ = root.isEmpty() ? QString() : QDir(root).absolutePath();
}

QString SelfUpdater::projectRoot() const {
  return root_;
}

void SelfUpdater::setInstallTarget(const QString& path) {
  installTarget_ = path;
}

void SelfUpdater::setAllowed(bool allowed) {
  allowed_ = allowed;
}

bool SelfUpdater::allowed() const {
  return allowed_;
}

QString SelfUpdater::canonicalManifest() {
  return QStringLiteral("symphony-self v1\n"
                         "target: devnull-symphony\n"
                         "configuration: Release\n"
                         "define: SYMPHONY_SELF_BUILD=ON\n");
}

QString SelfUpdater::stageDir() const {
  const QString root = root_.isEmpty() ? QStringLiteral(".") : root_;
  return QDir(root).filePath(QStringLiteral("build/self"));
}

QString SelfUpdater::stagedBinaryPath() const {
  return QDir(stageDir()).filePath(binaryName());
}

SelfPlan SelfUpdater::plan() const {
  SelfPlan planned;
  const QString root = root_.isEmpty() ? QStringLiteral(".") : root_;
  planned.stageDir = QDir(root).filePath(QStringLiteral("build/self"));
  planned.configureProgram = QStringLiteral("cmake");
  planned.configureArgs = {QStringLiteral("-S"),
                           root,
                           QStringLiteral("-B"),
                           planned.stageDir,
                           QStringLiteral("-G"),
                           QStringLiteral("Ninja"),
                           QStringLiteral("-DCMAKE_BUILD_TYPE=Release"),
                           QStringLiteral("-DCMAKE_EXPORT_COMPILE_COMMANDS=ON"),
                           QStringLiteral("-DSYMPHONY_SELF_BUILD=ON")};
  planned.buildProgram = QStringLiteral("cmake");
  planned.buildArgs = {QStringLiteral("--build"), planned.stageDir, QStringLiteral("--target"),
                       QStringLiteral("devnull-symphony"), QStringLiteral("--parallel")};
  planned.stagedBinary = QDir(planned.stageDir).filePath(binaryName());
  planned.manifestPath = QDir(planned.stageDir).filePath(QStringLiteral("symphony.self.txt"));
  return planned;
}

QString SelfUpdater::planText() const {
  const SelfPlan planned = plan();
  return planned.configureProgram + QLatin1Char(' ') + planned.configureArgs.join(QLatin1Char(' ')) + QLatin1Char('\n') +
         planned.buildProgram + QLatin1Char(' ') + planned.buildArgs.join(QLatin1Char(' '));
}

bool SelfUpdater::start(QString* error) {
  if (!allowed_) {
    if (error != nullptr) {
      *error = QStringLiteral("self compiler is off in this mode");
    }
    return false;
  }
  if (isBusy()) {
    if (error != nullptr) {
      *error = QStringLiteral("self compiler already running");
    }
    return false;
  }
  plan_ = plan();
  digest_.clear();
  byteCount_ = 0;
  buffer_.clear();
  stopRequested_ = false;
  configuring_ = true;
  setState(SelfState::Configuring);
  emit outputLine(0, plan_.configureProgram + QLatin1Char(' ') + plan_.configureArgs.join(QLatin1Char(' ')));
  launch(plan_.configureProgram, plan_.configureArgs);
  return true;
}

void SelfUpdater::cancel() {
  if (!isBusy() && process_->state() == QProcess::NotRunning) {
    return;
  }
  stopRequested_ = true;
  if (process_->state() != QProcess::NotRunning) {
    process_->kill();
    process_->waitForFinished(200);
  }
  if (state_ != SelfState::Cancelled) {
    setState(SelfState::Cancelled);
    emit finished(false, QStringLiteral("self compiler cancelled"));
  }
}

bool SelfUpdater::seal(const QByteArray& bytes, bool writeBinary, QString* error) {
  if (!QDir().mkpath(stageDir())) {
    if (error != nullptr) {
      *error = QStringLiteral("could not create the stage directory");
    }
    return false;
  }
  if (writeBinary) {
    QFile binary(stagedBinaryPath());
    if (!binary.open(QIODevice::WriteOnly | QIODevice::Truncate)) {
      if (error != nullptr) {
        *error = QStringLiteral("could not write the staged binary");
      }
      return false;
    }
    if (binary.write(bytes) != bytes.size()) {
      if (error != nullptr) {
        *error = QStringLiteral("could not write the staged binary");
      }
      return false;
    }
    binary.close();
  }
  const QString hex = Sha256::hex(Sha256::hash(bytes));
  const QString manifest = canonicalManifest() + QStringLiteral("bytes: ") + QString::number(bytes.size()) +
                           QLatin1Char('\n') + QStringLiteral("sha256: ") + hex + QLatin1Char('\n');
  const SelfPlan planned = plan();
  QFile note(planned.manifestPath);
  if (!note.open(QIODevice::WriteOnly | QIODevice::Truncate)) {
    if (error != nullptr) {
      *error = QStringLiteral("could not write the signature");
    }
    return false;
  }
  const QByteArray body = manifest.toUtf8();
  if (note.write(body) != body.size()) {
    if (error != nullptr) {
      *error = QStringLiteral("could not write the signature");
    }
    return false;
  }
  note.close();
  digest_ = hex;
  byteCount_ = bytes.size();
  setState(SelfState::Staged);
  emit outputLine(1, QStringLiteral("sha256 ") + hex + QStringLiteral("  ") + QString::number(bytes.size()) +
                         QStringLiteral(" bytes  ") + planned.manifestPath);
  emit finished(true, QStringLiteral("staged  ") + hex);
  return true;
}

bool SelfUpdater::stagePayload(const QByteArray& bytes, QString* error) {
  if (!allowed_) {
    if (error != nullptr) {
      *error = QStringLiteral("self compiler is off in this mode");
    }
    return false;
  }
  if (isBusy()) {
    if (error != nullptr) {
      *error = QStringLiteral("self compiler already running");
    }
    return false;
  }
  return seal(bytes, true, error);
}

bool SelfUpdater::apply(QString* error) {
  if (!allowed_) {
    if (error != nullptr) {
      *error = QStringLiteral("self compiler is off in this mode");
    }
    return false;
  }
  if (state_ != SelfState::Staged || digest_.isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("nothing staged");
    }
    return false;
  }
  QFile staged(stagedBinaryPath());
  if (!staged.open(QIODevice::ReadOnly)) {
    if (error != nullptr) {
      *error = QStringLiteral("staged binary is missing");
    }
    return false;
  }
  const QByteArray bytes = staged.readAll();
  staged.close();
  const QString hex = Sha256::hex(Sha256::hash(bytes));
  if (!Sha256::equalHex(hex, digest_)) {
    if (error != nullptr) {
      *error = QStringLiteral("signature mismatch");
    }
    return false;
  }
  if (gateProblems_ > 0) {
    if (error != nullptr) {
      *error = QStringLiteral("problems block apply (%1)").arg(gateProblems_);
    }
    return false;
  }
  if (!gateJsonOk_) {
    if (error != nullptr) {
      *error = QStringLiteral("json invalid");
    }
    return false;
  }
  QString target = installTarget_;
  if (target.isEmpty()) {
    target = QCoreApplication::applicationFilePath();
  }
  if (target.isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("install target is empty");
    }
    return false;
  }
  const QFileInfo info(target);
  if (!QDir().mkpath(info.absolutePath())) {
    if (error != nullptr) {
      *error = QStringLiteral("could not create the install directory");
    }
    return false;
  }
  const QString previous = target + QStringLiteral(".prev");
  QFile::remove(previous);
  if (QFile::exists(target) && !QFile::rename(target, previous)) {
    if (error != nullptr) {
      *error = QStringLiteral("could not move the running binary aside");
    }
    return false;
  }
  if (!QFile::copy(stagedBinaryPath(), target)) {
    if (QFile::exists(previous)) {
      QFile::rename(previous, target);
    }
    if (error != nullptr) {
      *error = QStringLiteral("could not install the staged binary");
    }
    return false;
  }
  QFile::setPermissions(target, QFile::permissions(stagedBinaryPath()));
  setState(SelfState::Applied);
  emit finished(true, QStringLiteral("applied  ") + hex);
  return true;
}

void SelfUpdater::snapshotLkg(const QString& label, const QByteArray& bytes) {
  lkgLabel_ = label;
  lkgBytes_ = bytes;
  lkgDigest_ = Sha256::hex(Sha256::hash(bytes));
}

void SelfUpdater::setApplyGate(int problems, bool jsonOk) {
  gateProblems_ = problems < 0 ? 0 : problems;
  gateJsonOk_ = jsonOk;
}

bool SelfUpdater::rollback(QByteArray* restored, QString* error) {
  if (lkgDigest_.isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("no lkg snapshot");
    }
    return false;
  }
  if (restored != nullptr) {
    *restored = lkgBytes_;
  }
  setState(SelfState::Idle);
  return true;
}

bool SelfUpdater::hasLkg() const { return !lkgDigest_.isEmpty(); }

QString SelfUpdater::lkgDigest() const { return lkgDigest_; }

QString SelfUpdater::lkgLabel() const { return lkgLabel_; }

SelfState SelfUpdater::state() const {
  return state_;
}

QString SelfUpdater::stateName() const {
  switch (state_) {
    case SelfState::Idle:
      return QStringLiteral("idle");
    case SelfState::Configuring:
      return QStringLiteral("configuring");
    case SelfState::Compiling:
      return QStringLiteral("compiling");
    case SelfState::Staged:
      return QStringLiteral("staged");
    case SelfState::Applied:
      return QStringLiteral("applied");
    case SelfState::Failed:
      return QStringLiteral("failed");
    case SelfState::Cancelled:
      return QStringLiteral("cancelled");
  }
  return QStringLiteral("idle");
}

bool SelfUpdater::isBusy() const {
  return state_ == SelfState::Configuring || state_ == SelfState::Compiling;
}

QString SelfUpdater::digest() const {
  return digest_;
}

void SelfUpdater::launch(const QString& program, const QStringList& arguments) {
  process_->setWorkingDirectory(root_.isEmpty() ? QDir::currentPath() : root_);
  process_->start(program, arguments);
}

void SelfUpdater::setState(SelfState state) {
  state_ = state;
  emit stateChanged(static_cast<int>(state));
}

void SelfUpdater::onReadyRead() {
  buffer_ += process_->readAllStandardOutput();
  buffer_ += process_->readAllStandardError();
  while (true) {
    const int split = buffer_.indexOf('\n');
    if (split < 0) {
      break;
    }
    const QString line = QString::fromUtf8(buffer_.left(split)).trimmed();
    buffer_.remove(0, split + 1);
    if (!line.isEmpty()) {
      emit outputLine(0, line);
    }
  }
}

void SelfUpdater::onFinished(int code) {
  if (!buffer_.isEmpty()) {
    const QString tail = QString::fromUtf8(buffer_).trimmed();
    buffer_.clear();
    if (!tail.isEmpty()) {
      emit outputLine(0, tail);
    }
  }
  if (state_ == SelfState::Failed || state_ == SelfState::Cancelled || state_ == SelfState::Staged ||
      state_ == SelfState::Applied) {
    return;
  }
  if (stopRequested_) {
    if (state_ != SelfState::Cancelled) {
      setState(SelfState::Cancelled);
      emit finished(false, QStringLiteral("self compiler cancelled"));
    }
    return;
  }
  if (configuring_) {
    if (code != 0) {
      setState(SelfState::Failed);
      emit finished(false, QStringLiteral("self configure failed"));
      return;
    }
    configuring_ = false;
    setState(SelfState::Compiling);
    emit outputLine(0, plan_.buildProgram + QLatin1Char(' ') + plan_.buildArgs.join(QLatin1Char(' ')));
    launch(plan_.buildProgram, plan_.buildArgs);
    return;
  }
  if (code != 0) {
    setState(SelfState::Failed);
    emit finished(false, QStringLiteral("self build failed"));
    return;
  }
  QFile binary(plan_.stagedBinary.isEmpty() ? stagedBinaryPath() : plan_.stagedBinary);
  if (!binary.open(QIODevice::ReadOnly)) {
    setState(SelfState::Failed);
    emit outputLine(3, QStringLiteral("staged binary is missing"));
    emit finished(false, QStringLiteral("staged binary is missing"));
    return;
  }
  const QByteArray bytes = binary.readAll();
  binary.close();
  QString error;
  if (!seal(bytes, false, &error)) {
    setState(SelfState::Failed);
    emit outputLine(3, error);
    emit finished(false, error);
  }
}

void SelfUpdater::onStartError() {
  if (stopRequested_) {
    return;
  }
  setState(SelfState::Failed);
  emit outputLine(3, QStringLiteral("cmake failed to start"));
  emit finished(false, QStringLiteral("cmake failed to start"));
}

}  // namespace symphony
