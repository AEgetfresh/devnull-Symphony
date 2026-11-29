#include "theme/ThemeEngine.h"
#include "bridge/DomBridge.h"
#include "bridge/InterfaceScanner.h"
#include "sim/GuestRun.h"
#include "dock/HandlerDock.h"
#include "dock/ConsoleDock.h"
#include "dock/ProjectTree.h"
#include "editor/CodeEditor.h"
#include "editor/EditorTabs.h"
#include "build/BuildRunner.h"
#include "crypto/Sha256.h"
#include "sign/ArtifactSigner.h"
#include "update/SelfUpdater.h"
#include "lsp/LspClient.h"
#include "dap/DapClient.h"
#include "protocol/FrameCodec.h"
#include "dock/SimDock.h"
#include "editor/DiffEngine.h"
#include "brain/Cabla.h"
#include "brain/CassBrain.h"
#include "brain/LocalEmbedder.h"
#include "brain/SettingsStore.h"
#include "dock/DesignDock.h"
#include "window/MainWindow.h"

#include <QApplication>
#include <QButtonGroup>
#include <QCommandLineParser>
#include <QCoreApplication>
#include <QDir>
#include <QEvent>
#include <QEventLoop>
#include <QFile>
#include <QFileInfo>
#include <QFrame>
#include <QHBoxLayout>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QJsonParseError>
#include <QLabel>
#include <QLineEdit>
#include <QMouseEvent>
#include <QPainter>
#include <QPaintEvent>
#include <QPen>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QScrollArea>
#include <QSizeGrip>
#include <QSplitter>
#include <QStackedWidget>
#include <QTemporaryDir>
#include <QTextStream>
#include <QTimer>
#include <QTreeWidget>
#include <QVector>
#include <QVBoxLayout>

#include <algorithm>
#include <utility>

namespace {
namespace ui_keys {

const QStringList kBool{
    QStringLiteral("codeEditor"),
    QStringLiteral("runBuild"),
    QStringLiteral("console"),
    QStringLiteral("splitEditors"),
    QStringLiteral("gitPanel"),
    QStringLiteral("compilerFlags"),
    QStringLiteral("lspDiagnostics"),
    QStringLiteral("dapDebugger"),
    QStringLiteral("registersHex"),
    QStringLiteral("lspSymbolTree"),
    QStringLiteral("tandemDebate"),
    QStringLiteral("promptTemplateEditor"),
    QStringLiteral("sha256Signing"),
    QStringLiteral("domInjector"),
    QStringLiteral("selectorHotReload"),
    QStringLiteral("jsonRpcInspector"),
    QStringLiteral("memoryProfiler"),
    QStringLiteral("qssTweaker"),
    QStringLiteral("selfCompiler"),
    QStringLiteral("rawJsonConfigs"),
    QStringLiteral("designCanvas"),
    QStringLiteral("neuralPulse"),
};

const QStringList kTree{QStringLiteral("hidden"), QStringLiteral("simplified"), QStringLiteral("full")};
const QStringList kVerbosity{QStringLiteral("high"), QStringLiteral("balanced"), QStringLiteral("terse"),
                             QStringLiteral("raw")};
const QStringList kRequiredModes{QStringLiteral("beginner"), QStringLiteral("intermediate"),
                                 QStringLiteral("advanced"), QStringLiteral("developer")};

}  // namespace ui_keys

struct BootBundle {
  QJsonObject modes;
  QJsonObject selectors;
  QString modesPath;
  QString selectorsPath;
  QStringList errors;
};

void readJsonObject(const QString& path, QJsonObject* out, QStringList* errors, const QString& label) {
  QFile file(path);
  if (path.isEmpty() || !file.open(QIODevice::ReadOnly)) {
    errors->push_back(QStringLiteral("Missing %1 (%2)").arg(label, path.isEmpty() ? QStringLiteral("<none>") : path));
    return;
  }
  QJsonParseError parseError;
  const QJsonDocument doc = QJsonDocument::fromJson(file.readAll(), &parseError);
  if (parseError.error != QJsonParseError::NoError || !doc.isObject()) {
    errors->push_back(QStringLiteral("%1 is not a JSON object: %2").arg(label, parseError.errorString()));
    return;
  }
  *out = doc.object();
}

QString resolveConfigFile(const QString& overrideDir, const QString& fileName, const QString& resourcePath) {
  if (!overrideDir.isEmpty()) {
    const QString forced = QDir(overrideDir).filePath(fileName);
    if (QFile::exists(forced)) {
      return forced;
    }
  }
  const QString beside =
      QDir(QCoreApplication::applicationDirPath()).filePath(QStringLiteral("config/") + fileName);
  if (QFile::exists(beside)) {
    return beside;
  }
  const QString sourceRelative = QDir(QCoreApplication::applicationDirPath())
                                     .filePath(QStringLiteral("../resources/config/") + fileName);
  if (QFile::exists(sourceRelative)) {
    return sourceRelative;
  }
  if (QFile::exists(resourcePath)) {
    return resourcePath;
  }
  return {};
}

bool requireObject(const QJsonObject& obj, const QString& key, QJsonObject* out, QStringList* errors,
                   const QString& where) {
  const QJsonValue value = obj.value(key);
  if (!value.isObject()) {
    errors->push_back(QStringLiteral("%1.%2 must be an object").arg(where, key));
    return false;
  }
  *out = value.toObject();
  return true;
}

bool requireString(const QJsonObject& obj, const QString& key, QString* out, QStringList* errors,
                   const QString& where, bool nonEmpty) {
  const QJsonValue value = obj.value(key);
  if (!value.isString() || (nonEmpty && value.toString().trimmed().isEmpty())) {
    errors->push_back(QStringLiteral("%1.%2 must be a non-empty string").arg(where, key));
    return false;
  }
  if (out != nullptr) {
    *out = value.toString();
  }
  return true;
}

void requireBool(const QJsonObject& obj, const QString& key, QStringList* errors, const QString& where) {
  if (!obj.value(key).isBool()) {
    errors->push_back(QStringLiteral("%1.%2 must be a boolean").arg(where, key));
  }
}

void requireUnit(const QJsonObject& obj, const QString& key, QStringList* errors, const QString& where) {
  const QJsonValue value = obj.value(key);
  if (!value.isDouble()) {
    errors->push_back(QStringLiteral("%1.%2 must be a number from 0 to 1").arg(where, key));
    return;
  }
  const double number = value.toDouble();
  if (number < 0.0 || number > 1.0) {
    errors->push_back(QStringLiteral("%1.%2 is outside 0..1").arg(where, key));
  }
}

void validateModeObject(const QJsonObject& mode, const QString& where, QStringList* errors) {
  requireString(mode, QStringLiteral("name"), nullptr, errors, where, true);
  requireString(mode, QStringLiteral("subtitle"), nullptr, errors, where, true);
  if (!mode.value(QStringLiteral("tier")).isDouble()) {
    errors->push_back(where + QStringLiteral(".tier must be a number"));
  }
  QJsonObject ui;
  QJsonObject ai;
  QJsonObject tuning;
  if (requireObject(mode, QStringLiteral("ui"), &ui, errors, where)) {
    for (const QString& key : ui_keys::kBool) {
      requireBool(ui, key, errors, where + QStringLiteral(".ui"));
    }
    const QString tree = ui.value(QStringLiteral("projectTree")).toString();
    if (!ui_keys::kTree.contains(tree)) {
      errors->push_back(where + QStringLiteral(".ui.projectTree must be hidden, simplified, or full"));
    }
    if (!ui.value(QStringLiteral("aiPanelSlots")).isDouble()) {
      errors->push_back(where + QStringLiteral(".ui.aiPanelSlots must be a number (-1 means unlimited)"));
    }
  }
  if (requireObject(mode, QStringLiteral("ai"), &ai, errors, where)) {
    const QString verbosity = ai.value(QStringLiteral("verbosity")).toString();
    if (!ui_keys::kVerbosity.contains(verbosity)) {
      errors->push_back(where + QStringLiteral(".ai.verbosity is not a known level"));
    }
    requireString(ai, QStringLiteral("explanationDepth"), nullptr, errors, where + QStringLiteral(".ai"), true);
    requireString(ai, QStringLiteral("commentDensity"), nullptr, errors, where + QStringLiteral(".ai"), true);
    requireString(ai, QStringLiteral("architecturalDepth"), nullptr, errors, where + QStringLiteral(".ai"), true);
    requireString(ai, QStringLiteral("outputShape"), nullptr, errors, where + QStringLiteral(".ai"), true);
    requireString(ai, QStringLiteral("systemPreamble"), nullptr, errors, where + QStringLiteral(".ai"), true);
    requireBool(ai, QStringLiteral("allowSystemPromptOverride"), errors, where + QStringLiteral(".ai"));
    requireBool(ai, QStringLiteral("allowRawContextInjection"), errors, where + QStringLiteral(".ai"));
    requireBool(ai, QStringLiteral("allowUnlimitedTandem"), errors, where + QStringLiteral(".ai"));
  }
  if (requireObject(mode, QStringLiteral("tuning"), &tuning, errors, where)) {
    requireUnit(tuning, QStringLiteral("explanationVerbosity"), errors, where + QStringLiteral(".tuning"));
    requireUnit(tuning, QStringLiteral("commentDensity"), errors, where + QStringLiteral(".tuning"));
    requireUnit(tuning, QStringLiteral("architecturalDepth"), errors, where + QStringLiteral(".tuning"));
    requireUnit(tuning, QStringLiteral("temperature"), errors, where + QStringLiteral(".tuning"));
    const QJsonValue rounds = tuning.value(QStringLiteral("tandemRoundLimit"));
    if (!rounds.isDouble() || rounds.toInt() < 0) {
      errors->push_back(where + QStringLiteral(".tuning.tandemRoundLimit must be a number >= 0"));
    }
  }
}

void requireSelectors(const QJsonObject& group, const QString& where, QStringList* errors) {
  const QJsonValue selectors = group.value(QStringLiteral("selectors"));
  if (!selectors.isArray() || selectors.toArray().isEmpty()) {
    errors->push_back(where + QStringLiteral(".selectors must be a non-empty array"));
    return;
  }
  for (const QJsonValue& item : selectors.toArray()) {
    if (!item.isString() || item.toString().trimmed().isEmpty()) {
      errors->push_back(where + QStringLiteral(".selectors contains an empty entry"));
      break;
    }
  }
}

QStringList validateBundle(const BootBundle& boot) {
  QStringList errors = boot.errors;
  if (boot.modes.isEmpty() || boot.selectors.isEmpty()) {
    return errors;
  }
  if (boot.modes.value(QStringLiteral("version")).toInt() != 1) {
    errors.push_back(QStringLiteral("workspace_modes.json version must be 1"));
  }
  if (boot.modes.value(QStringLiteral("schema")).toString() != QStringLiteral("symphony.workspace-modes.v1")) {
    errors.push_back(QStringLiteral("workspace_modes.json schema is not symphony.workspace-modes.v1"));
  }
  const QString wrapper = boot.modes.value(QStringLiteral("promptWrapper")).toString();
  if (!wrapper.contains(QStringLiteral("{systemPreamble}")) || !wrapper.contains(QStringLiteral("{userText}")) ||
      !wrapper.contains(QStringLiteral("{modeId}"))) {
    errors.push_back(QStringLiteral("promptWrapper is missing {modeId}, {systemPreamble}, or {userText}"));
  }
  const QJsonArray modes = boot.modes.value(QStringLiteral("modes")).toArray();
  if (modes.isEmpty()) {
    errors.push_back(QStringLiteral("modes must be a non-empty array"));
  }
  QStringList ids;
  for (const QJsonValue& value : modes) {
    if (!value.isObject()) {
      errors.push_back(QStringLiteral("modes contains a non-object"));
      continue;
    }
    const QJsonObject mode = value.toObject();
    const QString id = mode.value(QStringLiteral("id")).toString();
    if (id.isEmpty()) {
      errors.push_back(QStringLiteral("a mode is missing id"));
      continue;
    }
    if (ids.contains(id)) {
      errors.push_back(QStringLiteral("duplicate mode id: ") + id);
    }
    ids.push_back(id);
    validateModeObject(mode, QStringLiteral("mode ") + id, &errors);
  }
  for (const QString& required : ui_keys::kRequiredModes) {
    if (!ids.contains(required)) {
      errors.push_back(QStringLiteral("missing required mode: ") + required);
    }
  }
  const QString active = boot.modes.value(QStringLiteral("activeModeId")).toString();
  if (!ids.contains(active)) {
    errors.push_back(QStringLiteral("activeModeId does not match a mode"));
  }
  if (!boot.modes.value(QStringLiteral("customTemplates")).isArray()) {
    errors.push_back(QStringLiteral("customTemplates must be an array"));
  } else {
    for (const QJsonValue& value : boot.modes.value(QStringLiteral("customTemplates")).toArray()) {
      if (!value.isObject()) {
        errors.push_back(QStringLiteral("customTemplates contains a non-object"));
        continue;
      }
      const QJsonObject custom = value.toObject();
      const QString id = custom.value(QStringLiteral("id")).toString();
      const QString where = QStringLiteral("template ") + (id.isEmpty() ? QStringLiteral("<unnamed>") : id);
      requireString(custom, QStringLiteral("id"), nullptr, &errors, where, true);
      validateModeObject(custom, where, &errors);
    }
  }

  if (boot.selectors.value(QStringLiteral("version")).toInt() != 1) {
    errors.push_back(QStringLiteral("ai_selectors.json version must be 1"));
  }
  if (boot.selectors.value(QStringLiteral("schema")).toString() != QStringLiteral("symphony.ai-selectors.v1")) {
    errors.push_back(QStringLiteral("ai_selectors.json schema is not symphony.ai-selectors.v1"));
  }
  QJsonObject paste;
  if (requireObject(boot.selectors, QStringLiteral("paste"), &paste, &errors, QStringLiteral("selectors"))) {
    if (paste.value(QStringLiteral("method")).toString() != QStringLiteral("clipboard-then-paste-event")) {
      errors.push_back(QStringLiteral("paste.method must be clipboard-then-paste-event"));
    }
    if (!paste.value(QStringLiteral("settleMs")).isDouble() || paste.value(QStringLiteral("settleMs")).toInt() < 0) {
      errors.push_back(QStringLiteral("paste.settleMs must be a number >= 0"));
    }
  }
  if (!boot.selectors.value(QStringLiteral("observer")).isObject()) {
    errors.push_back(QStringLiteral("observer must be an object"));
  }
  const QJsonArray providers = boot.selectors.value(QStringLiteral("providers")).toArray();
  if (providers.isEmpty()) {
    errors.push_back(QStringLiteral("providers must be a non-empty array"));
  }
  QStringList providerIds;
  for (const QJsonValue& value : providers) {
    if (!value.isObject()) {
      errors.push_back(QStringLiteral("providers contains a non-object"));
      continue;
    }
    const QJsonObject provider = value.toObject();
    const QString id = provider.value(QStringLiteral("id")).toString();
    const QString where = QStringLiteral("provider ") + (id.isEmpty() ? QStringLiteral("<unnamed>") : id);
    requireString(provider, QStringLiteral("id"), nullptr, &errors, where, true);
    requireString(provider, QStringLiteral("displayName"), nullptr, &errors, where, true);
    requireString(provider, QStringLiteral("vendor"), nullptr, &errors, where, true);
    requireString(provider, QStringLiteral("profileName"), nullptr, &errors, where, true);
    QString url;
    if (requireString(provider, QStringLiteral("startUrl"), &url, &errors, where, true) &&
        !url.startsWith(QStringLiteral("https://"))) {
      errors.push_back(where + QStringLiteral(".startUrl must use https"));
    }
    if (!provider.value(QStringLiteral("hibernateWhenHidden")).isBool()) {
      errors.push_back(where + QStringLiteral(".hibernateWhenHidden must be a boolean"));
    }
    if (providerIds.contains(id)) {
      errors.push_back(QStringLiteral("duplicate provider id: ") + id);
    }
    providerIds.push_back(id);
    const QStringList groups{QStringLiteral("input"), QStringLiteral("submit"), QStringLiteral("stop"),
                             QStringLiteral("assistantMessages"), QStringLiteral("codeBlocks"),
                             QStringLiteral("ready"), QStringLiteral("streaming")};
    for (const QString& groupName : groups) {
      QJsonObject group;
      if (requireObject(provider, groupName, &group, &errors, where)) {
        requireSelectors(group, where + QLatin1Char('.') + groupName, &errors);
      }
    }
    const QJsonObject streaming = provider.value(QStringLiteral("streaming")).toObject();
    if (!streaming.value(QStringLiteral("stableMs")).isDouble() ||
        streaming.value(QStringLiteral("stableMs")).toInt() <= 0) {
      errors.push_back(where + QStringLiteral(".streaming.stableMs must be a number > 0"));
    }
  }
  return errors;
}

BootBundle loadBoot(const QString& overrideDir) {
  BootBundle boot;
  boot.modesPath = resolveConfigFile(overrideDir, QStringLiteral("workspace_modes.json"),
                                     QStringLiteral(":/symphony/config/workspace_modes.json"));
  boot.selectorsPath = resolveConfigFile(overrideDir, QStringLiteral("ai_selectors.json"),
                                         QStringLiteral(":/symphony/config/ai_selectors.json"));
  readJsonObject(boot.modesPath, &boot.modes, &boot.errors, QStringLiteral("workspace_modes.json"));
  readJsonObject(boot.selectorsPath, &boot.selectors, &boot.errors, QStringLiteral("ai_selectors.json"));
  boot.errors = validateBundle(boot);
  return boot;
}

QJsonObject modeById(const QJsonObject& doc, const QString& id) {
  for (const QJsonValue& value : doc.value(QStringLiteral("modes")).toArray()) {
    const QJsonObject mode = value.toObject();
    if (mode.value(QStringLiteral("id")).toString() == id) {
      return mode;
    }
  }
  return {};
}

QString onOff(bool value) { return value ? QStringLiteral("on") : QStringLiteral("off"); }

void markRole(QWidget* widget, const char* role) {
  widget->setProperty("symphonyRole", QLatin1String(role));
  if (widget->style() != nullptr) {
    widget->style()->unpolish(widget);
    widget->style()->polish(widget);
  }
}

class ColorChip final : public QWidget {
 public:
  explicit ColorChip(const QColor& fill, QWidget* parent = nullptr) : QWidget(parent), fill_(fill) {
    setFixedSize(14, 14);
  }

 protected:
  void paintEvent(QPaintEvent*) override {
    QPainter painter(this);
    painter.setRenderHint(QPainter::Antialiasing, false);
    painter.setPen(QPen(symphony::ThemeEngine::instance().color(QStringLiteral("lineStrong")), 1));
    painter.setBrush(fill_);
    painter.drawRect(rect().adjusted(0, 0, -1, -1));
  }

 private:
  QColor fill_;
};

class TrafficLights final : public QWidget {
 public:
  explicit TrafficLights(QWidget* parent = nullptr) : QWidget(parent) {
    setFixedSize(58, 16);
    setCursor(Qt::PointingHandCursor);
    setMouseTracking(true);
  }

 protected:
  void paintEvent(QPaintEvent*) override {
    QPainter painter(this);
    painter.setRenderHint(QPainter::Antialiasing, true);
    painter.setPen(Qt::NoPen);
    const QColor rest = symphony::ThemeEngine::instance().color(QStringLiteral("fgSubtle"));
    const QColor colors[3] = {
        symphony::ThemeEngine::instance().color(QStringLiteral("danger")),
        symphony::ThemeEngine::instance().color(QStringLiteral("warn")),
        symphony::ThemeEngine::instance().color(QStringLiteral("ok")),
    };
    for (int i = 0; i < 3; ++i) {
      painter.setBrush(hover_ == i ? colors[i] : rest);
      painter.drawEllipse(QPointF(8.0 + static_cast<qreal>(i) * 18.0, 8.0), 5.0, 5.0);
    }
  }

  void mouseMoveEvent(QMouseEvent* event) override {
    hover_ = std::clamp(event->position().x() < 20.0 ? 0 : (event->position().x() < 38.0 ? 1 : 2), 0, 2);
    update();
  }

  void leaveEvent(QEvent*) override {
    hover_ = -1;
    update();
  }

  void mousePressEvent(QMouseEvent* event) override {
    if (event->button() != Qt::LeftButton || window() == nullptr) {
      return;
    }
    const int index = event->position().x() < 20.0 ? 0 : (event->position().x() < 38.0 ? 1 : 2);
    if (index == 0) {
      window()->close();
    } else if (index == 1) {
      window()->showMinimized();
    } else if (window()->isMaximized()) {
      window()->showNormal();
    } else {
      window()->showMaximized();
    }
  }

 private:
  int hover_ = -1;
};

class DragBar final : public QWidget {
 public:
  explicit DragBar(QWidget* parent = nullptr) : QWidget(parent) { setObjectName(QStringLiteral("titleBar")); }

 protected:
  void mousePressEvent(QMouseEvent* event) override {
    if (event->button() == Qt::LeftButton && window() != nullptr) {
      dragging_ = true;
      offset_ = event->globalPosition().toPoint() - window()->frameGeometry().topLeft();
    }
  }

  void mouseMoveEvent(QMouseEvent* event) override {
    if (dragging_ && window() != nullptr && (event->buttons() & Qt::LeftButton) && !window()->isMaximized()) {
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

class FoundationWindow final : public QWidget {
 public:
  FoundationWindow(BootBundle boot, QWidget* parent = nullptr)
      : QWidget(parent), boot_(std::move(boot)) {
    setWindowFlags(Qt::Window | Qt::FramelessWindowHint);
    setWindowTitle(QStringLiteral("/dev/null: Symphony"));
    setMinimumSize(960, 640);
    resize(1180, 760);
    activeId_ = boot_.modes.value(QStringLiteral("activeModeId")).toString();
    if (modeById(boot_.modes, activeId_).isEmpty()) {
      activeId_ = QStringLiteral("beginner");
    }

    auto* root = new QVBoxLayout(this);
    root->setContentsMargins(1, 1, 1, 1);
    root->setSpacing(0);

    auto* title = new DragBar(this);
    title->setFixedHeight(40);
    auto* titleLayout = new QHBoxLayout(title);
    titleLayout->setContentsMargins(12, 0, 12, 0);
    titleLayout->setSpacing(10);
    titleLayout->addWidget(new TrafficLights(title));
    auto* wordmark = new QLabel(QStringLiteral("/dev/null"), title);
    wordmark->setProperty("symphonyRole", "muted");
    auto* name = new QLabel(QStringLiteral("Symphony"), title);
    name->setProperty("symphonyRole", "accent");
    auto* phaseLabel = new QLabel(QStringLiteral("Handler"), title);
    phaseLabel->setProperty("symphonyRole", "subtle");
    titleLayout->addWidget(wordmark);
    titleLayout->addWidget(name);
    titleLayout->addStretch(1);
    titleLayout->addWidget(phaseLabel);
    root->addWidget(title);

    if (!boot_.errors.isEmpty()) {
      auto* banner = new QFrame(this);
      banner->setObjectName(QStringLiteral("banner"));
      auto* bannerLayout = new QVBoxLayout(banner);
      bannerLayout->setContentsMargins(16, 8, 16, 8);
      auto* heading = new QLabel(QStringLiteral("Config check failed"), banner);
      heading->setProperty("symphonyRole", "danger");
      bannerLayout->addWidget(heading);
      for (const QString& error : boot_.errors) {
        auto* line = new QLabel(error, banner);
        line->setWordWrap(true);
        line->setProperty("symphonyRole", "muted");
        bannerLayout->addWidget(line);
      }
      root->addWidget(banner);
    }

    auto* pillBar = new QWidget(this);
    pillBar->setObjectName(QStringLiteral("pillBar"));
    pillBar->setFixedHeight(48);
    auto* pills = new QHBoxLayout(pillBar);
    pills->setContentsMargins(12, 8, 12, 8);
    pills->setSpacing(6);
    auto* group = new QButtonGroup(this);
    group->setExclusive(true);
    for (const QJsonValue& value : boot_.modes.value(QStringLiteral("modes")).toArray()) {
      const QJsonObject mode = value.toObject();
      const QString id = mode.value(QStringLiteral("id")).toString();
      auto* pill = new QPushButton(mode.value(QStringLiteral("name")).toString(), pillBar);
      pill->setProperty("symphonyRole", "pill");
      pill->setCheckable(true);
      pill->setCursor(Qt::PointingHandCursor);
      pill->setChecked(id == activeId_);
      group->addButton(pill);
      connect(pill, &QPushButton::clicked, this, [this, id](bool) { showMode(id); });
      pills->addWidget(pill);
    }
    pills->addStretch(1);
    auto* slots = new QLabel(pillBar);
    slots->setObjectName(QStringLiteral("slotReadout"));
    slots->setProperty("symphonyRole", "muted");
    pills->addWidget(slots);
    root->addWidget(pillBar);

    auto* splitter = new QSplitter(Qt::Horizontal, this);
    splitter->setChildrenCollapsible(false);

    tree_ = new QTreeWidget(splitter);
    tree_->setHeaderHidden(true);
    tree_->setIndentation(14);
    tree_->setFrameShape(QFrame::NoFrame);
    auto* handlerItem = new QTreeWidgetItem(tree_, {QStringLiteral("Handler")});
    handlerItem->setData(0, Qt::UserRole + 1, QStringLiteral("handler"));
    auto* surfaceItem = new QTreeWidgetItem(tree_, {QStringLiteral("Surface")});
    surfaceItem->setData(0, Qt::UserRole + 1, QStringLiteral("surface"));
    auto* modeRoot = new QTreeWidgetItem(tree_, {QStringLiteral("Modes")});
    for (const QJsonValue& value : boot_.modes.value(QStringLiteral("modes")).toArray()) {
      const QJsonObject mode = value.toObject();
      auto* item = new QTreeWidgetItem(modeRoot, {mode.value(QStringLiteral("name")).toString()});
      item->setData(0, Qt::UserRole, mode.value(QStringLiteral("id")).toString());
      item->setData(0, Qt::UserRole + 1, QStringLiteral("mode"));
    }
    auto* providerRoot = new QTreeWidgetItem(tree_, {QStringLiteral("Providers")});
    for (const QJsonValue& value : boot_.selectors.value(QStringLiteral("providers")).toArray()) {
      const QJsonObject provider = value.toObject();
      auto* item = new QTreeWidgetItem(providerRoot, {provider.value(QStringLiteral("displayName")).toString()});
      item->setData(0, Qt::UserRole, provider.value(QStringLiteral("id")).toString());
      item->setData(0, Qt::UserRole + 1, QStringLiteral("provider"));
    }
    tree_->expandAll();
    connect(tree_, &QTreeWidget::itemClicked, this, [this](QTreeWidgetItem* item, int) {
      if (item == nullptr) {
        return;
      }
      const QString kind = item->data(0, Qt::UserRole + 1).toString();
      const QString id = item->data(0, Qt::UserRole).toString();
      if (kind == QStringLiteral("handler")) {
        centerStack_->setCurrentWidget(handler_);
      } else if (kind == QStringLiteral("surface")) {
        centerStack_->setCurrentIndex(0);
      } else if (kind == QStringLiteral("mode")) {
        showMode(id);
      } else if (kind == QStringLiteral("provider")) {
        showProvider(id);
      }
    });

    centerStack_ = new QStackedWidget(splitter);
    auto* center = new QFrame(centerStack_);
    center->setObjectName(QStringLiteral("paneAlt"));
    auto* centerLayout = new QVBoxLayout(center);
    centerLayout->setContentsMargins(12, 12, 12, 12);
    centerLayout->setSpacing(8);
    auto* centerHead = new QHBoxLayout;
    auto* sheetLabel = new QLabel(QStringLiteral("Generated stylesheet"), center);
    sheetLabel->setProperty("symphonyRole", "muted");
    filter_ = new QLineEdit(center);
    filter_->setPlaceholderText(QStringLiteral("Filter rules"));
    filter_->setClearButtonEnabled(true);
    centerHead->addWidget(sheetLabel);
    centerHead->addStretch(1);
    centerHead->addWidget(filter_, 1);
    centerLayout->addLayout(centerHead);

    auto* chips = new QHBoxLayout;
    chips->setSpacing(6);
    const QStringList chipTokens{QStringLiteral("bg0"),     QStringLiteral("bg2"),   QStringLiteral("bg4"),
                                 QStringLiteral("fg"),      QStringLiteral("accent"), QStringLiteral("accentAlt"),
                                 QStringLiteral("ok"),      QStringLiteral("warn"),  QStringLiteral("danger")};
    for (const QString& token : chipTokens) {
      chips->addWidget(new ColorChip(symphony::ThemeEngine::instance().color(token), center));
    }
    chips->addStretch(1);
    centerLayout->addLayout(chips);

    sheet_ = new QPlainTextEdit(center);
    sheet_->setReadOnly(true);
    sheet_->setLineWrapMode(QPlainTextEdit::NoWrap);
    sheet_->setFont(symphony::ThemeEngine::instance().monoFont(12));
    sheet_->setFrameShape(QFrame::NoFrame);
    fullSheet_ = symphony::ThemeEngine::instance().styleSheet();
    sheet_->setPlainText(fullSheet_);
    centerLayout->addWidget(sheet_, 1);
    connect(filter_, &QLineEdit::textChanged, this, [this](const QString& text) { applyFilter(text); });

    handler_ = new symphony::HandlerDock(centerStack_);
    QString dockError;
    handler_->applyDocuments(boot_.modes, boot_.selectors, &dockError);
    handler_->setModeId(activeId_);
    centerStack_->addWidget(center);
    centerStack_->addWidget(handler_);
    centerStack_->setCurrentWidget(handler_);

    auto* side = new QFrame(splitter);
    side->setObjectName(QStringLiteral("pane"));
    auto* sideLayout = new QVBoxLayout(side);
    sideLayout->setContentsMargins(0, 0, 0, 0);
    sideLayout->setSpacing(0);
    stack_ = new QStackedWidget(side);
    stack_->addWidget(buildModePage());
    stack_->addWidget(buildProviderPage());
    sideLayout->addWidget(stack_);

    splitter->addWidget(tree_);
    splitter->addWidget(centerStack_);
    splitter->addWidget(side);
    splitter->setStretchFactor(0, 0);
    splitter->setStretchFactor(1, 1);
    splitter->setStretchFactor(2, 0);
    splitter->setSizes({220, 640, 320});
    root->addWidget(splitter, 1);

    auto* status = new QWidget(this);
    status->setObjectName(QStringLiteral("statusBar"));
    status->setFixedHeight(28);
    auto* statusLayout = new QHBoxLayout(status);
    statusLayout->setContentsMargins(12, 0, 4, 0);
    statusLabel_ = new QLabel(status);
    statusLabel_->setProperty("symphonyRole", "muted");
    statusLayout->addWidget(statusLabel_);
    statusLayout->addStretch(1);
    statusLayout->addWidget(new QSizeGrip(status));
    root->addWidget(status);

    showMode(activeId_);
    refreshStatus();
  }

 protected:
  void paintEvent(QPaintEvent* event) override {
    QWidget::paintEvent(event);
    QPainter painter(this);
    painter.setRenderHint(QPainter::Antialiasing, false);
    painter.setPen(QPen(symphony::ThemeEngine::instance().color(QStringLiteral("line")), 1));
    painter.setBrush(Qt::NoBrush);
    painter.drawRect(rect().adjusted(0, 0, -1, -1));
  }

 private:
  QWidget* buildModePage() {
    auto* page = new QWidget(stack_);
    auto* layout = new QVBoxLayout(page);
    layout->setContentsMargins(14, 14, 14, 14);
    layout->setSpacing(8);
    modeTitle_ = new QLabel(page);
    modeSubtitle_ = new QLabel(page);
    modeSubtitle_->setProperty("symphonyRole", "muted");
    modeSubtitle_->setWordWrap(true);
    layout->addWidget(modeTitle_);
    layout->addWidget(modeSubtitle_);
    auto* scroll = new QScrollArea(page);
    scroll->setWidgetResizable(true);
    scroll->setFrameShape(QFrame::NoFrame);
    auto* host = new QWidget(scroll);
    exposureLayout_ = new QVBoxLayout(host);
    exposureLayout_->setContentsMargins(0, 0, 0, 0);
    exposureLayout_->setSpacing(4);
    scroll->setWidget(host);
    layout->addWidget(scroll, 1);
    return page;
  }

  QWidget* buildProviderPage() {
    auto* page = new QWidget(stack_);
    auto* layout = new QVBoxLayout(page);
    layout->setContentsMargins(14, 14, 14, 14);
    layout->setSpacing(8);
    providerTitle_ = new QLabel(page);
    providerMeta_ = new QLabel(page);
    providerMeta_->setWordWrap(true);
    providerMeta_->setProperty("symphonyRole", "muted");
    providerBody_ = new QPlainTextEdit(page);
    providerBody_->setReadOnly(true);
    providerBody_->setFont(symphony::ThemeEngine::instance().monoFont(12));
    layout->addWidget(providerTitle_);
    layout->addWidget(providerMeta_);
    layout->addWidget(providerBody_, 1);
    return page;
  }

  void showMode(const QString& id) {
    const QJsonObject mode = modeById(boot_.modes, id);
    if (mode.isEmpty()) {
      return;
    }
    activeId_ = id;
    stack_->setCurrentIndex(0);
    modeTitle_->setText(mode.value(QStringLiteral("name")).toString());
    modeSubtitle_->setText(mode.value(QStringLiteral("subtitle")).toString());
    const auto buttons = findChildren<QPushButton*>();
    for (QPushButton* button : buttons) {
      if (button->property("symphonyRole").toString() == QStringLiteral("pill")) {
        button->setChecked(button->text() == mode.value(QStringLiteral("name")).toString());
      }
    }
    while (QLayoutItem* item = exposureLayout_->takeAt(0)) {
      if (QWidget* widget = item->widget()) {
        widget->deleteLater();
      }
      delete item;
    }
    const QJsonObject ui = mode.value(QStringLiteral("ui")).toObject();
    addExposureRow(QStringLiteral("Project tree"), ui.value(QStringLiteral("projectTree")).toString());
    const int slots = ui.value(QStringLiteral("aiPanelSlots")).toInt();
    addExposureRow(QStringLiteral("AI panels"), slots < 0 ? QStringLiteral("unlimited") : QString::number(slots));
    for (const QString& key : ui_keys::kBool) {
      addExposureRow(key, onOff(ui.value(key).toBool()));
    }
    const QJsonObject ai = mode.value(QStringLiteral("ai")).toObject();
    addExposureRow(QStringLiteral("Verbosity"), ai.value(QStringLiteral("verbosity")).toString());
    addExposureRow(QStringLiteral("Depth"), ai.value(QStringLiteral("explanationDepth")).toString());
    addExposureRow(QStringLiteral("Comments"), ai.value(QStringLiteral("commentDensity")).toString());
    addExposureRow(QStringLiteral("Architecture"), ai.value(QStringLiteral("architecturalDepth")).toString());
    addExposureRow(QStringLiteral("Output"), ai.value(QStringLiteral("outputShape")).toString());
    const QJsonObject tuning = mode.value(QStringLiteral("tuning")).toObject();
    addExposureRow(QStringLiteral("Temperature"),
                   QString::number(tuning.value(QStringLiteral("temperature")).toDouble(), 'f', 2));
    addExposureRow(QStringLiteral("Tandem rounds"),
                   QString::number(tuning.value(QStringLiteral("tandemRoundLimit")).toInt()));
    auto* preamble = new QLabel(ai.value(QStringLiteral("systemPreamble")).toString(),
                                exposureLayout_->parentWidget());
    preamble->setWordWrap(true);
    markRole(preamble, "muted");
    exposureLayout_->addWidget(preamble);
    exposureLayout_->addStretch(1);
    if (QLabel* readout = findChild<QLabel*>(QStringLiteral("slotReadout"))) {
      readout->setText(slots < 0 ? QStringLiteral("AI panels unlimited")
                                 : QStringLiteral("AI panels %1").arg(slots));
    }
    if (handler_ != nullptr && handler_->engine() != nullptr) {
      const symphony::OrchestratorState running = handler_->engine()->state();
      if (running == symphony::OrchestratorState::Idle || running == symphony::OrchestratorState::Complete ||
          running == symphony::OrchestratorState::Failed || running == symphony::OrchestratorState::Cancelled) {
        handler_->setModeId(id);
      }
    }
    refreshStatus();
  }

  void showProvider(const QString& id) {
    for (const QJsonValue& value : boot_.selectors.value(QStringLiteral("providers")).toArray()) {
      const QJsonObject provider = value.toObject();
      if (provider.value(QStringLiteral("id")).toString() != id) {
        continue;
      }
      stack_->setCurrentIndex(1);
      providerTitle_->setText(provider.value(QStringLiteral("displayName")).toString());
      providerMeta_->setText(provider.value(QStringLiteral("vendor")).toString() + QStringLiteral("  ·  ") +
                             provider.value(QStringLiteral("startUrl")).toString() + QStringLiteral("\nprofile ") +
                             provider.value(QStringLiteral("profileName")).toString());
      QStringList lines;
      const QStringList groups{QStringLiteral("input"), QStringLiteral("submit"), QStringLiteral("stop"),
                               QStringLiteral("assistantMessages"), QStringLiteral("codeBlocks"),
                               QStringLiteral("ready"), QStringLiteral("streaming")};
      for (const QString& group : groups) {
        lines.push_back(group);
        for (const QJsonValue& selector : provider.value(group).toObject().value(QStringLiteral("selectors")).toArray()) {
          lines.push_back(QStringLiteral("  ") + selector.toString());
        }
        lines.push_back(QString());
      }
      providerBody_->setPlainText(lines.join(QLatin1Char('\n')));
      break;
    }
  }

  void addExposureRow(const QString& key, const QString& value) {
    QWidget* host = exposureLayout_->parentWidget();
    auto* row = new QWidget(host);
    auto* layout = new QHBoxLayout(row);
    layout->setContentsMargins(0, 1, 0, 1);
    layout->setSpacing(12);
    auto* name = new QLabel(key, row);
    markRole(name, "subtle");
    auto* detail = new QLabel(value, row);
    const bool quiet = value == QStringLiteral("off") || value == QStringLiteral("hidden");
    markRole(detail, quiet ? "subtle" : "accent");
    layout->addWidget(name);
    layout->addStretch(1);
    layout->addWidget(detail);
    exposureLayout_->addWidget(row);
  }

  void applyFilter(const QString& text) {
    if (text.trimmed().isEmpty()) {
      sheet_->setPlainText(fullSheet_);
      return;
    }
    QStringList kept;
    const QStringList lines = fullSheet_.split(QLatin1Char('\n'));
    for (const QString& line : lines) {
      if (line.contains(text, Qt::CaseInsensitive)) {
        kept.push_back(line);
      }
    }
    sheet_->setPlainText(kept.join(QLatin1Char('\n')));
  }

  void refreshStatus() {
    const int providers = boot_.selectors.value(QStringLiteral("providers")).toArray().size();
    const int tokens = symphony::ThemeEngine::instance().tokenNames().size();
    statusLabel_->setText(QStringLiteral("v%1   %2   %3 tokens   %4 providers   %5")
                              .arg(QStringLiteral(SYMPHONY_VERSION), activeId_)
                              .arg(tokens)
                              .arg(providers)
                              .arg(boot_.errors.isEmpty() ? QStringLiteral("config ok")
                                                         : QStringLiteral("config invalid")));
  }

  BootBundle boot_;
  QString activeId_;
  QString fullSheet_;
  QTreeWidget* tree_ = nullptr;
  QLineEdit* filter_ = nullptr;
  QPlainTextEdit* sheet_ = nullptr;
  QStackedWidget* stack_ = nullptr;
  QStackedWidget* centerStack_ = nullptr;
  symphony::HandlerDock* handler_ = nullptr;
  QLabel* modeTitle_ = nullptr;
  QLabel* modeSubtitle_ = nullptr;
  QVBoxLayout* exposureLayout_ = nullptr;
  QLabel* providerTitle_ = nullptr;
  QLabel* providerMeta_ = nullptr;
  QPlainTextEdit* providerBody_ = nullptr;
  QLabel* statusLabel_ = nullptr;
};

}  // namespace

int main(int argc, char* argv[]) {
  bool verifyOnly = false;
  for (int i = 1; i < argc; ++i) {
    if (qstrcmp(argv[i], "--verify-config") == 0) {
      verifyOnly = true;
    }
  }
  if (verifyOnly) {
    qputenv("QT_QPA_PLATFORM", QByteArrayLiteral("offscreen"));
  }
  QGuiApplication::setHighDpiScaleFactorRoundingPolicy(Qt::HighDpiScaleFactorRoundingPolicy::PassThrough);

  QApplication application(argc, argv);
  QApplication::setApplicationName(QStringLiteral("devnull-symphony"));
  QApplication::setApplicationDisplayName(QStringLiteral(SYMPHONY_APP_NAME));
  QApplication::setApplicationVersion(QStringLiteral(SYMPHONY_VERSION));
  QApplication::setOrganizationName(QStringLiteral("DevNull"));

  QCommandLineParser parser;
  parser.setApplicationDescription(QStringLiteral("/dev/null: Symphony boot console"));
  parser.addHelpOption();
  parser.addVersionOption();
  parser.addOption(QCommandLineOption(
      QStringList{QStringLiteral("config")},
      QStringLiteral("Directory that holds workspace_modes.json and ai_selectors.json."),
      QStringLiteral("dir")));
  parser.addOption(QCommandLineOption(QStringLiteral("verify-config"),
                                      QStringLiteral("Validate configs and the theme, then exit.")));
  parser.process(application);

  symphony::ThemeEngine::instance().install(application);
  const BootBundle boot = loadBoot(parser.value(QStringLiteral("config")));

  if (parser.isSet(QStringLiteral("verify-config"))) {
    QTextStream out(stdout);
    QTextStream err(stderr);
    if (!boot.errors.isEmpty()) {
      for (const QString& error : boot.errors) {
        err << error << '\n';
      }
      err << "symphony-verify: failed\n";
      return 1;
    }
    const QString sheet = symphony::ThemeEngine::instance().styleSheet();
    if (!sheet.contains(QStringLiteral("QPushButton")) || !sheet.contains(QStringLiteral("QScrollBar"))) {
      err << "stylesheet is missing core widget rules\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!symphony::ThemeEngine::instance().color(QStringLiteral("accent")).isValid()) {
      err << "accent token is invalid\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::DomBridge bridge;
    QString bridgeError;
    if (!bridge.loadDocument(boot.selectors, &bridgeError)) {
      err << bridgeError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    const QString injection = bridge.injectionScript(QStringLiteral("chatgpt"), QStringLiteral("ping"));
    const QStringList needles{QStringLiteral("MutationObserver"), QStringLiteral("ClipboardEvent"),
                              QStringLiteral("HTMLTextAreaElement"), QStringLiteral("InputEvent"),
                              QStringLiteral("execCommand"),        QStringLiteral("insertText"),
                              QStringLiteral("textarea#prompt-textarea")};
    for (const QString& needle : needles) {
      if (!injection.contains(needle)) {
        err << "bridge script missing " << needle << '\n';
        err << "symphony-verify: failed\n";
        return 1;
      }
    }
    {
      const symphony::ScanReport blank =
          symphony::InterfaceScanner::scanHtml(QString(), QStringLiteral("Northwind"));
      const symphony::ScanReport unnamed =
          symphony::InterfaceScanner::scanHtml(symphony::InterfaceScanner::northwindHtml(), QStringLiteral("  "));
      if (blank.ok || blank.error != QStringLiteral("Paste the page or pick a capture.") || unnamed.ok ||
          unnamed.error != QStringLiteral("Name the AI first.")) {
        err << "scanner rejected the wrong empty page\n";
        err << "symphony-verify: failed\n";
        return 1;
      }
      const symphony::ScanReport north =
          symphony::InterfaceScanner::scanHtml(symphony::InterfaceScanner::northwindHtml(), QStringLiteral("Northwind"));
      if (!north.ok) {
        err << north.error << '\n';
        err << "symphony-verify: failed\n";
        return 1;
      }
      QString northSelectors;
      for (const symphony::ScanHit& hit : north.hits) {
        northSelectors += hit.selector + QLatin1Char('\n');
      }
      const QStringList northNeedles{QStringLiteral("textarea#nw-box"), QStringLiteral("button[data-action='nw-send']"),
                                    QStringLiteral("button[data-action='nw-stop']"),
                                    QStringLiteral("li[data-speaker='assistant']"),
                                    QStringLiteral("li[data-speaker='assistant'] pre code")};
      for (const QString& needle : northNeedles) {
        if (!northSelectors.contains(needle)) {
          err << "northwind scan missing " << needle << '\n';
          err << northSelectors << '\n';
          err << "symphony-verify: failed\n";
          return 1;
        }
      }
      if (!bridge.upsertProvider(north.provider, &bridgeError)) {
        err << bridgeError << '\n';
        err << "symphony-verify: failed\n";
        return 1;
      }
      const QString scanned = bridge.injectionScript(QStringLiteral("northwind"), QStringLiteral("ping"));
      if (!scanned.contains(QStringLiteral("textarea#nw-box")) || !scanned.contains(QStringLiteral("nw-send"))) {
        err << "scanned provider was not installed on the bridge\n";
        err << "symphony-verify: failed\n";
        return 1;
      }
      const symphony::ScanReport ledger =
          symphony::InterfaceScanner::scanHtml(symphony::InterfaceScanner::ledgerHtml(), QStringLiteral("Ledger"));
      if (!ledger.ok) {
        err << ledger.error << '\n';
        err << "symphony-verify: failed\n";
        return 1;
      }
      QString ledgerSelectors;
      for (const symphony::ScanHit& hit : ledger.hits) {
        ledgerSelectors += hit.selector + QLatin1Char('\n');
      }
      const QStringList ledgerNeedles{QStringLiteral("div[aria-label='Message Ledger']"),
                                     QStringLiteral("button[aria-label='Send message']"),
                                     QStringLiteral("button[aria-label='Stop response']"),
                                     QStringLiteral("article[data-role='assistant']")};
      for (const QString& needle : ledgerNeedles) {
        if (!ledgerSelectors.contains(needle)) {
          err << "ledger scan missing " << needle << '\n';
          err << ledgerSelectors << '\n';
          err << "symphony-verify: failed\n";
          return 1;
        }
      }
      symphony::HandlerDock scanDock;
      if (!scanDock.applyDocuments(boot.modes, boot.selectors, &bridgeError) ||
          !scanDock.addScannedInterface(QStringLiteral("Northwind"), symphony::InterfaceScanner::northwindHtml(),
                                        &bridgeError) ||
          !scanDock.providerIds().contains(QStringLiteral("northwind")) ||
          !scanDock.lastScanSummary().contains(QStringLiteral("textarea#nw-box"))) {
        err << "handler did not seat the scanned page\n";
        if (!bridgeError.isEmpty()) {
          err << bridgeError << '\n';
        }
        err << "symphony-verify: failed\n";
        return 1;
      }
      if (scanDock.addScannedInterface(QStringLiteral("ChatGPT"), symphony::InterfaceScanner::northwindHtml(),
                                       &bridgeError)) {
        err << "scanner accepted a built-in seat name\n";
        err << "symphony-verify: failed\n";
        return 1;
      }
      const QString fixedClamp = QStringLiteral(
          "int clamp_value(int value, int low, int high) {\n"
          "  if (low > high) {\n"
          "    int hold = low;\n"
          "    low = high;\n"
          "    high = hold;\n"
          "  }\n"
          "  if (value < low) return low;\n"
          "  if (value > high) return high;\n"
          "  return value;\n"
          "}\n");
      const symphony::GuestReport guestOk =
          symphony::runGuest(QStringLiteral("linux"), QStringLiteral("landed.cpp"), fixedClamp);
      if (guestOk.verdict != QStringLiteral("passed") || guestOk.failed != 0 || guestOk.passed < 4) {
        err << "guest did not pass the fixed clamp image\n";
        err << "symphony-verify: failed\n";
        return 1;
      }
      const QString brokenClamp = QStringLiteral(
          "int clamp_value(int value, int low, int high) {\n"
          "  if (value < high) return high;\n"
          "  if (value > low) return low;\n"
          "  return value;\n"
          "}\n");
      const symphony::GuestReport guestBad =
          symphony::runGuest(QStringLiteral("deck"), QStringLiteral("landed.cpp"), brokenClamp);
      if (guestBad.verdict != QStringLiteral("failed") || guestBad.failed == 0) {
        err << "guest accepted a broken clamp image\n";
        err << "symphony-verify: failed\n";
        return 1;
      }
      const symphony::GuestReport guestScript =
          symphony::runGuest(QStringLiteral("harbor"), QStringLiteral("CMakeLists.txt"),
                             QStringLiteral("cmake_minimum_required(VERSION 3.16)\n"));
      if (guestScript.verdict != QStringLiteral("no-entry") ||
          symphony::invokeGuest(fixedClamp, QStringLiteral("clamp_value 15 0 10")) != QStringLiteral("10")) {
        err << "guest environment mismatch\n";
        err << "symphony-verify: failed\n";
        return 1;
      }
    }

    symphony::OrchestratorEngine probe;
    QString orchError;
    if (!probe.loadModes(boot.modes, &orchError) || !probe.setActiveMode(QStringLiteral("beginner"), &orchError)) {
      err << orchError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (probe.setPanelIds({QStringLiteral("chatgpt"), QStringLiteral("claude"), QStringLiteral("gemini")}, &orchError)) {
      err << "beginner mode accepted 3 panels\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (probe.setRoundCount(4, &orchError)) {
      err << "beginner mode accepted 4 rounds\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!probe.setActiveMode(QStringLiteral("developer"), &orchError) || !probe.setRoundCount(9, &orchError) ||
        probe.setRoundCount(13, &orchError)) {
      err << "developer round cap mismatch\n";
      if (!orchError.isEmpty()) {
        err << orchError << '\n';
      }
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!probe.setActiveMode(QStringLiteral("advanced"), &orchError) ||
        !probe.setPanelIds({QStringLiteral("chatgpt"), QStringLiteral("claude")}, &orchError) ||
        !probe.setRoundCount(1, &orchError)) {
      err << orchError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    probe.setTask(QStringLiteral("Write a C++ function that clamps an int to a closed range."));

    struct GateTransport : symphony::PanelTransport {
      symphony::OrchestratorEngine* engine = nullptr;
      bool hold = true;
      int token = 0;
      void cancel(const QString&) override { ++token; }
      void submit(const QString& providerId, const QString&) override {
        if (hold || engine == nullptr) {
          return;
        }
        const int mine = ++token;
        const symphony::OrchestratorSnapshot snap = engine->snapshot();
        QString prior;
        for (int i = snap.turns.size() - 1; i >= 0; --i) {
          if (!snap.turns.at(i).fromOperator && !snap.turns.at(i).code.isEmpty()) {
            prior = snap.turns.at(i).code;
            break;
          }
        }
        const QString role = symphony::OrchestratorEngine::roleName(symphony::OrchestratorEngine::roleForSeat(
            snap.seat, snap.panelCount, snap.round, snap.rounds));
        const symphony::BenchDraft draft =
            symphony::composeBench(role, snap.round, snap.task, snap.pendingOverride, prior);
        const QString reply = draft.prose + QStringLiteral("\n```cpp\n") + draft.code + QStringLiteral("```\n");
        QTimer::singleShot(0, engine, [this, mine, providerId, reply, draft] {
          if (mine != token || engine == nullptr) {
            return;
          }
          engine->ingestReply(providerId, reply, draft.code, draft.language);
        });
      }
    } gate;
    gate.engine = &probe;
    probe.setTransport(&gate);
    probe.start();
    QCoreApplication::processEvents();
    if (probe.state() != symphony::OrchestratorState::AwaitingReply) {
      err << "orchestrator did not arm\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    probe.pause();
    if (probe.state() != symphony::OrchestratorState::Paused ||
        !probe.inject(QStringLiteral("use a template and noexcept"), &orchError)) {
      err << "pause/inject failed";
      if (!orchError.isEmpty()) {
        err << ": " << orchError;
      }
      err << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    gate.hold = false;
    probe.resume();
    QEventLoop loop;
    QTimer cap;
    cap.setSingleShot(true);
    QObject::connect(&cap, &QTimer::timeout, &loop, &QEventLoop::quit);
    QObject::connect(&probe, &symphony::OrchestratorEngine::stateChanged, &loop, [&](int state) {
      if (state == static_cast<int>(symphony::OrchestratorState::Complete) ||
          state == static_cast<int>(symphony::OrchestratorState::Failed) ||
          state == static_cast<int>(symphony::OrchestratorState::Cancelled)) {
        loop.quit();
      }
    });
    cap.start(3000);
    loop.exec();
    const symphony::OrchestratorSnapshot pausedRun = probe.snapshot();
    if (probe.state() != symphony::OrchestratorState::Complete || !pausedRun.finalCode.contains(QStringLiteral("template")) ||
        !pausedRun.finalCode.contains(QStringLiteral("noexcept"))) {
      err << "injected override did not reach the editor\n";
      err << pausedRun.finalCode << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }

    symphony::HandlerDock dock;
    if (!dock.applyDocuments(boot.modes, boot.selectors, &orchError) || !dock.setModeId(QStringLiteral("advanced"))) {
      err << "handler dock rejected documents\n";
      if (!orchError.isEmpty()) {
        err << orchError << '\n';
      }
      err << "symphony-verify: failed\n";
      return 1;
    }
    dock.setBenchDelayMs(0);
    if (!dock.engine()->setPanelIds(
            {QStringLiteral("chatgpt"), QStringLiteral("claude"), QStringLiteral("gemini")}, &orchError) ||
        !dock.engine()->setRoundCount(2, &orchError)) {
      err << orchError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    dock.engine()->setTask(QStringLiteral("Write a C++ function that clamps an int to a closed range."));
    QEventLoop dockLoop;
    QTimer dockCap;
    dockCap.setSingleShot(true);
    QObject::connect(&dockCap, &QTimer::timeout, &dockLoop, &QEventLoop::quit);
    QObject::connect(dock.engine(), &symphony::OrchestratorEngine::stateChanged, &dockLoop, [&](int state) {
      if (state == static_cast<int>(symphony::OrchestratorState::Complete) ||
          state == static_cast<int>(symphony::OrchestratorState::Failed) ||
          state == static_cast<int>(symphony::OrchestratorState::Cancelled)) {
        dockLoop.quit();
      }
    });
    dock.engine()->start();
    dockCap.start(3000);
    dockLoop.exec();
    if (dock.engine()->state() != symphony::OrchestratorState::Complete ||
        !dock.editorText().contains(QStringLiteral("if (value < low) return low;")) ||
        !dock.engine()->snapshot().converged || dock.engine()->snapshot().turns.size() != 3) {
      err << "handler dock did not converge the 3-seat debate\n";
      err << "turns: " << dock.engine()->snapshot().turns.size() << '\n';
      err << dock.editorText() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }

    const QByteArray samplePayload = QByteArrayLiteral("{\"ok\":true}");
    QByteArray framed = symphony::FrameCodec::encode(samplePayload);
    QByteArray carry = framed;
    QByteArray taken;
    QString frameError;
    if (symphony::FrameCodec::takeFrame(&carry, &taken, &frameError) != symphony::FrameStatus::Ok ||
        taken != samplePayload || !carry.isEmpty()) {
      err << "frame codec failed to round-trip\n";
      if (!frameError.isEmpty()) {
        err << frameError << '\n';
      }
      err << "symphony-verify: failed\n";
      return 1;
    }
    QByteArray partial = framed.left(framed.size() - 1);
    if (symphony::FrameCodec::takeFrame(&partial, &taken, &frameError) != symphony::FrameStatus::NeedMore) {
      err << "frame codec consumed a partial frame\n";
      err << "symphony-verify: failed\n";
      return 1;
    }

    symphony::LspClient lsp;
    qint64 lspId = 0;
    const QByteArray lspFrame =
        lsp.previewRequest(QStringLiteral("initialize"),
                           QJsonObject{{QStringLiteral("rootUri"), QStringLiteral("file:///src")}}, &lspId);
    QByteArray lspCarry = lspFrame;
    QByteArray lspPayload;
    if (symphony::FrameCodec::takeFrame(&lspCarry, &lspPayload, &frameError) != symphony::FrameStatus::Ok) {
      err << "lsp frame failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    const QJsonObject lspMessage = QJsonDocument::fromJson(lspPayload).object();
    if (lspMessage.value(QStringLiteral("method")).toString() != QStringLiteral("initialize") ||
        !lspMessage.value(QStringLiteral("id")).isDouble() || lsp.methodFor(lspId) != QStringLiteral("initialize")) {
      err << "lsp initialize request is malformed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    const qint64 initId = lsp.initialize(QStringLiteral("file:///workspace"));
    if (initId <= lspId || !lsp.methodFor(initId).isEmpty() && lsp.methodFor(initId) != QStringLiteral("initialize")) {
      err << "lsp initialize helper did not queue\n";
      err << "symphony-verify: failed\n";
      return 1;
    }

    symphony::DapClient dap;
    int dapSeq = 0;
    const QByteArray dapFrame = dap.previewRequest(
        QStringLiteral("setBreakpoints"),
        QJsonObject{{QStringLiteral("source"), QJsonObject{{QStringLiteral("path"), QStringLiteral("clamp.cpp")}}}},
        &dapSeq);
    QByteArray dapCarry = dapFrame;
    QByteArray dapPayload;
    if (symphony::FrameCodec::takeFrame(&dapCarry, &dapPayload, &frameError) != symphony::FrameStatus::Ok) {
      err << "dap frame failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    const QJsonObject dapMessage = QJsonDocument::fromJson(dapPayload).object();
    if (dapMessage.value(QStringLiteral("type")).toString() != QStringLiteral("request") ||
        dapMessage.value(QStringLiteral("command")).toString() != QStringLiteral("setBreakpoints") ||
        dapMessage.value(QStringLiteral("seq")).toInt() != dapSeq) {
      err << "dap setBreakpoints request is malformed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (dap.initialize(QStringLiteral("symphony")) <= dapSeq) {
      err << "dap initialize did not advance seq\n";
      err << "symphony-verify: failed\n";
      return 1;
    }

    symphony::CodeEditor editor;
    editor.setLanguage(QStringLiteral("cpp"));
    editor.setPlainText(QStringLiteral("int clamp_value(int value) {\n  if (value < low) return low;\n}\n"));
    if (editor.blockCount() < 3 || editor.lineNumberAreaWidth() < 8 || editor.language() != QStringLiteral("cpp")) {
      err << "code editor gutter or language failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }

    symphony::EditorTabs tabs;
    tabs.landCode(QStringLiteral("template <typename T>\nT clamp_value(T value) noexcept {\n  if (value < low) return low;\n}\n"),
                  QStringLiteral("cpp"));
    if (tabs.count() != 1 || !tabs.currentText().contains(QStringLiteral("noexcept")) ||
        !tabs.currentText().contains(QStringLiteral("template"))) {
      err << "editor tabs did not land the block\n";
      err << "symphony-verify: failed\n";
      return 1;
    }

    symphony::ConsoleDock console;
    console.execute(QStringLiteral("echo phase-4"));
    console.execute(QStringLiteral("help"));
    if (!console.transcript().contains(QStringLiteral("phase-4")) ||
        !console.transcript().contains(QStringLiteral("echo"))) {
      err << "console did not execute\n";
      err << "symphony-verify: failed\n";
      return 1;
    }

    QTemporaryDir temp;
    if (!temp.isValid()) {
      err << "temp project dir failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    QFile sample(QDir(temp.path()).filePath(QStringLiteral("clamp.cpp")));
    if (!sample.open(QIODevice::WriteOnly)) {
      err << "temp file failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    sample.write("int x;\n");
    sample.close();
    symphony::ProjectTree tree;
    tree.setRoot(temp.path());
    tree.setPresentation(symphony::ProjectPresentation::Full);
    if (!tree.relativePaths().contains(QStringLiteral("clamp.cpp"))) {
      err << "project tree missed clamp.cpp\n";
      err << "symphony-verify: failed\n";
      return 1;
    }

    symphony::BuildRunner runner;
    runner.setProjectRoot(temp.path());
    runner.setFlagsAllowed(false);
    QString buildError;
    if (runner.start({QStringLiteral("-DFOO=ON")}, &buildError) ||
        !buildError.contains(QStringLiteral("compiler flags"))) {
      err << "build runner accepted flags while locked\n";
      err << buildError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    runner.setFlagsAllowed(true);
    const symphony::BuildPlan plan = runner.plan({QStringLiteral("-DFOO=ON")});
    if (!plan.configureArgs.contains(QStringLiteral("-G")) || !plan.configureArgs.contains(QStringLiteral("Ninja")) ||
        !plan.configureArgs.contains(QStringLiteral("-DFOO=ON")) || !plan.buildArgs.contains(QStringLiteral("--build")) ||
        !plan.cleanArgs.contains(QStringLiteral("clean"))) {
      err << "build plan is incomplete\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::BuildDiagnostic diagnostic;
    const QString sample =
        QStringLiteral("src/window/MainWindow.cpp:48:12: error: 'BuildRunner' was not declared in this scope");
    if (!symphony::BuildRunner::parseDiagnostic(sample, &diagnostic) || diagnostic.line != 48 || diagnostic.column != 12 ||
        diagnostic.severity != symphony::DiagnosticSeverity::Error) {
      err << "gcc diagnostic parse failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    const QString msvc = QStringLiteral(
        "src\\editor\\CodeEditor.cpp(17,5): warning C4189: 'x': local variable is initialized but not referenced");
    if (!symphony::BuildRunner::parseDiagnostic(msvc, &diagnostic) || diagnostic.line != 17 || diagnostic.column != 5 ||
        diagnostic.severity != symphony::DiagnosticSeverity::Warning) {
      err << "msvc diagnostic parse failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    runner.replay({QStringLiteral("-- Build files have been written to: build"), sample,
                   QStringLiteral("ninja: build stopped: subcommand failed.")});
    if (runner.state() != symphony::BuildState::Failed || runner.diagnostics().size() != 1 ||
        runner.diagnostics().first().message != QStringLiteral("'BuildRunner' was not declared in this scope")) {
      err << "build replay did not fail on the diagnostic\n";
      err << "symphony-verify: failed\n";
      return 1;
    }

    const QByteArray abc("abc");
    const QString abcHex = QStringLiteral("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
    if (symphony::Sha256::hex(symphony::Sha256::hash(QByteArray())) !=
            QStringLiteral("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855") ||
        symphony::Sha256::hex(symphony::Sha256::hash(abc)) != abcHex) {
      err << "sha256 test vector failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::Sha256 incremental;
    incremental.update(QByteArray("ab"));
    incremental.update(QByteArray("c"));
    if (symphony::Sha256::hex(incremental.digest()) != abcHex) {
      err << "sha256 incremental failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (symphony::Sha256::hex(symphony::Sha256::hash(QByteArray(1000000, 'a'))) !=
        QStringLiteral("cdc76e5c9914fb9281a1c7e284d73e67f1809a48a497200e046d39ccc7112cd0")) {
      err << "sha256 length encoding failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::ArtifactSigner signer;
    signer.setAllowed(false);
    QString signError;
    if (signer.sign(QStringLiteral("text"), abc, QStringLiteral("text"), &signError) ||
        !signError.contains(QStringLiteral("signing is off"))) {
      err << "signer accepted a locked mode\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    signer.setAllowed(true);
    if (!signer.sign(QStringLiteral("text"), abc, QStringLiteral("text"), &signError) ||
        !signer.verify(signer.payload()).contains(abcHex) ||
        !signer.verify(QByteArray("abd")).contains(QStringLiteral("signature mismatch"))) {
      err << "signer verify failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }

    QTemporaryDir stage;
    if (!stage.isValid()) {
      err << "self stage dir failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::SelfUpdater updater;
    updater.setAllowed(false);
    QString selfError;
    if (updater.start(&selfError) || !selfError.contains(QStringLiteral("self compiler is off"))) {
      err << "self compiler accepted a locked mode\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    updater.setProjectRoot(stage.path());
    updater.setAllowed(true);
    const symphony::SelfPlan selfPlan = updater.plan();
    if (!selfPlan.configureArgs.contains(QStringLiteral("-DSYMPHONY_SELF_BUILD=ON")) ||
        !selfPlan.stageDir.contains(QStringLiteral("build/self")) ||
        !selfPlan.buildArgs.contains(QStringLiteral("devnull-symphony"))) {
      err << "self plan is incomplete\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    const QByteArray payload("new-binary");
    const QString install = QDir(stage.path()).filePath(QStringLiteral("bin/devnull-symphony"));
    QDir().mkpath(QFileInfo(install).absolutePath());
    QFile currentFile(install);
    if (!currentFile.open(QIODevice::WriteOnly)) {
      err << "self install target failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    currentFile.write("old");
    currentFile.close();
    updater.setInstallTarget(install);
    if (!updater.stagePayload(payload, &selfError) || updater.state() != symphony::SelfState::Staged) {
      err << "self stage failed\n";
      err << selfError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    const QString sealed = updater.digest();
    QFile tamper(updater.stagedBinaryPath());
    if (!tamper.open(QIODevice::WriteOnly | QIODevice::Truncate)) {
      err << "self tamper failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    tamper.write("tampered");
    tamper.close();
    if (updater.apply(&selfError) || !selfError.contains(QStringLiteral("signature mismatch"))) {
      err << "self apply accepted a tampered binary\n";
      err << selfError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!updater.stagePayload(payload, &selfError) || updater.digest() != sealed || !updater.apply(&selfError)) {
      err << "self apply failed\n";
      err << selfError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    QFile installed(install);
    if (!installed.open(QIODevice::ReadOnly) || installed.readAll() != payload ||
        !QFile::exists(install + QStringLiteral(".prev"))) {
      err << "self install did not swap the binary\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!updater.stagePayload(payload, &selfError)) {
      err << "self restage failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    updater.setApplyGate(3, true);
    if (updater.apply(&selfError) || !selfError.contains(QStringLiteral("problems block apply"))) {
      err << "self apply ignored the problem gate\n";
      err << selfError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    updater.setApplyGate(0, false);
    if (updater.apply(&selfError) || !selfError.contains(QStringLiteral("json invalid"))) {
      err << "self apply ignored the json gate\n";
      err << selfError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    updater.setApplyGate(0, true);
    const QByteArray lkg("int main(){ return 0; }\n");
    updater.snapshotLkg(QStringLiteral("scratch.cpp"), lkg);
    QByteArray restored;
    if (!updater.rollback(&restored, &selfError) || restored != lkg || updater.lkgDigest().size() != 64) {
      err << "self rollback missed the lkg snapshot\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::SelfUpdater emptyGate;
    if (emptyGate.rollback(nullptr, &selfError) || !selfError.contains(QStringLiteral("no lkg snapshot"))) {
      err << "self rollback invented a snapshot\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    const QString acceptedClamp = QStringLiteral(
        "int clamp_value(int value, int low, int high) {\n"
        "  if (value < low) return low;\n"
        "  if (value > high) return high;\n"
        "  return value;\n"
        "}\n");
    const symphony::BenchDraft converged =
        symphony::composeBench(QStringLiteral("referee"), 2, QStringLiteral("clamp a value"), QString(), acceptedClamp);
    const QString sampleDiff = symphony::unifiedDiff(QStringLiteral("int a;\n"), QStringLiteral("int b;\n"), QStringLiteral("buffer"));
    if (!converged.prose.startsWith(QStringLiteral("[CONVERGED]")) || !converged.prose.contains(QStringLiteral("--- a/")) ||
        !sampleDiff.contains(QStringLiteral("-int a;")) || !sampleDiff.contains(QStringLiteral("+int b;"))) {
      err << "referee diff did not converge\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (symphony::InterfaceScanner::matchConfidence(QStringLiteral("#id"), 1) != QStringLiteral("EXACT") ||
        symphony::InterfaceScanner::matchConfidence(QStringLiteral("button.send"), 4) != QStringLiteral("HEURISTIC") ||
        symphony::InterfaceScanner::matchConfidence(QString(), 0) != QStringLiteral("MISSING")) {
      err << "selector confidence mismatch\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::SimDock trialDock;
    trialDock.setProgram(QStringLiteral("CMakeLists.txt"), QStringLiteral("project(symphony)\n"));
    const QString trialImage = QStringLiteral(
        "int clamp_value(int value, int low, int high) {\n"
        "  if (low > high) {\n"
        "    int hold = low;\n"
        "    low = high;\n"
        "    high = hold;\n"
        "  }\n"
        "  if (value < low) return low;\n"
        "  if (value > high) return high;\n"
        "  return value;\n"
        "}\n");
    trialDock.preview(QStringLiteral("clamp.cpp"), trialImage);
    if (!trialDock.previewing() || trialDock.verdict() != QStringLiteral("passed") ||
        !trialDock.transcript().contains(QStringLiteral("trial"))) {
      err << "guest trial did not run the patch\n";
      err << trialDock.verdict() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    trialDock.clearPreview();
    if (trialDock.previewing() || trialDock.verdict() != QStringLiteral("no-entry")) {
      err << "guest trial did not return to the editor\n";
      err << trialDock.verdict() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }

    symphony::MainWindow window(boot.modes, boot.selectors, boot.errors, temp.path());
    window.resize(1280, 800);
    window.show();
    QCoreApplication::processEvents();
    if (window.editors() == nullptr || window.editors()->count() < 1 || window.projectTree()->root().isEmpty()) {
      err << "main window did not open an editor\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    window.consoleDock()->execute(QStringLiteral("echo from-main"));
    if (!window.consoleDock()->transcript().contains(QStringLiteral("from-main"))) {
      err << "main window console failed\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!window.setActiveMode(QStringLiteral("beginner")) ||
        !window.consoleDock()->execute(QStringLiteral("lsp initialize")).contains(QStringLiteral("lsp is off"))) {
      err << "beginner mode did not gate lsp\n";
      err << window.consoleDock()->transcript() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!window.setActiveMode(QStringLiteral("developer")) ||
        !window.consoleDock()->execute(QStringLiteral("lsp initialize")).contains(QStringLiteral("initialize")) ||
        !window.consoleDock()->execute(QStringLiteral("dap launch")).contains(QStringLiteral("launch"))) {
      err << "developer lsp/dap commands failed\n";
      err << window.consoleDock()->transcript() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    window.editors()->landCode(QStringLiteral("int landed = 1;\n"), QStringLiteral("cpp"));
    if (!window.editors()->currentText().contains(QStringLiteral("int landed"))) {
      err << "main window did not accept landed code\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!window.setActiveMode(QStringLiteral("beginner")) ||
        !window.consoleDock()->execute(QStringLiteral("build -DFOO=ON")).contains(QStringLiteral("compiler flags"))) {
      err << "beginner mode did not gate build flags\n";
      err << window.consoleDock()->transcript() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!window.setActiveMode(QStringLiteral("advanced")) ||
        !window.consoleDock()->execute(QStringLiteral("build break")).contains(QStringLiteral("not declared"))) {
      err << "build break did not report the diagnostic\n";
      err << window.consoleDock()->transcript() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    auto* signButton = window.findChild<QPushButton*>(QStringLiteral("signButton"));
    auto* selfButton = window.findChild<QPushButton*>(QStringLiteral("selfButton"));
    if (signButton == nullptr || selfButton == nullptr) {
      err << "sign or self button is missing\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!window.setActiveMode(QStringLiteral("beginner")) || signButton->isEnabled() || selfButton->isEnabled() ||
        !window.consoleDock()->execute(QStringLiteral("sign text abc")).contains(QStringLiteral("signing is off")) ||
        !window.consoleDock()->execute(QStringLiteral("brain train")).contains(QStringLiteral("brain train is off")) ||
        !window.consoleDock()->execute(QStringLiteral("brain reset")).contains(QStringLiteral("brain reset is off"))) {
      err << "beginner mode did not gate signing\n";
      err << window.consoleDock()->transcript() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!window.setActiveMode(QStringLiteral("advanced")) || !signButton->isEnabled() || selfButton->isEnabled() ||
        !window.consoleDock()->execute(QStringLiteral("sign text abc")).contains(abcHex) ||
        !window.consoleDock()->execute(QStringLiteral("sign verify")).contains(QStringLiteral("signature matches")) ||
        !window.consoleDock()->execute(QStringLiteral("self build")).contains(QStringLiteral("self compiler is off"))) {
      err << "advanced signing failed\n";
      err << window.consoleDock()->transcript() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    if (!window.setActiveMode(QStringLiteral("developer")) || !selfButton->isEnabled() ||
        !window.consoleDock()->execute(QStringLiteral("self plan")).contains(QStringLiteral("SYMPHONY_SELF_BUILD=ON")) ||
        !window.consoleDock()->execute(QStringLiteral("journal")).contains(QStringLiteral("wrote symphony-journal.md")) ||
        !window.consoleDock()->execute(QStringLiteral("brain train")).contains(QStringLiteral("trained")) ||
        !window.consoleDock()->execute(QStringLiteral("brain recall landed")).contains(QStringLiteral("landed"))) {
      err << "developer self plan failed\n";
      err << window.consoleDock()->transcript() << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    const QVector<double> embedded = symphony::embedText(QStringLiteral("clamp_value"));
    const QVector<double> again = symphony::embedText(QStringLiteral("clamp_value"));
    bool nonzero = false;
    for (const double value : embedded) {
      if (value != 0.0) {
        nonzero = true;
      }
    }
    if (embedded.size() != 64 || !nonzero || symphony::cosine(embedded, again) < 0.999) {
      err << "local embedder drifted\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::CablaView beginnerView;
    beginnerView.modeId = QStringLiteral("beginner");
    symphony::CablaView developerView;
    developerView.modeId = QStringLiteral("developer");
    developerView.design = true;
    developerView.pulse = true;
    if (symphony::cablaAllow(QStringLiteral("operator"), beginnerView, QStringLiteral("brain-train")).allowed ||
        symphony::cablaAllow(QStringLiteral("agent"), beginnerView, QStringLiteral("vault-reveal")).allowed ||
        symphony::cablaAllow(QStringLiteral("operator"), beginnerView, QStringLiteral("live-provider")).allowed ||
        !symphony::cablaAllow(QStringLiteral("operator"), developerView, QStringLiteral("brain-train")).allowed ||
        !symphony::cablaAllow(QStringLiteral("operator"), developerView, QStringLiteral("live-provider")).allowed ||
        symphony::boundContext({QString(80, QLatin1Char('a')), QStringLiteral("tail")}, 20).size() > 20) {
      err << "cabla gate drifted\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::CassBrain memory;
    if (!memory.train({{QStringLiteral("editor"), QStringLiteral("int clamp_value(int value, int low, int high) { return value; }")}})
             .contains(QStringLiteral("trained")) ||
        memory.recall(QStringLiteral("clamp_value")).isEmpty() ||
        !memory.recall(QStringLiteral("clamp_value")).first().text.contains(QStringLiteral("clamp_value"))) {
      err << "cass brain recall missed the trained chunk\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    memory.reset();
    if (!memory.recall(QStringLiteral("clamp_value")).isEmpty()) {
      err << "cass brain reset left a chunk\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    symphony::SettingsStore store;
    if (store.contextBudget() != 12000) {
      err << "settings budget drifted before a profile\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    store.setProfile(QStringLiteral("deep-work"), true);
    if (store.contextBudget() != 900) {
      err << "deep-work budget drifted\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    store.setProfile(QStringLiteral("swarm"), true);
    QString vaultError;
    QString seal;
    if (store.contextBudget() != 1800 || !store.sealVault(QStringLiteral("test-pass"), QString(), &vaultError) ||
        !store.putSecret(QStringLiteral("openai"), QStringLiteral("sk-local"), QStringLiteral("test-pass"), &seal, &vaultError) ||
        store.reveal(QStringLiteral("openai"), QStringLiteral("nope"), &vaultError) == QStringLiteral("sk-local") ||
        store.reveal(QStringLiteral("openai"), QStringLiteral("test-pass"), &vaultError) != QStringLiteral("sk-local")) {
      err << "vault seal did not round-trip\n";
      err << vaultError << '\n';
      err << "symphony-verify: failed\n";
      return 1;
    }
    const symphony::DesignArtifact art =
        symphony::synthesizeDesign(QStringLiteral("a button dock"), {QStringLiteral("Send")});
    const symphony::BenchDraft pulsed = symphony::composeBench(
        QStringLiteral("critic"), 2, QStringLiteral("clamp a value"), QString(), QStringLiteral("int draft;\n"),
        QStringLiteral("Neural pulse: consider a lock-free single-producer queue."));
    const symphony::GuestReport cassGuest = symphony::runGuest(
        QStringLiteral("cass-os"), QStringLiteral("landed.cpp"),
        QStringLiteral("int clamp_value(int value, int low, int high) {\n  if (value < low) return low;\n  if (value > high) return high;\n  return value;\n}\n"));
    if (!art.qss.contains(QStringLiteral("QPushButton")) || !art.component.contains(QStringLiteral("button")) ||
        !pulsed.prose.contains(QStringLiteral("lock-free")) || pulsed.code.contains(QStringLiteral("lock-free")) ||
        cassGuest.verdict != QStringLiteral("passed") || !cassGuest.lines.join(QLatin1Char(' ')).contains(QStringLiteral("Cass Brain")) ||
        !cassGuest.lines.join(QLatin1Char(' ')).contains(QStringLiteral("cass$"))) {
      err << "design, pulse, or cass guest drifted\n";
      err << "symphony-verify: failed\n";
      return 1;
    }
    window.hide();

    out << "symphony-verify: ok\n";
    out << "modes: " << boot.modes.value(QStringLiteral("modes")).toArray().size() << '\n';
    out << "providers: " << bridge.providerCount() << '\n';
    out << "tokens: " << symphony::ThemeEngine::instance().tokenNames().size() << '\n';
    out << "stylesheet-bytes: " << sheet.toUtf8().size() << '\n';
    out << "bridge-script-bytes: " << injection.toUtf8().size() << '\n';
    out << "orchestrator-turns: " << dock.engine()->snapshot().turns.size() << '\n';
    out << "editor-bytes: " << dock.editorText().toUtf8().size() << '\n';
    out << "modes-path: " << boot.modesPath << '\n';
    out << "selectors-path: " << boot.selectorsPath << '\n';
    return 0;
  }

  QString projectRoot = QDir::currentPath();
  {
    QDir dir(QCoreApplication::applicationDirPath());
    for (int hop = 0; hop < 8; ++hop) {
      if (QFile::exists(dir.filePath(QStringLiteral("CMakeLists.txt")))) {
        projectRoot = dir.absolutePath();
        break;
      }
      if (!dir.cdUp()) {
        break;
      }
    }
  }

  symphony::MainWindow window(boot.modes, boot.selectors, boot.errors, projectRoot);
  window.show();
  return application.exec();
}
