#pragma once

#include <QString>
#include <QVector>
#include <QtGlobal>

namespace symphony {

inline constexpr int kEmbedDim = 64;

[[nodiscard]] quint32 fnv1a(const QByteArray& bytes);
[[nodiscard]] QVector<double> embedText(const QString& text);
[[nodiscard]] double cosine(const QVector<double>& left, const QVector<double>& right);
[[nodiscard]] QString pulseLine(const QString& task);

inline const char* kEmbedderId = "local-hash-v1";
inline const char* kEmbedderNote =
    "Local hash embedder, 64 dimensions. An ONNX path can be stored. No ONNX runtime is linked, so that path is not loaded "
    "and nothing leaves the machine.";

}  // namespace symphony
