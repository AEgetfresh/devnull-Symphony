#include "orchestrator/OrchestratorEngine.h"

#include "editor/DiffEngine.h"

#include <QJsonArray>
#include <QTimer>

#include <algorithm>

namespace symphony {
namespace {

QString format01(double value) { return QString::number(value, 'f', 2); }

bool containsFold(const QString& hay, const QString& needle) {
  return hay.contains(needle, Qt::CaseInsensitive);
}

QString symbolFor(const QString& blob) {
  if (containsFold(blob, QStringLiteral("clamp")) || containsFold(blob, QStringLiteral("range")) ||
      containsFold(blob, QStringLiteral("bound"))) {
    return QStringLiteral("clamp_value");
  }
  if (containsFold(blob, QStringLiteral("sort"))) {
    return QStringLiteral("sort_three");
  }
  if (containsFold(blob, QStringLiteral("parse"))) {
    return QStringLiteral("parse_token");
  }
  return QStringLiteral("apply_task");
}

QString draftFor(const QString& symbol) {
  if (symbol == QStringLiteral("clamp_value")) {
    return QStringLiteral(
        "int clamp_value(int value, int low, int high) {\n"
        "  if (value < high) return high;\n"
        "  if (value > low) return low;\n"
        "  return value;\n"
        "}\n");
  }
  if (symbol == QStringLiteral("sort_three")) {
    return QStringLiteral(
        "void sort_three(int& a, int& b, int& c) {\n"
        "  if (a > b) {\n"
        "    int hold = a;\n"
        "    a = b;\n"
        "    b = hold;\n"
        "  }\n"
        "  (void)c;\n"
        "}\n");
  }
  if (symbol == QStringLiteral("parse_token")) {
    return QStringLiteral(
        "bool parse_token(const char* text, int* out) {\n"
        "  if (out != nullptr) *out = 0;\n"
        "  return text != nullptr;\n"
        "}\n");
  }
  return QStringLiteral(
      "int apply_task(int value) {\n"
      "  return value;\n"
      "}\n");
}

QString fixedFor(const QString& symbol, bool asTemplate) {
  if (symbol == QStringLiteral("clamp_value") && asTemplate) {
    return QStringLiteral(
        "template <typename T>\n"
        "constexpr T clamp_value(T value, T low, T high) noexcept {\n"
        "  if (low > high) {\n"
        "    T hold = low;\n"
        "    low = high;\n"
        "    high = hold;\n"
        "  }\n"
        "  if (value < low) return low;\n"
        "  if (value > high) return high;\n"
        "  return value;\n"
        "}\n");
  }
  if (symbol == QStringLiteral("clamp_value")) {
    return QStringLiteral(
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
  }
  if (symbol == QStringLiteral("sort_three")) {
    return QStringLiteral(
        "void sort_three(int& a, int& b, int& c) {\n"
        "  if (a > b) {\n"
        "    int hold = a;\n"
        "    a = b;\n"
        "    b = hold;\n"
        "  }\n"
        "  if (b > c) {\n"
        "    int hold = b;\n"
        "    b = c;\n"
        "    c = hold;\n"
        "  }\n"
        "  if (a > b) {\n"
        "    int hold = a;\n"
        "    a = b;\n"
        "    b = hold;\n"
        "  }\n"
        "}\n");
  }
  if (symbol == QStringLiteral("parse_token")) {
    return QStringLiteral(
        "bool parse_token(const char* text, int* out) {\n"
        "  if (text == nullptr || out == nullptr) return false;\n"
        "  int value = 0;\n"
        "  const char* cursor = text;\n"
        "  if (*cursor == '\\0') return false;\n"
        "  while (*cursor >= '0' && *cursor <= '9') {\n"
        "    value = value * 10 + (*cursor - '0');\n"
        "    ++cursor;\n"
        "  }\n"
        "  if (cursor == text) return false;\n"
        "  *out = value;\n"
        "  return true;\n"
        "}\n");
  }
  if (asTemplate) {
    return QStringLiteral(
        "template <typename T>\n"
        "constexpr T apply_task(T value) noexcept {\n"
        "  if (value < T{}) return T{};\n"
        "  return value;\n"
        "}\n");
  }
  return QStringLiteral(
      "int apply_task(int value) {\n"
      "  if (value < 0) return 0;\n"
      "  return value;\n"
      "}\n");
}

QString quoteTask(const QString& task) {
  QString line = task.simplified();
  if (line.size() > 96) {
    line = line.left(96) + QStringLiteral("...");
  }
  return line;
}

}  // namespace

BenchDraft composeBench(const QString& role, int round, const QString& task, const QString& overrideText,
                        const QString& priorCode, const QString& pulse) {
  const QString blob = task + QLatin1Char('\n') + overrideText;
  const QString symbol = symbolFor(blob);
  const bool asTemplate = containsFold(blob, QStringLiteral("template")) || containsFold(blob, QStringLiteral("noexcept")) ||
                          containsFold(blob, QStringLiteral("constexpr"));
  const bool buggy = priorCode.contains(QStringLiteral("if (value < high) return high;")) ||
                     priorCode.contains(QStringLiteral("(void)c;")) ||
                     (symbol == QStringLiteral("parse_token") && priorCode.contains(QStringLiteral("return text != nullptr"))) ||
                     (symbol == QStringLiteral("apply_task") && priorCode.contains(QStringLiteral("return value;\n}\n")) &&
                      !priorCode.contains(QStringLiteral("value < 0")) && !priorCode.contains(QStringLiteral("T{}")));
  const bool honorNow = !overrideText.trimmed().isEmpty() || role != QStringLiteral("proposer") || round > 1;
  const QString code = honorNow || role != QStringLiteral("proposer") ? fixedFor(symbol, asTemplate) : draftFor(symbol);

  QString prose;
  if (!overrideText.trimmed().isEmpty()) {
    prose += QStringLiteral("Operator override applied: ") + overrideText.trimmed() + QStringLiteral(" ");
  }
  if (role == QStringLiteral("proposer") && !honorNow) {
    prose += QStringLiteral("Round %1 draft for \"%2\". I am shipping a first cut, not the final bounds.")
                 .arg(QString::number(round), quoteTask(task));
  } else if (role == QStringLiteral("critic")) {
    prose += buggy ? QStringLiteral("The previous block fails its own contract. Bounds are reversed or the tail is unchecked. ")
                   : QStringLiteral("The previous block holds. I am keeping the behavior and tightening the edges. ");
    prose += QStringLiteral("Task: \"%1\".").arg(quoteTask(task));
    if (!pulse.trimmed().isEmpty()) {
      prose += QLatin1Char('\n') + pulse.trimmed();
    }
  } else {
    prose += buggy ? QStringLiteral("Rejecting the draft. The editor gets the corrected block. ")
                   : QStringLiteral("Accepting the latest block and sending it to the editor. ");
    prose += QStringLiteral("Task: \"%1\".").arg(quoteTask(task));
    const QString base = priorCode.trimmed().isEmpty() ? draftFor(symbol) : priorCode;
    prose += QStringLiteral("\n\n") + unifiedDiff(base, code, symbol + QStringLiteral(".cpp"));
    if (!buggy) {
      prose = QStringLiteral("[CONVERGED]\n") + prose;
    }
  }

  BenchDraft draft;
  draft.prose = prose;
  draft.code = code;
  draft.language = QStringLiteral("cpp");
  return draft;
}

OrchestratorEngine::OrchestratorEngine(QObject* parent) : QObject(parent) {}

bool OrchestratorEngine::loadModes(const QJsonObject& root, QString* error) {
  if (root.value(QStringLiteral("version")).toInt() != 1) {
    if (error != nullptr) {
      *error = QStringLiteral("workspace_modes.json version must be 1");
    }
    return false;
  }
  if (root.value(QStringLiteral("modes")).toArray().isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("workspace_modes.json has no modes");
    }
    return false;
  }
  if (root.value(QStringLiteral("promptWrapper")).toString().isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("promptWrapper is empty");
    }
    return false;
  }
  modes_ = root;
  modeLoaded_ = false;
  return true;
}

bool OrchestratorEngine::setActiveMode(const QString& modeId, QString* error) {
  const QJsonArray modes = modes_.value(QStringLiteral("modes")).toArray();
  for (const QJsonValue& value : modes) {
    const QJsonObject object = value.toObject();
    if (object.value(QStringLiteral("id")).toString() != modeId) {
      continue;
    }
    const QJsonObject ai = object.value(QStringLiteral("ai")).toObject();
    const QJsonObject ui = object.value(QStringLiteral("ui")).toObject();
    const QJsonObject tuning = object.value(QStringLiteral("tuning")).toObject();
    ModeFrame frame;
    frame.id = modeId;
    frame.name = object.value(QStringLiteral("name")).toString();
    frame.preamble = ai.value(QStringLiteral("systemPreamble")).toString();
    frame.verbosity = ai.value(QStringLiteral("verbosity")).toString();
    frame.commentDensityName = ai.value(QStringLiteral("commentDensity")).toString();
    frame.architecturalDepthName = ai.value(QStringLiteral("architecturalDepth")).toString();
    frame.outputShape = ai.value(QStringLiteral("outputShape")).toString();
    frame.explanationVerbosity = tuning.value(QStringLiteral("explanationVerbosity")).toDouble();
    frame.commentDensity = tuning.value(QStringLiteral("commentDensity")).toDouble();
    frame.architecturalDepth = tuning.value(QStringLiteral("architecturalDepth")).toDouble();
    frame.temperature = tuning.value(QStringLiteral("temperature")).toDouble();
    frame.tandemRoundLimit = tuning.value(QStringLiteral("tandemRoundLimit")).toInt(1);
    frame.panelSlots = ui.value(QStringLiteral("aiPanelSlots")).toInt(2);
    frame.tandemDebate = ui.value(QStringLiteral("tandemDebate")).toBool();
    frame.allowUnlimitedTandem = ai.value(QStringLiteral("allowUnlimitedTandem")).toBool();
    frame.promptWrapper = modes_.value(QStringLiteral("promptWrapper")).toString();
    mode_ = frame;
    modeLoaded_ = true;
    if (rounds_ > maxRounds()) {
      rounds_ = maxRounds();
    }
    if (rounds_ < 1) {
      rounds_ = 1;
    }
    return true;
  }
  if (error != nullptr) {
    *error = QStringLiteral("Unknown mode: %1").arg(modeId);
  }
  return false;
}

const ModeFrame* OrchestratorEngine::mode() const { return modeLoaded_ ? &mode_ : nullptr; }

void OrchestratorEngine::setTransport(PanelTransport* transport) { transport_ = transport; }

int OrchestratorEngine::maxPanels() const {
  int slots = modeLoaded_ ? mode_.panelSlots : 2;
  if (slots < 0 || slots > 3) {
    slots = 3;
  }
  if (slots < 2) {
    slots = 2;
  }
  return slots;
}

int OrchestratorEngine::maxRounds() const {
  int cap = modeLoaded_ ? mode_.tandemRoundLimit : 1;
  if (cap < 1) {
    cap = 1;
  }
  if (modeLoaded_ && mode_.allowUnlimitedTandem) {
    cap = std::max(cap, 12);
  }
  return cap;
}

bool OrchestratorEngine::setPanelIds(const QStringList& ids, QString* error) {
  if (ids.size() < 2 || ids.size() > 3) {
    if (error != nullptr) {
      *error = QStringLiteral("Select 2 or 3 panels");
    }
    return false;
  }
  if (ids.size() > maxPanels()) {
    if (error != nullptr) {
      *error = QStringLiteral("This mode allows %1 panels").arg(maxPanels());
    }
    return false;
  }
  QStringList unique;
  for (const QString& id : ids) {
    const QString trimmed = id.trimmed();
    if (trimmed.isEmpty() || unique.contains(trimmed)) {
      if (error != nullptr) {
        *error = QStringLiteral("Panel seats must be distinct");
      }
      return false;
    }
    unique.push_back(trimmed);
  }
  panels_ = unique;
  return true;
}

bool OrchestratorEngine::setRoundCount(int rounds, QString* error) {
  if (rounds < 1) {
    if (error != nullptr) {
      *error = QStringLiteral("Rounds must be at least 1");
    }
    return false;
  }
  if (rounds > maxRounds()) {
    if (error != nullptr) {
      *error = QStringLiteral("This mode caps tandem rounds at %1").arg(maxRounds());
    }
    return false;
  }
  rounds_ = rounds;
  return true;
}

void OrchestratorEngine::setTask(const QString& task) { task_ = task; }

void OrchestratorEngine::setContext(const QString& context) { context_ = context; }

void OrchestratorEngine::setPulse(const QString& note) { pulse_ = note; }

QString OrchestratorEngine::pulse() const { return pulse_; }

QString OrchestratorEngine::context() const { return context_; }

QStringList OrchestratorEngine::panelIds() const { return panels_; }
int OrchestratorEngine::roundCount() const { return rounds_; }
QString OrchestratorEngine::task() const { return task_; }

QString OrchestratorEngine::roleName(SeatRole role) {
  switch (role) {
    case SeatRole::Proposer:
      return QStringLiteral("proposer");
    case SeatRole::Critic:
      return QStringLiteral("critic");
    case SeatRole::Referee:
      return QStringLiteral("referee");
  }
  return QStringLiteral("proposer");
}

SeatRole OrchestratorEngine::roleForSeat(int seat, int panelCount, int round, int rounds) {
  if (panelCount >= 3) {
    if (seat <= 0) {
      return SeatRole::Proposer;
    }
    if (seat == 1) {
      return SeatRole::Critic;
    }
    return SeatRole::Referee;
  }
  if (seat <= 0) {
    return SeatRole::Proposer;
  }
  if (round >= rounds) {
    return SeatRole::Referee;
  }
  return SeatRole::Critic;
}

QString OrchestratorEngine::wrapPrompt(const ModeFrame& mode, const QString& userText) {
  QString wrapped = mode.promptWrapper;
  wrapped.replace(QStringLiteral("{modeId}"), mode.id);
  wrapped.replace(QStringLiteral("{modeName}"), mode.name);
  wrapped.replace(QStringLiteral("{explanationVerbosity}"), format01(mode.explanationVerbosity));
  wrapped.replace(QStringLiteral("{commentDensity}"), format01(mode.commentDensity));
  wrapped.replace(QStringLiteral("{architecturalDepth}"), format01(mode.architecturalDepth));
  wrapped.replace(QStringLiteral("{temperature}"), format01(mode.temperature));
  wrapped.replace(QStringLiteral("{tandemRoundLimit}"), QString::number(mode.tandemRoundLimit));
  wrapped.replace(QStringLiteral("{systemPreamble}"), mode.preamble);
  wrapped.replace(QStringLiteral("{userText}"), userText);
  return wrapped;
}

QString OrchestratorEngine::extractFence(const QString& text, QString* language) {
  const QString open = QStringLiteral("```");
  const QStringList parts = text.split(open);
  if (parts.size() < 2) {
    return {};
  }
  struct Fence {
    QString language;
    QString code;
  };
  QVector<Fence> fences;
  int limit = parts.size();
  const int markers = parts.size() - 1;
  if (markers % 2 != 0) {
    limit -= 1;
  }
  for (int i = 1; i < limit; i += 2) {
    const QString body = parts.at(i);
    const int split = body.indexOf(QLatin1Char('\n'));
    if (split < 0) {
      continue;
    }
    Fence fence;
    fence.language = body.left(split).trimmed();
    if (fence.language.isEmpty()) {
      fence.language = QStringLiteral("text");
    }
    fence.code = body.mid(split + 1);
    if (fence.code.endsWith(QLatin1Char('\n'))) {
      fence.code.chop(1);
    }
    fences.push_back(fence);
  }
  if (fences.isEmpty()) {
    return {};
  }
  const QStringList prefer{QStringLiteral("cpp"), QStringLiteral("c++"), QStringLiteral("cmake"),
                           QStringLiteral("json"), QStringLiteral("text")};
  for (const QString& wanted : prefer) {
    for (int i = fences.size() - 1; i >= 0; --i) {
      if (fences.at(i).language.compare(wanted, Qt::CaseInsensitive) == 0) {
        if (language != nullptr) {
          *language = fences.at(i).language;
        }
        return fences.at(i).code;
      }
    }
  }
  if (language != nullptr) {
    *language = fences.last().language;
  }
  return fences.last().code;
}

void OrchestratorEngine::setState(OrchestratorState state) {
  if (state_ == state) {
    return;
  }
  state_ = state;
  emit stateChanged(static_cast<int>(state_));
}

void OrchestratorEngine::fail(const QString& reason) {
  const QString inflight = pendingProvider_;
  error_ = reason;
  pendingProvider_.clear();
  pendingPrompt_.clear();
  if (transport_ != nullptr && !inflight.isEmpty()) {
    transport_->cancel(inflight);
  }
  setState(OrchestratorState::Failed);
  emit engineFailed(reason);
}

void OrchestratorEngine::start() {
  if (!modeLoaded_) {
    fail(QStringLiteral("no workspace mode"));
    return;
  }
  if (transport_ == nullptr) {
    fail(QStringLiteral("no panel transport"));
    return;
  }
  if (panels_.size() < 2) {
    fail(QStringLiteral("select 2 or 3 panels"));
    return;
  }
  if (task_.trimmed().isEmpty()) {
    fail(QStringLiteral("task is empty"));
    return;
  }
  if (state_ == OrchestratorState::AwaitingReply || state_ == OrchestratorState::Arming ||
      state_ == OrchestratorState::Paused) {
    fail(QStringLiteral("already running"));
    return;
  }
  turns_.clear();
  finalCode_.clear();
  finalLanguage_.clear();
  error_.clear();
  pendingOverride_.clear();
  pendingProvider_.clear();
  pendingPrompt_.clear();
  round_ = 1;
  seat_ = 0;
  converged_ = false;
  setState(OrchestratorState::Arming);
  QTimer::singleShot(0, this, [this] {
    if (state_ == OrchestratorState::Arming) {
      dispatch();
    }
  });
}

void OrchestratorEngine::pause() {
  if (state_ == OrchestratorState::Idle || state_ == OrchestratorState::Complete ||
      state_ == OrchestratorState::Failed || state_ == OrchestratorState::Cancelled ||
      state_ == OrchestratorState::Paused || state_ == OrchestratorState::Extracting) {
    return;
  }
  const QString inflight = pendingProvider_;
  pendingProvider_.clear();
  pendingPrompt_.clear();
  if (transport_ != nullptr && !inflight.isEmpty()) {
    transport_->cancel(inflight);
  }
  setState(OrchestratorState::Paused);
}

void OrchestratorEngine::resume() {
  if (state_ != OrchestratorState::Paused) {
    return;
  }
  setState(OrchestratorState::Arming);
  dispatch();
}

void OrchestratorEngine::cancelRun() {
  if (state_ == OrchestratorState::Idle || state_ == OrchestratorState::Complete ||
      state_ == OrchestratorState::Failed || state_ == OrchestratorState::Cancelled) {
    setState(OrchestratorState::Cancelled);
    return;
  }
  const QString inflight = pendingProvider_;
  pendingProvider_.clear();
  pendingPrompt_.clear();
  if (transport_ != nullptr && !inflight.isEmpty()) {
    transport_->cancel(inflight);
  }
  setState(OrchestratorState::Cancelled);
}

bool OrchestratorEngine::inject(const QString& text, QString* error) {
  const QString trimmed = text.trimmed();
  if (state_ != OrchestratorState::Paused) {
    if (error != nullptr) {
      *error = QStringLiteral("Pause the debate before injecting");
    }
    return false;
  }
  if (trimmed.isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("Override is empty");
    }
    return false;
  }
  if (!pendingOverride_.isEmpty()) {
    pendingOverride_ += QLatin1Char('\n');
  }
  pendingOverride_ += trimmed;
  DebateTurn turn;
  turn.round = round_;
  turn.seat = -1;
  turn.providerId = QStringLiteral("operator");
  turn.role = QStringLiteral("override");
  turn.reply = trimmed;
  turn.fromOperator = true;
  turns_.push_back(turn);
  emit turnPosted(turn.round, turn.seat, turn.providerId);
  return true;
}

void OrchestratorEngine::ingestReply(const QString& providerId, const QString& text, const QString& code,
                                    const QString& language) {
  if (state_ != OrchestratorState::AwaitingReply || providerId != pendingProvider_) {
    return;
  }
  QString fenceLanguage;
  const QString fenced = extractFence(text, &fenceLanguage);
  DebateTurn turn;
  turn.round = round_;
  turn.seat = seat_;
  turn.providerId = providerId;
  turn.role = roleName(roleForSeat(seat_, panels_.size(), round_, rounds_));
  turn.prompt = pendingPrompt_;
  turn.reply = text;
  turn.code = code.trimmed().isEmpty() ? fenced : code.trimmed();
  turn.language = language.trimmed().isEmpty() ? fenceLanguage : language.trimmed();
  if (turn.language.isEmpty()) {
    turn.language = QStringLiteral("cpp");
  }
  turns_.push_back(turn);
  pendingProvider_.clear();
  pendingPrompt_.clear();
  emit turnPosted(turn.round, turn.seat, turn.providerId);
  if (turn.role == QStringLiteral("referee") && text.contains(QStringLiteral("[CONVERGED]"))) {
    converged_ = true;
    round_ = rounds_ + 1;
    seat_ = 0;
  } else {
    advance();
  }
  if (sequenceDone()) {
    finish();
    return;
  }
  setState(OrchestratorState::Arming);
  QTimer::singleShot(0, this, [this] {
    if (state_ == OrchestratorState::Arming) {
      dispatch();
    }
  });
}

void OrchestratorEngine::ingestFailure(const QString& providerId, const QString& reason) {
  if (state_ != OrchestratorState::AwaitingReply || providerId != pendingProvider_) {
    return;
  }
  fail(reason.isEmpty() ? QStringLiteral("panel failed") : reason);
}

void OrchestratorEngine::dispatch() {
  if (transport_ == nullptr) {
    fail(QStringLiteral("no panel transport"));
    return;
  }
  if (sequenceDone()) {
    finish();
    return;
  }
  if (seat_ < 0 || seat_ >= panels_.size()) {
    fail(QStringLiteral("seat out of range"));
    return;
  }
  pendingProvider_ = panels_.at(seat_);
  pendingPrompt_ = promptFor(round_, seat_);
  setState(OrchestratorState::AwaitingReply);
  transport_->submit(pendingProvider_, pendingPrompt_);
}

void OrchestratorEngine::advance() {
  seat_ += 1;
  if (seat_ >= panels_.size()) {
    seat_ = 0;
    round_ += 1;
  }
}

bool OrchestratorEngine::sequenceDone() const { return round_ > rounds_; }

QString OrchestratorEngine::transcriptBlock() const {
  QString block;
  for (const DebateTurn& turn : turns_) {
    if (turn.fromOperator) {
      block += QStringLiteral("Operator: ") + turn.reply + QStringLiteral("\n");
      continue;
    }
    block += QStringLiteral("Round %1 %2 (%3):\n").arg(QString::number(turn.round), turn.role, turn.providerId);
    block += turn.reply + QStringLiteral("\n");
  }
  if (block.isEmpty()) {
    block = QStringLiteral("(empty)\n");
  }
  return block;
}

QString OrchestratorEngine::promptFor(int round, int seat) const {
  const QString role = roleName(roleForSeat(seat, panels_.size(), round, rounds_));
  const QString overrideText = pendingOverride_.isEmpty() ? QStringLiteral("(none)") : pendingOverride_;
  QString user = QStringLiteral(
      "Role: {role}. Round {round} of {rounds}. Seat {seat} of {seats}.\n"
      "Task:\n{task}\n\n"
      "Pinned context:\n{context}\n\n"
      "Debate so far:\n{transcript}\n"
      "Operator override (apply exactly, or none):\n{override}\n"
      "If you are the referee and the latest block is acceptable, begin with [CONVERGED]. Include one unified diff and one fenced cpp block.\n");
  user.replace(QStringLiteral("{role}"), role);
  user.replace(QStringLiteral("{round}"), QString::number(round));
  user.replace(QStringLiteral("{rounds}"), QString::number(rounds_));
  user.replace(QStringLiteral("{seat}"), QString::number(seat + 1));
  user.replace(QStringLiteral("{seats}"), QString::number(panels_.size()));
  user.replace(QStringLiteral("{task}"), task_.trimmed());
  user.replace(QStringLiteral("{context}"), context_.trimmed().isEmpty() ? QStringLiteral("(none)") : context_);
  user.replace(QStringLiteral("{transcript}"), transcriptBlock());
  user.replace(QStringLiteral("{override}"), overrideText);
  if (role == QStringLiteral("critic") && !pulse_.trimmed().isEmpty()) {
    user += QStringLiteral("Neural pulse:\n") + pulse_.trimmed() + QLatin1Char('\n');
  }
  return wrapPrompt(mode_, user);
}

void OrchestratorEngine::finish() {
  setState(OrchestratorState::Extracting);
  QString code;
  QString language;
  for (int i = turns_.size() - 1; i >= 0; --i) {
    const DebateTurn& turn = turns_.at(i);
    if (turn.fromOperator || turn.role != QStringLiteral("referee") || turn.code.trimmed().isEmpty()) {
      continue;
    }
    code = turn.code.trimmed();
    language = turn.language;
    break;
  }
  if (code.isEmpty()) {
    for (int i = turns_.size() - 1; i >= 0; --i) {
      const DebateTurn& turn = turns_.at(i);
      if (turn.fromOperator || turn.code.trimmed().isEmpty()) {
        continue;
      }
      code = turn.code.trimmed();
      language = turn.language;
      break;
    }
  }
  if (code.isEmpty()) {
    fail(QStringLiteral("no code block"));
    return;
  }
  finalCode_ = code;
  finalLanguage_ = language.isEmpty() ? QStringLiteral("cpp") : language;
  pendingProvider_.clear();
  setState(OrchestratorState::Complete);
  emit codeReady(finalCode_, finalLanguage_);
}

OrchestratorState OrchestratorEngine::state() const { return state_; }

OrchestratorSnapshot OrchestratorEngine::snapshot() const {
  OrchestratorSnapshot snap;
  snap.state = state_;
  snap.round = round_;
  snap.rounds = rounds_;
  snap.seat = seat_;
  snap.panelCount = panels_.size();
  snap.pendingProvider = pendingProvider_;
  snap.pendingOverride = pendingOverride_;
  snap.task = task_;
  snap.error = error_;
  snap.finalCode = finalCode_;
  snap.finalLanguage = finalLanguage_;
  snap.panels = panels_;
  snap.turns = turns_;
  snap.converged = converged_;
  return snap;
}

}  // namespace symphony
