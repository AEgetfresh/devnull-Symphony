#pragma once

#include <QByteArray>
#include <QString>

#include <cstdint>

namespace symphony {

// FIPS 180-4 SHA-256. digest() can be called more than once.
class Sha256 {
 public:
  Sha256();

  void reset();
  void update(const char* data, qsizetype size);
  void update(const QByteArray& data);
  [[nodiscard]] QByteArray digest() const;

  [[nodiscard]] static QByteArray hash(const QByteArray& data);
  [[nodiscard]] static QString hex(const QByteArray& digest);
  [[nodiscard]] static bool equalHex(const QString& left, const QString& right);

 private:
  void transform(const uint8_t block[64]);
  [[nodiscard]] QByteArray finish();

  uint32_t state_[8] = {};
  uint64_t bits_ = 0;
  uint8_t block_[64] = {};
  qsizetype blockLen_ = 0;
};

}  // namespace symphony
