#include "dock/ProjectTree.h"

#include <QDir>
#include <QFileInfo>
#include <QFrame>
#include <QHBoxLayout>
#include <QLabel>
#include <QLineEdit>
#include <QTreeWidget>
#include <QTreeWidgetItemIterator>
#include <QVBoxLayout>

namespace symphony {
namespace {

bool ignoredName(const QString& name) {
  return name == QStringLiteral("build") || name == QStringLiteral(".git") || name == QStringLiteral("node_modules") ||
         name == QStringLiteral(".grok");
}

}  // namespace

ProjectTree::ProjectTree(QWidget* parent) : QWidget(parent) {
  auto* layout = new QVBoxLayout(this);
  layout->setContentsMargins(0, 0, 0, 0);
  layout->setSpacing(0);
  filter_ = new QLineEdit(this);
  filter_->setPlaceholderText(QStringLiteral("Filter files"));
  filter_->setClearButtonEnabled(true);
  filter_->setFrame(false);
  tree_ = new QTreeWidget(this);
  tree_->setObjectName(QStringLiteral("projectTree"));
  tree_->setHeaderHidden(true);
  tree_->setIndentation(14);
  tree_->setFrameShape(QFrame::NoFrame);
  tree_->setUniformRowHeights(true);
  empty_ = new QLabel(this);
  empty_->setWordWrap(true);
  empty_->setProperty("symphonyRole", QStringLiteral("subtle"));
  empty_->setContentsMargins(12, 12, 12, 12);
  layout->addWidget(filter_);
  layout->addWidget(tree_, 1);
  layout->addWidget(empty_);
  connect(filter_, &QLineEdit::textChanged, this, &ProjectTree::applyFilter);
  connect(tree_, &QTreeWidget::itemActivated, this, [this](QTreeWidgetItem* item, int) {
    if (item == nullptr || item->data(0, Qt::UserRole + 1).toBool()) {
      return;
    }
    emit fileActivated(item->data(0, Qt::UserRole).toString());
  });
  rebuild();
}

void ProjectTree::setRoot(const QString& path) {
  root_ = QDir(path).absolutePath();
  if (path.isEmpty()) {
    root_.clear();
  }
  rebuild();
}

QString ProjectTree::root() const {
  return root_;
}

void ProjectTree::setPresentation(ProjectPresentation presentation) {
  presentation_ = presentation;
  rebuild();
}

ProjectPresentation ProjectTree::presentation() const {
  return presentation_;
}

void ProjectTree::refresh() {
  rebuild();
}

QStringList ProjectTree::relativePaths() const {
  QStringList paths;
  QTreeWidgetItemIterator it(tree_);
  while (*it != nullptr) {
    QTreeWidgetItem* item = *it;
    if (!item->data(0, Qt::UserRole + 1).toBool()) {
      const QString absolute = item->data(0, Qt::UserRole).toString();
      QString relative = QDir(root_).relativeFilePath(absolute);
      if (relative.isEmpty()) {
        relative = QFileInfo(absolute).fileName();
      }
      paths.push_back(relative);
    }
    ++it;
  }
  return paths;
}

void ProjectTree::rebuild() {
  tree_->clear();
  if (presentation_ == ProjectPresentation::Hidden) {
    empty_->setText(QStringLiteral("Project tree is hidden in this mode."));
    empty_->setVisible(true);
    tree_->setVisible(false);
    filter_->setVisible(false);
    return;
  }
  filter_->setVisible(true);
  if (root_.isEmpty() || !QDir(root_).exists()) {
    empty_->setText(QStringLiteral("No project root."));
    empty_->setVisible(true);
    tree_->setVisible(false);
    return;
  }
  empty_->setVisible(false);
  tree_->setVisible(true);
  walk(tree_->invisibleRootItem(), root_, 0);
  tree_->expandToDepth(presentation_ == ProjectPresentation::Simplified ? 0 : 1);
  applyFilter(filter_->text());
}

void ProjectTree::applyFilter(const QString& text) {
  const QString needle = text.trimmed().toLower();
  for (int index = 0; index < tree_->topLevelItemCount(); ++index) {
    filterItem(tree_->topLevelItem(index), needle);
  }
}

void ProjectTree::walk(QTreeWidgetItem* parent, const QString& directory, int depth) {
  const int limit = presentation_ == ProjectPresentation::Simplified ? 1 : 12;
  if (depth >= limit) {
    return;
  }
  QDir dir(directory);
  const QFileInfoList entries =
      dir.entryInfoList(QDir::AllEntries | QDir::NoDotAndDotDot, QDir::DirsFirst | QDir::Name | QDir::IgnoreCase);
  for (const QFileInfo& info : entries) {
    if (ignoredName(info.fileName())) {
      continue;
    }
    auto* item = new QTreeWidgetItem(parent, {info.fileName()});
    item->setData(0, Qt::UserRole, info.absoluteFilePath());
    item->setData(0, Qt::UserRole + 1, info.isDir());
    item->setToolTip(0, info.absoluteFilePath());
    if (info.isDir()) {
      walk(item, info.absoluteFilePath(), depth + 1);
    }
  }
}

bool ProjectTree::filterItem(QTreeWidgetItem* item, const QString& needle) const {
  if (item == nullptr) {
    return false;
  }
  bool childVisible = false;
  for (int index = 0; index < item->childCount(); ++index) {
    if (filterItem(item->child(index), needle)) {
      childVisible = true;
    }
  }
  const bool selfMatch = needle.isEmpty() || item->text(0).toLower().contains(needle);
  const bool directory = item->data(0, Qt::UserRole + 1).toBool();
  const bool visible = needle.isEmpty() || childVisible || (!directory && selfMatch) || (directory && selfMatch);
  item->setHidden(!visible);
  if (visible && !needle.isEmpty()) {
    item->setExpanded(true);
  }
  return visible;
}

}  // namespace symphony
