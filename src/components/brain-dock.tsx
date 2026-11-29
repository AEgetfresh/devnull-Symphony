import { useState } from "react";
import { cablaAllow, type CablaView } from "@/lib/cabla";
import { brainPredict, brainRecall, brainReset, brainStatus, brainTrain, type RecallHit } from "@/lib/cass-brain";
import { EMBEDDER_ID } from "@/lib/local-embedder";

export function BrainDock({
  view,
  buffer,
  problems,
  line,
  onClose,
}: {
  view: CablaView;
  buffer: string;
  problems: string;
  line: number;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(() => brainStatus());
  const [hits, setHits] = useState<RecallHit[]>([]);
  const [notes, setNotes] = useState<string[]>(() => brainPredict({ problems, buffer, line }));
  const [log, setLog] = useState("");

  function train() {
    const decision = cablaAllow("operator", view, "brain-train");
    if (!decision.allowed) {
      setLog(decision.reason);
      return;
    }
    const pieces = [{ source: "editor", text: buffer }];
    if (problems.trim()) pieces.push({ source: "problems", text: problems });
    setLog(brainTrain(pieces));
    setStatus(brainStatus());
    setNotes(brainPredict({ problems, buffer, line }));
  }

  function recall() {
    const next = brainRecall(query || buffer.slice(0, 80), 3);
    setHits(next);
    setLog(next.length ? `recall ${next.length}` : "recall empty");
  }

  function reset() {
    const decision = cablaAllow("operator", view, "brain-reset");
    if (!decision.allowed) {
      setLog(decision.reason);
      return;
    }
    setLog(brainReset());
    setHits([]);
    setStatus(brainStatus());
  }

  return (
    <div className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-bg0/80 px-3 py-6" data-brain-dock="">
      <section className="w-full max-w-lg rounded-md border border-line bg-bg1 p-3" role="dialog" aria-modal="true" aria-label="Cass Brain">
        <header className="mb-3 flex items-center gap-2">
          <h2 className="min-w-0 flex-1 text-sm text-fg">Cass Brain</h2>
          <button type="button" onClick={onClose} className="h-11 rounded-sm border border-line px-3 text-xs text-muted">
            Close
          </button>
        </header>
        <p className="mb-2 font-mono text-xs text-subtle" data-brain-status="">
          {status} · {EMBEDDER_ID}
        </p>
        <p className="mb-3 text-xs text-subtle">Local memory of the open buffer and journals. It does not call a model.</p>
        <div className="mb-3 grid grid-cols-3 gap-2">
          <button type="button" onClick={train} className="h-11 rounded-sm border border-cyan text-xs text-cyan">
            Train
          </button>
          <button type="button" onClick={recall} className="h-11 rounded-sm border border-line text-xs text-fg">
            Recall
          </button>
          <button type="button" onClick={reset} className="h-11 rounded-sm border border-line text-xs text-muted">
            Reset
          </button>
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Recall query"
          className="mb-3 h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
        />
        {notes.length ? (
          <ul className="mb-3 grid gap-1">
            {notes.map((item) => (
              <li key={item} className="text-xs text-muted" data-brain-prediction="">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        <ul className="mb-3 grid gap-2">
          {hits.map((hit) => (
            <li key={`${hit.source}:${hit.text.slice(0, 24)}`} className="rounded-sm border border-line px-3 py-2 text-xs text-muted">
              <span className="font-mono text-subtle">{hit.source} · {hit.score.toFixed(2)}</span>
              <p className="mt-1">{hit.text}</p>
            </li>
          ))}
        </ul>
        {log ? <p className="font-mono text-xs text-ok">{log}</p> : null}
      </section>
    </div>
  );
}
