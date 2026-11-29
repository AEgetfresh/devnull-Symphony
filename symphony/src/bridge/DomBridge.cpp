#include "bridge/DomBridge.h"

#include <QFile>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonParseError>
#include <QPointer>
#include <QTimer>

#if defined(SYMPHONY_HAS_WEBENGINE)
#include <QWebEnginePage>
#endif

namespace symphony {
namespace {

QStringList readStrings(const QJsonValue& value) {
  QStringList out;
  if (!value.isArray()) {
    return out;
  }
  const QJsonArray array = value.toArray();
  for (const QJsonValue& item : array) {
    if (item.isString() && !item.toString().trimmed().isEmpty()) {
      out.push_back(item.toString());
    }
  }
  return out;
}

QString jsLiteral(const QJsonValue& value) {
  QJsonArray wrapped;
  wrapped.append(value);
  const QString encoded = QString::fromUtf8(QJsonDocument(wrapped).toJson(QJsonDocument::Compact));
  return encoded.mid(1, encoded.size() - 2);
}

QJsonObject groupJson(const SelectorGroup& group) {
  QJsonObject object;
  if (!group.kind.isEmpty()) {
    object.insert(QStringLiteral("kind"), group.kind);
  }
  if (!group.fallback.isEmpty()) {
    object.insert(QStringLiteral("fallback"), group.fallback);
  }
  if (!group.modifier.isEmpty()) {
    object.insert(QStringLiteral("modifier"), group.modifier);
  }
  if (group.stableMs > 0) {
    object.insert(QStringLiteral("stableMs"), group.stableMs);
  }
  QJsonArray selectors;
  for (const QString& selector : group.selectors) {
    selectors.append(selector);
  }
  object.insert(QStringLiteral("selectors"), selectors);
  return object;
}

}  // namespace

DomBridge::DomBridge(QObject* parent) : QObject(parent) {
  pollTimer_ = new QTimer(this);
  pollTimer_->setInterval(200);
  connect(pollTimer_, &QTimer::timeout, this, [this] { poll(); });
}

SelectorGroup DomBridge::readGroup(const QJsonObject& object) {
  SelectorGroup group;
  group.kind = object.value(QStringLiteral("kind")).toString();
  group.fallback = object.value(QStringLiteral("fallback")).toString();
  group.modifier = object.value(QStringLiteral("modifier")).toString();
  group.stableMs = object.value(QStringLiteral("stableMs")).toInt();
  group.selectors = readStrings(object.value(QStringLiteral("selectors")));
  return group;
}

bool DomBridge::profileFromJson(const QJsonObject& object, ProviderProfile* profile, QString* error) {
  profile->id = object.value(QStringLiteral("id")).toString();
  profile->displayName = object.value(QStringLiteral("displayName")).toString();
  profile->vendor = object.value(QStringLiteral("vendor")).toString();
  profile->startUrl = object.value(QStringLiteral("startUrl")).toString();
  profile->profileName = object.value(QStringLiteral("profileName")).toString();
  profile->hibernateWhenHidden = object.value(QStringLiteral("hibernateWhenHidden")).toBool(true);
  profile->input = DomBridge::readGroup(object.value(QStringLiteral("input")).toObject());
  profile->submit = DomBridge::readGroup(object.value(QStringLiteral("submit")).toObject());
  profile->stop = DomBridge::readGroup(object.value(QStringLiteral("stop")).toObject());
  profile->assistantMessages = DomBridge::readGroup(object.value(QStringLiteral("assistantMessages")).toObject());
  profile->codeBlocks = DomBridge::readGroup(object.value(QStringLiteral("codeBlocks")).toObject());
  profile->ready = DomBridge::readGroup(object.value(QStringLiteral("ready")).toObject());
  profile->streaming = DomBridge::readGroup(object.value(QStringLiteral("streaming")).toObject());
  if (profile->id.isEmpty() || profile->input.selectors.isEmpty() || profile->assistantMessages.selectors.isEmpty() ||
      profile->streaming.stableMs <= 0) {
    if (error != nullptr) {
      *error = QStringLiteral("provider %1 is missing id, input selectors, assistant selectors, or stableMs")
                   .arg(profile->id.isEmpty() ? QStringLiteral("<unnamed>") : profile->id);
    }
    return false;
  }
  return true;
}

bool DomBridge::loadDocument(const QJsonObject& root, QString* error) {
  if (root.value(QStringLiteral("version")).toInt() != 1) {
    if (error != nullptr) {
      *error = QStringLiteral("ai_selectors.json version must be 1");
    }
    return false;
  }
  const QJsonArray providers = root.value(QStringLiteral("providers")).toArray();
  if (providers.isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("ai_selectors.json has no providers");
    }
    return false;
  }

  QVector<ProviderProfile> parsed;
  parsed.reserve(providers.size());
  for (const QJsonValue& value : providers) {
    if (!value.isObject()) {
      if (error != nullptr) {
        *error = QStringLiteral("providers contains a non-object");
      }
      return false;
    }
    const QJsonObject object = value.toObject();
    ProviderProfile profile;
    if (!profileFromJson(object, &profile, error)) {
      return false;
    }
    parsed.push_back(profile);
  }

  const QJsonObject paste = root.value(QStringLiteral("paste")).toObject();
  const QJsonObject observer = root.value(QStringLiteral("observer")).toObject();
  const QJsonObject fence = root.value(QStringLiteral("codeFence")).toObject();
  document_ = root;
  providers_ = parsed;
  pasteMethod_ = paste.value(QStringLiteral("method")).toString(QStringLiteral("clipboard-then-paste-event"));
  settleMs_ = paste.value(QStringLiteral("settleMs")).toInt(40);
  inputEvent_ = paste.value(QStringLiteral("inputEvent")).toBool(true);
  clearBeforePaste_ = paste.value(QStringLiteral("clearBeforePaste")).toBool(true);
  observerSubtree_ = observer.value(QStringLiteral("subtree")).toBool(true);
  observerChildList_ = observer.value(QStringLiteral("childList")).toBool(true);
  observerCharacterData_ = observer.value(QStringLiteral("characterData")).toBool(true);
  observerAttributes_ = observer.value(QStringLiteral("attributes")).toBool(false);
  fenceOpen_ = fence.value(QStringLiteral("open")).toString(QStringLiteral("```"));
  fenceExtract_ = fence.value(QStringLiteral("extract")).toString(QStringLiteral("last-complete-fence"));
  fenceLanguages_ = readStrings(fence.value(QStringLiteral("preferLanguage")));
  return true;
}

bool DomBridge::loadFile(const QString& path, QString* error) {
  QFile file(path);
  if (!file.open(QIODevice::ReadOnly)) {
    if (error != nullptr) {
      *error = QStringLiteral("Cannot open selectors: %1").arg(path);
    }
    return false;
  }
  QJsonParseError parseError;
  const QJsonDocument doc = QJsonDocument::fromJson(file.readAll(), &parseError);
  if (parseError.error != QJsonParseError::NoError || !doc.isObject()) {
    if (error != nullptr) {
      *error = QStringLiteral("Selectors are not a JSON object: %1").arg(parseError.errorString());
    }
    return false;
  }
  return loadDocument(doc.object(), error);
}

QStringList DomBridge::providerIds() const {
  QStringList ids;
  ids.reserve(providers_.size());
  for (const ProviderProfile& profile : providers_) {
    ids.push_back(profile.id);
  }
  return ids;
}

const ProviderProfile* DomBridge::provider(const QString& id) const {
  for (const ProviderProfile& profile : providers_) {
    if (profile.id == id) {
      return &profile;
    }
  }
  return nullptr;
}

int DomBridge::providerCount() const { return providers_.size(); }

bool DomBridge::upsertProvider(const QJsonObject& provider, QString* error) {
  ProviderProfile profile;
  if (!profileFromJson(provider, &profile, error)) {
    return false;
  }
  if (profile.submit.selectors.isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("provider %1 is missing a send selector").arg(profile.id);
    }
    return false;
  }
  for (ProviderProfile& existing : providers_) {
    if (existing.id == profile.id) {
      existing = profile;
      return true;
    }
  }
  providers_.push_back(profile);
  return true;
}

QString DomBridge::library() const {
  if (!libraryOverride_.isEmpty()) {
    return libraryOverride_;
  }
  QFile bundled(QStringLiteral(":/symphony/bridge/dom_bridge.js"));
  if (bundled.open(QIODevice::ReadOnly)) {
    return QString::fromUtf8(bundled.readAll());
  }
  return {};
}

QString DomBridge::librarySource() const { return library(); }

QJsonObject DomBridge::providerConfig(const ProviderProfile& profile) const {
  QJsonObject config;
  config.insert(QStringLiteral("id"), profile.id);
  config.insert(QStringLiteral("input"), groupJson(profile.input));
  config.insert(QStringLiteral("submit"), groupJson(profile.submit));
  config.insert(QStringLiteral("stop"), groupJson(profile.stop));
  config.insert(QStringLiteral("assistantMessages"), groupJson(profile.assistantMessages));
  config.insert(QStringLiteral("codeBlocks"), groupJson(profile.codeBlocks));
  config.insert(QStringLiteral("ready"), groupJson(profile.ready));
  config.insert(QStringLiteral("streaming"), groupJson(profile.streaming));
  QJsonObject paste;
  paste.insert(QStringLiteral("method"), pasteMethod_);
  paste.insert(QStringLiteral("settleMs"), settleMs_);
  paste.insert(QStringLiteral("inputEvent"), inputEvent_);
  paste.insert(QStringLiteral("clearBeforePaste"), clearBeforePaste_);
  config.insert(QStringLiteral("paste"), paste);
  QJsonObject observer;
  observer.insert(QStringLiteral("subtree"), observerSubtree_);
  observer.insert(QStringLiteral("childList"), observerChildList_);
  observer.insert(QStringLiteral("characterData"), observerCharacterData_);
  observer.insert(QStringLiteral("attributes"), observerAttributes_);
  config.insert(QStringLiteral("observer"), observer);
  QJsonObject fence;
  fence.insert(QStringLiteral("open"), fenceOpen_);
  fence.insert(QStringLiteral("extract"), fenceExtract_);
  QJsonArray languages;
  for (const QString& language : fenceLanguages_) {
    languages.append(language);
  }
  fence.insert(QStringLiteral("preferLanguage"), languages);
  config.insert(QStringLiteral("codeFence"), fence);
  return config;
}

QString DomBridge::injectionScript(const QString& providerId, const QString& prompt, QString* error) const {
  const ProviderProfile* profile = provider(providerId);
  if (profile == nullptr) {
    if (error != nullptr) {
      *error = QStringLiteral("Unknown provider: %1").arg(providerId);
    }
    return {};
  }
  const QString source = library();
  if (source.isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("dom_bridge.js is not bundled");
    }
    return {};
  }
  const QString config = QString::fromUtf8(QJsonDocument(providerConfig(*profile)).toJson(QJsonDocument::Compact));
  const QString promptLiteral = jsLiteral(QJsonValue(prompt));
  QString bootstrap = QStringLiteral(
      "\n;window.__symphonyBridgeOut=window.__symphonyBridgeOut||[];"
      "window.__symphonyBridgeHandle=window.SymphonyDomBridge.create(__CONFIG__);"
      "window.__symphonyBridgeHandle.arm(__PROMPT__,function(message){window.__symphonyBridgeOut.push(message);});\n");
  bootstrap.replace(QStringLiteral("__CONFIG__"), config);
  bootstrap.replace(QStringLiteral("__PROMPT__"), promptLiteral);
  return source + bootstrap;
}

void DomBridge::setRunner(ScriptRunner runner) { runner_ = std::move(runner); }

#if defined(SYMPHONY_HAS_WEBENGINE)
void DomBridge::attach(QWebEnginePage* page) {
  if (page == nullptr) {
    runner_ = {};
    return;
  }
  QPointer<QWebEnginePage> weak(page);
  setRunner([weak](const QString& script, const std::function<void(const QVariant&)>& done) {
    if (weak.isNull()) {
      if (done) {
        done(QVariant());
      }
      return;
    }
    weak->runJavaScript(script, [done](const QVariant& value) {
      if (done) {
        done(value);
      }
    });
  });
}
#endif

void DomBridge::setState(BridgeState state) {
  if (state_ == state) {
    return;
  }
  state_ = state;
  emit stateChanged(static_cast<int>(state_));
}

void DomBridge::fail(const QString& reason) {
  result_.complete = false;
  result_.error = reason;
  result_.providerId = armedId_;
  trace_.push_back(QStringLiteral("failed: ") + reason);
  pollTimer_->stop();
  const bool timedOut = reason == QStringLiteral("timeout");
  setState(timedOut ? BridgeState::TimedOut : BridgeState::Failed);
  emit bridgeFailed(reason);
}

void DomBridge::arm(const QString& providerId, const QString& prompt) {
  if (!runner_) {
    armedId_ = providerId;
    fail(QStringLiteral("no script runner"));
    return;
  }
  QString error;
  const QString script = injectionScript(providerId, prompt, &error);
  if (script.isEmpty()) {
    armedId_ = providerId;
    fail(error.isEmpty() ? QStringLiteral("empty injection script") : error);
    return;
  }
  cancel();
  armedId_ = providerId;
  result_ = BridgeResult{};
  result_.providerId = providerId;
  trace_.clear();
  seenMessages_ = 0;
  setState(BridgeState::Arming);
  QPointer<DomBridge> self(this);
  runner_(script, [self](const QVariant&) {
    if (self.isNull()) {
      return;
    }
    self->pollTimer_->start();
    self->poll();
  });
}

void DomBridge::cancel() {
  pollTimer_->stop();
  if (runner_) {
    runner_(QStringLiteral("if(window.__symphonyBridgeHandle){window.__symphonyBridgeHandle.cancel();}"),
            [](const QVariant&) {});
  }
  if (state_ != BridgeState::Idle && state_ != BridgeState::Stable && state_ != BridgeState::Failed &&
      state_ != BridgeState::TimedOut) {
    setState(BridgeState::Idle);
  }
}

void DomBridge::poll() {
  if (!runner_) {
    return;
  }
  const int from = seenMessages_;
  const QString script =
      QStringLiteral("(function(){var q=window.__symphonyBridgeOut||[];return JSON.stringify(q.slice(%1));})()").arg(from);
  QPointer<DomBridge> self(this);
  runner_(script, [self, from](const QVariant& value) {
    if (self.isNull()) {
      return;
    }
    QString json = value.toString();
    if (json.isEmpty() && value.canConvert<QByteArray>()) {
      json = QString::fromUtf8(value.toByteArray());
    }
    if (json.isEmpty()) {
      return;
    }
    QJsonParseError parseError;
    const QJsonDocument doc = QJsonDocument::fromJson(json.toUtf8(), &parseError);
    if (parseError.error != QJsonParseError::NoError || !doc.isArray()) {
      return;
    }
    const QJsonArray messages = doc.array();
    self->seenMessages_ = from + messages.size();
    for (const QJsonValue& item : messages) {
      if (item.isObject()) {
        self->ingestPageMessage(item.toObject());
      }
    }
  });
}

void DomBridge::ingestPageMessage(const QJsonObject& message) {
  const QString type = message.value(QStringLiteral("type")).toString();
  trace_.push_back(type);
  if (type == QStringLiteral("pasted")) {
    setState(BridgeState::Pasting);
  } else if (type == QStringLiteral("submitted")) {
    setState(BridgeState::Submitting);
  } else if (type == QStringLiteral("streaming") || type == QStringLiteral("mutation")) {
    if (state_ != BridgeState::Stable) {
      setState(BridgeState::Streaming);
    }
  } else if (type == QStringLiteral("complete")) {
    result_.providerId = armedId_;
    result_.text = message.value(QStringLiteral("text")).toString();
    result_.code = message.value(QStringLiteral("code")).toString();
    result_.language = message.value(QStringLiteral("language")).toString();
    result_.codeSource = message.value(QStringLiteral("codeSource")).toString();
    result_.complete = true;
    result_.error.clear();
    pollTimer_->stop();
    setState(BridgeState::Stable);
    emit resultReady(armedId_, result_.code);
  } else if (type == QStringLiteral("failed")) {
    result_.text = message.value(QStringLiteral("text")).toString();
    result_.code = message.value(QStringLiteral("code")).toString();
    result_.language = message.value(QStringLiteral("language")).toString();
    fail(message.value(QStringLiteral("reason")).toString(QStringLiteral("failed")));
  }
}

BridgeState DomBridge::state() const { return state_; }
BridgeResult DomBridge::lastResult() const { return result_; }
QStringList DomBridge::trace() const { return trace_; }

}  // namespace symphony
