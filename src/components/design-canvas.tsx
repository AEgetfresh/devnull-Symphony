import { useState } from "react";
import { cablaAllow, type CablaView } from "@/lib/cabla";
import { synthesizeDesign, type DesignBox } from "@/lib/design-canvas";

export function DesignCanvas({
  view,
  onApply,
}: {
  view: CablaView;
  onApply: (title: string, body: string, language: string) => void;
}) {
  const [description, setDescription] = useState("A dock with a Send button");
  const [boxes, setBoxes] = useState<DesignBox[]>([{ name: "Send" }]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("Local synthesis. Not a live model.");
  const [artifact, setArtifact] = useState<ReturnType<typeof synthesizeDesign> | null>(null);

  function generate() {
    const decision = cablaAllow("operator", view, "design-generate");
    if (!decision.allowed) {
      setNote(decision.reason);
      return;
    }
    setArtifact(synthesizeDesign(description, boxes));
    setNote("synthesized locally");
  }

  function apply(kind: "qss" | "component") {
    const decision = cablaAllow("operator", view, "design-apply");
    if (!decision.allowed || !artifact) {
      setNote(decision.allowed ? "generate first" : decision.reason);
      return;
    }
    if (kind === "qss") onApply("canvas.qss", artifact.qss, "text");
    else onApply("Canvas.tsx", artifact.component, "javascript");
    setNote(kind === "qss" ? "qss written" : "component written");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto p-3" data-design-canvas="">
      <p className="text-xs text-subtle">Sketch a layout. Generate writes nothing until you apply it.</p>
      <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        className="h-16 w-full resize-none rounded-sm border border-line bg-bg0 px-3 py-2 text-sm text-fg outline-none"
      />
      <div className="flex gap-2">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Box name"
          className="h-11 min-w-0 flex-1 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
        />
        <button
          type="button"
          onClick={() => {
            if (!name.trim()) return;
            setBoxes((current) => [...current, { name: name.trim() }]);
            setName("");
          }}
          className="h-11 shrink-0 rounded-sm border border-line px-3 text-xs text-fg"
        >
          Add box
        </button>
      </div>
      <p className="font-mono text-xs text-subtle">{boxes.map((box) => box.name).join(" · ") || "no boxes"}</p>
      <div className="grid grid-cols-3 gap-2">
        <button type="button" onClick={generate} className="h-11 rounded-sm border border-cyan text-xs text-cyan">
          Generate
        </button>
        <button type="button" onClick={() => apply("qss")} className="h-11 rounded-sm border border-line text-xs text-fg">
          Apply QSS
        </button>
        <button type="button" onClick={() => apply("component")} className="h-11 rounded-sm border border-line text-xs text-fg">
          Apply component
        </button>
      </div>
      <p className="font-mono text-xs text-subtle">{note}</p>
      {artifact ? (
        <iframe title="Design preview" sandbox="" srcDoc={artifact.previewHtml} className="h-36 w-full rounded-sm border border-line bg-bg0" />
      ) : null}
    </div>
  );
}
