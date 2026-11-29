#include "brain/CassBrain.h"

#include "brain/LocalEmbedder.h"

#include <QPair>
#include <QStringList>

#include <algorithm>
#include <cmath>

namespace symphony {
namespace {

QString clip(const QString& text) {
  const QString trimmed = text.simplified();
  return trimmed.size() > 400 ? trimmed.left(400) : trimmed;
}

}  // namespace

QString CassBrain::train(const QVector<QPair<QString, QString>>& pieces) {
  int added = 0;
  for (const auto& piece : pieces) {
    const QString text = clip(piece.second);
    if (text.size() < 8) {
      continue;
    }
    BrainChunk chunk;
    chunk.source = piece.first;
    chunk.text = text;
    chunk.id = piece.first + QStringLiteral(":") + text.left(24);
    chunk.vector = embedText(text);
    const auto found = std::find_if(chunks_.begin(), chunks_.end(), [&](const BrainChunk& item) { return item.id == chunk.id; });
    if (found == chunks_.end()) {
      chunks_.push_back(chunk);
    } else {
      *found = chunk;
    }
    ++added;
  }
  if (chunks_.size() > 48) {
    chunks_ = chunks_.mid(chunks_.size() - 48);
  }
  return QStringLiteral("trained %1 chunk(s), %2 stored").arg(QString::number(added), QString::number(chunks_.size()));
}

QVector<RecallHit> CassBrain::recall(const QString& query, int limit) const {
  QVector<RecallHit> hits;
  if (query.trimmed().isEmpty()) {
    return hits;
  }
  const QVector<double> vector = embedText(query.trimmed());
  for (const BrainChunk& chunk : chunks_) {
    RecallHit hit;
    hit.source = chunk.source;
    hit.text = chunk.text;
    hit.score = cosine(vector, chunk.vector);
    if (hit.score > 0.05) {
      hits.push_back(hit);
    }
  }
  std::sort(hits.begin(), hits.end(), [](const RecallHit& left, const RecallHit& right) { return left.score > right.score; });
  if (hits.size() > limit) {
    hits.resize(limit);
  }
  return hits;
}

QString CassBrain::reset() {
  chunks_.clear();
  weights_ = {};
  return QStringLiteral("brain reset");
}

QString CassBrain::status() const {
  return QStringLiteral("chunks %1  bias %2  converged %3  trials %4/%5  builds %6/%7")
      .arg(QString::number(chunks_.size()), QString::number(weights_.temperatureBias, 'f', 2),
           QString::number(weights_.converged), QString::number(weights_.trialsPassed),
           QString::number(weights_.trialsPassed + weights_.trialsFailed), QString::number(weights_.buildsOk),
           QString::number(weights_.buildsOk + weights_.buildsFailed));
}

QStringList CassBrain::predict(const QString& problems, const QString& buffer, int line) const {
  QStringList notes;
  const QString folded = problems.toLower();
  if (folded.contains(QStringLiteral("brace")) || folded.contains(QStringLiteral("unclosed")) || folded.contains(QLatin1Char('{'))) {
    notes.push_back(QStringLiteral("Pin the problems list before the next round."));
  }
  if (buffer.contains(QStringLiteral("clamp_value"))) {
    notes.push_back(QStringLiteral("Warm clamp_value before debating bounds."));
  } else if (line > 1 && !buffer.trimmed().isEmpty()) {
    notes.push_back(QStringLiteral("Cursor is in the open buffer. Pin that tab."));
  }
  if (notes.size() > 3) {
    notes = notes.mid(0, 3);
  }
  return notes;
}

void CassBrain::note(const QString& event) {
  if (event == QStringLiteral("converged")) {
    ++weights_.converged;
    weights_.temperatureBias -= 0.01;
  } else if (event == QStringLiteral("rejected")) {
    ++weights_.rejected;
    weights_.temperatureBias += 0.01;
  } else if (event == QStringLiteral("trial-pass")) {
    ++weights_.trialsPassed;
    weights_.temperatureBias += 0.01;
  } else if (event == QStringLiteral("trial-fail")) {
    ++weights_.trialsFailed;
    weights_.temperatureBias -= 0.02;
  } else if (event == QStringLiteral("build-ok")) {
    ++weights_.buildsOk;
    weights_.temperatureBias += 0.01;
  } else if (event == QStringLiteral("build-fail")) {
    ++weights_.buildsFailed;
    weights_.temperatureBias -= 0.02;
  }
  weights_.temperatureBias = std::clamp(std::round(weights_.temperatureBias * 100.0) / 100.0, -0.2, 0.2);
}

double CassBrain::tunedTemperature(double base) const {
  const double next = std::round((base + weights_.temperatureBias) * 100.0) / 100.0;
  return std::clamp(next, 0.05, 1.0);
}

int CassBrain::chunkCount() const { return chunks_.size(); }

}  // namespace symphony
