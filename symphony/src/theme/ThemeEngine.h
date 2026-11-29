#pragma once

#include <QColor>
#include <QFont>
#include <QHash>
#include <QJsonObject>
#include <QObject>
#include <QString>
#include <QStringList>

class QApplication;
class QWidget;

namespace symphony {

// Owns the obsidian palette, the generated QSS, and live token overrides.
// One instance per process. install() paints QApplication; later docks call
// color() / monoFont() from their paintEvent overrides.
class ThemeEngine final : public QObject {
  Q_OBJECT

 public:
  static ThemeEngine& instance();

  void install(QApplication& app);
  void applyTo(QWidget& root) const;

  [[nodiscard]] QString styleSheet() const;
  [[nodiscard]] QColor color(const QString& token) const;
  [[nodiscard]] bool hasToken(const QString& token) const;
  [[nodiscard]] QStringList tokenNames() const;

  [[nodiscard]] QFont uiFont(int pixelSize = 13, int weight = QFont::Normal) const;
  [[nodiscard]] QFont monoFont(int pixelSize = 13, int weight = QFont::Normal) const;
  [[nodiscard]] QString uiFamily() const;
  [[nodiscard]] QString monoFamily() const;

  // Unknown names are stored and returned by color(), but the generated QSS
  // only references the built-in token set. Explicit overrides win over accent bias.
  void setToken(const QString& token, const QColor& color);
  void setAccentBias(int bias);
  [[nodiscard]] int accentBias() const;

  [[nodiscard]] bool loadOverrides(const QString& qssPath, QString* error);
  [[nodiscard]] bool saveSnapshot(const QString& qssPath, QString* error) const;
  void clearOverrides();

  [[nodiscard]] QJsonObject tokensJson() const;

 signals:
  void themeChanged();

 private:
  ThemeEngine();
  ~ThemeEngine() override = default;

  ThemeEngine(const ThemeEngine&) = delete;
  ThemeEngine& operator=(const ThemeEngine&) = delete;

  void seedBases();
  void deriveTokens();
  void rebuild();
  [[nodiscard]] QString buildStyleSheet() const;
  void ensureFonts();
  void applyPalette(QApplication& app) const;
  [[nodiscard]] QString css(const QString& token) const;

  QHash<QString, QColor> bases_;
  QHash<QString, QColor> overrides_;
  QHash<QString, QColor> tokens_;
  QString styleSheet_;
  QString userQss_;
  int accentBias_ = 100;
  bool fontsReady_ = false;
  bool hooked_ = false;
  QApplication* app_ = nullptr;
  QString uiFamily_;
  QString monoFamily_;
};

}  // namespace symphony
