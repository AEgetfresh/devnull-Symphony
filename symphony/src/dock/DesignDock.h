#pragma once

#include <QString>
#include <QStringList>
#include <QWidget>

class QLineEdit;
class QPlainTextEdit;

namespace symphony {

struct DesignArtifact {
  QString qss;
  QString component;
};

[[nodiscard]] DesignArtifact synthesizeDesign(const QString& description, const QStringList& boxes);

class DesignDock final : public QWidget {
  Q_OBJECT

 public:
  explicit DesignDock(QWidget* parent = nullptr);

 signals:
  void applyRequested(const QString& title, const QString& body, const QString& language);

 public slots:
  void setAllowed(bool allowed);

 private:
  bool allowed_ = false;
  QLineEdit* description_ = nullptr;
  QPlainTextEdit* preview_ = nullptr;
  QStringList boxes_{QStringLiteral("Send")};
};

}  // namespace symphony
