#pragma once

#include "orchestrator/OrchestratorEngine.h"

#include <QString>
#include <QVector>

namespace symphony {

struct JournalText {
  QString markdown;
  QString json;
};

// Local debate export. The hash is the SHA-256 of the final buffer, supplied by the caller.
[[nodiscard]] JournalText renderJournal(const QString& mode, const QString& task, const QVector<DebateTurn>& turns,
                                        const QString& finalCode, const QString& hash);

}  // namespace symphony
