#include "editor/CodeEditor.h"

#include "theme/ThemeEngine.h"

#include <QFont>
#include <QPainter>
#include <QPaintEvent>
#include <QResizeEvent>
#include <QTextBlock>

#include <initializer_list>

namespace symphony {
namespace {

class LineNumberArea final : public QWidget {
 public:
  explicit LineNumberArea(CodeEditor* editor) : QWidget(editor), editor_(editor) {}

  [[nodiscard]] QSize sizeHint() const override { return {editor_->lineNumberAreaWidth(), 0}; }

 protected:
  void paintEvent(QPaintEvent* event) override { editor_->paintLineNumbers(event); }

 private:
  CodeEditor* editor_ = nullptr;
};

QSet<QString> wordSet(std::initializer_list<const char*> words) {
  QSet<QString> set;
  for (const char* word : words) {
    set.insert(QString::fromLatin1(word));
  }
  return set;
}

const QSet<QString>& cppKeywords() {
  static const QSet<QString> words = wordSet(
      {"alignas",    "alignof",   "and",       "and_eq",    "asm",       "auto",      "bitand",    "bitor",
       "break",      "case",      "catch",     "class",     "compl",     "concept",   "const",     "consteval",
       "constexpr",  "constinit", "const_cast","continue",  "co_await",  "co_return", "co_yield",  "decltype",
       "default",    "delete",    "do",        "dynamic_cast","else",    "enum",      "explicit",  "export",
       "extern",     "false",     "for",       "friend",    "goto",      "if",        "inline",    "mutable",
       "namespace",  "new",       "noexcept",  "not",       "not_eq",    "nullptr",   "operator",  "or",
       "or_eq",      "private",   "protected", "public",    "reflexpr",  "register",  "reinterpret_cast",
       "requires",   "return",    "sizeof",    "static",    "static_assert","static_cast","struct","switch",
       "template",   "this",      "thread_local","throw",   "true",      "try",       "typedef",   "typeid",
       "typename",   "union",     "using",     "virtual",   "volatile",  "while",     "xor",       "xor_eq",
       "override",   "final"});
  return words;
}

const QSet<QString>& cppTypes() {
  static const QSet<QString> words =
      wordSet({"bool", "char", "char8_t", "char16_t", "char32_t", "double", "float", "int", "long", "short",
               "signed", "unsigned", "void", "wchar_t", "size_t", "int32_t", "int64_t", "uint32_t", "uint64_t",
               "QString", "QWidget"});
  return words;
}

const QSet<QString>& cmakeKeywords() {
  static const QSet<QString> words = wordSet(
      {"cmake_minimum_required", "project", "set", "if", "else", "elseif", "endif", "foreach", "endforeach",
       "while", "endwhile", "function", "endfunction", "macro", "endmacro", "option", "find_package",
       "add_compile_options", "add_compile_definitions", "target_link_libraries", "target_include_directories",
       "target_compile_definitions", "add_custom_command", "install", "include", "message", "return",
       "qt_add_executable", "qt_standard_project_setup", "check_ipo_supported"});
  return words;
}

const QSet<QString>& jsKeywords() {
  static const QSet<QString> words =
      wordSet({"break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do",
               "else", "export", "extends", "false", "finally", "for", "function", "if", "import", "in",
               "instanceof", "let", "new", "null", "return", "static", "super", "switch", "this", "throw",
               "true", "try", "typeof", "undefined", "var", "void", "while", "yield", "of", "async", "await"});
  return words;
}

}  // namespace

QString languageForPath(const QString& path) {
  const QString lower = path.toLower();
  if (lower.endsWith(QStringLiteral(".cpp")) || lower.endsWith(QStringLiteral(".cc")) ||
      lower.endsWith(QStringLiteral(".cxx")) || lower.endsWith(QStringLiteral(".c")) ||
      lower.endsWith(QStringLiteral(".h")) || lower.endsWith(QStringLiteral(".hpp")) ||
      lower.endsWith(QStringLiteral(".hh"))) {
    return QStringLiteral("cpp");
  }
  if (lower.endsWith(QStringLiteral(".cmake")) || lower.endsWith(QStringLiteral("cmakelists.txt"))) {
    return QStringLiteral("cmake");
  }
  if (lower.endsWith(QStringLiteral(".json"))) {
    return QStringLiteral("json");
  }
  if (lower.endsWith(QStringLiteral(".js")) || lower.endsWith(QStringLiteral(".mjs"))) {
    return QStringLiteral("javascript");
  }
  return QStringLiteral("text");
}

SyntaxHighlighter::SyntaxHighlighter(QTextDocument* document) : QSyntaxHighlighter(document) {
  buildFormats();
  connect(&ThemeEngine::instance(), &ThemeEngine::themeChanged, this, [this] {
    buildFormats();
    rehighlight();
  });
}

void SyntaxHighlighter::setLanguage(const QString& language) {
  language_ = language;
  keywords_.clear();
  types_.clear();
  if (language_ == QStringLiteral("cpp")) {
    keywords_ = cppKeywords();
    types_ = cppTypes();
  } else if (language_ == QStringLiteral("cmake")) {
    keywords_ = cmakeKeywords();
  } else if (language_ == QStringLiteral("javascript")) {
    keywords_ = jsKeywords();
  } else if (language_ == QStringLiteral("json")) {
    keywords_ = wordSet({"true", "false", "null"});
  }
  rehighlight();
}

QString SyntaxHighlighter::language() const {
  return language_;
}

void SyntaxHighlighter::buildFormats() {
  const ThemeEngine& theme = ThemeEngine::instance();
  keywordFormat_.setForeground(theme.color(QStringLiteral("accent")));
  keywordFormat_.setFontWeight(QFont::DemiBold);
  typeFormat_.setForeground(theme.color(QStringLiteral("accentAlt")));
  stringFormat_.setForeground(theme.color(QStringLiteral("ok")));
  commentFormat_.setForeground(theme.color(QStringLiteral("subtle")));
  commentFormat_.setFontItalic(true);
  numberFormat_.setForeground(theme.color(QStringLiteral("warn")));
  preprocFormat_.setForeground(theme.color(QStringLiteral("accentAlt")));
}

int SyntaxHighlighter::scanString(const QString& text, int start) const {
  const QChar quote = text.at(start);
  int index = start + 1;
  while (index < text.size()) {
    if (text.at(index) == QLatin1Char('\\')) {
      index += 2;
      continue;
    }
    if (text.at(index) == quote) {
      return index + 1;
    }
    ++index;
  }
  return text.size();
}

bool SyntaxHighlighter::supportsBlockComment() const {
  return language_ == QStringLiteral("cpp") || language_ == QStringLiteral("javascript");
}

void SyntaxHighlighter::highlightBlock(const QString& text) {
  if (language_.isEmpty() || language_ == QStringLiteral("text")) {
    setCurrentBlockState(0);
    return;
  }
  int index = 0;
  if (previousBlockState() == 1 && supportsBlockComment()) {
    const int end = text.indexOf(QStringLiteral("*/"));
    if (end < 0) {
      setFormat(0, text.size(), commentFormat_);
      setCurrentBlockState(1);
      return;
    }
    setFormat(0, end + 2, commentFormat_);
    index = end + 2;
  }
  setCurrentBlockState(0);
  while (index < text.size()) {
    const QChar ch = text.at(index);
    const bool lineComment = (language_ == QStringLiteral("cmake") && ch == QLatin1Char('#')) ||
                             ((language_ == QStringLiteral("cpp") || language_ == QStringLiteral("javascript")) &&
                              text.mid(index, 2) == QStringLiteral("//"));
    if (lineComment) {
      setFormat(index, text.size() - index, commentFormat_);
      return;
    }
    if (supportsBlockComment() && text.mid(index, 2) == QStringLiteral("/*")) {
      const int end = text.indexOf(QStringLiteral("*/"), index + 2);
      if (end < 0) {
        setFormat(index, text.size() - index, commentFormat_);
        setCurrentBlockState(1);
        return;
      }
      setFormat(index, end + 2 - index, commentFormat_);
      index = end + 2;
      continue;
    }
    if (ch == QLatin1Char('"') || (ch == QLatin1Char('\'') && language_ != QStringLiteral("json") &&
                                   language_ != QStringLiteral("cmake"))) {
      const int end = scanString(text, index);
      int look = end;
      while (look < text.size() && text.at(look).isSpace()) {
        ++look;
      }
      const bool key = language_ == QStringLiteral("json") && look < text.size() && text.at(look) == QLatin1Char(':');
      setFormat(index, end - index, key ? keywordFormat_ : stringFormat_);
      index = end;
      continue;
    }
    if (language_ == QStringLiteral("cpp") && ch == QLatin1Char('#')) {
      int end = index + 1;
      while (end < text.size() && (text.at(end).isLetter() || text.at(end) == QLatin1Char('_'))) {
        ++end;
      }
      setFormat(index, end - index, preprocFormat_);
      index = end;
      continue;
    }
    if (ch.isDigit()) {
      int end = index + 1;
      while (end < text.size() && (text.at(end).isDigit() || text.at(end) == QLatin1Char('x') ||
                                   text.at(end) == QLatin1Char('X') || text.at(end) == QLatin1Char('.'))) {
        ++end;
      }
      setFormat(index, end - index, numberFormat_);
      index = end;
      continue;
    }
    if (ch.isLetter() || ch == QLatin1Char('_')) {
      int end = index + 1;
      while (end < text.size() && (text.at(end).isLetterOrNumber() || text.at(end) == QLatin1Char('_'))) {
        ++end;
      }
      const QString word = text.mid(index, end - index);
      if (keywords_.contains(word)) {
        setFormat(index, end - index, keywordFormat_);
      } else if (types_.contains(word)) {
        setFormat(index, end - index, typeFormat_);
      }
      index = end;
      continue;
    }
    ++index;
  }
}

CodeEditor::CodeEditor(QWidget* parent) : QPlainTextEdit(parent) {
  setFrameShape(QFrame::NoFrame);
  setLineWrapMode(QPlainTextEdit::NoWrap);
  setFont(ThemeEngine::instance().monoFont(13));
  setTabStopDistance(fontMetrics().horizontalAdvance(QStringLiteral("  ")));
  highlighter_ = new SyntaxHighlighter(document());
  lineNumberArea_ = new LineNumberArea(this);
  connect(this, &CodeEditor::blockCountChanged, this, [this](int) { updateLineNumberWidth(); });
  connect(this, &CodeEditor::updateRequest, this, &CodeEditor::updateLineNumberArea);
  connect(this, &CodeEditor::cursorPositionChanged, this, [this] {
    emit cursorMoved(currentLine(), currentColumn());
  });
  connect(document(), &QTextDocument::modificationChanged, this, [this](bool modified) {
    if (loading_) {
      return;
    }
    dirty_ = modified;
    emit dirtyChanged(dirty_);
  });
  updateLineNumberWidth();
}

void CodeEditor::setLanguage(const QString& language) {
  language_ = language;
  highlighter_->setLanguage(language);
}

QString CodeEditor::language() const {
  return language_;
}

void CodeEditor::setDocumentText(const QString& text) {
  loading_ = true;
  setPlainText(text);
  document()->setModified(false);
  dirty_ = false;
  loading_ = false;
  emit dirtyChanged(false);
}

void CodeEditor::setFilePath(const QString& path) {
  path_ = path;
}

QString CodeEditor::filePath() const {
  return path_;
}

void CodeEditor::setTitle(const QString& title) {
  title_ = title;
}

QString CodeEditor::title() const {
  return title_.isEmpty() ? QStringLiteral("untitled") : title_;
}

bool CodeEditor::isDirty() const {
  return dirty_;
}

void CodeEditor::markClean() {
  loading_ = true;
  document()->setModified(false);
  dirty_ = false;
  loading_ = false;
  emit dirtyChanged(false);
}

void CodeEditor::goTo(int line, int column) {
  QTextBlock block = document()->findBlockByNumber(qMax(0, line - 1));
  if (!block.isValid()) {
    block = document()->lastBlock();
  }
  QTextCursor cursor(block);
  cursor.movePosition(QTextCursor::Right, QTextCursor::MoveAnchor, qMax(0, column - 1));
  setTextCursor(cursor);
  ensureCursorVisible();
}

int CodeEditor::currentLine() const {
  return textCursor().blockNumber() + 1;
}

int CodeEditor::currentColumn() const {
  return textCursor().positionInBlock() + 1;
}

int CodeEditor::lineNumberAreaWidth() const {
  int digits = 1;
  int max = qMax(1, blockCount());
  while (max >= 10) {
    max /= 10;
    ++digits;
  }
  digits = qMax(3, digits);
  return 12 + fontMetrics().horizontalAdvance(QLatin1Char('9')) * digits;
}

void CodeEditor::paintLineNumbers(QPaintEvent* event) {
  QPainter painter(lineNumberArea_);
  painter.fillRect(event->rect(), ThemeEngine::instance().color(QStringLiteral("bg1")));
  QTextBlock block = firstVisibleBlock();
  int number = block.blockNumber();
  int top = qRound(blockBoundingGeometry(block).translated(contentOffset()).top());
  int bottom = top + qRound(blockBoundingRect(block).height());
  const QColor muted = ThemeEngine::instance().color(QStringLiteral("subtle"));
  const QColor accent = ThemeEngine::instance().color(QStringLiteral("accent"));
  painter.setFont(font());
  while (block.isValid() && top <= event->rect().bottom()) {
    if (block.isVisible() && bottom >= event->rect().top()) {
      painter.setPen(number == textCursor().blockNumber() ? accent : muted);
      painter.drawText(0, top, lineNumberArea_->width() - 8, fontMetrics().height(), Qt::AlignRight,
                       QString::number(number + 1));
    }
    block = block.next();
    top = bottom;
    bottom = top + qRound(blockBoundingRect(block).height());
    ++number;
  }
}

void CodeEditor::resizeEvent(QResizeEvent* event) {
  QPlainTextEdit::resizeEvent(event);
  const QRect contents = contentsRect();
  lineNumberArea_->setGeometry(QRect(contents.left(), contents.top(), lineNumberAreaWidth(), contents.height()));
}

void CodeEditor::updateLineNumberWidth() {
  setViewportMargins(lineNumberAreaWidth(), 0, 0, 0);
}

void CodeEditor::updateLineNumberArea(const QRect& rect, int dy) {
  if (dy != 0) {
    lineNumberArea_->scroll(0, dy);
  } else {
    lineNumberArea_->update(0, rect.y(), lineNumberArea_->width(), rect.height());
  }
  if (rect.contains(viewport()->rect())) {
    updateLineNumberWidth();
  }
}

}  // namespace symphony
