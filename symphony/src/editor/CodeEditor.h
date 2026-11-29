#pragma once

#include <QPlainTextEdit>
#include <QSet>
#include <QString>
#include <QSyntaxHighlighter>
#include <QTextCharFormat>

class QPaintEvent;
class QResizeEvent;

namespace symphony {

[[nodiscard]] QString languageForPath(const QString& path);

class SyntaxHighlighter final : public QSyntaxHighlighter {
  Q_OBJECT

 public:
  explicit SyntaxHighlighter(QTextDocument* document);

  void setLanguage(const QString& language);
  [[nodiscard]] QString language() const;

 protected:
  void highlightBlock(const QString& text) override;

 private:
  void buildFormats();
  [[nodiscard]] int scanString(const QString& text, int start) const;
  [[nodiscard]] bool supportsBlockComment() const;

  QString language_;
  QSet<QString> keywords_;
  QSet<QString> types_;
  QTextCharFormat keywordFormat_;
  QTextCharFormat typeFormat_;
  QTextCharFormat stringFormat_;
  QTextCharFormat commentFormat_;
  QTextCharFormat numberFormat_;
  QTextCharFormat preprocFormat_;
};

class CodeEditor final : public QPlainTextEdit {
  Q_OBJECT

 public:
  explicit CodeEditor(QWidget* parent = nullptr);

  void setLanguage(const QString& language);
  [[nodiscard]] QString language() const;
  void setDocumentText(const QString& text);
  void setFilePath(const QString& path);
  [[nodiscard]] QString filePath() const;
  void setTitle(const QString& title);
  [[nodiscard]] QString title() const;
  [[nodiscard]] bool isDirty() const;
  void markClean();
  void goTo(int line, int column);
  [[nodiscard]] int currentLine() const;
  [[nodiscard]] int currentColumn() const;
  [[nodiscard]] int lineNumberAreaWidth() const;
  void paintLineNumbers(QPaintEvent* event);

 signals:
  void dirtyChanged(bool dirty);
  void cursorMoved(int line, int column);

 protected:
  void resizeEvent(QResizeEvent* event) override;

 private:
  void updateLineNumberWidth();
  void updateLineNumberArea(const QRect& rect, int dy);

  SyntaxHighlighter* highlighter_ = nullptr;
  QWidget* lineNumberArea_ = nullptr;
  QString path_;
  QString title_;
  QString language_;
  bool loading_ = false;
  bool dirty_ = false;
};

}  // namespace symphony
