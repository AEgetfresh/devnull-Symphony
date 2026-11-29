#include "dock/DesignDock.h"

#include <QLabel>
#include <QLineEdit>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QVBoxLayout>

namespace symphony {

DesignArtifact synthesizeDesign(const QString& description, const QStringList& boxes) {
  const QString text = description.toLower();
  const bool wantsButton = text.contains(QStringLiteral("button")) || boxes.join(QLatin1Char(' ')).contains(QStringLiteral("Send"), Qt::CaseInsensitive);
  const bool wantsDock = text.contains(QStringLiteral("dock")) || text.contains(QStringLiteral("panel"));
  DesignArtifact artifact;
  artifact.qss = QStringLiteral("QWidget#symphonyCanvas { background: palette(window); }\n");
  artifact.qss += wantsDock ? QStringLiteral("QDockWidget { border: 1px solid palette(mid); }\n")
                            : QStringLiteral("QFrame#surface { border: 1px solid palette(mid); }\n");
  artifact.qss += wantsButton ? QStringLiteral("QPushButton { min-height: 32px; padding: 4px 12px; }\n")
                              : QStringLiteral("QLabel { padding: 8px; }\n");
  artifact.component = QStringLiteral("export function CanvasSurface() {\n  return (\n    <section>\n");
  artifact.component += wantsDock ? QStringLiteral("      <aside>Dock</aside>\n") : QStringLiteral("      <header>Surface</header>\n");
  const QStringList names = boxes.isEmpty() ? QStringList{QStringLiteral("Surface")} : boxes;
  for (const QString& name : names) {
    artifact.component += wantsButton ? QStringLiteral("      <button type=\"button\">%1</button>\n").arg(name)
                                      : QStringLiteral("      <p>%1</p>\n").arg(name);
  }
  artifact.component += QStringLiteral("    </section>\n  );\n}\n");
  return artifact;
}

DesignDock::DesignDock(QWidget* parent) : QWidget(parent) {
  auto* root = new QVBoxLayout(this);
  description_ = new QLineEdit(QStringLiteral("A dock with a Send button"), this);
  root->addWidget(description_);
  auto* generate = new QPushButton(QStringLiteral("Generate"), this);
  auto* applyQss = new QPushButton(QStringLiteral("Apply QSS"), this);
  auto* applyComponent = new QPushButton(QStringLiteral("Apply component"), this);
  root->addWidget(generate);
  root->addWidget(applyQss);
  root->addWidget(applyComponent);
  preview_ = new QPlainTextEdit(this);
  preview_->setReadOnly(true);
  root->addWidget(preview_, 1);
  auto* note = new QLabel(QStringLiteral("Local synthesis. Not a live model."), this);
  note->setProperty("symphonyRole", "muted");
  root->addWidget(note);
  connect(generate, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    if (!allowed_) {
      preview_->setPlainText(QStringLiteral("design canvas is off in this mode"));
      return;
    }
    const DesignArtifact artifact = synthesizeDesign(description_->text(), boxes_);
    preview_->setPlainText(artifact.qss + QLatin1Char('\n') + artifact.component);
  });
  connect(applyQss, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    if (!allowed_) {
      return;
    }
    emit applyRequested(QStringLiteral("canvas.qss"), synthesizeDesign(description_->text(), boxes_).qss, QStringLiteral("text"));
  });
  connect(applyComponent, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {
    if (!allowed_) {
      return;
    }
    emit applyRequested(QStringLiteral("Canvas.tsx"), synthesizeDesign(description_->text(), boxes_).component, QStringLiteral("javascript"));
  });
}

void DesignDock::setAllowed(bool allowed) { allowed_ = allowed; }

}  // namespace symphony
