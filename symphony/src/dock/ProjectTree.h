#pragma once

#include <QString>
#include <QStringList>
#include <QWidget>

class QLineEdit;
class QTreeWidget;
class QTreeWidgetItem;
class QLabel;

namespace symphony {

enum class ProjectPresentation {
  Hidden,
  Simplified,
  Full,
};

class ProjectTree final : public QWidget {
  Q_OBJECT

 public:
  explicit ProjectTree(QWidget* parent = nullptr);

  void setRoot(const QString& path);
  [[nodiscard]] QString root() const;
  void setPresentation(ProjectPresentation presentation);
  [[nodiscard]] ProjectPresentation presentation() const;
  void refresh();
  [[nodiscard]] QStringList relativePaths() const;

 signals:
  void fileActivated(const QString& path);

 private:
  void rebuild();
  void applyFilter(const QString& text);
  void walk(QTreeWidgetItem* parent, const QString& directory, int depth);
  [[nodiscard]] bool filterItem(QTreeWidgetItem* item, const QString& needle) const;

  QString root_;
  ProjectPresentation presentation_ = ProjectPresentation::Full;
  QLineEdit* filter_ = nullptr;
  QTreeWidget* tree_ = nullptr;
  QLabel* empty_ = nullptr;
};

}  // namespace symphony
