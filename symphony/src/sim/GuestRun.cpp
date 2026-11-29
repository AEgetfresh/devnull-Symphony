#include "sim/GuestRun.h"

#include <QRegularExpression>

namespace symphony {
namespace {

QString bodyOf(const QString& source, const QString& name) {
  const int start = source.indexOf(name + QStringLiteral("("));
  if (start < 0) {
    return {};
  }
  const int brace = source.indexOf(QLatin1Char('{'), start);
  if (brace < 0) {
    return {};
  }
  int depth = 0;
  for (int index = brace; index < source.size(); ++index) {
    const QChar character = source.at(index);
    if (character == QLatin1Char('{')) {
      ++depth;
    } else if (character == QLatin1Char('}')) {
      --depth;
      if (depth == 0) {
        return source.mid(brace, index - brace + 1);
      }
    }
  }
  return {};
}

int clampOf(const QString& body, int value, int low, int high) {
  const bool swapped = body.contains(QStringLiteral("if (value < high) return high;"));
  const bool orders = body.contains(QStringLiteral("low > high"));
  if (orders && low > high) {
    const int hold = low;
    low = high;
    high = hold;
  }
  if (swapped) {
    if (value < high) {
      return high;
    }
    if (value > low) {
      return low;
    }
    return value;
  }
  if (value < low) {
    return low;
  }
  if (value > high) {
    return high;
  }
  return value;
}

QString sortOf(const QString& body, int a, int b, int c) {
  const bool ignoresTail = body.contains(QStringLiteral("(void)c"));
  auto swap = [](int& left, int& right) {
    if (left > right) {
      const int hold = left;
      left = right;
      right = hold;
    }
  };
  swap(a, b);
  if (!ignoresTail) {
    swap(b, c);
    swap(a, b);
  }
  return QStringLiteral("%1 %2 %3").arg(a).arg(b).arg(c);
}

QString parseOf(const QString& body, const QString& text) {
  if (body.contains(QStringLiteral("return text != nullptr"))) {
    return QStringLiteral("true out=0");
  }
  static const QRegularExpression digits(QStringLiteral("^\\d+$"));
  if (!digits.match(text).hasMatch()) {
    return QStringLiteral("false");
  }
  return QStringLiteral("true out=%1").arg(text.toInt());
}

QString applyOf(const QString& body, int value) {
  const bool identity = body.contains(QStringLiteral("return value;")) && !body.contains(QStringLiteral("value < 0")) &&
                        !body.contains(QStringLiteral("T{}"));
  if (identity) {
    return QString::number(value);
  }
  if (value < 0) {
    return QStringLiteral("0");
  }
  return QString::number(value);
}

void addCase(QVector<GuestCase>& cases, const QString& call, const QString& actual, const QString& expected) {
  GuestCase item;
  item.call = call;
  item.actual = actual;
  item.expected = expected;
  item.pass = actual == expected;
  cases.push_back(item);
}

QVector<GuestCase> collect(const QString& source) {
  QVector<GuestCase> cases;
  const QString clamp = bodyOf(source, QStringLiteral("clamp_value"));
  if (!clamp.isEmpty()) {
    const int trials[4][4] = {{5, 0, 10, 5}, {-3, 0, 10, 0}, {40, 0, 10, 10}, {1, 9, 4, 4}};
    for (const auto& trial : trials) {
      addCase(cases, QStringLiteral("clamp_value(%1, %2, %3)").arg(trial[0]).arg(trial[1]).arg(trial[2]),
              QString::number(clampOf(clamp, trial[0], trial[1], trial[2])), QString::number(trial[3]));
    }
  }
  const QString sort = bodyOf(source, QStringLiteral("sort_three"));
  if (!sort.isEmpty()) {
    addCase(cases, QStringLiteral("sort_three(3, 1, 2)"), sortOf(sort, 3, 1, 2), QStringLiteral("1 2 3"));
  }
  const QString parse = bodyOf(source, QStringLiteral("parse_token"));
  if (!parse.isEmpty()) {
    addCase(cases, QStringLiteral("parse_token(\"42\")"), parseOf(parse, QStringLiteral("42")), QStringLiteral("true out=42"));
    addCase(cases, QStringLiteral("parse_token(\"\")"), parseOf(parse, QString()), QStringLiteral("false"));
  }
  const QString apply = bodyOf(source, QStringLiteral("apply_task"));
  if (!apply.isEmpty()) {
    addCase(cases, QStringLiteral("apply_task(-4)"), applyOf(apply, -4), QStringLiteral("0"));
    addCase(cases, QStringLiteral("apply_task(6)"), applyOf(apply, 6), QStringLiteral("6"));
  }
  if (cases.isEmpty()) {
    const QString mainBody = bodyOf(source, QStringLiteral("main"));
    if (!mainBody.isEmpty()) {
      const QRegularExpression returned(QStringLiteral("return\\s+(-?\\d+)\\s*;"));
      const QRegularExpressionMatch matched = returned.match(mainBody);
      const QString actual = matched.hasMatch() ? matched.captured(1) : QStringLiteral("0");
      addCase(cases, QStringLiteral("main()"), actual, QStringLiteral("0"));
    }
  }
  return cases;
}

}  // namespace

QStringList guestBootLines(const QString& environment, const QString& fileName) {
  if (environment == QStringLiteral("harbor")) {
    return {QStringLiteral("Harbor desktop"), QStringLiteral("session symphony"), QStringLiteral("window: ") + fileName};
  }
  if (environment == QStringLiteral("deck")) {
    return {QStringLiteral("Deck"), QStringLiteral("battery 100%"), QStringLiteral("launch ") + fileName};
  }
  if (environment == QStringLiteral("cass-os")) {
    return {QStringLiteral("Cass Brain Neural OS"), QStringLiteral("kernel local"),
            QStringLiteral("cass$ exec ./") + fileName};
  }
  return {QStringLiteral("Null Linux 6.12 (tty1)"), QStringLiteral("login: symphony"),
          QStringLiteral("exec ./") + fileName};
}

GuestReport runGuest(const QString& environment, const QString& fileName, const QString& source) {
  GuestReport report;
  report.environment = environment;
  report.fileName = fileName;
  report.lines = guestBootLines(environment, fileName);
  report.cases = collect(source);
  if (report.cases.isEmpty()) {
    report.lines.push_back(QStringLiteral("guest: %1 is not an executable image").arg(fileName));
    report.lines.push_back(QStringLiteral("guest: no recognized entry point"));
    report.lines.push_back(QStringLiteral("exit 1"));
    report.verdict = QStringLiteral("no-entry");
    return report;
  }
  for (const GuestCase& item : report.cases) {
    if (item.pass) {
      ++report.passed;
      report.lines.push_back(QStringLiteral("pass %1 = %2").arg(item.call, item.actual));
    } else {
      ++report.failed;
      report.lines.push_back(QStringLiteral("fail %1 = %2, expected %3").arg(item.call, item.actual, item.expected));
    }
  }
  report.lines.push_back(report.failed == 0 ? QStringLiteral("exit 0  %1 passed").arg(report.passed)
                                             : QStringLiteral("exit 1  %1 passed, %2 failed").arg(report.passed).arg(report.failed));
  report.verdict = report.failed == 0 ? QStringLiteral("passed") : QStringLiteral("failed");
  return report;
}

QString invokeGuest(const QString& source, const QString& command) {
  const QString trimmed = command.trimmed();
  if (trimmed.isEmpty()) {
    return QStringLiteral("guest: empty command");
  }
  const QStringList parts = trimmed.split(QRegularExpression(QStringLiteral("\\s+")), Qt::SkipEmptyParts);
  const QString name = parts.first();
  const QString body = bodyOf(source, name);
  if (body.isEmpty()) {
    return QStringLiteral("guest: %1 is not in this image").arg(name);
  }
  const QStringList args = parts.mid(1);
  auto number = [](const QString& text, bool* ok) { return text.toInt(ok); };
  if (name == QStringLiteral("clamp_value") && args.size() == 3) {
    bool okA = false;
    bool okB = false;
    bool okC = false;
    const int value = number(args.at(0), &okA);
    const int low = number(args.at(1), &okB);
    const int high = number(args.at(2), &okC);
    if (!okA || !okB || !okC) {
      return QStringLiteral("guest: clamp_value wants three ints");
    }
    return QString::number(clampOf(body, value, low, high));
  }
  if (name == QStringLiteral("sort_three") && args.size() == 3) {
    bool okA = false;
    bool okB = false;
    bool okC = false;
    const int a = number(args.at(0), &okA);
    const int b = number(args.at(1), &okB);
    const int c = number(args.at(2), &okC);
    if (!okA || !okB || !okC) {
      return QStringLiteral("guest: sort_three wants three ints");
    }
    return sortOf(body, a, b, c);
  }
  if (name == QStringLiteral("parse_token")) {
    return parseOf(body, args.isEmpty() ? QString() : args.first());
  }
  if (name == QStringLiteral("apply_task") && args.size() == 1) {
    bool ok = false;
    const int value = number(args.first(), &ok);
    if (!ok) {
      return QStringLiteral("guest: apply_task wants an int");
    }
    return applyOf(body, value);
  }
  if (name == QStringLiteral("main")) {
    const QRegularExpression returned(QStringLiteral("return\\s+(-?\\d+)\\s*;"));
    const QRegularExpressionMatch matched = returned.match(body);
    return matched.hasMatch() ? matched.captured(1) : QStringLiteral("0");
  }
  return QStringLiteral("guest: %1 has no guest binding").arg(name);
}

}  // namespace symphony
