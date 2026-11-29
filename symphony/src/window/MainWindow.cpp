#include "brain/LocalEmbedder.h"
#include "dock/BrainDock.h"
#include "dock/CommandPalette.h"
#include "dock/DesignDock.h"
#include "dock/SettingsDialog.h"
#include "editor/PatchReview.h"
#include "window/MainWindow.h"

#include "build/BuildRunner.h"
#include "dap/DapClient.h"
#include "dock/ConsoleDock.h"
#include "dock/HandlerDock.h"
#include "dock/ProjectTree.h"
#include "dock/SimDock.h"
#include "editor/CodeEditor.h"
#include "editor/EditorTabs.h"
#include "crypto/Sha256.h"
#include "lsp/LspClient.h"
#include "orchestrator/DebateJournal.h"
#include "theme/ThemeEngine.h"
#include "update/SelfUpdater.h"

#include <QCoreApplication>
#include <QDir>
#include <QDockWidget>
#include <QFile>
#include <QFileInfo>
#include <QHBoxLayout>
#include <QJsonArray>
#include <QLabel>
#include <QMouseEvent>
#include <QPainter>
#include <QPaintEvent>
#include <QPen>
#include <QPushButton>
#include <QPair>
#include <QShortcut>
#include <QSizeGrip>
#include <QSplitter>
#include <QStatusBar>
#include <QStyle>
#include <QUrl>
#include <QVBoxLayout>

namespace symphony {
namespace {

int braceProblems(const QString& text) {
  int depth = 0;
  int problems = 0;
  for (const QChar mark : text) {
    if (mark == QLatin1Char('{')) {
      ++depth;
    } else if (mark == QLatin1Char('}')) {
      if (depth == 0) {
        ++problems;
      } else {
        --depth;
      }
    }
  }
  return problems + (depth > 0 ? depth : 0);
}

class DragStrip final : public QWidget {
 public:
  explicit DragStrip(QWidget* parent = nullptr) : QWidget(parent) {}

 protected:
  void mousePressEvent(QMouseEvent* event) override {
    if (event->button() == Qt::LeftButton && window() != nullptr) {
      dragging_ = true;
      offset_ = event->globalPosition().toPoint() - window()->frameGeometry().topLeft();
    }
  }

  void mouseMoveEvent(QMouseEvent* event) override {
    if (dragging_ && window() != nullptr && (event->buttons() & Qt::LeftButton) != 0 && !window()->isMaximized()) {
      window()->move(event->globalPosition().toPoint() - offset_);
    }
  }

  void mouseReleaseEvent(QMouseEvent*) override { dragging_ = false; }

  void mouseDoubleClickEvent(QMouseEvent* event) override {
    if (event->button() != Qt::LeftButton || window() == nullptr) {
      return;
    }
    if (window()->isMaximized()) {
      window()->showNormal();
    } else {
      window()->showMaximized();
    }
  }

 private:
  bool dragging_ = false;
  QPoint offset_;
};

void mark(QWidget* widget, const char* role) {
  widget->setProperty("symphonyRole", QLatin1String(role));
  if (widget->style() != nullptr) {
    widget->style()->unpolish(widget);
    widget->style()->polish(widget);
  }
}

QDockWidget* makeDock(const QString& title, QWidget* body, QWidget* parent) {
  auto* dock = new QDockWidget(title, parent);
  dock->setWidget(body);
  dock->setFeatures(QDockWidget::DockWidgetMovable | QDockWidget::DockWidgetClosable | QDockWidget::DockWidgetFloatable);
  dock->setAllowedAreas(Qt::LeftDockWidgetArea | Qt::RightDockWidgetArea | Qt::BottomDockWidgetArea | Qt::TopDockWidgetArea);
  return dock;
}

QString fileUri(const QString& path) {
  if (path.isEmpty()) {
    return {};
  }
  return QUrl::fromLocalFile(QFileInfo(path).absoluteFilePath()).toString();
}

void fitToggle(QPushButton* button, const QString& tip, QStyle::StandardPixmap pixmap) {
  button->setToolTip(tip);
  button->setAccessibleName(tip);
  button->setText(QString());
  button->setIcon(button->style()->standardIcon(pixmap));
  button->setIconSize(QSize(16, 16));
  button->setFixedSize(32, 32);
  button->setCursor(Qt::PointingHandCursor);
}

}  // namespace

MainWindow::MainWindow(const QJsonObject& modes, const QJsonObject& selectors, const QStringList& errors,
                       const QString& projectRoot, QWidget* parent)
    : QMainWindow(parent), modes_(modes), selectors_(selectors), errors_(errors) {
  setWindowFlags(Qt::Window | Qt::FramelessWindowHint);
  setWindowTitle(QStringLiteral("/dev/null: Symphony"));
  setMinimumSize(960, 640);
  resize(1280, 800);
  setDockNestingEnabled(true);
  setObjectName(QStringLiteral("mainWindow"));

  lsp_ = new LspClient(this);
  dap_ = new DapClient(this);
  build_ = new BuildRunner(this);
  self_ = new SelfUpdater(this);
  activeId_ = modes_.value(QStringLiteral("activeModeId")).toString();
  if (modeObject(activeId_).isEmpty()) {
    activeId_ = QStringLiteral("beginner");
  }

  buildChrome();
  buildDocks();
  registerIdeCommands();
  auto* paletteShortcut = new QShortcut(QKeySequence(QStringLiteral("Ctrl+K")), this);
  connect(paletteShortcut, &QShortcut::activated, this, [this] { openPalette(); });
  auto* settingsShortcut = new QShortcut(QKeySequence(QStringLiteral("Ctrl+,")), this);
  connect(settingsShortcut, &QShortcut::activated, this, [this] { openSettings(); });

  editors_->openBuffer(QStringLiteral("scratch.cpp"),
                       QStringLiteral("// /dev/null: Symphony\n"
                                      "// The handler writes the final block into landed.cpp.\n"
                                      "\n"
                                      "int main() {\n"
                                      "  return 0;\n"
                                      "}\n"),
                       QStringLiteral("cpp"), {});

  project_->setRoot(projectRoot);
  build_->setProjectRoot(project_->root());
  self_->setProjectRoot(project_->root());
  self_->setInstallTarget(QCoreApplication::applicationFilePath());
  console_->setWorkingDirectory(project_->root());
  console_->setBanner(QStringLiteral("/dev/null: Symphony ") + QStringLiteral(SYMPHONY_VERSION));

  connect(lsp_, &LspClient::logLine, this, [this](const QString& line) { console_->append(ConsoleLevel::Warn, line); });
  connect(dap_, &DapClient::logLine, this, [this](const QString& line) { console_->append(ConsoleLevel::Warn, line); });
  connect(lsp_, &LspClient::diagnosticsReceived, this, [this](const QString& uri, int count) {
    console_->append(ConsoleLevel::Warn, QStringLiteral("diagnostics ") + QString::number(count) + QStringLiteral("  ") + uri);
  });
  connect(lsp_, &LspClient::responseReceived, this, [this](qint64 id, const QString& method, const QJsonValue&) {
    console_->append(ConsoleLevel::Ok, QStringLiteral("lsp response #") + QString::number(id) + QStringLiteral(" ") + method);
  });
  connect(dap_, &DapClient::responseReceived, this,
          [this](int seq, const QString& command, bool success, const QJsonObject&, const QString& message) {
            console_->append(success ? ConsoleLevel::Ok : ConsoleLevel::Error,
                             QStringLiteral("dap response #") + QString::number(seq) + QStringLiteral(" ") + command +
                                 (message.isEmpty() ? QString() : QStringLiteral("  ") + message));
          });
  connect(dap_, &DapClient::eventReceived, this, [this](const QString& event, const QJsonObject&) {
    console_->append(ConsoleLevel::Info, QStringLiteral("dap event ") + event);
  });
  connect(editors_, &EditorTabs::cursorMoved, this, [this](int, int) { refreshStatus(); });
  connect(editors_, &EditorTabs::editorActivated, this, [this](CodeEditor*) { refreshStatus(); });
  connect(build_, &BuildRunner::stateChanged, this, [this](int) {
    if (buildButton_ != nullptr) {
      const bool live = build_->isBusy();
      buildButton_->setText(live ? QStringLiteral("Stop") : QStringLiteral("Build"));
    }
    refreshStatus();
  });
  connect(build_, &BuildRunner::outputLine, this, [this](int level, const QString& text) {
    BuildDiagnostic diagnostic;
    ConsoleLevel consoleLevel = ConsoleLevel::Info;
    if (level == 1) {
      consoleLevel = ConsoleLevel::Ok;
    } else if (level == 2) {
      consoleLevel = ConsoleLevel::Warn;
    } else if (level == 3) {
      consoleLevel = ConsoleLevel::Error;
    }
    if (BuildRunner::parseDiagnostic(text, &diagnostic)) {
      console_->appendJump(consoleLevel, text, diagnostic.file, diagnostic.line, diagnostic.column);
      return;
    }
    console_->append(consoleLevel, text);
  });
  connect(build_, &BuildRunner::finished, this, [this](bool success, const QString& summary) {
    console_->append(success ? ConsoleLevel::Ok : ConsoleLevel::Error, summary);
  });
  connect(self_, &SelfUpdater::stateChanged, this, [this](int) {
    if (selfButton_ != nullptr) {
      if (self_->isBusy()) {
        selfButton_->setText(QStringLiteral("Stop"));
      } else if (self_->state() == SelfState::Staged) {
        selfButton_->setText(QStringLiteral("Apply"));
      } else {
        selfButton_->setText(QStringLiteral("Self"));
      }
    }
    refreshStatus();
  });
  connect(self_, &SelfUpdater::outputLine, this, [this](int level, const QString& text) {
    ConsoleLevel consoleLevel = ConsoleLevel::Info;
    if (level == 1) {
      consoleLevel = ConsoleLevel::Ok;
    } else if (level == 3) {
      consoleLevel = ConsoleLevel::Error;
    }
    console_->append(consoleLevel, text);
  });
  connect(self_, &SelfUpdater::finished, this, [this](bool success, const QString& summary) {
    console_->append(success ? ConsoleLevel::Ok : ConsoleLevel::Error, summary);
  });

  setActiveMode(activeId_);
  refreshStatus();
}

EditorTabs* MainWindow::editors() const { return editors_; }
EditorTabs* MainWindow::splitEditors() const { return splitEditors_; }
ConsoleDock* MainWindow::consoleDock() const { return console_; }
ProjectTree* MainWindow::projectTree() const { return project_; }
HandlerDock* MainWindow::handler() const { return handler_; }
LspClient* MainWindow::lsp() const { return lsp_; }
DapClient* MainWindow::dap() const { return dap_; }
BuildRunner* MainWindow::buildRunner() const { return build_; }
QString MainWindow::activeMode() const { return activeId_; }

bool MainWindow::setActiveMode(const QString& modeId) {
  const QJsonObject mode = modeObject(modeId);
  if (mode.isEmpty()) {
    return false;
  }
  activeId_ = modeId;
  const QJsonObject ui = mode.value(QStringLiteral("ui")).toObject();
  const QString tree = ui.value(QStringLiteral("projectTree")).toString();
  if (tree == QStringLiteral("hidden")) {
    project_->setPresentation(ProjectPresentation::Hidden);
    projectDock_->hide();
  } else {
    project_->setPresentation(tree == QStringLiteral("simplified") ? ProjectPresentation::Simplified
                                                                  : ProjectPresentation::Full);
    projectDock_->show();
  }
  if (ui.value(QStringLiteral("console")).toBool()) {
    consoleDockWidget_->show();
  } else {
    consoleDockWidget_->hide();
  }
  lspEnabled_ = ui.value(QStringLiteral("lspDiagnostics")).toBool();
  dapEnabled_ = ui.value(QStringLiteral("dapDebugger")).toBool();
  inspect_ = ui.value(QStringLiteral("jsonRpcInspector")).toBool();
  splitAllowed_ = ui.value(QStringLiteral("splitEditors")).toBool();
  buildEnabled_ = ui.value(QStringLiteral("runBuild")).toBool();
  signingEnabled_ = ui.value(QStringLiteral("sha256Signing")).toBool();
  selfEnabled_ = ui.value(QStringLiteral("selfCompiler")).toBool();
  designAllowed_ = ui.value(QStringLiteral("designCanvas")).toBool();
  pulseAllowed_ = ui.value(QStringLiteral("neuralPulse")).toBool();
  if (build_ != nullptr) {
    build_->setFlagsAllowed(ui.value(QStringLiteral("compilerFlags")).toBool());
  }
  signer_.setAllowed(signingEnabled_);
  if (self_ != nullptr) {
    self_->setAllowed(selfEnabled_);
    if (!selfEnabled_ && self_->isBusy()) {
      self_->cancel();
    }
  }
  if (buildButton_ != nullptr) {
    buildButton_->setEnabled(buildEnabled_);
  }
  if (signButton_ != nullptr) {
    signButton_->setEnabled(signingEnabled_);
  }
  if (selfButton_ != nullptr) {
    selfButton_->setEnabled(selfEnabled_);
  }
  if (splitButton_ != nullptr) {
    splitButton_->setEnabled(splitAllowed_);
  }
  if (!splitAllowed_) {
    landAsDiff_ = false;
    if (patchReview_ != nullptr) {
      patchReview_->hide();
    }
  }
  if (designDock_ != nullptr) {
    designDock_->setAllowed(designAllowed_);
  }
  if (designDockWidget_ != nullptr && !designAllowed_) {
    designDockWidget_->hide();
  }
  if (brainDock_ != nullptr) {
    const CablaView view = cablaView();
    brainDock_->setGate(cablaAllow(QStringLiteral("operator"), view, QStringLiteral("brain-train")).allowed,
                        cablaAllow(QStringLiteral("operator"), view, QStringLiteral("brain-reset")).allowed);
  }
  if (!pulseAllowed_ && handler_ != nullptr) {
    handler_->engine()->setPulse(QString());
  }
  if (!splitAllowed_) {
    setSplit(false);
  }
  if (pillHost_ != nullptr) {
    const auto buttons = pillHost_->findChildren<QPushButton*>();
    for (QPushButton* button : buttons) {
      if (button->property("modeId").toString().isEmpty()) {
        continue;
      }
      button->setChecked(button->property("modeId").toString() == activeId_);
    }
  }
  if (handler_ != nullptr && handler_->engine() != nullptr) {
    const OrchestratorState state = handler_->engine()->state();
    if (state == OrchestratorState::Idle || state == OrchestratorState::Complete ||
        state == OrchestratorState::Failed || state == OrchestratorState::Cancelled) {
      handler_->setModeId(activeId_);
    }
  }
  refreshStatus();
  return true;
}

void MainWindow::paintEvent(QPaintEvent* event) {
  QMainWindow::paintEvent(event);
  QPainter painter(this);
  painter.setPen(QPen(ThemeEngine::instance().color(QStringLiteral("line")), 1));
  painter.setBrush(Qt::NoBrush);
  painter.drawRect(rect().adjusted(0, 0, -1, -1));
}

void MainWindow::buildChrome() {
  auto* chrome = new QWidget(this);
  auto* column = new QVBoxLayout(chrome);
  column->setContentsMargins(0, 0, 0, 0);
  column->setSpacing(0);

  auto* title = new DragStrip(chrome);
  title->setObjectName(QStringLiteral("titleBar"));
  title->setFixedHeight(40);
  auto* titleLayout = new QHBoxLayout(title);
  titleLayout->setContentsMargins(12, 0, 8, 0);
  titleLayout->setSpacing(8);
  auto* word = new QLabel(QStringLiteral("/dev/null"), title);
  mark(word, "muted");
  auto* name = new QLabel(QStringLiteral("Symphony"), title);
  mark(name, "accent");
  titleLayout->addWidget(word);
  titleLayout->addWidget(name);
  titleLayout->addStretch(1);

  auto addToggle = [title, titleLayout](const QString& label, const QString& tip, QStyle::StandardPixmap pixmap) {
    auto* button = new QPushButton(title);
    button->setCheckable(true);
    button->setChecked(true);
    fitToggle(button, tip, pixmap);
    mark(button, "ghost");
    titleLayout->addWidget(button);
    Q_UNUSED(label);
    return button;
  };
  auto* treeButton = addToggle(QStringLiteral("Tree"), QStringLiteral("Show the project tree"), QStyle::SP_DirOpenIcon);
  auto* handlerButton = addToggle(QStringLiteral("Handler"), QStringLiteral("Show the AI handler"), QStyle::SP_FileDialogListView);
  auto* consoleButton = addToggle(QStringLiteral("Console"), QStringLiteral("Show the console"), QStyle::SP_ComputerIcon);
  splitButton_ = new QPushButton(title);
  splitButton_->setCheckable(true);
  fitToggle(splitButton_, QStringLiteral("Split the editor"), QStyle::SP_TitleBarMaxButton);
  mark(splitButton_, "ghost");
  titleLayout->addWidget(splitButton_);
  auto* simButton = new QPushButton(title);
  simButton->setObjectName(QStringLiteral("toggleSim"));
  simButton->setCheckable(true);
  fitToggle(simButton, QStringLiteral("Open the simulation window"), QStyle::SP_DesktopIcon);
  mark(simButton, "ghost");
  titleLayout->addWidget(simButton);
  buildButton_ = new QPushButton(QStringLiteral("Build"), title);
  buildButton_->setObjectName(QStringLiteral("buildButton"));
  mark(buildButton_, "primary");
  titleLayout->addWidget(buildButton_);
  signButton_ = new QPushButton(QStringLiteral("Sign"), title);
  signButton_->setObjectName(QStringLiteral("signButton"));
  mark(signButton_, "ghost");
  titleLayout->addWidget(signButton_);
  selfButton_ = new QPushButton(QStringLiteral("Self"), title);
  selfButton_->setObjectName(QStringLiteral("selfButton"));
  mark(selfButton_, "ghost");
  titleLayout->addWidget(selfButton_);
  auto* minButton = new QPushButton(QStringLiteral("Min"), title);
  auto* maxButton = new QPushButton(QStringLiteral("Max"), title);
  auto* closeButton = new QPushButton(QStringLiteral("Close"), title);
  mark(minButton, "ghost");
  mark(maxButton, "ghost");
  mark(closeButton, "danger");
  titleLayout->addWidget(minButton);
  titleLayout->addWidget(maxButton);
  titleLayout->addWidget(closeButton);
  connect(minButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { showMinimized(); });
  connect(maxButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    if (isMaximized()) {
      showNormal();
    } else {
      showMaximized();
    }
  });
  connect(closeButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { close(); });
  connect(splitButton_, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) { setSplit(on); });
  connect(buildButton_, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    if (!buildEnabled_) {
      console_->append(ConsoleLevel::Warn, QStringLiteral("build is off in this mode"));
      return;
    }
    if (build_->isBusy()) {
      build_->cancel();
      return;
    }
    QString error;
    if (!build_->start({}, &error)) {
      console_->append(ConsoleLevel::Error, error);
    }
  });
  connect(signButton_, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    const QString result = runSign({});
    if (result.isEmpty()) {
      return;
    }
    ConsoleLevel level = ConsoleLevel::Ok;
    if (result.contains(QStringLiteral("off"))) {
      level = ConsoleLevel::Warn;
    } else if (result.contains(QStringLiteral("mismatch")) || result.startsWith(QStringLiteral("usage")) ||
               result == QStringLiteral("no editor")) {
      level = ConsoleLevel::Error;
    }
    console_->append(level, result);
  });
  connect(selfButton_, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    if (!selfEnabled_) {
      console_->append(ConsoleLevel::Warn, QStringLiteral("self compiler is off in this mode"));
      return;
    }
    if (self_->isBusy()) {
      self_->cancel();
      return;
    }
    QString error;
    const bool ok = self_->state() == SelfState::Staged ? self_->apply(&error) : self_->start(&error);
    if (!ok) {
      console_->append(ConsoleLevel::Error, error);
    }
  });

  pillHost_ = new QWidget(chrome);
  pillHost_->setObjectName(QStringLiteral("pillBar"));
  pillHost_->setFixedHeight(48);
  auto* pills = new QHBoxLayout(pillHost_);
  pills->setContentsMargins(12, 8, 12, 8);
  pills->setSpacing(6);
  for (const QJsonValue& value : modes_.value(QStringLiteral("modes")).toArray()) {
    const QJsonObject mode = value.toObject();
    const QString id = mode.value(QStringLiteral("id")).toString();
    auto* pill = new QPushButton(mode.value(QStringLiteral("name")).toString(), pillHost_);
    pill->setProperty("modeId", id);
    pill->setCheckable(true);
    pill->setCursor(Qt::PointingHandCursor);
    mark(pill, "pill");
    connect(pill, qOverload<bool>(&QPushButton::clicked), this, [this, id](bool) { setActiveMode(id); });
    pills->addWidget(pill);
  }
  pills->addStretch(1);

  column->addWidget(title);
  if (!errors_.isEmpty()) {
    auto* banner = new QLabel(errors_.join(QStringLiteral("\n")), chrome);
    banner->setWordWrap(true);
    mark(banner, "danger");
    column->addWidget(banner);
  }
  column->addWidget(pillHost_);
  setMenuWidget(chrome);

  auto* status = statusBar();
  status->setSizeGripEnabled(false);
  statusLabel_ = new QLabel(status);
  mark(statusLabel_, "muted");
  status->addWidget(statusLabel_, 1);
  status->addPermanentWidget(new QSizeGrip(this));

  editors_ = new EditorTabs(this);
  splitEditors_ = new EditorTabs(this);
  splitter_ = new QSplitter(Qt::Horizontal, this);
  splitter_->setChildrenCollapsible(false);
  splitter_->addWidget(editors_);
  splitter_->addWidget(splitEditors_);
  splitEditors_->hide();
  setCentralWidget(splitter_);

  treeButton->setObjectName(QStringLiteral("toggleTree"));
  handlerButton->setObjectName(QStringLiteral("toggleHandler"));
  consoleButton->setObjectName(QStringLiteral("toggleConsole"));
  connect(treeButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) { projectDock_->setVisible(on); });
  connect(handlerButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) {
    handlerDock_->setVisible(on);
  });
  connect(consoleButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) {
    consoleDockWidget_->setVisible(on);
  });
  connect(simButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) {
    simDockWidget_->setVisible(on);
  });
}

void MainWindow::buildDocks() {
  project_ = new ProjectTree(this);
  handler_ = new HandlerDock(this);
  console_ = new ConsoleDock(this);
  sim_ = new SimDock(this);
  QString dockError;
  if (!handler_->applyDocuments(modes_, selectors_, &dockError) && !dockError.isEmpty()) {
    console_->append(ConsoleLevel::Error, dockError);
  }
  projectDock_ = makeDock(QStringLiteral("Project"), project_, this);
  handlerDock_ = makeDock(QStringLiteral("Handler"), handler_, this);
  consoleDockWidget_ = makeDock(QStringLiteral("Console"), console_, this);
  simDockWidget_ = makeDock(QStringLiteral("Simulation"), sim_, this);
  projectDock_->setObjectName(QStringLiteral("projectDock"));
  handlerDock_->setObjectName(QStringLiteral("handlerDock"));
  consoleDockWidget_->setObjectName(QStringLiteral("consoleDock"));
  simDockWidget_->setObjectName(QStringLiteral("simDock"));
  addDockWidget(Qt::LeftDockWidgetArea, projectDock_);
  addDockWidget(Qt::RightDockWidgetArea, handlerDock_);
  addDockWidget(Qt::BottomDockWidgetArea, consoleDockWidget_);
  addDockWidget(Qt::BottomDockWidgetArea, simDockWidget_);
  resizeDocks({projectDock_, handlerDock_}, {240, 360}, Qt::Horizontal);
  resizeDocks({consoleDockWidget_, simDockWidget_}, {180, 220}, Qt::Vertical);
  simDockWidget_->hide();
  brainDock_ = new BrainDock(&brain_, this);
  designDock_ = new DesignDock(this);
  brainDockWidget_ = makeDock(QStringLiteral("Cass Brain"), brainDock_, this);
  designDockWidget_ = makeDock(QStringLiteral("Design"), designDock_, this);
  addDockWidget(Qt::BottomDockWidgetArea, brainDockWidget_);
  addDockWidget(Qt::BottomDockWidgetArea, designDockWidget_);
  brainDockWidget_->hide();
  designDockWidget_->hide();
  patchReview_ = new PatchReview(this);
  splitter_->addWidget(patchReview_);
  patchReview_->hide();
  palette_ = new CommandPalette(this);
  connect(palette_, &CommandPalette::commandChosen, this, [this](const QString& id) {
    if (id.startsWith(QStringLiteral("mode:"))) {
      setActiveMode(id.mid(5));
      return;
    }
    if (id == QStringLiteral("settings")) {
      openSettings();
      return;
    }
    if (id == QStringLiteral("brain")) {
      if (brainDockWidget_ != nullptr) {
        brainDockWidget_->show();
      }
      return;
    }
    if (id == QStringLiteral("design") && designDockWidget_ != nullptr) {
      designDockWidget_->show();
      return;
    }
    if (id == QStringLiteral("build")) {
      console_->execute(QStringLiteral("build"));
      return;
    }
    if (id == QStringLiteral("sign")) {
      console_->execute(QStringLiteral("sign"));
      return;
    }
    if (id == QStringLiteral("self")) {
      console_->execute(QStringLiteral("self build"));
      return;
    }
    if (id == QStringLiteral("land-on") || id == QStringLiteral("land-off")) {
      if (!splitAllowed_) {
        console_->append(ConsoleLevel::Warn, QStringLiteral("split editors are off in this mode"));
        return;
      }
      landAsDiff_ = id == QStringLiteral("land-on");
      console_->append(ConsoleLevel::Info, landAsDiff_ ? QStringLiteral("land as diff") : QStringLiteral("land in a tab"));
    }
  });
  connect(patchReview_, &PatchReview::accepted, this, [this](const QString& code, const QString& language) {
    editors_->landCode(code, language);
    patchReview_->hide();
    landAsDiff_ = false;
    console_->append(ConsoleLevel::Ok, QStringLiteral("patch accepted"));
  });
  connect(patchReview_, &PatchReview::discarded, this, [this] {
    patchReview_->hide();
    landAsDiff_ = false;
    console_->append(ConsoleLevel::Warn, QStringLiteral("patch discarded"));
  });
  connect(patchReview_, &PatchReview::trialRequested, this, [this](const QString& code) {
    sim_->preview(QStringLiteral("trial"), code);
    simDockWidget_->show();
    console_->append(ConsoleLevel::Info, QStringLiteral("trial does not write the editor"));
  });
  connect(designDock_, &DesignDock::applyRequested, this, [this](const QString& title, const QString& body, const QString& language) {
    const CablaDecision decision = cablaAllow(QStringLiteral("operator"), cablaView(), QStringLiteral("design-apply"));
    if (!decision.allowed) {
      console_->append(ConsoleLevel::Warn, decision.reason);
      return;
    }
    editors_->openBuffer(title, body, language, {});
    console_->append(ConsoleLevel::Ok, QStringLiteral("wrote ") + title);
  });

  connect(project_, &ProjectTree::fileActivated, this, &MainWindow::openProjectFile);
  connect(console_, &ConsoleDock::openRequested, this, &MainWindow::openProjectFile);
  connect(console_, &ConsoleDock::locationRequested, this, &MainWindow::openLocation);
  connect(console_, &ConsoleDock::goToRequested, this, [this](int line, int column) {
    if (!editors_->goToCurrent(line, column)) {
      console_->append(ConsoleLevel::Error, QStringLiteral("no editor"));
    }
  });
  connect(handler_->engine(), &OrchestratorEngine::codeReady, this, [this](const QString& code, const QString& language) {
    brain_.note(handler_->engine()->snapshot().converged ? QStringLiteral("converged") : QStringLiteral("rejected"));
    if (landAsDiff_ && splitAllowed_ && patchReview_ != nullptr) {
      const CodeEditor* editor = editors_->currentEditor();
      patchReview_->setPatch(editor == nullptr ? QString() : editor->toPlainText(), code, editor == nullptr ? QStringLiteral("buffer") : editor->title());
      patchReview_->show();
      console_->append(ConsoleLevel::Ok, QStringLiteral("patch ready in the split"));
      refreshStatus();
      return;
    }
    editors_->landCode(code, language);
    console_->append(ConsoleLevel::Ok, QStringLiteral("editor received ") + language);
    refreshStatus();
  });

  if (QPushButton* treeButton = findChild<QPushButton*>(QStringLiteral("toggleTree"))) {
    connect(projectDock_, &QDockWidget::visibilityChanged, treeButton, &QPushButton::setChecked);
  }
  if (QPushButton* handlerButton = findChild<QPushButton*>(QStringLiteral("toggleHandler"))) {
    connect(handlerDock_, &QDockWidget::visibilityChanged, handlerButton, &QPushButton::setChecked);
  }
  if (QPushButton* consoleButton = findChild<QPushButton*>(QStringLiteral("toggleConsole"))) {
    connect(consoleDockWidget_, &QDockWidget::visibilityChanged, consoleButton, &QPushButton::setChecked);
  }
  if (QPushButton* simButton = findChild<QPushButton*>(QStringLiteral("toggleSim"))) {
    connect(simDockWidget_, &QDockWidget::visibilityChanged, simButton, &QPushButton::setChecked);
  }
  connect(editors_, &EditorTabs::bufferChanged, this, [this] {
    const CodeEditor* editor = editors_->currentEditor();
    sim_->setProgram(editor == nullptr ? QStringLiteral("buffer") : editor->title(), editors_->currentText());
  });
  connect(editors_, &EditorTabs::editorActivated, this, [this](CodeEditor* editor) {
    if (editor == nullptr) {
      return;
    }
    sim_->setProgram(editor->title(), editor->toPlainText());
  });
}

void MainWindow::registerIdeCommands() {
  console_->registerCommand(QStringLiteral("mode"), QStringLiteral("Show or set the workspace mode"),
                            [this](const QStringList& args) {
                              if (args.isEmpty()) {
                                return activeId_;
                              }
                              if (!setActiveMode(args.first())) {
                                return QStringLiteral("unknown mode: ") + args.first();
                              }
                              return activeId_;
                            });
  console_->registerCommand(QStringLiteral("tabs"), QStringLiteral("Count open editor tabs"), [this](const QStringList&) {
    return QString::number(editors_->count()) + QStringLiteral(" tab(s)");
  });
  console_->registerCommand(QStringLiteral("split"), QStringLiteral("Toggle the split editor"), [this](const QStringList& args) {
    if (!splitAllowed_) {
      return QStringLiteral("split editors are off in this mode");
    }
    const bool on = args.isEmpty() ? !splitEditors_->isVisible() : args.first() != QStringLiteral("off");
    setSplit(on);
    return on ? QStringLiteral("split on") : QStringLiteral("split off");
  });
  console_->registerCommand(QStringLiteral("lsp"), QStringLiteral("Language server commands"),
                            [this](const QStringList& args) { return runLsp(args); });
  console_->registerCommand(QStringLiteral("dap"), QStringLiteral("Debug adapter commands"),
                            [this](const QStringList& args) { return runDap(args); });
  console_->registerCommand(QStringLiteral("build"), QStringLiteral("Configure and build the project"),
                            [this](const QStringList& args) { return runBuild(args); });
  console_->registerCommand(QStringLiteral("sign"), QStringLiteral("SHA-256 sign the editor or a text payload"),
                            [this](const QStringList& args) { return runSign(args); });
  console_->registerCommand(QStringLiteral("self"), QStringLiteral("Rebuild, sign, and apply this IDE"),
                            [this](const QStringList& args) { return runSelf(args); });
  console_->registerCommand(QStringLiteral("journal"), QStringLiteral("Export the debate transcript"),
                            [this](const QStringList& args) { return runJournal(args); });
  console_->registerCommand(QStringLiteral("sim"), QStringLiteral("Run the editor or a debate patch in the guest"),
                            [this](const QStringList& args) { return runSim(args); });
  console_->registerCommand(QStringLiteral("brain"), QStringLiteral("Cass Brain memory"),
                            [this](const QStringList& args) { return runBrain(args); });
  console_->registerCommand(QStringLiteral("settings"), QStringLiteral("Open the settings hub"), [this](const QStringList&) {
    openSettings();
    return QStringLiteral("settings");
  });
}

void MainWindow::refreshStatus() {
  if (statusLabel_ == nullptr) {
    return;
  }
  QString language = QStringLiteral("text");
  QString position = QStringLiteral("1:1");
  if (const CodeEditor* editor = editors_->currentEditor()) {
    language = editor->language();
    position = QString::number(editor->currentLine()) + QLatin1Char(':') + QString::number(editor->currentColumn());
  }
  statusLabel_->setText(activeId_ + QStringLiteral("    ") + language + QStringLiteral("    ") + position +
                        QStringLiteral("    lsp ") + (lsp_->isRunning() ? QStringLiteral("up") : QStringLiteral("idle")) +
                        QStringLiteral("    dap ") + (dap_->isRunning() ? QStringLiteral("up") : QStringLiteral("idle")) +
                        QStringLiteral("    build ") + build_->stateName() + QStringLiteral("    sign ") +
                        (signingEnabled_ ? signer_.statusLine() : QStringLiteral("off")) + QStringLiteral("    self ") +
                        (selfEnabled_ && self_ != nullptr ? self_->stateName() : QStringLiteral("off")) +
                        QStringLiteral("    ") + QString::number(editors_->count()) + QStringLiteral(" tabs"));
}

void MainWindow::openProjectFile(const QString& path) {
  QString error;
  EditorTabs* target = splitEditors_->isVisible() && splitEditors_->hasFocus() ? splitEditors_ : editors_;
  if (target->openPath(path, &error) == nullptr) {
    console_->append(ConsoleLevel::Error, error.isEmpty() ? QStringLiteral("could not open ") + path : error);
    return;
  }
  console_->append(ConsoleLevel::Ok, QStringLiteral("opened ") + path);
}

void MainWindow::openLocation(const QString& path, int line, int column) {
  const QString full = QFileInfo(path).isAbsolute() || project_->root().isEmpty()
                           ? path
                           : QDir(project_->root()).absoluteFilePath(path);
  openProjectFile(full);
  if (!editors_->goToCurrent(line, column)) {
    console_->append(ConsoleLevel::Error, QStringLiteral("no editor"));
  }
}

void MainWindow::setSplit(bool on) {
  if (on && !splitAllowed_) {
    on = false;
  }
  splitEditors_->setVisible(on);
  if (splitButton_ != nullptr) {
    splitButton_->setChecked(on);
  }
  if (on && splitEditors_->count() == 0) {
    splitEditors_->openBuffer(QStringLiteral("split.cpp"),
                              QStringLiteral("// Split editor.\n"), QStringLiteral("cpp"), {});
  }
}

QString MainWindow::runBuild(const QStringList& args) {
  if (args.size() == 1 && args.first() == QStringLiteral("status")) {
    return QStringLiteral("build ") + build_->stateName();
  }
  if (!buildEnabled_) {
    return QStringLiteral("build is off in this mode");
  }
  if (args.size() == 1 && args.first() == QStringLiteral("stop")) {
    build_->cancel();
    return QStringLiteral("build stopped");
  }
  if (args.size() == 1 && args.first() == QStringLiteral("break")) {
    build_->replay({QStringLiteral("-- Configuring /dev/null: Symphony"),
                    QStringLiteral("-- Build files have been written to: build"),
                    QStringLiteral("[1/2] Building CXX object CMakeFiles/devnull-symphony.dir/src/window/MainWindow.cpp.o"),
                    QStringLiteral("src/window/MainWindow.cpp:48:12: error: 'BuildRunner' was not declared in this scope"),
                    QStringLiteral("ninja: build stopped: subcommand failed.")});
    return build_->stateName();
  }
  if (!args.isEmpty() && args.first() == QStringLiteral("clean")) {
    if (args.size() > 1) {
      return QStringLiteral("usage: build clean");
    }
    QString error;
    if (!build_->clean(&error)) {
      return error;
    }
    return QStringLiteral("clean started");
  }
  QString error;
  if (!build_->start(args, &error)) {
    return error;
  }
  return QStringLiteral("build started");
}

QString MainWindow::editorLabel() const {
  const CodeEditor* editor = editors_ == nullptr ? nullptr : editors_->currentEditor();
  if (editor == nullptr) {
    return {};
  }
  if (!editor->filePath().isEmpty()) {
    return editor->filePath();
  }
  if (!editor->title().isEmpty()) {
    return editor->title();
  }
  return QStringLiteral("editor");
}

QString MainWindow::runSign(const QStringList& args) {
  if (!args.isEmpty() && args.first() == QStringLiteral("status")) {
    return signingEnabled_ ? QStringLiteral("sign ") + signer_.statusLine() : QStringLiteral("sign off");
  }
  if (!signingEnabled_) {
    return QStringLiteral("signing is off in this mode");
  }
  if (args.isEmpty()) {
    CodeEditor* editor = editors_->currentEditor();
    if (editor == nullptr) {
      return QStringLiteral("no editor");
    }
    QString error;
    if (!signer_.sign(editorLabel(), editor->toPlainText().toUtf8(), QStringLiteral("editor"), &error)) {
      return error;
    }
    refreshStatus();
    return signer_.format();
  }
  const QString sub = args.first();
  if (sub == QStringLiteral("verify")) {
    if (signer_.hex().isEmpty()) {
      return QStringLiteral("nothing signed");
    }
    if (signer_.source() == QStringLiteral("text")) {
      return signer_.verify(signer_.payload());
    }
    CodeEditor* editor = editors_->currentEditor();
    if (editor == nullptr || editorLabel() != signer_.label()) {
      return QStringLiteral("signature mismatch");
    }
    return signer_.verify(editor->toPlainText().toUtf8());
  }
  if (sub == QStringLiteral("text")) {
    if (args.size() < 2) {
      return QStringLiteral("usage: sign text <payload>");
    }
    QString error;
    const QString text = args.mid(1).join(QLatin1Char(' '));
    if (!signer_.sign(QStringLiteral("text"), text.toUtf8(), QStringLiteral("text"), &error)) {
      return error;
    }
    refreshStatus();
    return signer_.format();
  }
  return QStringLiteral("usage: sign [text <payload>|verify|status]");
}

QString MainWindow::runSelf(const QStringList& args) {
  const QString sub = args.isEmpty() ? QStringLiteral("build") : args.first();
  if (sub == QStringLiteral("status")) {
    if (!selfEnabled_) {
      return QStringLiteral("self compiler is off in this mode");
    }
    return QStringLiteral("self ") + self_->stateName();
  }
  if (!selfEnabled_) {
    return QStringLiteral("self compiler is off in this mode");
  }
  if (args.size() > 1) {
    return QStringLiteral("usage: self status|plan|build|apply|stop|rollback");
  }
  if (sub == QStringLiteral("plan")) {
    return self_->planText();
  }
  if (sub == QStringLiteral("stop")) {
    if (!self_->isBusy()) {
      return QStringLiteral("self compiler is idle");
    }
    self_->cancel();
    return {};
  }
  const auto gateEditor = editors_->currentEditor();
  const int problems = gateEditor == nullptr ? 0 : braceProblems(gateEditor->toPlainText());
  const bool jsonOk = modes_.value(QStringLiteral("modes")).isArray() &&
                      !modes_.value(QStringLiteral("modes")).toArray().isEmpty() &&
                      selectors_.value(QStringLiteral("providers")).isArray() &&
                      !selectors_.value(QStringLiteral("providers")).toArray().isEmpty();
  self_->setApplyGate(problems, jsonOk);
  if (sub == QStringLiteral("apply")) {
    QString error;
    if (!self_->apply(&error)) {
      return error;
    }
    return {};
  }
  if (sub == QStringLiteral("rollback")) {
    QByteArray restored;
    QString error;
    if (!self_->rollback(&restored, &error)) {
      return error;
    }
    if (CodeEditor* editor = editors_->currentEditor()) {
      editor->setPlainText(QString::fromUtf8(restored));
    }
    return QStringLiteral("rolled back ") + self_->lkgLabel() + QStringLiteral("  ") + self_->lkgDigest().left(12);
  }
  if (sub == QStringLiteral("build")) {
    if (CodeEditor* editor = editors_->currentEditor()) {
      const QByteArray bytes = editor->toPlainText().toUtf8();
      self_->snapshotLkg(editor->title(), bytes);
      const QString hex = Sha256::hex(Sha256::hash(bytes));
      console_->append(ConsoleLevel::Info, QStringLiteral("lkg snapshot ") + hex.left(12) + QStringLiteral("  ") + editor->title());
    }
    QString error;
    if (!self_->start(&error)) {
      return error;
    }
    return QStringLiteral("self compiler started");
  }
  return QStringLiteral("usage: self status|plan|build|apply|stop|rollback");
}

QString MainWindow::runSim(const QStringList& args) {
  if (sim_ == nullptr) {
    return QStringLiteral("no guest");
  }
  const QString sub = args.isEmpty() ? QStringLiteral("status") : args.first();
  if (sub == QStringLiteral("status")) {
    return QStringLiteral("sim ") + sim_->verdict() + (sim_->previewing() ? QStringLiteral(" trial") : QString());
  }
  if (args.size() > 1) {
    return QStringLiteral("usage: sim status|run|trial");
  }
  if (sub == QStringLiteral("run")) {
    sim_->clearPreview();
    if (simDockWidget_ != nullptr) {
      simDockWidget_->show();
    }
    CodeEditor* editor = editors_->currentEditor();
    if (editor == nullptr) {
      sim_->setProgram(QStringLiteral("buffer"), QString());
    } else {
      sim_->setProgram(editor->title(), editor->toPlainText());
    }
    return QStringLiteral("sim ") + sim_->verdict();
  }
  if (sub == QStringLiteral("trial")) {
    const QString code = handler_ == nullptr || handler_->engine() == nullptr ? QString() : handler_->engine()->snapshot().finalCode;
    if (code.trimmed().isEmpty()) {
      return QStringLiteral("no patch");
    }
    if (simDockWidget_ != nullptr) {
      simDockWidget_->show();
    }
    const QString title = editors_->currentEditor() == nullptr ? QStringLiteral("buffer") : editors_->currentEditor()->title();
    sim_->preview(title, code);
    return QStringLiteral("sim ") + sim_->verdict() + QStringLiteral(" trial");
  }
  return QStringLiteral("usage: sim status|run|trial");
}

QString MainWindow::runJournal(const QStringList& args) {
  if (handler_ == nullptr || handler_->engine() == nullptr) {
    return QStringLiteral("no debate");
  }
  const OrchestratorSnapshot snap = handler_->engine()->snapshot();
  QString finalCode = snap.finalCode;
  QByteArray bytes = finalCode.toUtf8();
  if (CodeEditor* editor = editors_->currentEditor()) {
    bytes = editor->toPlainText().toUtf8();
    if (finalCode.isEmpty()) {
      finalCode = editor->toPlainText();
    }
  }
  const QString hash = Sha256::hex(Sha256::hash(bytes));
  const bool asJson = !args.isEmpty() && args.first() == QStringLiteral("json");
  const JournalText doc = renderJournal(activeId_, snap.task, snap.turns, finalCode, hash);
  const QString body = asJson ? doc.json : doc.markdown;
  const QString root = project_ == nullptr ? QString() : project_->root();
  if (!root.isEmpty()) {
    QFile file(QDir(root).filePath(asJson ? QStringLiteral("symphony-journal.json") : QStringLiteral("symphony-journal.md")));
    if (file.open(QIODevice::WriteOnly | QIODevice::Truncate)) {
      file.write(body.toUtf8());
    }
  }
  return QStringLiteral("wrote symphony-journal.") + (asJson ? QStringLiteral("json\n") : QStringLiteral("md\n")) + body.left(1200);
}

QString MainWindow::runLsp(const QStringList& args) {
  if (args.isEmpty()) {
    return QStringLiteral("usage: lsp status|initialize|initialized|open|change|hover|complete|definition|shutdown|exit|start|stop|cancel");
  }
  const QString command = args.first();
  if (command == QStringLiteral("status")) {
    if (!lsp_->isRunning()) {
      return QStringLiteral("lsp idle  pending ") + QString::number(lsp_->pendingCount());
    }
    return QStringLiteral("lsp running ") + lsp_->program() + QStringLiteral("  pending ") +
           QString::number(lsp_->pendingCount());
  }
  if (!lspEnabled_) {
    return QStringLiteral("lsp is off in this mode");
  }
  if (command == QStringLiteral("start")) {
    if (args.size() < 2) {
      return QStringLiteral("usage: lsp start <program> [args]");
    }
    QString error;
    if (!lsp_->start(args.at(1), args.mid(2), &error)) {
      return error;
    }
    return QStringLiteral("lsp start ") + args.at(1);
  }
  if (command == QStringLiteral("stop")) {
    lsp_->stop();
    return QStringLiteral("lsp stopped");
  }
  if (command == QStringLiteral("initialize")) {
    const QString root = project_->root().isEmpty() ? QStringLiteral("file:///") : fileUri(project_->root());
    const qint64 id = lsp_->initialize(root);
    return QStringLiteral("lsp initialize #") + QString::number(id);
  }
  if (command == QStringLiteral("initialized")) {
    lsp_->initialized();
    return QStringLiteral("lsp initialized");
  }
  if (command == QStringLiteral("open") || command == QStringLiteral("change")) {
    CodeEditor* editor = editors_->currentEditor();
    if (editor == nullptr) {
      return QStringLiteral("no editor");
    }
    const QString uri = editorUri();
    if (command == QStringLiteral("open")) {
      lsp_->didOpen(uri, editor->language(), 1, editor->toPlainText());
      return QStringLiteral("lsp didOpen ") + uri;
    }
    lsp_->didChange(uri, 2, editor->toPlainText());
    return QStringLiteral("lsp didChange ") + uri;
  }
  if (command == QStringLiteral("hover") || command == QStringLiteral("complete") ||
      command == QStringLiteral("definition")) {
    CodeEditor* editor = editors_->currentEditor();
    if (editor == nullptr) {
      return QStringLiteral("no editor");
    }
    int line = editor->currentLine() - 1;
    int character = qMax(0, editor->currentColumn() - 1);
    if (args.size() >= 3) {
      bool lineOk = false;
      bool columnOk = false;
      line = args.at(1).toInt(&lineOk) - 1;
      character = args.at(2).toInt(&columnOk) - 1;
      if (!lineOk || !columnOk) {
        return QStringLiteral("usage: lsp ") + command + QStringLiteral(" [line column]");
      }
    }
    const QString method = command == QStringLiteral("hover")
                               ? QStringLiteral("textDocument/hover")
                               : command == QStringLiteral("complete") ? QStringLiteral("textDocument/completion")
                                                                      : QStringLiteral("textDocument/definition");
    QJsonObject params{{QStringLiteral("textDocument"), QJsonObject{{QStringLiteral("uri"), editorUri()}}},
                       {QStringLiteral("position"),
                        QJsonObject{{QStringLiteral("line"), line}, {QStringLiteral("character"), character}}}};
    qint64 id = 0;
    const QByteArray framed = lsp_->previewRequest(method, params, &id);
    return describeFrame(QStringLiteral("lsp ") + method + QStringLiteral(" #") + QString::number(id), framed);
  }
  if (command == QStringLiteral("shutdown")) {
    const qint64 id = lsp_->shutdown();
    return QStringLiteral("lsp shutdown #") + QString::number(id);
  }
  if (command == QStringLiteral("exit")) {
    lsp_->exitNotify();
    return QStringLiteral("lsp exit");
  }
  if (command == QStringLiteral("cancel")) {
    if (args.size() < 2) {
      return QStringLiteral("usage: lsp cancel <id>");
    }
    lsp_->cancel(args.at(1).toLongLong());
    return QStringLiteral("lsp cancel ") + args.at(1);
  }
  return QStringLiteral("unknown lsp command: ") + command;
}

QString MainWindow::runDap(const QStringList& args) {
  if (args.isEmpty()) {
    return QStringLiteral(
        "usage: dap status|initialize|launch|attach|break|configured|threads|stack|scopes|vars|continue|next|in|out|pause|disconnect|start|stop");
  }
  const QString command = args.first();
  if (command == QStringLiteral("status")) {
    if (!dap_->isRunning()) {
      return QStringLiteral("dap idle  pending ") + QString::number(dap_->pendingCount());
    }
    return QStringLiteral("dap running ") + dap_->program();
  }
  if (!dapEnabled_) {
    return QStringLiteral("dap is off in this mode");
  }
  if (command == QStringLiteral("start")) {
    if (args.size() < 2) {
      return QStringLiteral("usage: dap start <program> [args]");
    }
    QString error;
    if (!dap_->start(args.at(1), args.mid(2), &error)) {
      return error;
    }
    return QStringLiteral("dap start ") + args.at(1);
  }
  if (command == QStringLiteral("stop")) {
    dap_->stop();
    return QStringLiteral("dap stopped");
  }
  if (command == QStringLiteral("initialize")) {
    const int seq = dap_->initialize(QStringLiteral("symphony"));
    return QStringLiteral("dap initialize #") + QString::number(seq);
  }
  if (command == QStringLiteral("launch") || command == QStringLiteral("attach")) {
    QJsonObject arguments{{QStringLiteral("noDebug"), false}};
    if (args.size() > 1) {
      arguments.insert(QStringLiteral("program"), args.mid(1).join(QLatin1Char(' ')));
    }
    const int seq = command == QStringLiteral("launch") ? dap_->launch(arguments) : dap_->attach(arguments);
    return QStringLiteral("dap ") + command + QStringLiteral(" #") + QString::number(seq);
  }
  if (command == QStringLiteral("break")) {
    CodeEditor* editor = editors_->currentEditor();
    if (editor == nullptr) {
      return QStringLiteral("no editor");
    }
    bool ok = false;
    const int line = args.size() > 1 ? args.at(1).toInt(&ok) : editor->currentLine();
    if (args.size() > 1 && !ok) {
      return QStringLiteral("usage: dap break <line>");
    }
    const QString path = editor->filePath().isEmpty() ? editor->title() : editor->filePath();
    const int seq = dap_->setBreakpoints(path, {line});
    return QStringLiteral("dap setBreakpoints #") + QString::number(seq) + QStringLiteral(" ") + path +
           QStringLiteral(":") + QString::number(line);
  }
  if (command == QStringLiteral("configured")) {
    return QStringLiteral("dap configurationDone #") + QString::number(dap_->configurationDone());
  }
  if (command == QStringLiteral("threads")) {
    return QStringLiteral("dap threads #") + QString::number(dap_->threads());
  }
  if (command == QStringLiteral("stack")) {
    const int threadId = args.size() > 1 ? args.at(1).toInt() : 1;
    return QStringLiteral("dap stackTrace #") + QString::number(dap_->stackTrace(threadId));
  }
  if (command == QStringLiteral("scopes")) {
    const int frameId = args.size() > 1 ? args.at(1).toInt() : 0;
    return QStringLiteral("dap scopes #") + QString::number(dap_->scopes(frameId));
  }
  if (command == QStringLiteral("vars")) {
    const int ref = args.size() > 1 ? args.at(1).toInt() : 1;
    return QStringLiteral("dap variables #") + QString::number(dap_->variables(ref));
  }
  if (command == QStringLiteral("continue")) {
    const int threadId = args.size() > 1 ? args.at(1).toInt() : 1;
    return QStringLiteral("dap continue #") + QString::number(dap_->continueThread(threadId));
  }
  if (command == QStringLiteral("next") || command == QStringLiteral("in") || command == QStringLiteral("out") ||
      command == QStringLiteral("pause")) {
    const int threadId = args.size() > 1 ? args.at(1).toInt() : 1;
    int seq = 0;
    if (command == QStringLiteral("next")) {
      seq = dap_->next(threadId);
    } else if (command == QStringLiteral("in")) {
      seq = dap_->stepIn(threadId);
    } else if (command == QStringLiteral("out")) {
      seq = dap_->stepOut(threadId);
    } else {
      seq = dap_->pause(threadId);
    }
    return QStringLiteral("dap ") + command + QStringLiteral(" #") + QString::number(seq);
  }
  if (command == QStringLiteral("disconnect")) {
    return QStringLiteral("dap disconnect #") + QString::number(dap_->disconnect(true));
  }
  return QStringLiteral("unknown dap command: ") + command;
}

QString MainWindow::describeFrame(const QString& label, const QByteArray& framed) const {
  const int splitAt = framed.indexOf("\r\n\r\n");
  const int size = splitAt < 0 ? framed.size() : framed.size() - (splitAt + 4);
  QString text = label + QStringLiteral("  ") + QString::number(size) + QStringLiteral(" bytes");
  if (inspect_) {
    text += QLatin1Char('\n');
    text += QString::fromUtf8(framed);
  }
  return text;
}

QString MainWindow::editorUri() const {
  const CodeEditor* editor = editors_->currentEditor();
  if (editor == nullptr) {
    return QStringLiteral("untitled:scratch.cpp");
  }
  if (!editor->filePath().isEmpty()) {
    return fileUri(editor->filePath());
  }
  return QStringLiteral("untitled:") + editor->title();
}

QJsonObject MainWindow::modeObject(const QString& modeId) const {
  for (const QJsonValue& value : modes_.value(QStringLiteral("modes")).toArray()) {
    const QJsonObject mode = value.toObject();
    if (mode.value(QStringLiteral("id")).toString() == modeId) {
      return mode;
    }
  }
  return {};
}

CablaView MainWindow::cablaView() const {
  const QJsonObject ui = modeObject(activeId_).value(QStringLiteral("ui")).toObject();
  CablaView view;
  view.modeId = activeId_;
  view.signing = ui.value(QStringLiteral("sha256Signing")).toBool();
  view.selfCompiler = ui.value(QStringLiteral("selfCompiler")).toBool();
  view.inject = ui.value(QStringLiteral("domInjector")).toBool();
  view.design = ui.value(QStringLiteral("designCanvas")).toBool();
  view.pulse = ui.value(QStringLiteral("neuralPulse")).toBool();
  return view;
}

void MainWindow::openSettings() {
  SettingsDialog dialog(&settings_, activeId_ == QStringLiteral("developer"), this);
  dialog.exec();
}

void MainWindow::fillPalette() {
  QVector<PaletteCommand> commands;
  const auto add = [&](const QString& id, const QString& group, const QString& label) {
    commands.push_back(PaletteCommand{id, group, label});
  };
  for (const QJsonValue& value : modes_.value(QStringLiteral("modes")).toArray()) {
    const QJsonObject mode = value.toObject();
    add(QStringLiteral("mode:") + mode.value(QStringLiteral("id")).toString(), QStringLiteral("Mode"),
        mode.value(QStringLiteral("name")).toString());
  }
  add(QStringLiteral("settings"), QStringLiteral("View"), QStringLiteral("Settings"));
  add(QStringLiteral("brain"), QStringLiteral("View"), QStringLiteral("Cass Brain"));
  if (designAllowed_) {
    add(QStringLiteral("design"), QStringLiteral("View"), QStringLiteral("Design canvas"));
  }
  add(QStringLiteral("build"), QStringLiteral("Run"), QStringLiteral("Build"));
  add(QStringLiteral("sign"), QStringLiteral("Run"), QStringLiteral("Sign buffer"));
  add(QStringLiteral("self"), QStringLiteral("Run"), QStringLiteral("Self rebuild"));
  add(landAsDiff_ ? QStringLiteral("land-off") : QStringLiteral("land-on"), QStringLiteral("Run"),
      landAsDiff_ ? QStringLiteral("Land in a tab") : QStringLiteral("Land as diff"));
  if (palette_ != nullptr) {
    palette_->setCommands(commands);
  }
}

void MainWindow::openPalette() {
  fillPalette();
  if (palette_ != nullptr) {
    palette_->openPalette();
  }
}

QString MainWindow::runBrain(const QStringList& args) {
  const QString sub = args.isEmpty() ? QStringLiteral("status") : args.first();
  if (sub == QStringLiteral("status")) {
    return brain_.status();
  }
  if (sub == QStringLiteral("train")) {
    const CablaDecision decision = cablaAllow(QStringLiteral("operator"), cablaView(), QStringLiteral("brain-train"));
    if (!decision.allowed) {
      return decision.reason;
    }
    const CodeEditor* editor = editors_->currentEditor();
    QVector<QPair<QString, QString>> pieces;
    if (editor != nullptr) {
      pieces.push_back({editor->title(), editor->toPlainText()});
    }
    if (pieces.isEmpty()) {
      return QStringLiteral("nothing to train");
    }
    const QString trained = brain_.train(pieces);
    if (brainDock_ != nullptr && editor != nullptr) {
      brainDock_->setBuffer(editor->toPlainText(), QString(), editor->currentLine());
    }
    return trained;
  }
  if (sub == QStringLiteral("recall")) {
    const QString query = args.mid(1).join(QLatin1Char(' '));
    const QString needle = query.isEmpty() && editors_->currentEditor() != nullptr ? editors_->currentText().left(80) : query;
    const QVector<RecallHit> hits = brain_.recall(needle, 3);
    if (hits.isEmpty()) {
      return QStringLiteral("recall empty");
    }
    QStringList lines;
    for (const RecallHit& hit : hits) {
      lines.push_back(hit.source + QLatin1Char(' ') + QString::number(hit.score, 'f', 2) + QLatin1Char(' ') + hit.text);
    }
    return lines.join(QLatin1Char('\n'));
  }
  if (sub == QStringLiteral("reset")) {
    const CablaDecision decision = cablaAllow(QStringLiteral("operator"), cablaView(), QStringLiteral("brain-reset"));
    if (!decision.allowed) {
      return decision.reason;
    }
    return brain_.reset();
  }
  if (sub == QStringLiteral("dock")) {
    if (brainDockWidget_ != nullptr) {
      brainDockWidget_->show();
    }
    return QStringLiteral("brain dock");
  }
  if (sub == QStringLiteral("pulse")) {
    const CablaDecision decision = cablaAllow(QStringLiteral("operator"), cablaView(), QStringLiteral("neural-pulse"));
    if (!decision.allowed) {
      return decision.reason;
    }
    const QString note = pulseLine(handler_->engine()->task());
    handler_->engine()->setPulse(note);
    return note;
  }
  return QStringLiteral("usage: brain status|train|recall <query>|reset|dock|pulse");
}

}  // namespace symphony
