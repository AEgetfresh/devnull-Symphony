export type DesignBox = { name: string };

export type DesignArtifact = { qss: string; component: string; previewHtml: string };

function escapeHtml(text: string): string {
  const amp = String.fromCharCode(38);
  return text
    .replaceAll(amp, amp + "amp;")
    .replaceAll("<", amp + "lt;")
    .replaceAll(">", amp + "gt;")
    .replaceAll('"', amp + "quot;");
}

/** Local layout synthesis. Keyword rules, not a model call. */
export function synthesizeDesign(description: string, boxes: DesignBox[]): DesignArtifact {
  const text = description.toLowerCase();
  const names = boxes.map((box) => box.name.trim()).filter(Boolean);
  const wantsButton = text.includes("button") || names.some((name) => /send|ok|run/i.test(name));
  const wantsDock = text.includes("dock") || text.includes("panel") || text.includes("sidebar");
  const title = escapeHtml(description.trim().slice(0, 80) || "Untitled surface");
  const chips = (names.length ? names : ["Surface"]).map((name) => escapeHtml(name));
  const qss = [
    "QWidget#symphonyCanvas { background: palette(window); }",
    wantsDock ? "QDockWidget { border: 1px solid palette(mid); }" : "QFrame#surface { border: 1px solid palette(mid); }",
    wantsButton ? "QPushButton { min-height: 32px; padding: 4px 12px; }" : "QLabel { padding: 8px; }",
  ].join("\n");
  const component = [
    "export function CanvasSurface() {",
    "  return (",
    `    <section data-design-preview="" aria-label="${title}">`,
    wantsDock ? "      <aside>Dock</aside>" : "      <header>Surface</header>",
    ...chips.map((name) => `      ${wantsButton ? `<button type="button">${name}</button>` : `<p>${name}</p>`}`),
    "    </section>",
    "  );",
    "}",
  ].join("\n");
  const previewHtml = `<!DOCTYPE html><html><body style="margin:0;font:14px sans-serif">
<main style="padding:16px">
<p style="opacity:.7;margin:0 0 8px">${title}</p>
${wantsDock ? '<aside style="border:1px solid gray;padding:8px;margin-bottom:8px">Dock</aside>' : ""}
${chips.map((name) => (wantsButton ? `<button style="margin:4px;min-height:44px;padding:8px 12px">${name}</button>` : `<p>${name}</p>`)).join("")}
</main></body></html>`;
  return { qss, component, previewHtml };
}
