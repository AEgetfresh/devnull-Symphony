#include "theme/ThemeEngine.h"

#include <QApplication>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QFontDatabase>
#include <QJsonObject>
#include <QList>
#include <QPair>
#include <QStyleFactory>
#include <QWidget>

#include <algorithm>

namespace symphony {
namespace {

QColor mix(const QColor& a, const QColor& b, qreal t) {
  const qreal u = std::clamp(t, 0.0, 1.0);
  return QColor::fromRgbF(a.redF() * (1.0 - u) + b.redF() * u,
                          a.greenF() * (1.0 - u) + b.greenF() * u,
                          a.blueF() * (1.0 - u) + b.blueF() * u,
                          a.alphaF() * (1.0 - u) + b.alphaF() * u);
}

QString rgba(const QColor& color) {
  return QStringLiteral("rgba(%1,%2,%3,%4)")
      .arg(color.red())
      .arg(color.green())
      .arg(color.blue())
      .arg(QString::number(color.alphaF(), 'f', 3));
}

QString pickFamily(const QStringList& preferred, const QString& fallback) {
  const QStringList families = QFontDatabase::families();
  for (const QString& name : preferred) {
    for (const QString& have : families) {
      if (have.compare(name, Qt::CaseInsensitive) == 0) {
        return have;
      }
    }
  }
  return fallback;
}

}  // namespace

ThemeEngine& ThemeEngine::instance() {
  static ThemeEngine engine;
  return engine;
}

ThemeEngine::ThemeEngine() : QObject(nullptr) {
  uiFamily_ = QStringLiteral("Segoe UI");
  monoFamily_ = QStringLiteral("monospace");
  seedBases();
  deriveTokens();
  rebuild();
}

void ThemeEngine::seedBases() {
  bases_.clear();
  bases_.insert(QStringLiteral("bg0"), QColor(0x07, 0x08, 0x0c));
  bases_.insert(QStringLiteral("bg1"), QColor(0x0c, 0x0e, 0x14));
  bases_.insert(QStringLiteral("bg2"), QColor(0x12, 0x15, 0x1c));
  bases_.insert(QStringLiteral("bg3"), QColor(0x1a, 0x1e, 0x28));
  bases_.insert(QStringLiteral("bg4"), QColor(0x22, 0x27, 0x34));
  bases_.insert(QStringLiteral("fg"), QColor(0xe7, 0xe9, 0xef));
  bases_.insert(QStringLiteral("fgMuted"), QColor(0x8b, 0x93, 0xa7));
  bases_.insert(QStringLiteral("fgSubtle"), QColor(0x5c, 0x64, 0x78));
  bases_.insert(QStringLiteral("fgDisabled"), QColor(0x3d, 0x44, 0x56));
  bases_.insert(QStringLiteral("line"), QColor(0x23, 0x28, 0x36));
  bases_.insert(QStringLiteral("lineStrong"), QColor(0x2e, 0x35, 0x44));
  bases_.insert(QStringLiteral("cyan"), QColor(0x3e, 0xe0, 0xff));
  bases_.insert(QStringLiteral("violet"), QColor(0xa7, 0x8b, 0xfa));
  bases_.insert(QStringLiteral("danger"), QColor(0xfb, 0x71, 0x85));
  bases_.insert(QStringLiteral("ok"), QColor(0x34, 0xd3, 0x99));
  bases_.insert(QStringLiteral("warn"), QColor(0xfb, 0xbf, 0x24));
}

void ThemeEngine::deriveTokens() {
  tokens_ = bases_;
  const QColor bg0 = bases_.value(QStringLiteral("bg0"));
  const QColor cyan = bases_.value(QStringLiteral("cyan"));
  const QColor violet = bases_.value(QStringLiteral("violet"));
  const bool cyanPrimary = accentBias_ >= 50;
  const QColor accent = cyanPrimary ? cyan : violet;
  const QColor accentAlt = cyanPrimary ? violet : cyan;

  tokens_.insert(QStringLiteral("accent"), accent);
  tokens_.insert(QStringLiteral("accentFg"), bg0);
  tokens_.insert(QStringLiteral("accentMuted"), mix(bg0, accent, 0.16));
  tokens_.insert(QStringLiteral("accentAlt"), accentAlt);
  tokens_.insert(QStringLiteral("accentAltMuted"), mix(bg0, accentAlt, 0.16));

  QColor selection = accent;
  selection.setAlpha(56);
  tokens_.insert(QStringLiteral("selection"), selection);

  QColor danger = bases_.value(QStringLiteral("danger"));
  QColor ok = bases_.value(QStringLiteral("ok"));
  QColor warn = bases_.value(QStringLiteral("warn"));
  tokens_.insert(QStringLiteral("dangerMuted"), mix(bg0, danger, 0.18));
  tokens_.insert(QStringLiteral("okMuted"), mix(bg0, ok, 0.18));
  tokens_.insert(QStringLiteral("warnMuted"), mix(bg0, warn, 0.18));

  for (auto it = overrides_.cbegin(); it != overrides_.cend(); ++it) {
    tokens_.insert(it.key(), it.value());
  }
}

void ThemeEngine::rebuild() {
  deriveTokens();
  styleSheet_ = buildStyleSheet();
  if (!userQss_.trimmed().isEmpty()) {
    styleSheet_.append(QStringLiteral("\n/* operator overrides */\n"));
    styleSheet_.append(userQss_);
    if (!styleSheet_.endsWith(QLatin1Char('\n'))) {
      styleSheet_.append(QLatin1Char('\n'));
    }
  }
}

QString ThemeEngine::css(const QString& token) const {
  return rgba(tokens_.value(token));
}

QString ThemeEngine::buildStyleSheet() const {
  const QString bg0 = css(QStringLiteral("bg0"));
  const QString bg1 = css(QStringLiteral("bg1"));
  const QString bg2 = css(QStringLiteral("bg2"));
  const QString bg3 = css(QStringLiteral("bg3"));
  const QString bg4 = css(QStringLiteral("bg4"));
  const QString fg = css(QStringLiteral("fg"));
  const QString muted = css(QStringLiteral("fgMuted"));
  const QString subtle = css(QStringLiteral("fgSubtle"));
  const QString disabled = css(QStringLiteral("fgDisabled"));
  const QString line = css(QStringLiteral("line"));
  const QString lineStrong = css(QStringLiteral("lineStrong"));
  const QString accent = css(QStringLiteral("accent"));
  const QString accentFg = css(QStringLiteral("accentFg"));
  const QString accentMuted = css(QStringLiteral("accentMuted"));
  const QString accentAlt = css(QStringLiteral("accentAlt"));
  const QString selection = css(QStringLiteral("selection"));
  const QString danger = css(QStringLiteral("danger"));
  const QString dangerMuted = css(QStringLiteral("dangerMuted"));
  const QString ok = css(QStringLiteral("ok"));
  const QString warn = css(QStringLiteral("warn"));
  const QString ui = uiFamily_;
  const QString mono = monoFamily_;

  const QString qss = QStringLiteral(R"QSS(
* { outline: 0; }

QWidget {
  background-color: __T1__;
  color: __T2__;
  font-family: "__T3__";
  font-size: 13px;
  selection-background-color: __T4__;
  selection-color: __T2__;
}

QLabel { background: transparent; color: __T2__; }
QLabel[symphonyRole="muted"] { color: __T5__; }
QLabel[symphonyRole="subtle"] { color: __T6__; }
QLabel[symphonyRole="accent"] { color: __T7__; }
QLabel[symphonyRole="danger"] { color: __T8__; }
QLabel[symphonyRole="ok"] { color: __T9__; }

QWidget#titleBar {
  background-color: __T10__;
  border: none;
  border-bottom: 1px solid __T11__;
}
QWidget#statusBar {
  background-color: __T10__;
  border: none;
  border-top: 1px solid __T11__;
}
QFrame#pane {
  background-color: __T10__;
  border: none;
}
QFrame#paneAlt {
  background-color: __T1__;
  border: none;
}
QFrame#banner {
  background-color: __T12__;
  border: none;
  border-bottom: 1px solid __T11__;
}
QWidget#pillBar {
  background-color: __T10__;
  border: none;
  border-bottom: 1px solid __T11__;
}

QMainWindow, QDialog, QDockWidget {
  background-color: __T1__;
  color: __T2__;
  border: 1px solid __T11__;
}
QDockWidget::title {
  background: __T10__;
  color: __T5__;
  padding: 6px 10px;
  border: none;
  border-bottom: 1px solid __T11__;
  text-align: left;
}
QDockWidget::close-button, QDockWidget::float-button {
  background: transparent;
  border: none;
  padding: 2px;
}

QPushButton, QToolButton {
  background-color: __T13__;
  color: __T2__;
  border: 1px solid __T11__;
  border-radius: 8px;
  padding: 6px 12px;
  min-height: 18px;
}
QPushButton:hover, QToolButton:hover {
  background-color: __T14__;
  border-color: __T15__;
}
QPushButton:pressed, QToolButton:pressed {
  background-color: __T1__;
}
QPushButton:disabled, QToolButton:disabled {
  color: __T16__;
  border-color: __T11__;
  background-color: __T10__;
}
QPushButton:focus, QToolButton:focus {
  border: 1px solid __T7__;
}
QPushButton[symphonyRole="primary"] {
  background-color: __T17__;
  color: __T7__;
  border: 1px solid __T7__;
  border-radius: 999px;
  font-weight: 600;
  padding: 6px 14px;
}
QPushButton[symphonyRole="primary"]:hover {
  background-color: __T14__;
}
QPushButton[symphonyRole="primary"]:pressed {
  background-color: __T1__;
}
QPushButton[symphonyRole="ghost"], QToolButton[symphonyRole="ghost"] {
  background-color: transparent;
  border: 1px solid transparent;
  color: __T5__;
  border-radius: 8px;
}
QPushButton[symphonyRole="ghost"]:hover, QToolButton[symphonyRole="ghost"]:hover {
  background-color: __T13__;
  color: __T2__;
  border-color: __T11__;
}
QPushButton[symphonyRole="pill"] {
  background-color: transparent;
  color: __T5__;
  border: 1px solid transparent;
  border-radius: 999px;
  padding: 4px 12px;
  font-weight: 600;
}
QPushButton[symphonyRole="pill"]:hover {
  background-color: __T13__;
  color: __T2__;
  border-color: __T11__;
}
QPushButton[symphonyRole="pill"]:checked {
  background-color: __T17__;
  color: __T7__;
  border: 1px solid __T7__;
}
QPushButton[symphonyRole="danger"] {
  background-color: __T12__;
  color: __T8__;
  border: 1px solid __T8__;
}

QLineEdit, QComboBox, QSpinBox, QDoubleSpinBox, QDateTimeEdit {
  background-color: __T1__;
  color: __T2__;
  border: 1px solid __T11__;
  border-radius: 8px;
  padding: 6px 10px;
  min-height: 18px;
  selection-background-color: __T4__;
  selection-color: __T2__;
}
QLineEdit:focus, QComboBox:focus, QSpinBox:focus, QDoubleSpinBox:focus {
  border: 1px solid __T7__;
}
QLineEdit:disabled, QComboBox:disabled {
  color: __T16__;
  background-color: __T10__;
}
QLineEdit[echoMode="2"] { lineedit-password-character: 9679; }
QComboBox::drop-down {
  subcontrol-origin: padding;
  subcontrol-position: top right;
  width: 22px;
  border: none;
  background: transparent;
}
QComboBox::down-arrow {
  width: 0;
  height: 0;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 5px solid __T5__;
}
QComboBox QAbstractItemView {
  background-color: __T10__;
  color: __T2__;
  border: 1px solid __T15__;
  selection-background-color: __T13__;
  selection-color: __T7__;
  outline: 0;
  padding: 4px;
}

QPlainTextEdit, QTextEdit, QTextBrowser {
  background-color: __T1__;
  color: __T2__;
  border: 1px solid __T11__;
  border-radius: 8px;
  padding: 8px;
  selection-background-color: __T4__;
  selection-color: __T2__;
  font-family: "__T18__";
  font-size: 12px;
}
QPlainTextEdit:focus, QTextEdit:focus { border: 1px solid __T7__; }

QTreeView, QListView, QTableView, QTreeWidget, QListWidget, QTableWidget {
  background-color: __T10__;
  color: __T2__;
  border: none;
  outline: 0;
  alternate-background-color: __T1__;
  font-size: 13px;
}
QTreeView::item, QListView::item, QTableView::item {
  padding: 4px 8px;
  border: none;
  color: __T2__;
}
QTreeView::item:hover, QListView::item:hover, QTableView::item:hover {
  background-color: __T13__;
}
QTreeView::item:selected, QListView::item:selected, QTableView::item:selected {
  background-color: __T14__;
  color: __T7__;
}
QTreeView::branch { background: transparent; }
QHeaderView {
  background-color: __T10__;
  color: __T5__;
  border: none;
}
QHeaderView::section {
  background-color: __T10__;
  color: __T5__;
  border: none;
  border-bottom: 1px solid __T11__;
  border-right: 1px solid __T11__;
  padding: 6px 8px;
  font-weight: 600;
}
QTableCornerButton::section {
  background-color: __T10__;
  border: none;
  border-bottom: 1px solid __T11__;
}

QTabWidget::pane {
  background: __T10__;
  border: 1px solid __T11__;
  border-radius: 8px;
  top: -1px;
}
QTabBar { background: transparent; qproperty-drawBase: 0; }
QTabBar::tab {
  background: transparent;
  color: __T5__;
  border: 1px solid transparent;
  border-bottom: none;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  padding: 6px 12px;
  margin-right: 2px;
}
QTabBar::tab:hover { color: __T2__; background: __T13__; }
QTabBar::tab:selected {
  color: __T7__;
  background: __T10__;
  border: 1px solid __T11__;
  border-bottom: 1px solid __T10__;
}

QSplitter { background: transparent; }
QSplitter::handle { background-color: __T11__; }
QSplitter::handle:horizontal { width: 1px; }
QSplitter::handle:vertical { height: 1px; }
QSplitter::handle:hover { background-color: __T7__; }

QScrollBar:vertical {
  background: transparent;
  width: 10px;
  margin: 2px;
  border: none;
}
QScrollBar:horizontal {
  background: transparent;
  height: 10px;
  margin: 2px;
  border: none;
}
QScrollBar::handle:vertical, QScrollBar::handle:horizontal {
  background: __T15__;
  border-radius: 4px;
  min-height: 24px;
  min-width: 24px;
}
QScrollBar::handle:vertical:hover, QScrollBar::handle:horizontal:hover {
  background: __T5__;
}
QScrollBar::add-line, QScrollBar::sub-line,
QScrollBar::add-page, QScrollBar::sub-page {
  background: transparent;
  height: 0;
  width: 0;
  border: none;
}
QScrollArea { border: none; background: transparent; }
QAbstractScrollArea { background: __T10__; }

QMenu {
  background-color: __T10__;
  color: __T2__;
  border: 1px solid __T15__;
  padding: 4px;
}
QMenu::item {
  background: transparent;
  padding: 6px 18px 6px 12px;
  border-radius: 6px;
}
QMenu::item:selected { background-color: __T13__; color: __T7__; }
QMenu::separator {
  height: 1px;
  background: __T11__;
  margin: 4px 8px;
}
QMenuBar {
  background-color: __T10__;
  color: __T5__;
  border-bottom: 1px solid __T11__;
}
QMenuBar::item {
  background: transparent;
  padding: 6px 10px;
}
QMenuBar::item:selected { color: __T2__; background: __T13__; }

QToolTip {
  background-color: __T14__;
  color: __T2__;
  border: 1px solid __T15__;
  padding: 6px 8px;
  font-size: 12px;
}

QCheckBox, QRadioButton { background: transparent; color: __T2__; spacing: 8px; }
QCheckBox::indicator, QRadioButton::indicator {
  width: 14px;
  height: 14px;
  border: 1px solid __T15__;
  background: __T1__;
}
QCheckBox::indicator { border-radius: 4px; }
QRadioButton::indicator { border-radius: 7px; }
QCheckBox::indicator:checked, QRadioButton::indicator:checked {
  background: __T7__;
  border: 1px solid __T7__;
}
QCheckBox::indicator:hover, QRadioButton::indicator:hover { border-color: __T7__; }

QSlider::groove:horizontal {
  height: 2px;
  background: __T15__;
  border-radius: 1px;
}
QSlider::handle:horizontal {
  width: 12px;
  height: 12px;
  margin: -5px 0;
  border-radius: 6px;
  background: __T7__;
  border: none;
}
QSlider::sub-page:horizontal { background: __T7__; border-radius: 1px; }

QProgressBar {
  background-color: __T13__;
  border: 1px solid __T11__;
  border-radius: 4px;
  text-align: center;
  color: __T5__;
  min-height: 8px;
}
QProgressBar::chunk {
  background-color: __T7__;
  border-radius: 3px;
}

QStatusBar {
  background: __T10__;
  color: __T5__;
  border-top: 1px solid __T11__;
}
QStatusBar::item { border: none; }
QSizeGrip { background: transparent; width: 12px; height: 12px; }

QScrollArea > QWidget > QWidget { background: transparent; }

QLabel[symphonyRole="warn"] { color: __T19__; background: transparent; }
QLabel[symphonyRole="alt"] { color: __T20__; background: transparent; }
QFrame#swatchWell {
  background-color: __T21__;
  border: 1px solid __T11__;
  border-radius: 8px;
}
QPushButton[symphonyRole="onAccent"] {
  background-color: __T7__;
  color: __T22__;
  border: 1px solid __T7__;
  border-radius: 999px;
  font-weight: 600;
  padding: 6px 14px;
}
QPushButton[symphonyRole="onAccent"]:hover { background-color: __T20__; border-color: __T20__; }

)QSS");

  QString sheet = qss;
  const QList<QPair<QString, QString>> slots = {
      {QStringLiteral("__T1__"), bg0},
      {QStringLiteral("__T2__"), fg},
      {QStringLiteral("__T3__"), ui},
      {QStringLiteral("__T4__"), selection},
      {QStringLiteral("__T5__"), muted},
      {QStringLiteral("__T6__"), subtle},
      {QStringLiteral("__T7__"), accent},
      {QStringLiteral("__T8__"), danger},
      {QStringLiteral("__T9__"), ok},
      {QStringLiteral("__T10__"), bg1},
      {QStringLiteral("__T11__"), line},
      {QStringLiteral("__T12__"), dangerMuted},
      {QStringLiteral("__T13__"), bg2},
      {QStringLiteral("__T14__"), bg3},
      {QStringLiteral("__T15__"), lineStrong},
      {QStringLiteral("__T16__"), disabled},
      {QStringLiteral("__T17__"), accentMuted},
      {QStringLiteral("__T18__"), mono},
      {QStringLiteral("__T19__"), warn},
      {QStringLiteral("__T20__"), accentAlt},
      {QStringLiteral("__T21__"), bg4},
      {QStringLiteral("__T22__"), accentFg},
  };
  for (const auto& slot : slots) {
    sheet.replace(slot.first, slot.second);
  }
  return sheet;
}

void ThemeEngine::ensureFonts() {
  if (fontsReady_) {
    return;
  }
  QStringList roots;
  roots << QCoreApplication::applicationDirPath() + QStringLiteral("/fonts");
  roots << QCoreApplication::applicationDirPath() + QStringLiteral("/../fonts");
  for (const QString& root : roots) {
    QDir dir(root);
    if (!dir.exists()) {
      continue;
    }
    const QFileInfoList files = dir.entryInfoList(
        {QStringLiteral("*.ttf"), QStringLiteral("*.otf"), QStringLiteral("*.ttc")},
        QDir::Files | QDir::Readable);
    for (const QFileInfo& info : files) {
      QFontDatabase::addApplicationFont(info.absoluteFilePath());
    }
  }
  uiFamily_ = pickFamily(
      {QStringLiteral("Inter"), QStringLiteral("Inter Variable"), QStringLiteral("Segoe UI"),
       QStringLiteral("SF Pro Text"), QStringLiteral("Ubuntu"), QStringLiteral("Noto Sans")},
      QStringLiteral("Sans Serif"));
  monoFamily_ = pickFamily(
      {QStringLiteral("JetBrains Mono"), QStringLiteral("Cascadia Code"),
       QStringLiteral("Cascadia Mono"), QStringLiteral("Consolas"),
       QStringLiteral("DejaVu Sans Mono"), QStringLiteral("Liberation Mono")},
      QStringLiteral("Monospace"));
  fontsReady_ = true;
  rebuild();
}

void ThemeEngine::applyPalette(QApplication& app) const {
  QPalette palette;
  const QColor window = color(QStringLiteral("bg0"));
  const QColor base = color(QStringLiteral("bg1"));
  const QColor alt = color(QStringLiteral("bg2"));
  const QColor text = color(QStringLiteral("fg"));
  const QColor mid = color(QStringLiteral("fgMuted"));
  const QColor highlight = color(QStringLiteral("accent"));
  palette.setColor(QPalette::Window, window);
  palette.setColor(QPalette::WindowText, text);
  palette.setColor(QPalette::Base, base);
  palette.setColor(QPalette::AlternateBase, alt);
  palette.setColor(QPalette::Text, text);
  palette.setColor(QPalette::Button, alt);
  palette.setColor(QPalette::ButtonText, text);
  palette.setColor(QPalette::ToolTipBase, color(QStringLiteral("bg3")));
  palette.setColor(QPalette::ToolTipText, text);
  palette.setColor(QPalette::Highlight, highlight);
  palette.setColor(QPalette::HighlightedText, color(QStringLiteral("bg0")));
  palette.setColor(QPalette::PlaceholderText, color(QStringLiteral("fgSubtle")));
  palette.setColor(QPalette::BrightText, color(QStringLiteral("danger")));
  palette.setColor(QPalette::Mid, mid);
  palette.setColor(QPalette::Dark, color(QStringLiteral("line")));
  palette.setColor(QPalette::Light, color(QStringLiteral("lineStrong")));
  app.setPalette(palette);
}

void ThemeEngine::install(QApplication& app) {
  app_ = &app;
  ensureFonts();
  if (QStyle* fusion = QStyleFactory::create(QStringLiteral("Fusion"))) {
    app.setStyle(fusion);
  }
  applyPalette(app);
  app.setFont(uiFont());
  app.setStyleSheet(styleSheet_);
  if (!hooked_) {
    connect(this, &ThemeEngine::themeChanged, this, [this] {
      if (app_ == nullptr) {
        return;
      }
      applyPalette(*app_);
      app_->setFont(uiFont());
      app_->setStyleSheet(styleSheet_);
    });
    hooked_ = true;
  }
}

void ThemeEngine::applyTo(QWidget& root) const {
  root.setStyleSheet(styleSheet_);
  root.setFont(uiFont());
}

QString ThemeEngine::styleSheet() const { return styleSheet_; }

QColor ThemeEngine::color(const QString& token) const { return tokens_.value(token); }

bool ThemeEngine::hasToken(const QString& token) const { return tokens_.contains(token); }

QStringList ThemeEngine::tokenNames() const {
  QStringList names = tokens_.keys();
  std::sort(names.begin(), names.end());
  return names;
}

QFont ThemeEngine::uiFont(int pixelSize, int weight) const {
  QFont font(uiFamily_);
  font.setPixelSize(pixelSize);
  font.setWeight(static_cast<QFont::Weight>(weight));
  font.setHintingPreference(QFont::PreferFullHinting);
  font.setStyleStrategy(QFont::PreferAntialias);
  return font;
}

QFont ThemeEngine::monoFont(int pixelSize, int weight) const {
  QFont font(monoFamily_);
  font.setPixelSize(pixelSize);
  font.setWeight(static_cast<QFont::Weight>(weight));
  font.setStyleHint(QFont::Monospace);
  font.setFixedPitch(true);
  font.setHintingPreference(QFont::PreferFullHinting);
  font.setStyleStrategy(QFont::PreferAntialias);
  return font;
}

QString ThemeEngine::uiFamily() const { return uiFamily_; }
QString ThemeEngine::monoFamily() const { return monoFamily_; }

void ThemeEngine::setToken(const QString& token, const QColor& value) {
  if (!value.isValid() || token.isEmpty()) {
    return;
  }
  overrides_.insert(token, value);
  rebuild();
  emit themeChanged();
}

void ThemeEngine::setAccentBias(int bias) {
  accentBias_ = std::clamp(bias, 0, 100);
  rebuild();
  emit themeChanged();
}

int ThemeEngine::accentBias() const { return accentBias_; }

bool ThemeEngine::loadOverrides(const QString& qssPath, QString* error) {
  QFile file(qssPath);
  if (!file.open(QIODevice::ReadOnly | QIODevice::Text)) {
    if (error != nullptr) {
      *error = QStringLiteral("Cannot read QSS overrides: %1").arg(qssPath);
    }
    return false;
  }
  userQss_ = QString::fromUtf8(file.readAll());
  rebuild();
  emit themeChanged();
  return true;
}

bool ThemeEngine::saveSnapshot(const QString& qssPath, QString* error) const {
  QFile file(qssPath);
  if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate | QIODevice::Text)) {
    if (error != nullptr) {
      *error = QStringLiteral("Cannot write QSS snapshot: %1").arg(qssPath);
    }
    return false;
  }
  const QByteArray bytes = styleSheet_.toUtf8();
  if (file.write(bytes) != bytes.size()) {
    if (error != nullptr) {
      *error = QStringLiteral("Short write while saving QSS snapshot: %1").arg(qssPath);
    }
    return false;
  }
  return true;
}

void ThemeEngine::clearOverrides() {
  overrides_.clear();
  userQss_.clear();
  rebuild();
  emit themeChanged();
}

QJsonObject ThemeEngine::tokensJson() const {
  QJsonObject object;
  const QStringList names = tokenNames();
  for (const QString& name : names) {
    object.insert(name, tokens_.value(name).name(QColor::HexArgb));
  }
  object.insert(QStringLiteral("accentBias"), accentBias_);
  object.insert(QStringLiteral("uiFamily"), uiFamily_);
  object.insert(QStringLiteral("monoFamily"), monoFamily_);
  return object;
}

}  // namespace symphony
