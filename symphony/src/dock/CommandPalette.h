#pragma once

#include <QStringList>
#include <QVector>
#include <QWidget>

class QLineEdit;
class QListWidget;

namespace symphony {

struct PaletteCommand {
  QString id;
  QString group;
  QString label;
};

class CommandPalette final : public QWidget {
  Q_OBJECT

 public:
  explicit CommandPalette(QWidget* parent = nullptr);
  void setCommands(const QVector<PaletteCommand>& commands);
  void openPalette();

 signals:
  void commandChosen(const QString& id);

 private:
  void refresh();
  void chooseCurrent();
  QLineEdit* query_ = nullptr;
  QListWidget* list_ = nullptr;
  QVector<PaletteCommand> commands_;
  QStringList shown_;
};

}  // namespace symphony
