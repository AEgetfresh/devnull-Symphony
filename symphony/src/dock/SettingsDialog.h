#pragma once

#include <QDialog>

class QLineEdit;
class QLabel;

namespace symphony {

class SettingsStore;

class SettingsDialog final : public QDialog {
  Q_OBJECT

 public:
  explicit SettingsDialog(SettingsStore* store, bool developer, QWidget* parent = nullptr);

 private:
  SettingsStore* store_ = nullptr;
  bool developer_ = false;
  QLineEdit* passphrase_ = nullptr;
  QLineEdit* secret_ = nullptr;
  QLineEdit* label_ = nullptr;
  QLineEdit* onnx_ = nullptr;
  QLabel* note_ = nullptr;
};

}  // namespace symphony
