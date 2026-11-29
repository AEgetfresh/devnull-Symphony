#pragma once

#include <QJsonObject>
#include <QObject>
#include <QString>
#include <QStringList>
#include <QVariant>
#include <QVector>

#include <functional>

class QWebEnginePage;

namespace symphony {

enum class BridgeState {
  Idle,
  Arming,
  Pasting,
  Submitting,
  Streaming,
  Stable,
  TimedOut,
  Failed,
};

struct SelectorGroup {
  QString kind;
  QString fallback;
  QString modifier;
  int stableMs = 0;
  QStringList selectors;
};

struct ProviderProfile {
  QString id;
  QString displayName;
  QString vendor;
  QString startUrl;
  QString profileName;
  bool hibernateWhenHidden = true;
  SelectorGroup input;
  SelectorGroup submit;
  SelectorGroup stop;
  SelectorGroup assistantMessages;
  SelectorGroup codeBlocks;
  SelectorGroup ready;
  SelectorGroup streaming;
};

struct BridgeResult {
  QString providerId;
  QString text;
  QString code;
  QString language;
  QString codeSource;
  bool complete = false;
  QString error;
};

// Loads ai_selectors.json and drives one docked AI page.
// The page script pastes through the native value setter or a paste/input pair,
// then waits until MutationObserver has been quiet for streaming.stableMs and
// the stop control is gone.
class DomBridge final : public QObject {
  Q_OBJECT

 public:
  using ScriptRunner = std::function<void(const QString& script, const std::function<void(const QVariant&)>& done)>;

  explicit DomBridge(QObject* parent = nullptr);

  [[nodiscard]] bool loadDocument(const QJsonObject& root, QString* error);
  [[nodiscard]] bool loadFile(const QString& path, QString* error);
  // Replace or append one provider without reloading the rest of the catalog.
  [[nodiscard]] bool upsertProvider(const QJsonObject& provider, QString* error);

  [[nodiscard]] QStringList providerIds() const;
  [[nodiscard]] const ProviderProfile* provider(const QString& id) const;
  [[nodiscard]] int providerCount() const;

  // Full userscript for one turn. Prompt and selectors are JSON literals, not string-concatenated.
  [[nodiscard]] QString injectionScript(const QString& providerId, const QString& prompt, QString* error = nullptr) const;
  [[nodiscard]] QString librarySource() const;

  void setRunner(ScriptRunner runner);
#if defined(SYMPHONY_HAS_WEBENGINE)
  void attach(QWebEnginePage* page);
#endif

  void arm(const QString& providerId, const QString& prompt);
  void cancel();

  [[nodiscard]] BridgeState state() const;
  [[nodiscard]] BridgeResult lastResult() const;
  [[nodiscard]] QStringList trace() const;

  // Pull a JSON message the page pushed onto window.__symphonyBridgeOut.
  void ingestPageMessage(const QJsonObject& message);

 signals:
  void stateChanged(int state);
  void resultReady(const QString& providerId, const QString& code);
  void bridgeFailed(const QString& reason);

 private:
  [[nodiscard]] QString library() const;
  [[nodiscard]] QJsonObject providerConfig(const ProviderProfile& profile) const;
  [[nodiscard]] static SelectorGroup readGroup(const QJsonObject& object);
  [[nodiscard]] static bool profileFromJson(const QJsonObject& object, ProviderProfile* profile, QString* error);
  void setState(BridgeState state);
  void poll();
  void fail(const QString& reason);

  QJsonObject document_;
  QString pasteMethod_;
  int settleMs_ = 40;
  bool inputEvent_ = true;
  bool clearBeforePaste_ = true;
  bool observerSubtree_ = true;
  bool observerChildList_ = true;
  bool observerCharacterData_ = true;
  bool observerAttributes_ = false;
  QString fenceOpen_ = QStringLiteral("```");
  QString fenceExtract_ = QStringLiteral("last-complete-fence");
  QStringList fenceLanguages_;
  QVector<ProviderProfile> providers_;
  QString libraryOverride_;

  ScriptRunner runner_;
  class QTimer* pollTimer_ = nullptr;
  BridgeState state_ = BridgeState::Idle;
  BridgeResult result_;
  QStringList trace_;
  QString armedId_;
  int seenMessages_ = 0;
};

}  // namespace symphony
