#include "dock/SettingsDialog.h"

#include "brain/SettingsStore.h"

#include <QLabel>
#include <QLineEdit>
#include <QPushButton>
#include <QVBoxLayout>

namespace symphony {

SettingsDialog::SettingsDialog(SettingsStore* store, bool developer, QWidget* parent)
    : QDialog(parent), store_(store), developer_(developer) {
  setWindowTitle(QStringLiteral("Settings"));
  auto* root = new QVBoxLayout(this);
  note_ = new QLabel(SettingsStore::embedderNote(), this);
  note_->setWordWrap(true);
  root->addWidget(note_);
  auto* embedded = new QPushButton(QStringLiteral("Embedded C++"), this);
  auto* swarm = new QPushButton(QStringLiteral("AI Agent Swarm"), this);
  auto* deep = new QPushButton(QStringLiteral("Minimalist Deep Work"), this);
  root->addWidget(embedded);
  root->addWidget(swarm);
  root->addWidget(deep);
  passphrase_ = new QLineEdit(this);
  passphrase_->setEchoMode(QLineEdit::Password);
  passphrase_->setPlaceholderText(QStringLiteral("Passphrase"));
  label_ = new QLineEdit(this);
  label_->setPlaceholderText(QStringLiteral("Secret label"));
  secret_ = new QLineEdit(this);
  secret_->setEchoMode(QLineEdit::Password);
  secret_->setPlaceholderText(QStringLiteral("Secret"));
  onnx_ = new QLineEdit(this);
  onnx_->setPlaceholderText(QStringLiteral("ONNX path (stored, not loaded)"));
  root->addWidget(passphrase_);
  root->addWidget(label_);
  root->addWidget(secret_);
  root->addWidget(onnx_);
  auto* seal = new QPushButton(QStringLiteral("Seal vault"), this);
  auto* storeSecret = new QPushButton(QStringLiteral("Store secret"), this);
  root->addWidget(seal);
  root->addWidget(storeSecret);
  auto apply = [this](const QString& id) {
    if (store_ != nullptr) {
      store_->setProfile(id, true);
      note_->setText(id + QStringLiteral(" applied, budget ") + QString::number(store_->contextBudget()));
    }
  };
  connect(embedded, qOverload<bool>(&QPushButton::clicked), this, [apply](bool) { apply(QStringLiteral("embedded-cpp")); });
  connect(swarm, qOverload<bool>(&QPushButton::clicked), this, [apply](bool) { apply(QStringLiteral("swarm")); });
  connect(deep, qOverload<bool>(&QPushButton::clicked), this, [apply](bool) { apply(QStringLiteral("deep-work")); });
  connect(seal, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    QString error;
    if (store_ == nullptr || !store_->sealVault(passphrase_->text(), QString(), &error)) {
      note_->setText(error.isEmpty() ? QStringLiteral("vault failed") : error);
      return;
    }
    note_->setText(QStringLiteral("vault sealed"));
  });
  connect(storeSecret, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    QString error;
    QString sealDigest;
    if (store_ == nullptr || !store_->putSecret(label_->text(), secret_->text(), passphrase_->text(), &sealDigest, &error)) {
      note_->setText(error);
      return;
    }
    note_->setText(QStringLiteral("vault seal ") + sealDigest.left(12));
    secret_->clear();
  });
  connect(onnx_, &QLineEdit::editingFinished, this, [this] {
    if (store_ != nullptr) {
      store_->setOnnxPath(onnx_->text());
    }
  });
  Q_UNUSED(developer_);
}

}  // namespace symphony
