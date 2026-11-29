#pragma once

#include "editor/CodeEditor.h"

#include <QWidget>

class QLabel;
class QTabWidget;

namespace symphony {

class EditorTabs final : public QWidget {
  Q_OBJECT

 public:
  explicit EditorTabs(QWidget* parent = nullptr);

  CodeEditor* openBuffer(const QString& title, const QString& text, const QString& language, const QString& path);
  CodeEditor* openPath(const QString& path, QString* error);
  CodeEditor* landCode(const QString& code, const QString& language);
  [[nodiscard]] CodeEditor* currentEditor() const;
  [[nodiscard]] QString currentText() const;
  [[nodiscard]] int count() const;
  void closeIndex(int index);
  bool goToCurrent(int line, int column);

 signals:
  void editorActivated(CodeEditor* editor);
  void cursorMoved(int line, int column);
  void bufferChanged();

 private:
  void refreshTitle(CodeEditor* editor);
  void syncEmpty();
  [[nodiscard]] CodeEditor* editorAt(int index) const;
  [[nodiscard]] int indexOfPath(const QString& path) const;
  [[nodiscard]] CodeEditor* landedEditor() const;
  [[nodiscard]] static QString landedTitle(const QString& language);

  QTabWidget* tabs_ = nullptr;
  QLabel* empty_ = nullptr;
};

}  // namespace symphony
