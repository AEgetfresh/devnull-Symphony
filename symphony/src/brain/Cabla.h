#pragma once

#include <QString>
#include <QStringList>

namespace symphony {

struct CablaView {
  QString modeId;
  bool signing = false;
  bool selfCompiler = false;
  bool inject = false;
  bool design = false;
  bool pulse = false;
};

struct CablaDecision {
  bool allowed = false;
  QString reason;
};

[[nodiscard]] CablaDecision cablaAllow(const QString& actor, const CablaView& view, const QString& cap);
[[nodiscard]] QString boundContext(const QStringList& parts, int limit = 12000);
[[nodiscard]] QString mutationGate(const QString& action);

}  // namespace symphony
