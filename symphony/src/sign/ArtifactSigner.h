#pragma once

#include <QByteArray>
#include <QString>

namespace symphony {

// SHA-256 seal for an editor buffer or any other byte string.
class ArtifactSigner {
 public:
  void setAllowed(bool allowed);
  [[nodiscard]] bool allowed() const;

  [[nodiscard]] bool sign(const QString& label, const QByteArray& bytes, const QString& source, QString* error);
  [[nodiscard]] QString verify(const QByteArray& bytes) const;
  [[nodiscard]] QString format() const;
  [[nodiscard]] QString statusLine() const;

  [[nodiscard]] QString hex() const;
  [[nodiscard]] QString label() const;
  [[nodiscard]] QString source() const;
  [[nodiscard]] QByteArray payload() const;

 private:
  bool allowed_ = false;
  QString label_;
  QString source_;
  QString hex_;
  QByteArray payload_;
};

}  // namespace symphony
