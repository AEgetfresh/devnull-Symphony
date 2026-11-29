#pragma once

#include <QJsonObject>
#include <QString>
#include <QVector>

namespace symphony {

struct ScanHit {
  QString role;
  QString selector;
  int score = 0;
  QString label;
  QString confidence;
};

struct ScanReport {
  bool ok = false;
  QString error;
  QString id;
  QJsonObject provider;
  QVector<ScanHit> hits;
};

// Reads a captured AI page and names the composer, send control, stop control,
// and assistant transcript the DomBridge can drive.
class InterfaceScanner {
 public:
  [[nodiscard]] static ScanReport scanHtml(const QString& html, const QString& displayName);
  [[nodiscard]] static QString matchConfidence(const QString& selector, int score = 1);
  [[nodiscard]] static QString northwindHtml();
  [[nodiscard]] static QString ledgerHtml();
  [[nodiscard]] static QString slugId(const QString& name);
};

}  // namespace symphony
