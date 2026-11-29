#pragma once

#include <QString>
#include <QStringList>
#include <QVector>

namespace symphony {

struct BrainChunk {
  QString id;
  QString source;
  QString text;
  QVector<double> vector;
};

struct RecallHit {
  QString source;
  QString text;
  double score = 0.0;
};

struct BrainWeights {
  double temperatureBias = 0.0;
  int converged = 0;
  int rejected = 0;
  int trialsPassed = 0;
  int trialsFailed = 0;
  int buildsOk = 0;
  int buildsFailed = 0;
};

class CassBrain {
 public:
  [[nodiscard]] QString train(const QVector<QPair<QString, QString>>& pieces);
  [[nodiscard]] QVector<RecallHit> recall(const QString& query, int limit = 3) const;
  [[nodiscard]] QString reset();
  [[nodiscard]] QString status() const;
  [[nodiscard]] QStringList predict(const QString& problems, const QString& buffer, int line) const;
  void note(const QString& event);
  [[nodiscard]] double tunedTemperature(double base) const;
  [[nodiscard]] int chunkCount() const;

 private:
  QVector<BrainChunk> chunks_;
  BrainWeights weights_;
};

}  // namespace symphony
