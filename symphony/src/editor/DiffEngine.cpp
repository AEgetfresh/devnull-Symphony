#include "editor/DiffEngine.h"

#include <QStringList>
#include <QVector>

#include <algorithm>

namespace symphony {

QString unifiedDiff(const QString& before, const QString& after, const QString& file) {
  QStringList left = before.split(QLatin1Char('\n'));
  QStringList right = after.split(QLatin1Char('\n'));
  if (!left.isEmpty() && left.last().isEmpty()) left.removeLast();
  if (!right.isEmpty() && right.last().isEmpty()) right.removeLast();
  if (left.size() > 200) left = left.mid(0, 200);
  if (right.size() > 200) right = right.mid(0, 200);
  const int rows = left.size();
  const int cols = right.size();
  QVector<int> dp((rows + 1) * (cols + 1), 0);
  auto at = [cols](int i, int j) { return i * (cols + 1) + j; };
  for (int i = rows - 1; i >= 0; --i) {
    for (int j = cols - 1; j >= 0; --j) {
      if (left.at(i) == right.at(j)) {
        dp[at(i, j)] = dp[at(i + 1, j + 1)] + 1;
      } else {
        dp[at(i, j)] = std::max(dp[at(i + 1, j)], dp[at(i, j + 1)]);
      }
    }
  }
  QStringList lines;
  lines << QStringLiteral("--- a/") + file;
  lines << QStringLiteral("+++ b/") + file;
  int i = 0;
  int j = 0;
  while (i < rows && j < cols) {
    if (left.at(i) == right.at(j)) {
      lines << QStringLiteral(" ") + left.at(i);
      ++i;
      ++j;
    } else if (dp[at(i + 1, j)] >= dp[at(i, j + 1)]) {
      lines << QStringLiteral("-") + left.at(i);
      ++i;
    } else {
      lines << QStringLiteral("+") + right.at(j);
      ++j;
    }
  }
  while (i < rows) lines << QStringLiteral("-") + left.at(i++);
  while (j < cols) lines << QStringLiteral("+") + right.at(j++);
  return lines.join(QLatin1Char('\n')) + QLatin1Char('\n');
}

}  // namespace symphony
