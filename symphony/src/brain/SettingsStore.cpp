#include "brain/SettingsStore.h"

#include "brain/LocalEmbedder.h"
#include "crypto/Sha256.h"

namespace symphony {

void SettingsStore::setProfile(const QString& profile, bool applied) {
  profile_ = profile;
  applied_ = applied;
}

QString SettingsStore::profile() const { return profile_; }

bool SettingsStore::profileApplied() const { return applied_; }

int SettingsStore::contextBudget() const {
  if (!applied_) {
    return 12000;
  }
  if (profile_ == QStringLiteral("deep-work")) {
    return 900;
  }
  if (profile_ == QStringLiteral("embedded-cpp")) {
    return 1200;
  }
  return 1800;
}

double SettingsStore::profileBias() const {
  if (!applied_) {
    return 0.0;
  }
  if (profile_ == QStringLiteral("embedded-cpp")) {
    return -0.05;
  }
  if (profile_ == QStringLiteral("deep-work")) {
    return -0.1;
  }
  return 0.0;
}

void SettingsStore::setOnnxPath(const QString& path) { onnxPath_ = path; }

QString SettingsStore::onnxPath() const { return onnxPath_; }

QString SettingsStore::embedderNote() { return QString::fromUtf8(kEmbedderNote); }

QByteArray SettingsStore::keystream(const QString& passphrase, const QString& salt, int index) {
  const QByteArray digest = Sha256::hash((passphrase + QLatin1Char(':') + salt + QLatin1Char(':') + QString::number(index)).toUtf8());
  return digest;
}

QString SettingsStore::sealBytes(const QString& passphrase, const QString& salt, const QByteArray& plain, QByteArray* out) {
  QByteArray sealed(plain.size(), '\0');
  for (int index = 0; index < plain.size(); index += 32) {
    const QByteArray block = keystream(passphrase, salt, index / 32);
    for (int offset = 0; offset < 32 && index + offset < plain.size(); ++offset) {
      sealed[index + offset] = static_cast<char>(static_cast<unsigned char>(plain.at(index + offset)) ^
                                                  static_cast<unsigned char>(block.at(offset)));
    }
  }
  if (out != nullptr) {
    *out = sealed;
  }
  return Sha256::hex(Sha256::hash(sealed));
}

bool SettingsStore::sealVault(const QString& passphrase, const QString& passkey, QString* error) {
  if (passphrase.trimmed().size() < 4) {
    if (error != nullptr) {
      *error = QStringLiteral("passphrase needs 4 characters");
    }
    return false;
  }
  salt_ = Sha256::hex(Sha256::hash((passphrase + QString::number(passphrase.size())).toUtf8())).left(32);
  const QString material = passphrase + QLatin1Char(':') + salt_ + QLatin1Char(':') + passkey;
  check_ = Sha256::hex(Sha256::hash(material.toUtf8()));
  passkeyDigest_ = passkey.isEmpty() ? QString() : Sha256::hex(Sha256::hash(passkey.toUtf8()));
  entries_.clear();
  return true;
}

bool SettingsStore::unlock(const QString& passphrase, const QString& passkey) const {
  if (salt_.isEmpty()) {
    return false;
  }
  if (!passkeyDigest_.isEmpty() && Sha256::hex(Sha256::hash(passkey.toUtf8())) != passkeyDigest_) {
    return false;
  }
  const QString material = passphrase + QLatin1Char(':') + salt_ + QLatin1Char(':') + passkey;
  return Sha256::hex(Sha256::hash(material.toUtf8())) == check_;
}

bool SettingsStore::putSecret(const QString& label, const QString& secret, const QString& passphrase, QString* sealOut, QString* error) {
  if (!unlock(passphrase, QString())) {
    if (error != nullptr) {
      *error = QStringLiteral("vault locked");
    }
    return false;
  }
  QByteArray blob;
  const QString seal = sealBytes(passphrase, salt_, secret.toUtf8(), &blob);
  VaultEntry entry;
  entry.id = label.trimmed();
  entry.blob = QString::fromLatin1(blob.toHex());
  entry.seal = seal;
  for (int index = 0; index < entries_.size(); ++index) {
    if (entries_.at(index).id == entry.id) {
      entries_[index] = entry;
      if (sealOut != nullptr) {
        *sealOut = seal;
      }
      return true;
    }
  }
  entries_.push_back(entry);
  if (sealOut != nullptr) {
    *sealOut = seal;
  }
  return true;
}

QString SettingsStore::reveal(const QString& label, const QString& passphrase, QString* error) const {
  if (!unlock(passphrase, QString())) {
    if (error != nullptr) {
      *error = QStringLiteral("vault locked");
    }
    return {};
  }
  for (const VaultEntry& entry : entries_) {
    if (entry.id != label) {
      continue;
    }
    const QByteArray blob = QByteArray::fromHex(entry.blob.toLatin1());
    QByteArray plain(blob.size(), '\0');
    for (int index = 0; index < blob.size(); index += 32) {
      const QByteArray block = keystream(passphrase, salt_, index / 32);
      for (int offset = 0; offset < 32 && index + offset < blob.size(); ++offset) {
        plain[index + offset] = static_cast<char>(static_cast<unsigned char>(blob.at(index + offset)) ^
                                                   static_cast<unsigned char>(block.at(offset)));
      }
    }
    return QString::fromUtf8(plain);
  }
  if (error != nullptr) {
    *error = QStringLiteral("no such secret");
  }
  return {};
}

bool SettingsStore::hasVault() const { return !salt_.isEmpty(); }

bool SettingsStore::addProvider(const QString& name, const QString& baseUrl, int rate, const QString& profileName, bool live, bool developer,
                                QString* error) {
  Q_UNUSED(baseUrl);
  Q_UNUSED(rate);
  Q_UNUSED(profileName);
  if (name.trimmed().isEmpty()) {
    if (error != nullptr) {
      *error = QStringLiteral("provider name");
    }
    return false;
  }
  if (live && !developer) {
    if (error != nullptr) {
      *error = QStringLiteral("live providers are off in this mode");
    }
    return false;
  }
  ++providers_;
  return true;
}

int SettingsStore::providerCount() const { return providers_; }

}  // namespace symphony
