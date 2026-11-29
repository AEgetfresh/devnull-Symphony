#include "dock/CommandPalette.h"

#include <QKeyEvent>
#include <QLineEdit>
#include <QListWidget>
#include <QVBoxLayout>

namespace symphony {

CommandPalette::CommandPalette(QWidget* parent) : QWidget(parent) {
  setWindowFlags(Qt::Popup);
  setMinimumWidth(420);
  auto* root = new QVBoxLayout(this);
  query_ = new QLineEdit(this);
  query_->setPlaceholderText(QStringLiteral("Mode, view, build, symbol"));
  list_ = new QListWidget(this);
  root->addWidget(query_);
  root->addWidget(list_);
  connect(query_, &QLineEdit::textChanged, this, [this] { refresh(); });
  connect(query_, &QLineEdit::returnPressed, this, [this] { chooseCurrent(); });
  connect(list_, &QListWidget::itemActivated, this, [this] { chooseCurrent(); });
  hide();
}

void CommandPalette::setCommands(const QVector<PaletteCommand>& commands) { commands_ = commands; }

void CommandPalette::openPalette() {
  query_->clear();
  refresh();
  show();
  raise();
  query_->setFocus();
}

void CommandPalette::refresh() {
  list_->clear();
  shown_.clear();
  const QString needle = query_->text().trimmed().toLower();
  for (const PaletteCommand& command : commands_) {
    const QString blob = (command.group + QLatin1Char(' ') + command.label).toLower();
    if (!needle.isEmpty() && !blob.contains(needle)) {
      continue;
    }
    list_->addItem(command.group + QStringLiteral("  ") + command.label);
    shown_.push_back(command.id);
    if (shown_.size() >= 12) {
      break;
    }
  }
}

void CommandPalette::chooseCurrent() {
  const int row = list_->currentRow() < 0 ? 0 : list_->currentRow();
  if (row < 0 || row >= shown_.size()) {
    hide();
    return;
  }
  const QString id = shown_.at(row);
  hide();
  emit commandChosen(id);
}

}  // namespace symphony
