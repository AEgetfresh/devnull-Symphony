#pragma once

#include <QWidget>

class QLabel;
class QLineEdit;
class QPlainTextEdit;

namespace symphony {

class CassBrain;

class BrainDock final : public QWidget {
  Q_OBJECT

 public:
  explicit BrainDock(CassBrain* brain, QWidget* parent = nullptr);
  void setGate(bool canTrain, bool canReset);
  void setBuffer(const QString& text, const QString& problems, int line);

 private:
  void refresh();
  CassBrain* brain_ = nullptr;
  bool canTrain_ = false;
  bool canReset_ = false;
  QString buffer_;
  QString problems_;
  int line_ = 1;
  QLabel* status_ = nullptr;
  QLineEdit* query_ = nullptr;
  QPlainTextEdit* log_ = nullptr;
};

}  // namespace symphony
