#include "orchestrator/DebateJournal.h"

#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>

namespace symphony {

JournalText renderJournal(const QString& mode, const QString& task, const QVector<DebateTurn>& turns, const QString& finalCode,
                          const QString& hash) {
  QString markdown = QStringLiteral("# Symphony debate journal\n\n- Mode: %1\n- Task: %2\n- SHA-256: %3\n\n## Transcript\n\n")
                         .arg(mode, task.isEmpty() ? QStringLiteral("(empty)") : task, hash.isEmpty() ? QStringLiteral("(none)") : hash);
  if (turns.isEmpty()) {
    markdown += QStringLiteral("_No turns._\n\n");
  }
  QJsonArray turnJson;
  for (const DebateTurn& turn : turns) {
    QJsonObject item;
    item.insert(QStringLiteral("round"), turn.round);
    item.insert(QStringLiteral("seat"), turn.seat);
    item.insert(QStringLiteral("providerId"), turn.providerId);
    item.insert(QStringLiteral("role"), turn.role);
    item.insert(QStringLiteral("reply"), turn.reply);
    item.insert(QStringLiteral("code"), turn.code);
    item.insert(QStringLiteral("fromOperator"), turn.fromOperator);
    turnJson.push_back(item);
    if (turn.fromOperator) {
      markdown += QStringLiteral("### Override\n\n") + turn.reply + QStringLiteral("\n\n");
      continue;
    }
    markdown += QStringLiteral("### Round %1 · %2 · %3\n\n").arg(QString::number(turn.round), turn.role, turn.providerId);
    markdown += turn.reply.trimmed().isEmpty() ? QStringLiteral("(empty)\n\n") : turn.reply.trimmed() + QStringLiteral("\n\n");
    if (!turn.code.trimmed().isEmpty()) {
      markdown += QStringLiteral("```") + (turn.language.isEmpty() ? QStringLiteral("cpp") : turn.language) + QStringLiteral("\n");
      markdown += turn.code.trimmed() + QStringLiteral("\n```\n\n");
    }
  }
  if (!finalCode.trimmed().isEmpty()) {
    markdown += QStringLiteral("## Final buffer\n\n```cpp\n") + finalCode.trimmed() + QStringLiteral("\n```\n");
  }
  QJsonObject root;
  root.insert(QStringLiteral("mode"), mode);
  root.insert(QStringLiteral("task"), task);
  root.insert(QStringLiteral("hash"), hash);
  root.insert(QStringLiteral("turns"), turnJson);
  root.insert(QStringLiteral("finalCode"), finalCode);
  root.insert(QStringLiteral("markdown"), markdown);
  JournalText text;
  text.markdown = markdown;
  text.json = QString::fromUtf8(QJsonDocument(root).toJson(QJsonDocument::Indented));
  return text;
}

}  // namespace symphony
