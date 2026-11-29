#include "sign/ArtifactSigner.h"

#include "crypto/Sha256.h"

namespace symphony {

void ArtifactSigner::setAllowed(bool allowed) {
  allowed_ = allowed;
}

bool ArtifactSigner::allowed() const {
  return allowed_;
}

bool ArtifactSigner::sign(const QString& label, const QByteArray& bytes, const QString& source, QString* error) {
  if (!allowed_) {
    if (error != nullptr) {
      *error = QStringLiteral("signing is off in this mode");
    }
    return false;
  }
  label_ = label.isEmpty() ? QStringLiteral("artifact") : label;
  source_ = source.isEmpty() ? QStringLiteral("bytes") : source;
  payload_ = bytes;
  hex_ = Sha256::hex(Sha256::hash(bytes));
  return true;
}

QString ArtifactSigner::verify(const QByteArray& bytes) const {
  if (hex_.isEmpty()) {
    return QStringLiteral("nothing signed");
  }
  const QString now = Sha256::hex(Sha256::hash(bytes));
  if (now == hex_) {
    return QStringLiteral("signature matches  ") + hex_;
  }
  return QStringLiteral("signature mismatch");
}

QString ArtifactSigner::format() const {
  if (hex_.isEmpty()) {
    return QStringLiteral("nothing signed");
  }
  return QStringLiteral("sha256 ") + hex_ + QStringLiteral("  ") + QString::number(payload_.size()) +
         QStringLiteral(" bytes  ") + label_;
}

QString ArtifactSigner::statusLine() const {
  if (hex_.isEmpty()) {
    return QStringLiteral("none");
  }
  return hex_.left(12);
}

QString ArtifactSigner::hex() const {
  return hex_;
}

QString ArtifactSigner::label() const {
  return label_;
}

QString ArtifactSigner::source() const {
  return source_;
}

QByteArray ArtifactSigner::payload() const {
  return payload_;
}

}  // namespace symphony
