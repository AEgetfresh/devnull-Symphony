#include "brain/Cabla.h"

namespace symphony {

CablaDecision cablaAllow(const QString& actor, const CablaView& view, const QString& cap) {
  CablaDecision decision;
  if (cap == QStringLiteral("vault-reveal")) {
    decision.allowed = actor == QStringLiteral("operator");
    decision.reason = decision.allowed ? QStringLiteral("operator vault") : QStringLiteral("agents cannot read the vault");
    return decision;
  }
  if (cap == QStringLiteral("debate") || cap == QStringLiteral("trial") || cap == QStringLiteral("land")) {
    decision.allowed = true;
    decision.reason = QStringLiteral("open");
    return decision;
  }
  if (cap == QStringLiteral("sign")) {
    decision.allowed = view.signing;
    decision.reason = view.signing ? QStringLiteral("signing on") : QStringLiteral("signing is off in this mode");
    return decision;
  }
  if (cap == QStringLiteral("self-apply")) {
    decision.allowed = view.selfCompiler;
    decision.reason = view.selfCompiler ? QStringLiteral("self on") : QStringLiteral("self compiler is off in this mode");
    return decision;
  }
  if (cap == QStringLiteral("inject")) {
    decision.allowed = view.inject;
    decision.reason = view.inject ? QStringLiteral("inject on") : QStringLiteral("inject is off in this mode");
    return decision;
  }
  if (cap == QStringLiteral("brain-train")) {
    decision.allowed = view.modeId != QStringLiteral("beginner");
    decision.reason = decision.allowed ? QStringLiteral("train") : QStringLiteral("brain train is off in this mode");
    return decision;
  }
  if (cap == QStringLiteral("brain-reset")) {
    decision.allowed = view.modeId == QStringLiteral("advanced") || view.modeId == QStringLiteral("developer");
    decision.reason = decision.allowed ? QStringLiteral("reset") : QStringLiteral("brain reset is off in this mode");
    return decision;
  }
  if (cap == QStringLiteral("design-generate") || cap == QStringLiteral("design-apply")) {
    decision.allowed = view.design;
    decision.reason = view.design ? QStringLiteral("design") : QStringLiteral("design canvas is off in this mode");
    return decision;
  }
  if (cap == QStringLiteral("neural-pulse")) {
    decision.allowed = view.pulse;
    decision.reason = view.pulse ? QStringLiteral("pulse") : QStringLiteral("neural pulse is off in this mode");
    return decision;
  }
  if (cap == QStringLiteral("live-provider")) {
    decision.allowed = view.modeId == QStringLiteral("developer");
    decision.reason = decision.allowed ? QStringLiteral("live endpoints") : QStringLiteral("live providers are off in this mode");
    return decision;
  }
  decision.reason = QStringLiteral("unknown capability");
  return decision;
}

QString boundContext(const QStringList& parts, int limit) {
  QStringList kept;
  int used = 0;
  for (const QString& part : parts) {
    const QString text = part.trimmed();
    if (text.isEmpty()) {
      continue;
    }
    const int room = limit - used;
    if (room <= 0) {
      break;
    }
    const QString slice = text.left(room);
    kept.push_back(slice);
    used += slice.size() + 2;
  }
  return kept.join(QStringLiteral("\n\n"));
}

QString mutationGate(const QString& action) {
  if (action == QStringLiteral("trial")) {
    return QStringLiteral("trial does not write the editor");
  }
  if (action == QStringLiteral("self-apply")) {
    return QStringLiteral("self apply needs a matching digest and a human gate");
  }
  return QStringLiteral("editor write needs an explicit accept");
}

}  // namespace symphony
