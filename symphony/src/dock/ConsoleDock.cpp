#include "dock/ConsoleDock.h"

#include "theme/ThemeEngine.h"

#include <QDir>
#include <QEvent>
#include <QHBoxLayout>
#include <QKeyEvent>
#include <QLabel>
#include <QLineEdit>
#include <QMouseEvent>
#include <QPlainTextEdit>
#include <QTextBlock>
#include <QTextCharFormat>
#include <QTextCursor>
#include <QVBoxLayout>

namespace symphony {
namespace {

class JumpData final : public QTextBlockUserData {
 public:
  QString path;
  int line = 1;
  int column = 1;
};

}  // namespace

ConsoleDock::ConsoleDock(QWidget* parent) : QWidget(parent) {
  auto* layout = new QVBoxLayout(this);
  layout->setContentsMargins(0, 0, 0, 0);
  layout->setSpacing(0);
  output_ = new QPlainTextEdit(this);
  output_->setObjectName(QStringLiteral("consoleOutput"));
  output_->setReadOnly(true);
  output_->setFrameShape(QFrame::NoFrame);
  output_->setLineWrapMode(QPlainTextEdit::WidgetWidth);
  output_->setFont(ThemeEngine::instance().monoFont(12));
  output_->setMaximumBlockCount(2000);
  auto* row = new QWidget(this);
  auto* rowLayout = new QHBoxLayout(row);
  rowLayout->setContentsMargins(8, 6, 8, 6);
  rowLayout->setSpacing(8);
  auto* prompt = new QLabel(QStringLiteral(">"), row);
  prompt->setProperty("symphonyRole", QStringLiteral("accent"));
  input_ = new QLineEdit(row);
  input_->setObjectName(QStringLiteral("consoleInput"));
  input_->setFrame(false);
  input_->setPlaceholderText(QStringLiteral("help, build, sign, self"));
  input_->setFont(ThemeEngine::instance().monoFont(12));
  input_->installEventFilter(this);
  output_->viewport()->installEventFilter(this);
  rowLayout->addWidget(prompt);
  rowLayout->addWidget(input_, 1);
  layout->addWidget(output_, 1);
  layout->addWidget(row);
  connect(input_, &QLineEdit::returnPressed, this, [this] {
    const QString line = input_->text();
    input_->clear();
    execute(line);
  });
  installBuiltins();
  append(ConsoleLevel::Info, QStringLiteral("Symphony console. Type help."));
}

void ConsoleDock::append(ConsoleLevel level, const QString& text) {
  appendJump(level, text, {}, 0, 0);
}

void ConsoleDock::appendJump(ConsoleLevel level, const QString& text, const QString& path, int line, int column) {
  QColor color = ThemeEngine::instance().color(QStringLiteral("fg"));
  if (level == ConsoleLevel::Ok) {
    color = ThemeEngine::instance().color(QStringLiteral("ok"));
  } else if (level == ConsoleLevel::Warn) {
    color = ThemeEngine::instance().color(QStringLiteral("warn"));
  } else if (level == ConsoleLevel::Error) {
    color = ThemeEngine::instance().color(QStringLiteral("danger"));
  } else if (text.startsWith(QLatin1Char('>'))) {
    color = ThemeEngine::instance().color(QStringLiteral("accent"));
  }
  QTextCursor cursor(output_->document());
  cursor.movePosition(QTextCursor::End);
  QTextCharFormat format;
  format.setForeground(color);
  format.setFont(ThemeEngine::instance().monoFont(12));
  cursor.insertText(text + QLatin1Char('\n'), format);
  if (!path.isEmpty() && line > 0) {
    QTextBlock block = output_->document()->lastBlock().previous();
    if (!block.isValid()) {
      block = output_->document()->firstBlock();
    }
    auto* data = new JumpData();
    data->path = path;
    data->line = line;
    data->column = column < 1 ? 1 : column;
    block.setUserData(data);
  }
  output_->setTextCursor(cursor);
  output_->ensureCursorVisible();
}

void ConsoleDock::clearOutput() {
  output_->clear();
}

QString ConsoleDock::execute(const QString& line) {
  const QString trimmed = line.trimmed();
  if (trimmed.isEmpty()) {
    return transcript();
  }
  history_.push_back(trimmed);
  historyIndex_ = history_.size();
  append(ConsoleLevel::Info, QStringLiteral("> ") + trimmed);
  const QStringList tokens = tokenize(trimmed);
  if (tokens.isEmpty()) {
    return transcript();
  }
  const QString name = tokens.first();
  const auto found = commands_.constFind(name);
  if (found == commands_.cend()) {
    append(ConsoleLevel::Error, QStringLiteral("unknown command: ") + name);
    return transcript();
  }
  const QString result = found->handler(tokens.mid(1));
  if (!result.isEmpty()) {
    const QStringList lines = result.split(QLatin1Char('\n'));
    for (const QString& piece : lines) {
      append(ConsoleLevel::Info, piece);
    }
  }
  return transcript();
}

QString ConsoleDock::transcript() const {
  return output_->toPlainText();
}

void ConsoleDock::setWorkingDirectory(const QString& path) {
  workingDirectory_ = path;
}

QString ConsoleDock::workingDirectory() const {
  return workingDirectory_;
}

void ConsoleDock::setBanner(const QString& banner) {
  banner_ = banner;
}

void ConsoleDock::registerCommand(const QString& name, const QString& summary,
                                  const std::function<QString(const QStringList&)>& handler) {
  commands_.insert(name, Command{summary, handler});
}

bool ConsoleDock::eventFilter(QObject* watched, QEvent* event) {
  if (watched == input_ && event->type() == QEvent::KeyPress) {
    auto* key = static_cast<QKeyEvent*>(event);
    if (key->key() == Qt::Key_Up && !history_.isEmpty()) {
      historyIndex_ = qMax(0, historyIndex_ - 1);
      input_->setText(history_.at(historyIndex_));
      return true;
    }
    if (key->key() == Qt::Key_Down && !history_.isEmpty()) {
      historyIndex_ = qMin(history_.size(), historyIndex_ + 1);
      input_->setText(historyIndex_ >= history_.size() ? QString() : history_.at(historyIndex_));
      return true;
    }
  }
  if (watched == output_->viewport() && event->type() == QEvent::MouseButtonPress) {
    auto* mouse = static_cast<QMouseEvent*>(event);
    const QTextCursor cursor = output_->cursorForPosition(mouse->pos());
    auto* data = dynamic_cast<JumpData*>(cursor.block().userData());
    if (data != nullptr && !data->path.isEmpty()) {
      emit locationRequested(data->path, data->line, data->column);
    }
  }
  return QWidget::eventFilter(watched, event);
}

void ConsoleDock::installBuiltins() {
  registerCommand(QStringLiteral("help"), QStringLiteral("List commands"), [this](const QStringList&) {
    QStringList lines;
    const QStringList names = commands_.keys();
    for (const QString& name : names) {
      lines.push_back(name + QStringLiteral("  ") + commands_.value(name).summary);
    }
    lines.sort();
    return lines.join(QLatin1Char('\n'));
  });
  registerCommand(QStringLiteral("clear"), QStringLiteral("Clear the console"), [this](const QStringList&) {
    clearOutput();
    return QString();
  });
  registerCommand(QStringLiteral("echo"), QStringLiteral("Print the rest of the line"), [](const QStringList& args) {
    return args.join(QLatin1Char(' '));
  });
  registerCommand(QStringLiteral("pwd"), QStringLiteral("Print the project root"), [this](const QStringList&) {
    return workingDirectory_.isEmpty() ? QStringLiteral("(no project)") : workingDirectory_;
  });
  registerCommand(QStringLiteral("ls"), QStringLiteral("List a directory"), [this](const QStringList& args) {
    const QString path = args.isEmpty() ? workingDirectory_ : resolve(args.first());
    QDir dir(path);
    if (!dir.exists()) {
      return QStringLiteral("not a directory: ") + path;
    }
    const QFileInfoList entries =
        dir.entryInfoList(QDir::AllEntries | QDir::NoDotAndDotDot, QDir::DirsFirst | QDir::Name);
    if (entries.isEmpty()) {
      return QStringLiteral("(empty)");
    }
    QStringList lines;
    for (const QFileInfo& info : entries) {
      lines.push_back(info.isDir() ? info.fileName() + QLatin1Char('/') : info.fileName());
    }
    return lines.join(QLatin1Char('\n'));
  });
  registerCommand(QStringLiteral("open"), QStringLiteral("Open a file in the editor"), [this](const QStringList& args) {
    if (args.isEmpty()) {
      return QStringLiteral("usage: open <path>");
    }
    const QString path = resolve(args.first());
    emit openRequested(path);
    return QString();
  });
  registerCommand(QStringLiteral("goto"), QStringLiteral("Move the cursor to a line"), [this](const QStringList& args) {
    if (args.isEmpty()) {
      return QStringLiteral("usage: goto <line> [column]");
    }
    bool lineOk = false;
    bool columnOk = true;
    const int line = args.first().toInt(&lineOk);
    int column = 1;
    if (args.size() > 1) {
      column = args.at(1).toInt(&columnOk);
    }
    if (!lineOk || !columnOk || line < 1 || column < 1) {
      return QStringLiteral("usage: goto <line> [column]");
    }
    emit goToRequested(line, column);
    return QString();
  });
  registerCommand(QStringLiteral("version"), QStringLiteral("Print the app version"), [this](const QStringList&) {
    return banner_.isEmpty() ? QStringLiteral(SYMPHONY_VERSION) : banner_;
  });
  registerCommand(QStringLiteral("history"), QStringLiteral("Print recent commands"), [this](const QStringList&) {
    return history_.isEmpty() ? QStringLiteral("(empty)") : history_.join(QLatin1Char('\n'));
  });
}

QString ConsoleDock::resolve(const QString& path) const {
  const QFileInfo info(path);
  if (info.isAbsolute() || workingDirectory_.isEmpty()) {
    return info.absoluteFilePath();
  }
  return QDir(workingDirectory_).absoluteFilePath(path);
}

QStringList ConsoleDock::tokenize(const QString& line) {
  QStringList out;
  QString current;
  bool quote = false;
  for (const QChar ch : line) {
    if (ch == QLatin1Char('"')) {
      quote = !quote;
      continue;
    }
    if (!quote && ch.isSpace()) {
      if (!current.isEmpty()) {
        out.push_back(current);
        current.clear();
      }
      continue;
    }
    current.push_back(ch);
  }
  if (!current.isEmpty()) {
    out.push_back(current);
  }
  return out;
}

}  // namespace symphony
