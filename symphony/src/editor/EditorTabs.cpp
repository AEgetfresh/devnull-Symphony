#include "editor/EditorTabs.h"

#include <QFile>
#include <QFileInfo>
#include <QLabel>
#include <QTabWidget>
#include <QVBoxLayout>

namespace symphony {

EditorTabs::EditorTabs(QWidget* parent) : QWidget(parent) {
  auto* layout = new QVBoxLayout(this);
  layout->setContentsMargins(0, 0, 0, 0);
  layout->setSpacing(0);
  tabs_ = new QTabWidget(this);
  tabs_->setObjectName(QStringLiteral("editorTabs"));
  tabs_->setDocumentMode(true);
  tabs_->setTabsClosable(true);
  tabs_->setMovable(true);
  tabs_->setElideMode(Qt::ElideRight);
  empty_ = new QLabel(QStringLiteral("No editor"), this);
  empty_->setAlignment(Qt::AlignCenter);
  empty_->setProperty("symphonyRole", QStringLiteral("subtle"));
  layout->addWidget(tabs_);
  layout->addWidget(empty_);
  connect(tabs_, &QTabWidget::tabCloseRequested, this, &EditorTabs::closeIndex);
  connect(tabs_, &QTabWidget::currentChanged, this, [this](int index) {
    syncEmpty();
    CodeEditor* editor = editorAt(index);
    emit editorActivated(editor);
    if (editor != nullptr) {
      emit cursorMoved(editor->currentLine(), editor->currentColumn());
    }
    emit bufferChanged();
  });
  syncEmpty();
}

CodeEditor* EditorTabs::openBuffer(const QString& title, const QString& text, const QString& language,
                                   const QString& path) {
  if (!path.isEmpty()) {
    const int existing = indexOfPath(path);
    if (existing >= 0) {
      tabs_->setCurrentIndex(existing);
      return editorAt(existing);
    }
  }
  auto* editor = new CodeEditor(tabs_);
  editor->setTitle(title);
  editor->setFilePath(path);
  editor->setLanguage(language);
  editor->setDocumentText(text);
  const int index = tabs_->addTab(editor, title);
  tabs_->setCurrentIndex(index);
  refreshTitle(editor);
  connect(editor, &CodeEditor::dirtyChanged, this, [this, editor](bool) { refreshTitle(editor); });
  connect(editor, &CodeEditor::cursorMoved, this, [this, editor](int line, int column) {
    if (editor == currentEditor()) {
      emit cursorMoved(line, column);
    }
  });
  connect(editor, &QPlainTextEdit::textChanged, this, [this] { emit bufferChanged(); });
  syncEmpty();
  emit editorActivated(editor);
  emit bufferChanged();
  return editor;
}

CodeEditor* EditorTabs::openPath(const QString& path, QString* error) {
  QFile file(path);
  if (!file.open(QIODevice::ReadOnly)) {
    if (error != nullptr) {
      *error = file.errorString();
    }
    return nullptr;
  }
  const QString text = QString::fromUtf8(file.readAll());
  const QFileInfo info(path);
  return openBuffer(info.fileName(), text, languageForPath(path), info.absoluteFilePath());
}

CodeEditor* EditorTabs::landCode(const QString& code, const QString& language) {
  const QString title = landedTitle(language);
  if (CodeEditor* existing = landedEditor()) {
    existing->setTitle(title);
    existing->setLanguage(language.isEmpty() ? QStringLiteral("cpp") : language);
    existing->setProperty("symphonyLanded", true);
    existing->setDocumentText(code);
    refreshTitle(existing);
    tabs_->setCurrentWidget(existing);
    emit bufferChanged();
    return existing;
  }
  CodeEditor* editor = openBuffer(title, code, language.isEmpty() ? QStringLiteral("cpp") : language, {});
  editor->setProperty("symphonyLanded", true);
  return editor;
}

CodeEditor* EditorTabs::currentEditor() const {
  return editorAt(tabs_->currentIndex());
}

QString EditorTabs::currentText() const {
  const CodeEditor* editor = currentEditor();
  return editor == nullptr ? QString() : editor->toPlainText();
}

int EditorTabs::count() const {
  return tabs_->count();
}

void EditorTabs::closeIndex(int index) {
  QWidget* page = tabs_->widget(index);
  tabs_->removeTab(index);
  if (page != nullptr) {
    page->deleteLater();
  }
  syncEmpty();
  emit bufferChanged();
  emit editorActivated(currentEditor());
}

bool EditorTabs::goToCurrent(int line, int column) {
  CodeEditor* editor = currentEditor();
  if (editor == nullptr) {
    return false;
  }
  editor->goTo(line, column);
  return true;
}

void EditorTabs::refreshTitle(CodeEditor* editor) {
  const int index = tabs_->indexOf(editor);
  if (index < 0 || editor == nullptr) {
    return;
  }
  QString name = editor->title();
  if (editor->isDirty()) {
    name += QStringLiteral(" *");
  }
  tabs_->setTabText(index, name);
  const QString tip = editor->filePath().isEmpty() ? editor->title() : editor->filePath();
  tabs_->setTabToolTip(index, tip);
}

void EditorTabs::syncEmpty() {
  const bool none = tabs_->count() == 0;
  empty_->setVisible(none);
  tabs_->setVisible(!none);
}

CodeEditor* EditorTabs::editorAt(int index) const {
  return qobject_cast<CodeEditor*>(tabs_->widget(index));
}

int EditorTabs::indexOfPath(const QString& path) const {
  const QString absolute = QFileInfo(path).absoluteFilePath();
  for (int index = 0; index < tabs_->count(); ++index) {
    const CodeEditor* editor = editorAt(index);
    if (editor != nullptr && editor->filePath() == absolute) {
      return index;
    }
  }
  return -1;
}

CodeEditor* EditorTabs::landedEditor() const {
  for (int index = 0; index < tabs_->count(); ++index) {
    CodeEditor* editor = editorAt(index);
    if (editor != nullptr && editor->property("symphonyLanded").toBool()) {
      return editor;
    }
  }
  return nullptr;
}

QString EditorTabs::landedTitle(const QString& language) {
  if (language == QStringLiteral("json")) {
    return QStringLiteral("landed.json");
  }
  if (language == QStringLiteral("cmake")) {
    return QStringLiteral("landed.cmake");
  }
  if (language == QStringLiteral("javascript")) {
    return QStringLiteral("landed.js");
  }
  if (language == QStringLiteral("text")) {
    return QStringLiteral("landed.txt");
  }
  return QStringLiteral("landed.cpp");
}

}  // namespace symphony
