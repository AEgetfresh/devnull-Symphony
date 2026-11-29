#include "dock/SimDock.h"

#include "sim/GuestRun.h"
#include "theme/ThemeEngine.h"

#include <QButtonGroup>
#include <QHBoxLayout>
#include <QLabel>
#include <QLineEdit>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QStyle>
#include <QVBoxLayout>

namespace symphony {
namespace {

void fitIcon(QPushButton* button, const QString& tip, QStyle::StandardPixmap pixmap) {
  button->setToolTip(tip);
  button->setAccessibleName(tip);
  button->setText(QString());
  button->setIcon(button->style()->standardIcon(pixmap));
  button->setIconSize(QSize(16, 16));
  button->setFixedSize(32, 32);
  button->setCursor(Qt::PointingHandCursor);
}

}  // namespace

SimDock::SimDock(QWidget* parent) : QWidget(parent) {
  auto* root = new QVBoxLayout(this);
  root->setContentsMargins(0, 0, 0, 0);
  root->setSpacing(0);

  auto* bar = new QWidget(this);
  auto* row = new QHBoxLayout(bar);
  row->setContentsMargins(8, 4, 8, 4);
  row->setSpacing(4);
  auto* title = new QLabel(QStringLiteral("Simulation"), bar);
  title->setProperty("symphonyRole", "muted");
  row->addWidget(title, 1);

  environments_ = new QButtonGroup(this);
  environments_->setExclusive(true);
  const struct {
    const char* id;
    const char* tip;
    QStyle::StandardPixmap icon;
  } guests[] = {
      {"linux", "Null Linux. TTY guest. The buffer runs as a console process.", QStyle::SP_ComputerIcon},
      {"harbor", "Harbor. Desktop guest. The program opens in a window.", QStyle::SP_DesktopIcon},
      {"deck", "Deck. Handheld guest. Same image, smaller screen.", QStyle::SP_TitleBarNormalButton},
      {"cass-os", "Cass OS. Cass Brain Neural OS. Same image, local kernel banner.", QStyle::SP_MessageBoxInformation},
  };
  for (const auto& guest : guests) {
    auto* button = new QPushButton(bar);
    button->setCheckable(true);
    button->setProperty("guestId", guest.id);
    fitIcon(button, QString::fromUtf8(guest.tip), guest.icon);
    if (QString::fromUtf8(guest.id) == environment_) {
      button->setChecked(true);
    }
    environments_->addButton(button);
    row->addWidget(button);
    connect(button, &QPushButton::clicked, this, [this, button] {
      environment_ = button->property("guestId").toString();
      rerun();
    });
  }
  auto* run = new QPushButton(bar);
  fitIcon(run, QStringLiteral("Run the open buffer in this guest"), QStyle::SP_MediaPlay);
  row->addWidget(run);
  root->addWidget(bar);

  caption_ = new QLabel(this);
  caption_->setProperty("symphonyRole", "cyan");
  caption_->hide();
  root->addWidget(caption_);

  log_ = new QPlainTextEdit(this);
  log_->setReadOnly(true);
  log_->setFont(ThemeEngine::instance().monoFont(12));
  log_->setPlaceholderText(QStringLiteral("The guest boots here."));
  root->addWidget(log_, 1);

  command_ = new QLineEdit(this);
  command_->setPlaceholderText(QStringLiteral("clamp_value 15 0 10"));
  command_->setAccessibleName(QStringLiteral("Guest command"));
  root->addWidget(command_);

  connect(run, &QPushButton::clicked, this, [this] { rerun(); });
  connect(command_, &QLineEdit::returnPressed, this, [this] {
    const QString reply = invokeGuest(source_, command_->text());
    log_->appendPlainText(environment_ + QStringLiteral("$ ") + command_->text());
    log_->appendPlainText(reply);
    command_->clear();
  });
  rerun();
}

void SimDock::setProgram(const QString& fileName, const QString& source) {
  editorName_ = fileName.isEmpty() ? QStringLiteral("buffer") : fileName;
  editorSource_ = source;
  if (previewing_) {
    return;
  }
  fileName_ = editorName_;
  source_ = editorSource_;
  rerun();
}

void SimDock::preview(const QString& fileName, const QString& source) {
  previewing_ = true;
  const QString title = fileName.isEmpty() ? QStringLiteral("buffer") : fileName;
  fileName_ = title + QStringLiteral(" trial");
  source_ = source;
  if (caption_ != nullptr) {
    caption_->setText(QStringLiteral("Trial. Not written to the editor."));
    caption_->show();
  }
  rerun();
}

void SimDock::clearPreview() {
  previewing_ = false;
  fileName_ = editorName_;
  source_ = editorSource_;
  if (caption_ != nullptr) {
    caption_->clear();
    caption_->hide();
  }
  rerun();
}

bool SimDock::previewing() const { return previewing_; }

QString SimDock::transcript() const { return log_->toPlainText(); }

QString SimDock::verdict() const { return verdict_; }

void SimDock::rerun() {
  const GuestReport report = runGuest(environment_, fileName_, source_);
  verdict_ = report.verdict;
  log_->setPlainText(report.lines.join(QLatin1Char('\n')));
}

}  // namespace symphony
