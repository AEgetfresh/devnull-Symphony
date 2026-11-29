#pragma once

#include "brain/Cabla.h"
#include "brain/CassBrain.h"
#include "brain/SettingsStore.h"
#include "sign/ArtifactSigner.h"

#include <QJsonObject>
#include <QMainWindow>
#include <QString>
#include <QStringList>

class QDockWidget;
class QLabel;
class QPushButton;
class QSplitter;
class QWidget;

namespace symphony {

class CommandPalette;
class ConsoleDock;
class DesignDock;
class PatchReview;
class BrainDock;
class DapClient;
class EditorTabs;
class HandlerDock;
class LspClient;
class ProjectTree;
class BuildRunner;
class SelfUpdater;
class SimDock;

class MainWindow final : public QMainWindow {
  Q_OBJECT

 public:
  MainWindow(const QJsonObject& modes, const QJsonObject& selectors, const QStringList& errors,
             const QString& projectRoot, QWidget* parent = nullptr);

  [[nodiscard]] EditorTabs* editors() const;
  [[nodiscard]] EditorTabs* splitEditors() const;
  [[nodiscard]] ConsoleDock* consoleDock() const;
  [[nodiscard]] ProjectTree* projectTree() const;
  [[nodiscard]] HandlerDock* handler() const;
  [[nodiscard]] LspClient* lsp() const;
  [[nodiscard]] DapClient* dap() const;
  [[nodiscard]] BuildRunner* buildRunner() const;
  [[nodiscard]] bool setActiveMode(const QString& modeId);
  [[nodiscard]] QString activeMode() const;

 protected:
  void paintEvent(QPaintEvent* event) override;

 private:
  void buildChrome();
  void buildDocks();
  void registerIdeCommands();
  void refreshStatus();
  void openProjectFile(const QString& path);
  void openLocation(const QString& path, int line, int column);
  void setSplit(bool on);
  [[nodiscard]] QString runLsp(const QStringList& args);
  [[nodiscard]] QString runDap(const QStringList& args);
  [[nodiscard]] QString runBuild(const QStringList& args);
  [[nodiscard]] QString runSign(const QStringList& args);
  [[nodiscard]] QString runSelf(const QStringList& args);
  [[nodiscard]] QString runSim(const QStringList& args);
  [[nodiscard]] QString runJournal(const QStringList& args);
  [[nodiscard]] QString runBrain(const QStringList& args);
  void openSettings();
  void openPalette();
  void fillPalette();
  [[nodiscard]] CablaView cablaView() const;
  [[nodiscard]] QString editorLabel() const;
  [[nodiscard]] QString describeFrame(const QString& label, const QByteArray& framed) const;
  [[nodiscard]] QString editorUri() const;
  [[nodiscard]] QJsonObject modeObject(const QString& modeId) const;

  QJsonObject modes_;
  QJsonObject selectors_;
  QStringList errors_;
  QString activeId_;
  bool lspEnabled_ = false;
  bool dapEnabled_ = false;
  bool inspect_ = false;
  bool splitAllowed_ = false;
  bool buildEnabled_ = true;
  bool signingEnabled_ = false;
  bool selfEnabled_ = false;
  bool designAllowed_ = false;
  bool pulseAllowed_ = false;
  bool landAsDiff_ = false;

  CassBrain brain_;
  SettingsStore settings_;

  EditorTabs* editors_ = nullptr;
  EditorTabs* splitEditors_ = nullptr;
  QSplitter* splitter_ = nullptr;
  ProjectTree* project_ = nullptr;
  ConsoleDock* console_ = nullptr;
  HandlerDock* handler_ = nullptr;
  SimDock* sim_ = nullptr;
  BrainDock* brainDock_ = nullptr;
  DesignDock* designDock_ = nullptr;
  CommandPalette* palette_ = nullptr;
  PatchReview* patchReview_ = nullptr;
  LspClient* lsp_ = nullptr;
  DapClient* dap_ = nullptr;
  BuildRunner* build_ = nullptr;
  SelfUpdater* self_ = nullptr;
  ArtifactSigner signer_;
  QDockWidget* projectDock_ = nullptr;
  QDockWidget* handlerDock_ = nullptr;
  QDockWidget* consoleDockWidget_ = nullptr;
  QDockWidget* simDockWidget_ = nullptr;
  QDockWidget* brainDockWidget_ = nullptr;
  QDockWidget* designDockWidget_ = nullptr;
  QPushButton* splitButton_ = nullptr;
  QPushButton* buildButton_ = nullptr;
  QPushButton* signButton_ = nullptr;
  QPushButton* selfButton_ = nullptr;
  QLabel* statusLabel_ = nullptr;
  QWidget* pillHost_ = nullptr;
};

}  // namespace symphony
