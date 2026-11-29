#include "crypto/Sha256.h"

#include <cstring>

namespace symphony {
namespace {

constexpr uint32_t rotr(uint32_t value, uint32_t bits) {
  return (value >> bits) | (value << (32 - bits));
}

constexpr uint32_t kRound[64] = {
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01,
    0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc,
    0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08,
    0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2};

}  // namespace

Sha256::Sha256() {
  reset();
}

void Sha256::reset() {
  state_[0] = 0x6a09e667;
  state_[1] = 0xbb67ae85;
  state_[2] = 0x3c6ef372;
  state_[3] = 0xa54ff53a;
  state_[4] = 0x510e527f;
  state_[5] = 0x9b05688c;
  state_[6] = 0x1f83d9ab;
  state_[7] = 0x5be0cd19;
  bits_ = 0;
  blockLen_ = 0;
  std::memset(block_, 0, sizeof(block_));
}

void Sha256::update(const char* data, qsizetype size) {
  if (data == nullptr || size <= 0) {
    return;
  }
  const auto* bytes = reinterpret_cast<const uint8_t*>(data);
  bits_ += static_cast<uint64_t>(size) * 8ull;
  while (size > 0) {
    const qsizetype space = 64 - blockLen_;
    const qsizetype take = size < space ? size : space;
    std::memcpy(block_ + blockLen_, bytes, static_cast<size_t>(take));
    blockLen_ += take;
    bytes += take;
    size -= take;
    if (blockLen_ == 64) {
      transform(block_);
      blockLen_ = 0;
    }
  }
}

void Sha256::update(const QByteArray& data) {
  update(data.constData(), data.size());
}

QByteArray Sha256::digest() const {
  Sha256 copy(*this);
  return copy.finish();
}

QByteArray Sha256::hash(const QByteArray& data) {
  Sha256 hasher;
  hasher.update(data);
  return hasher.digest();
}

QString Sha256::hex(const QByteArray& digest) {
  static const char* digits = "0123456789abcdef";
  QString out(digest.size() * 2, QLatin1Char('0'));
  for (qsizetype i = 0; i < digest.size(); ++i) {
    const auto byte = static_cast<uint8_t>(digest.at(i));
    out[i * 2] = QLatin1Char(digits[byte >> 4]);
    out[i * 2 + 1] = QLatin1Char(digits[byte & 0x0f]);
  }
  return out;
}

bool Sha256::equalHex(const QString& left, const QString& right) {
  const QString a = left.trimmed().toLower();
  const QString b = right.trimmed().toLower();
  return a.size() == 64 && a == b;
}

void Sha256::transform(const uint8_t block[64]) {
  uint32_t words[64];
  for (int i = 0; i < 16; ++i) {
    words[i] = (static_cast<uint32_t>(block[i * 4]) << 24) | (static_cast<uint32_t>(block[i * 4 + 1]) << 16) |
               (static_cast<uint32_t>(block[i * 4 + 2]) << 8) | static_cast<uint32_t>(block[i * 4 + 3]);
  }
  for (int i = 16; i < 64; ++i) {
    const uint32_t s0 = rotr(words[i - 15], 7) ^ rotr(words[i - 15], 18) ^ (words[i - 15] >> 3);
    const uint32_t s1 = rotr(words[i - 2], 17) ^ rotr(words[i - 2], 19) ^ (words[i - 2] >> 10);
    words[i] = words[i - 16] + s0 + words[i - 7] + s1;
  }

  uint32_t a = state_[0];
  uint32_t b = state_[1];
  uint32_t c = state_[2];
  uint32_t d = state_[3];
  uint32_t e = state_[4];
  uint32_t f = state_[5];
  uint32_t g = state_[6];
  uint32_t h = state_[7];
  for (int i = 0; i < 64; ++i) {
    const uint32_t s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
    const uint32_t ch = (e & f) ^ (~e & g);
    const uint32_t temp1 = h + s1 + ch + kRound[i] + words[i];
    const uint32_t s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
    const uint32_t maj = (a & b) ^ (a & c) ^ (b & c);
    const uint32_t temp2 = s0 + maj;
    h = g;
    g = f;
    f = e;
    e = d + temp1;
    d = c;
    c = b;
    b = a;
    a = temp1 + temp2;
  }
  state_[0] += a;
  state_[1] += b;
  state_[2] += c;
  state_[3] += d;
  state_[4] += e;
  state_[5] += f;
  state_[6] += g;
  state_[7] += h;
}

QByteArray Sha256::finish() {
  const uint64_t totalBits = bits_;
  block_[blockLen_++] = 0x80;
  if (blockLen_ > 56) {
    while (blockLen_ < 64) {
      block_[blockLen_++] = 0;
    }
    transform(block_);
    blockLen_ = 0;
  }
  while (blockLen_ < 56) {
    block_[blockLen_++] = 0;
  }
  for (int shift = 56; shift >= 0; shift -= 8) {
    block_[blockLen_++] = static_cast<uint8_t>((totalBits >> shift) & 0xffu);
  }
  transform(block_);

  QByteArray out(32, 0);
  for (int i = 0; i < 8; ++i) {
    out[i * 4] = static_cast<char>((state_[i] >> 24) & 0xffu);
    out[i * 4 + 1] = static_cast<char>((state_[i] >> 16) & 0xffu);
    out[i * 4 + 2] = static_cast<char>((state_[i] >> 8) & 0xffu);
    out[i * 4 + 3] = static_cast<char>(state_[i] & 0xffu);
  }
  return out;
}

}  // namespace symphony
