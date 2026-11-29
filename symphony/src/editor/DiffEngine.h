#pragma once

#include <QString>

namespace symphony {

// Line unified diff. No external diff tool. Caps each side at 200 lines.
[[nodiscard]] QString unifiedDiff(const QString& before, const QString& after, const QString& file = QStringLiteral("buffer"));

}  // namespace symphony
