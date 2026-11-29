#pragma once

#include <QWidget>

class QPlainTextEdit;

namespace symphony {

class PatchReview final : public QWidget {
  Q_OBJECT

 public:
  explicit PatchReview(QWidget* parent = nullptr);
  void setPatch(const QString& before, const QString& after, const QString& fileName);

 signals:
  void accepted(const QString& next, const QString& language);
  void discarded();
  void trialRequested(const QString& next);

 private:
  QString next_;
  QString language_ = QStringLiteral("cpp");
  QPlainTextEdit* before_ = nullptr;
  QPlainTextEdit* after_ = nullptr;
  QPlainTextEdit* diff_ = nullptr;
};

}  // namespace symphony
