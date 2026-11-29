#pragma once

#include "orchestrator/OrchestratorEngine.h"

#include <QHash>
#include <QJsonObject>
#include <QPair>
#include <QPointer>
#include <QSet>
#include <QString>
#include <QVector>
#include <QWidget>

class QComboBox;
class QLineEdit;
class QPlainTextEdit;
class QPushButton;
class QSpinBox;
class QLabel;
class QTimer;

namespace symphony {

class DomBridge;

// Visual tandem dock: 2 or 3 provider seats, round control, debate transcript,
// pause / inject, and the editor that receives the final block.
class HandlerDock final : public QWidget {
  Q_OBJECT

 public:
  explicit HandlerDock(QWidget* parent = nullptr);

  [[nodiscard]] bool applyDocuments(const QJsonObject& modes, const QJsonObject& selectors, QString* error);
  [[nodiscard]] bool setModeId(const QString& modeId);
  void setBenchDelayMs(int milliseconds);
  void attachBridge(const QString& providerId, DomBridge* bridge);

  [[nodiscard]] OrchestratorEngine* engine() const;
  [[nodiscard]] QString editorText() const;
  [[nodiscard]] bool addScannedInterface(const QString& name, const QString& html, QString* error);
  [[nodiscard]] QStringList providerIds() const;
  [[nodiscard]] QString lastScanSummary() const;

 private slots:
  void onState(int state);
  void onTurn(int round, int seat, const QString& providerId);
  void onCode(const QString& code, const QString& language);
  void onFailed(const QString& reason);
  void onStart();
  void onPause();
  void onResume();
  void onStop();
  void onInject();
  void onScanAi();
  void onBridgeCode(const QString& providerId, const QString& code);
  void onBridgeFail(const QString& reason);

 private:
  class DockTransport;

  void buildUi();
  void refillProviders();
  void applyCaps();
  void refreshButtons();
  void appendTurn(const DebateTurn& turn);
  void rememberBridge(const QString& providerId, DomBridge* bridge);

  OrchestratorEngine* engine_ = nullptr;
  DockTransport* transport_ = nullptr;
  QJsonObject modes_;
  QVector<QPair<QString, QString>> providers_;
  QHash<QString, QPointer<DomBridge>> bridges_;

  QComboBox* seatA_ = nullptr;
  QComboBox* seatB_ = nullptr;
  QComboBox* seatC_ = nullptr;
  QSpinBox* rounds_ = nullptr;
  QLineEdit* task_ = nullptr;
  QLineEdit* inject_ = nullptr;
  QPlainTextEdit* debate_ = nullptr;
  QPlainTextEdit* editor_ = nullptr;
  QLabel* stateLabel_ = nullptr;
  QLabel* capLabel_ = nullptr;
  QPushButton* startButton_ = nullptr;
  QPushButton* pauseButton_ = nullptr;
  QPushButton* resumeButton_ = nullptr;
  QPushButton* stopButton_ = nullptr;
  QPushButton* injectButton_ = nullptr;
  QLineEdit* scanName_ = nullptr;
  QComboBox* scanSource_ = nullptr;
  QPlainTextEdit* scanPaste_ = nullptr;
  QLabel* scanReport_ = nullptr;
  QPushButton* scanButton_ = nullptr;
  QSet<QString> builtinIds_;
  QString lastScanSummary_;
  QString modeId_;
};

}  // namespace symphony
