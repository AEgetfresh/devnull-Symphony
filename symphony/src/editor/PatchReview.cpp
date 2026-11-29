#include "editor/PatchReview.h"

#include "editor/DiffEngine.h"

#include <QLabel>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QSplitter>
#include <QVBoxLayout>

namespace symphony {

PatchReview::PatchReview(QWidget* parent) : QWidget(parent) {
  auto* root = new QVBoxLayout(this);
  auto* banner = new QLabel(QStringLiteral("Proposed patch. Accept writes the editor. Run does not."), this);
  banner->setProperty("symphonyRole", "muted");
  root->addWidget(banner);
  auto* split = new QSplitter(Qt::Horizontal, this);
  before_ = new QPlainTextEdit(this);
  after_ = new QPlainTextEdit(this);
  before_->setReadOnly(true);
  after_->setReadOnly(true);
  split->addWidget(before_);
  split->addWidget(after_);
  root->addWidget(split, 1);
  diff_ = new QPlainTextEdit(this);
  diff_->setReadOnly(true);
  diff_->setMaximumHeight(120);
  root->addWidget(diff_);
  auto* accept = new QPushButton(QStringLiteral("Accept Patch"), this);
  auto* run = new QPushButton(QStringLiteral("Run Patch"), this);
  auto* discard = new QPushButton(QStringLiteral("Discard"), this);
  root->addWidget(accept);
  root->addWidget(run);
  root->addWidget(discard);
  connect(accept, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { emit accepted(next_, language_); });
  connect(run, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { emit trialRequested(next_); });
  connect(discard, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { emit discarded(); });
}

void PatchReview::setPatch(const QString& before, const QString& after, const QString& fileName) {
  next_ = after;
  before_->setPlainText(before);
  after_->setPlainText(after);
  diff_->setPlainText(unifiedDiff(before, after, fileName.isEmpty() ? QStringLiteral("buffer") : fileName));
}

}  // namespace symphony
