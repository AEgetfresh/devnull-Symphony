#pragma once

#include <QString>
#include <QVector>

namespace symphony {

struct VaultEntry {
  QString id;
  QString blob;
  QString seal;
};

class SettingsStore {
 public:
  void setProfile(const QString& profile, bool applied);
  [[nodiscard]] QString profile() const;
  [[nodiscard]] bool profileApplied() const;
  [[nodiscard]] int contextBudget() const;
  [[nodiscard]] double profileBias() const;

  void setOnnxPath(const QString& path);
  [[nodiscard]] QString onnxPath() const;
  [[nodiscard]] static QString embedderNote();

  [[nodiscard]] bool sealVault(const QString& passphrase, const QString& passkey, QString* error);
  [[nodiscard]] bool unlock(const QString& passphrase, const QString& passkey) const;
  [[nodiscard]] bool putSecret(const QString& label, const QString& secret, const QString& passphrase, QString* sealOut, QString* error);
  [[nodiscard]] QString reveal(const QString& label, const QString& passphrase, QString* error) const;
  [[nodiscard]] bool hasVault() const;

  [[nodiscard]] bool addProvider(const QString& name, const QString& baseUrl, int rate, const QString& profileName, bool live,
                                 bool developer, QString* error);
  [[nodiscard]] int providerCount() const;

 private:
  QString profile_ = QStringLiteral("embedded-cpp");
  bool applied_ = false;
  QString onnxPath_;
  QString salt_;
  QString check_;
  QString passkeyDigest_;
  QVector<VaultEntry> entries_;
  int providers_ = 0;

  [[nodiscard]] static QByteArray keystream(const QString& passphrase, const QString& salt, int index);
  [[nodiscard]] static QString sealBytes(const QString& passphrase, const QString& salt, const QByteArray& plain, QByteArray* out);
};

}  // namespace symphony
