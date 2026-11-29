#pragma once

#include <QJsonObject>
#include <QObject>
#include <QString>
#include <QStringList>
#include <QVector>

namespace symphony {

enum class OrchestratorState {
  Idle,
  Arming,
  AwaitingReply,
  Paused,
  Extracting,
  Complete,
  Failed,
  Cancelled,
};

enum class SeatRole {
  Proposer,
  Critic,
  Referee,
};

struct ModeFrame {
  QString id;
  QString name;
  QString preamble;
  QString verbosity;
  QString commentDensityName;
  QString architecturalDepthName;
  QString outputShape;
  double explanationVerbosity = 0.5;
  double commentDensity = 0.5;
  double architecturalDepth = 0.5;
  double temperature = 0.2;
  int tandemRoundLimit = 1;
  int panelSlots = 2;
  bool tandemDebate = false;
  bool allowUnlimitedTandem = false;
  QString promptWrapper;
};

struct DebateTurn {
  int round = 0;
  int seat = 0;
  QString providerId;
  QString role;
  QString prompt;
  QString reply;
  QString code;
  QString language;
  bool fromOperator = false;
};

struct OrchestratorSnapshot {
  OrchestratorState state = OrchestratorState::Idle;
  int round = 0;
  int rounds = 1;
  int seat = 0;
  int panelCount = 0;
  QString pendingProvider;
  QString pendingOverride;
  QString task;
  QString error;
  QString finalCode;
  QString finalLanguage;
  QStringList panels;
  QVector<DebateTurn> turns;
  bool converged = false;
};

// One docked page. submit() must later call OrchestratorEngine::ingestReply or ingestFailure.
// cancel() drops an in-flight reply; a late reply is ignored.
class PanelTransport {
 public:
  virtual ~PanelTransport() = default;
  virtual void submit(const QString& providerId, const QString& prompt) = 0;
  virtual void cancel(const QString& providerId) = 0;
};

struct BenchDraft {
  QString prose;
  QString code;
  QString language;
};

// Deterministic local speaker used when a provider page is not attached.
BenchDraft composeBench(const QString& role, int round, const QString& task, const QString& overrideText,
                        const QString& priorCode, const QString& pulse = {});

class OrchestratorEngine final : public QObject {
  Q_OBJECT

 public:
  explicit OrchestratorEngine(QObject* parent = nullptr);

  [[nodiscard]] bool loadModes(const QJsonObject& root, QString* error);
  [[nodiscard]] bool setActiveMode(const QString& modeId, QString* error);
  [[nodiscard]] const ModeFrame* mode() const;

  void setTransport(PanelTransport* transport);

  [[nodiscard]] bool setPanelIds(const QStringList& ids, QString* error);
  [[nodiscard]] bool setRoundCount(int rounds, QString* error);
  void setTask(const QString& task);
  void setContext(const QString& context);
  void setPulse(const QString& note);
  [[nodiscard]] QString context() const;
  [[nodiscard]] QString pulse() const;

  [[nodiscard]] QStringList panelIds() const;
  [[nodiscard]] int roundCount() const;
  [[nodiscard]] int maxRounds() const;
  [[nodiscard]] int maxPanels() const;
  [[nodiscard]] QString task() const;

  void start();
  void pause();
  void resume();
  void cancelRun();
  [[nodiscard]] bool inject(const QString& text, QString* error);

  void ingestReply(const QString& providerId, const QString& text, const QString& code, const QString& language);
  void ingestFailure(const QString& providerId, const QString& reason);

  [[nodiscard]] OrchestratorState state() const;
  [[nodiscard]] OrchestratorSnapshot snapshot() const;

  [[nodiscard]] static QString roleName(SeatRole role);
  [[nodiscard]] static SeatRole roleForSeat(int seat, int panelCount, int round, int rounds);
  [[nodiscard]] static QString wrapPrompt(const ModeFrame& mode, const QString& userText);
  [[nodiscard]] static QString extractFence(const QString& text, QString* language);

 signals:
  void stateChanged(int state);
  void turnPosted(int round, int seat, const QString& providerId);
  void codeReady(const QString& code, const QString& language);
  void engineFailed(const QString& reason);

 private:
  void setState(OrchestratorState state);
  void fail(const QString& reason);
  void dispatch();
  void finish();
  void advance();
  [[nodiscard]] bool sequenceDone() const;
  [[nodiscard]] QString promptFor(int round, int seat) const;
  [[nodiscard]] QString transcriptBlock() const;

  QJsonObject modes_;
  ModeFrame mode_;
  bool modeLoaded_ = false;
  PanelTransport* transport_ = nullptr;
  QStringList panels_;
  int rounds_ = 1;
  QString task_;
  QString context_;
  QString pulse_;
  bool converged_ = false;
  OrchestratorState state_ = OrchestratorState::Idle;
  int round_ = 0;
  int seat_ = 0;
  QString pendingProvider_;
  QString pendingPrompt_;
  QString pendingOverride_;
  QString error_;
  QString finalCode_;
  QString finalLanguage_;
  QVector<DebateTurn> turns_;
};

}  // namespace symphony
