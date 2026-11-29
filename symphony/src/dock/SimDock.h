#pragma once

#include <QString>
#include <QWidget>

class QButtonGroup;
class QLabel;
class QLineEdit;
class QPlainTextEdit;

namespace symphony {

// Guest window. Boots a simulated OS and runs the open buffer inside it.
class SimDock final : public QWidget {
  Q_OBJECT

 public:
  explicit SimDock(QWidget* parent = nullptr);

  void setProgram(const QString& fileName, const QString& source);
  void preview(const QString& fileName, const QString& source);
  void clearPreview();
  [[nodiscard]] bool previewing() const;
  [[nodiscard]] QString transcript() const;
  [[nodiscard]] QString verdict() const;

 private:
  void rerun();

  QString editorName_ = QStringLiteral("buffer");
  QString editorSource_;
  QString fileName_ = QStringLiteral("buffer");
  QString source_;
  QString environment_ = QStringLiteral("linux");
  QString verdict_ = QStringLiteral("no-entry");
  bool previewing_ = false;
  QButtonGroup* environments_ = nullptr;
  QPlainTextEdit* log_ = nullptr;
  QLineEdit* command_ = nullptr;
  QLabel* caption_ = nullptr;
};

}  // namespace symphony
