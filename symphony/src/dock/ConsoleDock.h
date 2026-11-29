#pragma once

#include <QHash>
#include <QString>
#include <QStringList>
#include <QWidget>

#include <functional>

class QLineEdit;
class QPlainTextEdit;

namespace symphony {

enum class ConsoleLevel {
  Info,
  Ok,
  Warn,
  Error,
};

class ConsoleDock final : public QWidget {
  Q_OBJECT

 public:
  explicit ConsoleDock(QWidget* parent = nullptr);

  void append(ConsoleLevel level, const QString& text);
  void appendJump(ConsoleLevel level, const QString& text, const QString& path, int line, int column);
  void clearOutput();
  [[nodiscard]] QString execute(const QString& line);
  [[nodiscard]] QString transcript() const;
  void setWorkingDirectory(const QString& path);
  [[nodiscard]] QString workingDirectory() const;
  void setBanner(const QString& banner);
  void registerCommand(const QString& name, const QString& summary,
                       const std::function<QString(const QStringList&)>& handler);

 signals:
  void openRequested(const QString& path);
  void goToRequested(int line, int column);
  void locationRequested(const QString& path, int line, int column);

 protected:
  bool eventFilter(QObject* watched, QEvent* event) override;

 private:
  struct Command {
    QString summary;
    std::function<QString(const QStringList&)> handler;
  };

  void installBuiltins();
  [[nodiscard]] QString resolve(const QString& path) const;
  [[nodiscard]] static QStringList tokenize(const QString& line);

  QPlainTextEdit* output_ = nullptr;
  QLineEdit* input_ = nullptr;
  QHash<QString, Command> commands_;
  QStringList history_;
  int historyIndex_ = 0;
  QString workingDirectory_;
  QString banner_;
};

}  // namespace symphony
