#include "brain/LocalEmbedder.h"

#include <QtGlobal>

#include <cmath>

namespace symphony {
namespace {

const char* kPatterns[] = {
    "Neural pulse: consider a lock-free single-producer queue.",
    "Neural pulse: consider splitting the frame codec from the widget.",
    "Neural pulse: consider a small explicit state machine.",
};

}  // namespace

quint32 fnv1a(const QByteArray& bytes) {
  quint32 hash = 2166136261u;
  for (const char byte : bytes) {
    hash ^= static_cast<unsigned char>(byte);
    hash *= 16777619u;
  }
  return hash;
}

QVector<double> embedText(const QString& text) {
  QVector<double> vector(kEmbedDim, 0.0);
  QString token;
  int count = 0;
  const auto flush = [&] {
    if (token.isEmpty()) {
      return;
    }
    const quint32 hash = fnv1a(token.toUtf8());
    const int bucket = static_cast<int>(hash % static_cast<quint32>(kEmbedDim));
    const double sign = (hash & 1u) == 0u ? 1.0 : -1.0;
    vector[bucket] += sign;
    token.clear();
    ++count;
  };
  const QString lower = text.toLower();
  for (const QChar ch : lower) {
    const char latin = ch.toLatin1();
    const bool word = (latin >= 'a' && latin <= 'z') || (latin >= '0' && latin <= '9') || latin == '_';
    if (word) {
      token.append(ch);
    } else {
      flush();
    }
  }
  flush();
  if (count == 0) {
    const quint32 hash = fnv1a(QByteArrayLiteral("_"));
    vector[static_cast<int>(hash % static_cast<quint32>(kEmbedDim))] += (hash & 1u) == 0u ? 1.0 : -1.0;
  }
  double sum = 0.0;
  for (const double value : vector) {
    sum += value * value;
  }
  const double norm = std::sqrt(sum);
  const double scale = norm > 0.0 ? norm : 1.0;
  for (double& value : vector) {
    value /= scale;
  }
  return vector;
}

double cosine(const QVector<double>& left, const QVector<double>& right) {
  double dot = 0.0;
  const int count = std::min(left.size(), right.size());
  for (int index = 0; index < count; ++index) {
    dot += left.at(index) * right.at(index);
  }
  return dot;
}

QString pulseLine(const QString& task) {
  const quint32 hash = fnv1a(task.toLower().toUtf8());
  return QString::fromUtf8(kPatterns[hash % 3u]);
}

}  // namespace symphony
