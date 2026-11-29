#pragma once

#include <QString>
#include <QStringList>
#include <QVector>

namespace symphony {

struct GuestCase {
  QString call;
  QString actual;
  QString expected;
  bool pass = false;
};

struct GuestReport {
  QString environment;
  QString fileName;
  QString verdict;
  QStringList lines;
  QVector<GuestCase> cases;
  int passed = 0;
  int failed = 0;
};

[[nodiscard]] QStringList guestBootLines(const QString& environment, const QString& fileName);
[[nodiscard]] GuestReport runGuest(const QString& environment, const QString& fileName, const QString& source);
[[nodiscard]] QString invokeGuest(const QString& source, const QString& command);

}  // namespace symphony
