#include "dock/HandlerDock.h"

#include "bridge/DomBridge.h"
#include "bridge/InterfaceScanner.h"
#include "theme/ThemeEngine.h"

#include <QComboBox>
#include <QHBoxLayout>
#include <QJsonArray>
#include <QLabel>
#include <QLineEdit>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QSpinBox>
#include <QSplitter>
#include <QTextCursor>
#include <QTimer>
#include <QVBoxLayout>

#include <algorithm>

namespace symphony {
namespace {

QString stateName(OrchestratorState state) {
  switch (state) {
    case OrchestratorState::Idle:
      return QStringLiteral("Idle");
    case OrchestratorState::Arming:
      return QStringLiteral("Arming");
    case OrchestratorState::AwaitingReply:
      return QStringLiteral("Awaiting reply");
    case OrchestratorState::Paused:
      return QStringLiteral("Paused");
    case OrchestratorState::Extracting:
      return QStringLiteral("Extracting");
    case OrchestratorState::Complete:
      return QStringLiteral("Complete");
    case OrchestratorState::Failed:
      return QStringLiteral("Failed");
    case OrchestratorState::Cancelled:
      return QStringLiteral("Cancelled");
  }
  return QStringLiteral("Idle");
}

void mark(QWidget* widget, const char* role) {
  widget->setProperty("symphonyRole", role);
}

}  // namespace

class HandlerDock::DockTransport final : public PanelTransport {
 public:
  DockTransport(OrchestratorEngine* engine, QObject* context) : engine_(engine), context_(context) {}

  void setDelay(int milliseconds) { delayMs_ = std::max(0, milliseconds); }

  void attach(const QString& providerId, DomBridge* bridge) { bridges_.insert(providerId, bridge); }

  [[nodiscard]] bool awaitingBridge(const QString& providerId) const {
    return !providerId.isEmpty() && providerId == bridgedId_ && bridgedToken_ == token_;
  }

  void submit(const QString& providerId, const QString& prompt) override {
    const int token = ++token_;
    if (QPointer<DomBridge> bridge = bridges_.value(providerId)) {
      bridgedId_ = providerId;
      bridgedToken_ = token;
      bridge->arm(providerId, prompt);
      return;
    }
    bridgedId_.clear();
    const OrchestratorSnapshot snap = engine_->snapshot();
    QString prior;
    for (int i = snap.turns.size() - 1; i >= 0; --i) {
      if (!snap.turns.at(i).fromOperator && !snap.turns.at(i).code.isEmpty()) {
        prior = snap.turns.at(i).code;
        break;
      }
    }
    const QString role = OrchestratorEngine::roleName(
        OrchestratorEngine::roleForSeat(snap.seat, std::max(1, snap.panelCount), snap.round, snap.rounds));
    const QString pulse = role == QStringLiteral("critic") ? engine_->pulse() : QString();
    const BenchDraft draft = composeBench(role, snap.round, snap.task, snap.pendingOverride, prior, pulse);
    const QString reply = draft.prose + QStringLiteral("\n```cpp\n") + draft.code + QStringLiteral("```\n");
    const QString code = draft.code;
    const QString language = draft.language;
    QTimer::singleShot(delayMs_, context_, [this, token, providerId, reply, code, language] {
      if (token != token_) {
        return;
      }
      engine_->ingestReply(providerId, reply, code, language);
    });
  }

  void cancel(const QString& providerId) override {
    ++token_;
    if (QPointer<DomBridge> bridge = bridges_.value(providerId)) {
      bridge->cancel();
    }
    bridgedId_.clear();
  }

 private:
  OrchestratorEngine* engine_ = nullptr;
  QObject* context_ = nullptr;
  int delayMs_ = 420;
  int token_ = 0;
  int bridgedToken_ = 0;
  QString bridgedId_;
  QHash<QString, QPointer<DomBridge>> bridges_;
};

HandlerDock::HandlerDock(QWidget* parent) : QWidget(parent) {
  engine_ = new OrchestratorEngine(this);
  transport_ = new DockTransport(engine_, this);
  engine_->setTransport(transport_);
  buildUi();
  connect(engine_, &OrchestratorEngine::stateChanged, this, &HandlerDock::onState);
  connect(engine_, &OrchestratorEngine::turnPosted, this, &HandlerDock::onTurn);
  connect(engine_, &OrchestratorEngine::codeReady, this, &HandlerDock::onCode);
  connect(engine_, &OrchestratorEngine::engineFailed, this, &HandlerDock::onFailed);
  refreshButtons();
}

bool HandlerDock::applyDocuments(const QJsonObject& modes, const QJsonObject& selectors, QString* error) {
  modes_ = modes;
  providers_.clear();
  builtinIds_.clear();
  const QJsonArray list = selectors.value(QStringLiteral("providers")).toArray();
  for (const QJsonValue& value : list) {
    const QJsonObject object = value.toObject();
    const QString id = object.value(QStringLiteral("id")).toString();
    if (id.isEmpty()) {
      continue;
    }
    providers_.push_back(qMakePair(id, object.value(QStringLiteral("displayName")).toString(id)));
    builtinIds_.insert(id);
  }
  if (providers_.size() < 2) {
    if (error != nullptr) {
      *error = QStringLiteral("Need at least two providers");
    }
    return false;
  }
  QString loadError;
  if (!engine_->loadModes(modes, &loadError)) {
    if (error != nullptr) {
      *error = loadError;
    }
    return false;
  }
  refillProviders();
  const QString active = modes.value(QStringLiteral("activeModeId")).toString();
  return setModeId(active.isEmpty() ? QStringLiteral("beginner") : active);
}

bool HandlerDock::setModeId(const QString& modeId) {
  QString error;
  if (!engine_->setActiveMode(modeId, &error)) {
    stateLabel_->setText(error);
    mark(stateLabel_, "danger");
    return false;
  }
  modeId_ = modeId;
  applyCaps();
  refreshButtons();
  return true;
}

void HandlerDock::setBenchDelayMs(int milliseconds) { transport_->setDelay(milliseconds); }

void HandlerDock::attachBridge(const QString& providerId, DomBridge* bridge) {
  if (providerId.isEmpty() || bridge == nullptr) {
    return;
  }
  bridges_.insert(providerId, bridge);
  transport_->attach(providerId, bridge);
  disconnect(bridge, &DomBridge::resultReady, this, &HandlerDock::onBridgeCode);
  disconnect(bridge, &DomBridge::bridgeFailed, this, &HandlerDock::onBridgeFail);
  connect(bridge, &DomBridge::resultReady, this, &HandlerDock::onBridgeCode);
  connect(bridge, &DomBridge::bridgeFailed, this, &HandlerDock::onBridgeFail);
}

OrchestratorEngine* HandlerDock::engine() const { return engine_; }

QString HandlerDock::editorText() const { return editor_->toPlainText(); }

QStringList HandlerDock::providerIds() const {
  QStringList ids;
  ids.reserve(providers_.size());
  for (const auto& provider : providers_) {
    ids.push_back(provider.first);
  }
  return ids;
}

QString HandlerDock::lastScanSummary() const { return lastScanSummary_; }

bool HandlerDock::addScannedInterface(const QString& name, const QString& html, QString* error) {
  const ScanReport report = InterfaceScanner::scanHtml(html, name);
  if (!report.ok) {
    lastScanSummary_ = report.error;
    if (scanReport_ != nullptr) {
      scanReport_->setText(report.error);
    }
    if (error != nullptr) {
      *error = report.error;
    }
    return false;
  }
  if (builtinIds_.contains(report.id)) {
    const QString message = QStringLiteral("That name belongs to a built-in seat.");
    lastScanSummary_ = message;
    if (scanReport_ != nullptr) {
      scanReport_->setText(message);
    }
    if (error != nullptr) {
      *error = message;
    }
    return false;
  }
  QStringList lines;
  for (const ScanHit& hit : report.hits) {
    lines.push_back(hit.role + QLatin1Char(' ') + hit.confidence + QLatin1Char(' ') + hit.selector);
  }
  lastScanSummary_ = lines.join(QLatin1Char('\n'));
  if (scanReport_ != nullptr) {
    scanReport_->setText(lastScanSummary_);
  }
  bool found = false;
  const QString display = report.provider.value(QStringLiteral("displayName")).toString(name.trimmed());
  for (auto& provider : providers_) {
    if (provider.first == report.id) {
      provider.second = display;
      found = true;
      break;
    }
  }
  if (!found) {
    providers_.push_back(qMakePair(report.id, display));
  }
  refillProviders();
  return true;
}

void HandlerDock::onScanAi() {
  QString html = scanPaste_ != nullptr ? scanPaste_->toPlainText() : QString();
  if (html.trimmed().isEmpty()) {
    const QString source = scanSource_ != nullptr ? scanSource_->currentData().toString() : QStringLiteral("northwind");
    html = source == QStringLiteral("ledger") ? InterfaceScanner::ledgerHtml() : InterfaceScanner::northwindHtml();
  }
  QString error;
  addScannedInterface(scanName_ != nullptr ? scanName_->text() : QString(), html, &error);
}

void HandlerDock::buildUi() {
  auto* root = new QVBoxLayout(this);
  root->setContentsMargins(0, 0, 0, 0);
  root->setSpacing(0);

  auto* controls = new QWidget(this);
  auto* controlsLayout = new QHBoxLayout(controls);
  controlsLayout->setContentsMargins(12, 8, 12, 8);
  controlsLayout->setSpacing(6);
  seatA_ = new QComboBox(controls);
  seatB_ = new QComboBox(controls);
  seatC_ = new QComboBox(controls);
  seatA_->setAccessibleName(QStringLiteral("Panel 1"));
  seatB_->setAccessibleName(QStringLiteral("Panel 2"));
  seatC_->setAccessibleName(QStringLiteral("Panel 3"));
  rounds_ = new QSpinBox(controls);
  rounds_->setAccessibleName(QStringLiteral("Conversation rounds"));
  rounds_->setMinimum(1);
  rounds_->setMaximum(1);
  rounds_->setPrefix(QStringLiteral("rounds "));
  startButton_ = new QPushButton(QStringLiteral("Start"), controls);
  pauseButton_ = new QPushButton(QStringLiteral("Pause"), controls);
  resumeButton_ = new QPushButton(QStringLiteral("Resume"), controls);
  stopButton_ = new QPushButton(QStringLiteral("Stop"), controls);
  mark(startButton_, "primary");
  mark(pauseButton_, "ghost");
  mark(resumeButton_, "ghost");
  mark(stopButton_, "danger");
  controlsLayout->addWidget(seatA_, 1);
  controlsLayout->addWidget(seatB_, 1);
  controlsLayout->addWidget(seatC_, 1);
  controlsLayout->addWidget(rounds_);
  controlsLayout->addWidget(startButton_);
  controlsLayout->addWidget(pauseButton_);
  controlsLayout->addWidget(resumeButton_);
  controlsLayout->addWidget(stopButton_);
  root->addWidget(controls);

  task_ = new QLineEdit(this);
  task_->setAccessibleName(QStringLiteral("Task"));
  task_->setPlaceholderText(QStringLiteral("Task for the tandem"));
  task_->setText(QStringLiteral("Write a C++ function that clamps an int to a closed range."));
  root->addWidget(task_);

  auto* scanHost = new QWidget(this);
  auto* scanLayout = new QHBoxLayout(scanHost);
  scanLayout->setContentsMargins(12, 4, 12, 4);
  scanLayout->setSpacing(6);
  scanName_ = new QLineEdit(scanHost);
  scanName_->setAccessibleName(QStringLiteral("AI name"));
  scanName_->setPlaceholderText(QStringLiteral("Name the AI"));
  scanName_->setText(QStringLiteral("Northwind"));
  scanSource_ = new QComboBox(scanHost);
  scanSource_->setAccessibleName(QStringLiteral("Page source"));
  scanSource_->addItem(QStringLiteral("Northwind capture"), QStringLiteral("northwind"));
  scanSource_->addItem(QStringLiteral("Ledger capture"), QStringLiteral("ledger"));
  scanPaste_ = new QPlainTextEdit(scanHost);
  scanPaste_->setAccessibleName(QStringLiteral("Page markup"));
  scanPaste_->setPlaceholderText(QStringLiteral("Paste a page, or leave blank to use the capture"));
  scanPaste_->setMaximumHeight(64);
  scanButton_ = new QPushButton(QStringLiteral("Scan AI"), scanHost);
  mark(scanButton_, "ghost");
  scanReport_ = new QLabel(scanHost);
  scanReport_->setWordWrap(true);
  mark(scanReport_, "subtle");
  scanLayout->addWidget(scanName_);
  scanLayout->addWidget(scanSource_);
  scanLayout->addWidget(scanPaste_, 1);
  scanLayout->addWidget(scanButton_);
  root->addWidget(scanHost);
  root->addWidget(scanReport_);

  auto* metaHost = new QWidget(this);
  auto* meta = new QHBoxLayout(metaHost);
  meta->setContentsMargins(12, 4, 12, 4);
  stateLabel_ = new QLabel(QStringLiteral("Idle"), metaHost);
  capLabel_ = new QLabel(metaHost);
  mark(stateLabel_, "muted");
  mark(capLabel_, "subtle");
  meta->addWidget(stateLabel_);
  meta->addStretch(1);
  meta->addWidget(capLabel_);
  root->addWidget(metaHost);

  auto* split = new QSplitter(Qt::Horizontal, this);
  debate_ = new QPlainTextEdit(split);
  debate_->setReadOnly(true);
  debate_->setFont(ThemeEngine::instance().monoFont(12));
  debate_->setPlaceholderText(QStringLiteral("Tandem debate"));
  editor_ = new QPlainTextEdit(split);
  editor_->setObjectName(QStringLiteral("handlerEditor"));
  editor_->setReadOnly(true);
  editor_->setFont(ThemeEngine::instance().monoFont(12));
  editor_->setPlaceholderText(QStringLiteral("Editor"));
  split->setStretchFactor(0, 1);
  split->setStretchFactor(1, 1);
  root->addWidget(split, 1);

  auto* injectHost = new QWidget(this);
  auto* injectLayout = new QHBoxLayout(injectHost);
  injectLayout->setContentsMargins(12, 8, 12, 8);
  inject_ = new QLineEdit(injectHost);
  inject_->setAccessibleName(QStringLiteral("Manual override"));
  inject_->setPlaceholderText(QStringLiteral("Pause, then inject an override"));
  injectButton_ = new QPushButton(QStringLiteral("Inject"), injectHost);
  mark(injectButton_, "primary");
  injectLayout->addWidget(inject_, 1);
  injectLayout->addWidget(injectButton_);
  root->addWidget(injectHost);

  connect(startButton_, &QPushButton::clicked, this, &HandlerDock::onStart);
  connect(pauseButton_, &QPushButton::clicked, this, &HandlerDock::onPause);
  connect(resumeButton_, &QPushButton::clicked, this, &HandlerDock::onResume);
  connect(stopButton_, &QPushButton::clicked, this, &HandlerDock::onStop);
  connect(injectButton_, &QPushButton::clicked, this, &HandlerDock::onInject);
  connect(inject_, &QLineEdit::returnPressed, this, &HandlerDock::onInject);
  connect(inject_, &QLineEdit::textChanged, this, [this](const QString&) { refreshButtons(); });
  connect(scanButton_, &QPushButton::clicked, this, &HandlerDock::onScanAi);
}

void HandlerDock::refillProviders() {
  const QString a = seatA_->currentData().toString();
  const QString b = seatB_->currentData().toString();
  const QString c = seatC_->currentData().toString();
  for (QComboBox* box : {seatA_, seatB_, seatC_}) {
    box->clear();
    for (const auto& provider : providers_) {
      box->addItem(provider.second, provider.first);
    }
  }
  auto pick = [](QComboBox* box, const QString& id, int fallback) {
    const int index = box->findData(id);
    box->setCurrentIndex(index >= 0 ? index : std::min(fallback, box->count() - 1));
  };
  pick(seatA_, a.isEmpty() ? QStringLiteral("chatgpt") : a, 0);
  pick(seatB_, b.isEmpty() ? QStringLiteral("claude") : b, 1);
  pick(seatC_, c.isEmpty() ? QStringLiteral("gemini") : c, 2);
}

void HandlerDock::applyCaps() {
  const int panelCap = engine_->maxPanels();
  const int roundCap = engine_->maxRounds();
  seatC_->setVisible(panelCap >= 3);
  rounds_->setMaximum(std::max(1, roundCap));
  if (rounds_->value() > roundCap) {
    rounds_->setValue(roundCap);
  }
  const ModeFrame* frame = engine_->mode();
  QString cap = frame != nullptr ? frame->name : modeId_;
  cap += QStringLiteral(" · %1 panels · %2 round cap").arg(panelCap).arg(roundCap);
  if (frame != nullptr && !frame->tandemDebate) {
    cap += QStringLiteral(" · tandem flag off");
  }
  capLabel_->setText(cap);
}

void HandlerDock::refreshButtons() {
  const OrchestratorState state = engine_->state();
  const bool live = state == OrchestratorState::Arming || state == OrchestratorState::AwaitingReply ||
                    state == OrchestratorState::Extracting;
  const bool paused = state == OrchestratorState::Paused;
  const bool idleLike = state == OrchestratorState::Idle || state == OrchestratorState::Complete ||
                        state == OrchestratorState::Failed || state == OrchestratorState::Cancelled;
  startButton_->setEnabled(idleLike);
  pauseButton_->setEnabled(live);
  resumeButton_->setEnabled(paused);
  stopButton_->setEnabled(!idleLike);
  injectButton_->setEnabled(paused && !inject_->text().trimmed().isEmpty());
}

void HandlerDock::appendTurn(const DebateTurn& turn) {
  QString block;
  if (turn.fromOperator) {
    block = QStringLiteral("operator override\n");
    block += turn.reply;
    block += QStringLiteral("\n\n");
  } else {
    block = QStringLiteral("round ");
    block += QString::number(turn.round);
    block += QStringLiteral(" · ");
    block += turn.role;
    block += QStringLiteral(" · ");
    block += turn.providerId;
    block += QLatin1Char('\n');
    block += turn.reply;
    block += QStringLiteral("\n```");
    block += turn.language;
    block += QLatin1Char('\n');
    block += turn.code;
    block += QStringLiteral("```\n\n");
  }
  debate_->moveCursor(QTextCursor::End);
  debate_->insertPlainText(block);
  debate_->moveCursor(QTextCursor::End);
}

void HandlerDock::onState(int state) {
  const auto current = static_cast<OrchestratorState>(state);
  stateLabel_->setText(stateName(current));
  if (current == OrchestratorState::Failed) {
    mark(stateLabel_, "danger");
  } else if (current == OrchestratorState::Complete) {
    mark(stateLabel_, "ok");
  } else if (current == OrchestratorState::Paused) {
    mark(stateLabel_, "warn");
  } else if (current == OrchestratorState::AwaitingReply || current == OrchestratorState::Arming) {
    mark(stateLabel_, "accent");
  } else {
    mark(stateLabel_, "muted");
  }
  stateLabel_->style()->unpolish(stateLabel_);
  stateLabel_->style()->polish(stateLabel_);
  refreshButtons();
}

void HandlerDock::onTurn(int, int, const QString&) {
  const OrchestratorSnapshot snap = engine_->snapshot();
  if (snap.turns.isEmpty()) {
    return;
  }
  appendTurn(snap.turns.last());
}

void HandlerDock::onCode(const QString& code, const QString& language) {
  editor_->setPlainText(code);
  stateLabel_->setText(QStringLiteral("Editor received %1").arg(language));
  mark(stateLabel_, "ok");
  stateLabel_->style()->unpolish(stateLabel_);
  stateLabel_->style()->polish(stateLabel_);
}

void HandlerDock::onFailed(const QString& reason) {
  stateLabel_->setText(reason);
  mark(stateLabel_, "danger");
  refreshButtons();
}

void HandlerDock::onStart() {
  QStringList ids{seatA_->currentData().toString(), seatB_->currentData().toString()};
  if (seatC_->isVisible()) {
    ids.push_back(seatC_->currentData().toString());
  }
  QString error;
  if (!engine_->setPanelIds(ids, &error) || !engine_->setRoundCount(rounds_->value(), &error)) {
    stateLabel_->setText(error);
    mark(stateLabel_, "danger");
    return;
  }
  engine_->setTask(task_->text());
  debate_->clear();
  editor_->clear();
  engine_->start();
}

void HandlerDock::onPause() { engine_->pause(); }
void HandlerDock::onResume() { engine_->resume(); }
void HandlerDock::onStop() { engine_->cancelRun(); }

void HandlerDock::onInject() {
  QString error;
  if (!engine_->inject(inject_->text(), &error)) {
    stateLabel_->setText(error);
    mark(stateLabel_, "danger");
    return;
  }
  inject_->clear();
  refreshButtons();
}

void HandlerDock::onBridgeCode(const QString& providerId, const QString& code) {
  if (!transport_->awaitingBridge(providerId)) {
    return;
  }
  QString text = code;
  QString language = QStringLiteral("cpp");
  if (DomBridge* bridge = bridges_.value(providerId)) {
    const BridgeResult result = bridge->lastResult();
    if (!result.text.isEmpty()) {
      text = result.text;
    }
    if (!result.language.isEmpty()) {
      language = result.language;
    }
  }
  engine_->ingestReply(providerId, text, code, language);
}

void HandlerDock::onBridgeFail(const QString& reason) {
  const QString providerId = engine_->snapshot().pendingProvider;
  if (!transport_->awaitingBridge(providerId)) {
    return;
  }
  engine_->ingestFailure(providerId, reason.isEmpty() ? QStringLiteral("panel failed") : reason);
}

}  // namespace symphony
