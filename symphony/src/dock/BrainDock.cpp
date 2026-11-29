#include "dock/BrainDock.h"

#include "brain/CassBrain.h"

#include <QHBoxLayout>
#include <QLabel>
#include <QLineEdit>
#include <QPair>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QVBoxLayout>

namespace symphony {

BrainDock::BrainDock(CassBrain* brain, QWidget* parent) : QWidget(parent), brain_(brain) {
  auto* root = new QVBoxLayout(this);
  status_ = new QLabel(this);
  status_->setProperty("symphonyRole", "muted");
  status_->setWordWrap(true);
  root->addWidget(status_);
  query_ = new QLineEdit(this);
  query_->setPlaceholderText(QStringLiteral("Recall query"));
  root->addWidget(query_);
  auto* row = new QHBoxLayout();
  auto* train = new QPushButton(QStringLiteral("Train"), this);
  auto* recall = new QPushButton(QStringLiteral("Recall"), this);
  auto* reset = new QPushButton(QStringLiteral("Reset"), this);
  row->addWidget(train);
  row->addWidget(recall);
  row->addWidget(reset);
  root->addLayout(row);
  log_ = new QPlainTextEdit(this);
  log_->setReadOnly(true);
  root->addWidget(log_, 1);
  connect(train, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    if (!canTrain_ || brain_ == nullptr) {
      log_->appendPlainText(QStringLiteral("brain train is off in this mode"));
      return;
    }
    QVector<QPair<QString, QString>> pieces;
    pieces.push_back({QStringLiteral("editor"), buffer_});
    if (!problems_.trimmed().isEmpty()) {
      pieces.push_back({QStringLiteral("problems"), problems_});
    }
    log_->appendPlainText(brain_->train(pieces));
    refresh();
  });
  connect(recall, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    if (brain_ == nullptr) {
      return;
    }
    const auto hits = brain_->recall(query_->text().isEmpty() ? buffer_.left(80) : query_->text(), 3);
    if (hits.isEmpty()) {
      log_->appendPlainText(QStringLiteral("recall empty"));
      return;
    }
    for (const RecallHit& hit : hits) {
      log_->appendPlainText(hit.source + QStringLiteral(" ") + QString::number(hit.score, 'f', 2) + QLatin1Char(' ') + hit.text);
    }
  });
  connect(reset, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    if (!canReset_ || brain_ == nullptr) {
      log_->appendPlainText(QStringLiteral("brain reset is off in this mode"));
      return;
    }
    log_->appendPlainText(brain_->reset());
    refresh();
  });
  refresh();
}

void BrainDock::setGate(bool canTrain, bool canReset) {
  canTrain_ = canTrain;
  canReset_ = canReset;
}

void BrainDock::setBuffer(const QString& text, const QString& problems, int line) {
  buffer_ = text;
  problems_ = problems;
  line_ = line;
  refresh();
}

void BrainDock::refresh() {
  if (status_ == nullptr || brain_ == nullptr) {
    return;
  }
  const QStringList notes = brain_->predict(problems_, buffer_, line_);
  status_->setText(brain_->status() + (notes.isEmpty() ? QString() : QStringLiteral("\n") + notes.join(QStringLiteral("\n"))));
}

}  // namespace symphony
