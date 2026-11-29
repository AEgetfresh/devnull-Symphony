import { useEffect, useMemo, useRef, useState } from "react";
import selectorsDoc from "../../symphony/resources/config/ai_selectors.json";
import {
  Orchestrator,
  estimateRound,
  frameFromMode,
  maxPanels,
  maxRounds,
  roleForSeat,
  type ModeFrame,
  type OrchState,
  type Snapshot,
} from "@/lib/orchestrator";
import { boundContext, cablaAllow } from "@/lib/cabla";
import { brainNote, brainRecall, tunedTemperature } from "@/lib/cass-brain";
import { pulseLine } from "@/lib/local-embedder";
import { contextBudget, loadSettings } from "@/lib/settings-hub";
import {
  LEDGER_HTML,
  NORTHWIND_HTML,
  loadCustomAis,
  saveCustomAis,
  scanHtml,
  type ScanResult,
  type ScannedProvider,
} from "@/lib/ai-scan";
import { ScannedRouter, driveScannedProvider } from "@/lib/scanned-transport";
import { CUSTOM_AI_EVENT, INJECT_EVENT, INJECT_RESULT_EVENT } from "@/lib/surfaces";
import type modesDoc from "../../symphony/resources/config/workspace_modes.json";

type Mode = (typeof modesDoc.modes)[number];

function stateLabel(state: OrchState): string {
  switch (state) {
    case "idle":
      return "Idle";
    case "arming":
      return "Arming";
    case "awaiting":
      return "Awaiting reply";
    case "paused":
      return "Paused";
    case "extracting":
      return "Extracting";
    case "complete":
      return "Complete";
    case "failed":
      return "Failed";
    case "cancelled":
      return "Cancelled";
  }
}

export function HandlerDock({
  mode,
  onLanded,
  onSnapshot,
  promptWrapper,
  preamble,
  tabs = [],
  problemCount = 0,
  problemText = "",
  gitText = "Git 0 dirty",
}: {
  mode: Mode;
  onLanded?: (code: string, language: string, asDiff: boolean) => void;
  onSnapshot?: (snapshot: Snapshot) => void;
  promptWrapper?: string;
  preamble?: string;
  tabs?: { id: string; title: string; body: string }[];
  problemCount?: number;
  problemText?: string;
  gitText?: string;
}) {
  const frame: ModeFrame = useMemo(() => {
    const next = frameFromMode(mode, promptWrapper);
    const framed = preamble !== undefined ? { ...next, preamble } : next;
    return { ...framed, temperature: tunedTemperature(framed.temperature) };
  }, [mode, promptWrapper, preamble]);
  const [rev, setRev] = useState(0);
  const [task, setTask] = useState("Write a C++ function that clamps an int to a closed range.");
  const [rounds, setRounds] = useState(1);
  const [panelCount, setPanelCount] = useState(2);
  const [seats, setSeats] = useState<string[]>(["chatgpt", "claude", "gemini"]);
  const [override, setOverride] = useState("");
  const [note, setNote] = useState("");
  const [custom, setCustom] = useState<ScannedProvider[]>([]);
  const [landDiff, setLandDiff] = useState(false);
  const [pulseOn, setPulseOn] = useState(false);
  const [pins, setPins] = useState<string[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiName, setAiName] = useState("Northwind");
  const [aiSource, setAiSource] = useState<"northwind" | "ledger" | "paste">("northwind");
  const [aiHtml, setAiHtml] = useState("");
  const [scan, setScan] = useState<ScanResult | null>(null);
  const [probeCode, setProbeCode] = useState("");
  const [probeNote, setProbeNote] = useState("");
  const [probing, setProbing] = useState(false);
  const [speaking, setSpeaking] = useState<string | null>(null);
  const engineRef = useRef<Orchestrator | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const landedRef = useRef("");
  const notedRef = useRef("");
  const onLandedRef = useRef(onLanded);
  const customRef = useRef<ScannedProvider[]>([]);
  const stageRef = useRef<HTMLIFrameElement>(null);
  const speakingRef = useRef<(id: string | null) => void>(() => {});
  onLandedRef.current = onLanded;
  customRef.current = custom;
  speakingRef.current = setSpeaking;

  if (!engineRef.current) {
    const engine = new Orchestrator(() => setRev((value) => value + 1));
    engine.setTransport(
      new ScannedRouter(
        engine,
        (id) => customRef.current.find((item) => item.id === id),
        () => stageRef.current,
        (id) => speakingRef.current(id),
      ),
    );
    engineRef.current = engine;
  }
  const engine = engineRef.current;

  useEffect(() => {
    setCustom(loadCustomAis());
    const reload = () => setCustom(loadCustomAis());
    const onInject = (event: Event) => {
      const detail = (event as CustomEvent<{ selector: string; html: string }>).detail;
      const doc = stageRef.current?.contentDocument;
      const reply = (message: string) => {
        window.dispatchEvent(new CustomEvent(INJECT_RESULT_EVENT, { detail: { message } }));
      };
      if (!detail || !doc?.body) {
        reply("Stage has no document yet. The sandboxed preview still shows the markup.");
        return;
      }
      let target: Element | null = null;
      try {
        target = doc.querySelector(detail.selector);
      } catch {
        reply("Selector did not parse.");
        return;
      }
      if (!target) {
        reply("Selector matched nothing in the handler stage.");
        return;
      }
      const wrap = doc.createElement("div");
      wrap.setAttribute("data-injected", "1");
      wrap.innerHTML = detail.html;
      target.appendChild(wrap);
      reply("Injected into the handler stage.");
    };
    window.addEventListener(CUSTOM_AI_EVENT, reload);
    window.addEventListener(INJECT_EVENT, onInject);
    return () => {
      window.removeEventListener(CUSTOM_AI_EVENT, reload);
      window.removeEventListener(INJECT_EVENT, onInject);
    };
  }, []);

  useEffect(() => {
    const current = engine.snapshot();
    const live = current.state === "arming" || current.state === "awaiting" || current.state === "paused";
    if (live) return;
    engine.setFrame(frame);
    setRounds((value) => Math.min(Math.max(1, value), maxRounds(frame)));
    setPanelCount((value) => Math.min(value, maxPanels(frame)));
  }, [engine, frame]);

  const snap = engine.snapshot();
  void rev;
  const cap = maxPanels(frame);
  const roundCap = maxRounds(frame);
  const count = Math.min(panelCount, cap);
  const live = snap.state === "arming" || snap.state === "awaiting" || snap.state === "extracting";
  const paused = snap.state === "paused";
  const idleLike = snap.state === "idle" || snap.state === "complete" || snap.state === "failed" || snap.state === "cancelled";

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [snap.turns.length, snap.state]);

  useEffect(() => {
    if (snap.state === "arming") landedRef.current = "";
    if (snap.state === "complete" && snap.finalCode && snap.finalCode !== landedRef.current) {
      landedRef.current = snap.finalCode;
      onLandedRef.current?.(snap.finalCode, snap.finalLanguage || "cpp", landDiff && mode.ui.splitEditors);
    }
  }, [snap.state, snap.finalCode, snap.finalLanguage, landDiff, mode.ui.splitEditors]);

  useEffect(() => {
    if (snap.state !== "complete" || !snap.finalCode || notedRef.current === snap.finalCode) return;
    notedRef.current = snap.finalCode;
    brainNote(snap.converged ? "converged" : "rejected");
  }, [snap.state, snap.finalCode, snap.converged]);

  useEffect(() => {
    onSnapshot?.(engine.snapshot());
  }, [rev, onSnapshot, engine]);

  useEffect(() => {
    if (snap.state !== "awaiting" && snap.state !== "arming") return;
    const started = Date.now();
    setElapsed(0);
    const timer = window.setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 250);
    return () => window.clearInterval(timer);
  }, [snap.state, snap.seat, snap.round]);

  function chosen(): string[] {
    return seats.slice(0, count);
  }

  const catalog = [
    ...selectorsDoc.providers.map((provider) => ({ id: provider.id, displayName: provider.displayName })),
    ...custom.map((provider) => ({ id: provider.id, displayName: provider.displayName })),
  ];
  const builtinIds = new Set(selectorsDoc.providers.map((provider) => provider.id));

  function sourceHtml(): string {
    if (aiSource === "northwind") return NORTHWIND_HTML;
    if (aiSource === "ledger") return LEDGER_HTML;
    return aiHtml;
  }

  function runScan() {
    const result = scanHtml(sourceHtml(), aiName);
    setScan(result);
    setProbeCode("");
    setProbeNote(result.ok ? "Scan matched a composer, a send control, and a transcript." : result.error);
  }

  async function probe() {
    if (!scan?.ok || !stageRef.current) return;
    setProbing(true);
    setProbeCode("");
    setProbeNote("Pasting a turn into the scanned page.");
    const prompt = [
      "Role: referee. Round 1 of 1. Seat 2 of 2.",
      "Task:",
      "Write a C++ function that clamps an int to a closed range.",
      "",
      "Debate so far:",
      "(empty)",
      "",
      "Operator override (apply exactly, or none):",
      "(none)",
    ].join("\n");
    try {
      const result = await driveScannedProvider(stageRef.current, scan.provider, prompt);
      setProbeCode(result.code);
      setProbeNote(result.code.includes("clamp_value") ? "The page answered through its own composer." : "The page answered, but no clamp block came back.");
    } catch (error) {
      setProbeNote(error instanceof Error ? error.message : "The scanned page did not answer.");
    } finally {
      setProbing(false);
    }
  }

  function saveAi() {
    if (!scan?.ok) return;
    if (scan.provider.html.length > 80000) {
      setProbeNote("That page is too large to store.");
      return;
    }
    if (builtinIds.has(scan.provider.id)) {
      setProbeNote("That name belongs to a built-in seat.");
      return;
    }
    const next = [...custom.filter((item) => item.id !== scan.provider.id), scan.provider];
    setCustom(next);
    saveCustomAis(next);
    setProbeNote(`Saved ${scan.provider.displayName}. Seat it on a panel.`);
  }

  function removeAi(id: string) {
    const next = custom.filter((item) => item.id !== id);
    setCustom(next);
    saveCustomAis(next);
    setSeats((current) => current.map((seat, index) => (seat === id ? ["chatgpt", "claude", "gemini"][index] ?? "chatgpt" : seat)));
  }

  function start() {
    engine.setFrame(frame);
    const panelError = engine.setPanels(chosen());
    const roundError = engine.setRounds(rounds);
    const problem = panelError ?? roundError;
    if (problem) {
      setNote(problem);
      return;
    }
    setNote("");
    const settings = loadSettings();
    const pulseOk = cablaAllow("operator", {
      modeId: mode.id,
      signing: mode.ui.sha256Signing,
      selfCompiler: mode.ui.selfCompiler,
      inject: mode.ui.domInjector,
      design: mode.ui.designCanvas,
      pulse: mode.ui.neuralPulse,
    }, "neural-pulse").allowed;
    engine.setTask(task);
    engine.setPulse(pulseOn && pulseOk ? pulseLine(task) : "");
    engine.setContext(pinnedBlock(contextBudget(settings.profile, settings.profileApplied)));
    engine.start();
  }

  function pinnedBlock(limit = 12000): string {
    const parts: string[] = [];
    for (const tab of tabs) {
      if (!pins.includes(`tab:${tab.id}`)) continue;
      parts.push(`Tab ${tab.title}:\n${tab.body.slice(0, 2000)}`);
    }
    if (pins.includes("problems")) parts.push(problemText || "Problems: none");
    if (pins.includes("git")) parts.push(gitText);
    for (const hit of brainRecall(task, 3)) parts.push(`Memory ${hit.source}:\n${hit.text}`);
    return boundContext(parts, limit);
  }

  function togglePin(id: string) {
    setPins((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function injectOverride() {
    const problem = engine.inject(override);
    if (problem) {
      setNote(problem);
      return;
    }
    setOverride("");
    setNote("");
  }

  const status = snap.state === "failed" && snap.error ? snap.error : note || stateLabel(snap.state);
  const landed = snap.state === "complete" && snap.finalCode;
  const debating = live || paused || snap.state === "extracting";
  const roundNow = snap.round || 0;
  const steps = Math.max(1, rounds * count);
  const progressed = snap.state === "complete" ? steps : debating ? Math.max(0, (Math.max(roundNow, 1) - 1) * count + snap.seat) : 0;
  const progress = Math.round((progressed / steps) * 100);
  const landedName = snap.finalLanguage === "json" ? "landed.json" : snap.finalLanguage === "javascript" ? "landed.js" : snap.finalLanguage === "cmake" ? "landed.cmake" : snap.finalLanguage === "text" ? "landed.txt" : "landed.cpp";
  const estimate = estimateRound(frame, task, pinnedBlock());

  function seatRole(index: number): string {
    const role = roleForSeat(index, count, Math.max(roundNow, 1), rounds);
    return role.slice(0, 1).toUpperCase() + role.slice(1);
  }

  function nameOf(id: string): string {
    return catalog.find((item) => item.id === id)?.displayName ?? id;
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-1 overflow-x-auto border-b border-line px-2 py-1">
        <div className="flex shrink-0 rounded-sm border border-line" role="group" aria-label="Panel count">
          {[2, 3].map((value) => {
            const selected = count === value;
            const disabled = value > cap || live || paused;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={selected}
                disabled={disabled}
                onClick={() => setPanelCount(value)}
                className={
                  "h-11 w-11 text-xs disabled:cursor-not-allowed disabled:text-subtle " +
                  (selected ? "bg-bg3 text-fg" : "text-muted")
                }
              >
                {value}
              </button>
            );
          })}
        </div>
        <label className="ml-auto flex shrink-0 items-center gap-1.5 text-xs text-subtle">
          Rounds
          <input
            type="number"
            min={1}
            max={roundCap}
            value={rounds}
            disabled={live || paused}
            onChange={(event) => setRounds(Number(event.target.value))}
            className="h-11 w-12 rounded-sm border border-line bg-bg0 px-1.5 text-center text-xs text-fg disabled:text-subtle"
          />
        </label>
        <button
          type="button"
          aria-expanded={aiOpen}
          data-ai-open={aiOpen ? "1" : "0"}
          onClick={() => setAiOpen((value) => !value)}
          className="h-11 shrink-0 rounded-sm border border-line px-2.5 text-xs text-fg"
        >
          {aiOpen ? "Hide" : "Add AI"}
        </button>
      </div>

      <div className={"grid gap-2 px-3 py-2 " + (count === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {seats.slice(0, count).map((seat, index) => {
          const role = seatRole(index).toLowerCase();
          const speaking = (snap.state === "awaiting" || snap.state === "arming") && snap.seat === index;
          const finished =
            snap.state === "complete" ||
            snap.turns.some((turn) => !turn.fromOperator && turn.seat === index && turn.round === snap.round);
          const badge = speaking
            ? role === "critic"
              ? "CRITIQUING"
              : role === "referee"
                ? "REFEREEING"
                : "PROPOSING"
            : snap.state === "paused" && snap.seat === index
              ? "PAUSED"
              : finished && snap.state !== "idle"
                ? "DONE"
                : "IDLE";
          return (
          <label key={index} className="min-w-0 rounded-md border border-line bg-bg2 p-2">
            <span className="flex min-w-0 flex-wrap items-center justify-between gap-1">
              <span className="text-xs text-subtle">{seatRole(index)}</span>
              <span data-seat-badge={badge} className={"font-mono text-xs " + (speaking ? "text-cyan" : badge === "DONE" ? "text-ok" : badge === "PAUSED" ? "text-warn" : "text-subtle")}>
                {badge}
              </span>
            </span>
            {speaking ? (
              <span data-seat-timer={index} className="font-mono text-xs text-muted">
                {elapsed}s
              </span>
            ) : null}
            <select
              value={seat}
              disabled={live || paused}
              data-panel-seat={index}
              onChange={(event) => {
                const next = [...seats];
                next[index] = event.target.value;
                setSeats(next);
              }}
              aria-label={`Panel ${index + 1}`}
              className="mt-1 h-11 w-full bg-transparent text-sm text-fg outline-none disabled:text-subtle"
            >
              {catalog.map((provider) => (
                <option key={provider.id} value={provider.id} disabled={seats.slice(0, count).includes(provider.id) && provider.id !== seat}>
                  {provider.displayName}
                </option>
              ))}
            </select>
            <span className="sr-only">{nameOf(seat)}</span>
          </label>
          );
        })}
      </div>

      <div className="px-3 pb-2" aria-hidden="true">
        <div className="h-1 overflow-hidden rounded-pill bg-bg3">
          <div className="h-full bg-cyan" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="flex items-center gap-3 px-3 pb-2">
        <p
          data-orch-state={snap.state}
          className={
            "min-w-0 flex-1 rounded-sm px-3 py-2 text-xs " +
            (debating ? "bg-bg3 text-cyan" : snap.state === "complete" ? "bg-bg3 text-ok" : snap.state === "failed" ? "text-danger" : "text-muted")
          }
        >
          {debating ? "Tandem debate in progress" : snap.state === "complete" ? "Debate complete" : status}
        </p>
        <p className="shrink-0 text-xs text-subtle">
          Rounds: {debating || snap.state === "complete" ? Math.max(roundNow, 1) : 0}/{rounds}
        </p>
      </div>

      <div className="flex gap-1 overflow-x-auto px-3 pt-2" data-context-pins="">
        {tabs.slice(0, 6).map((tab) => {
          const id = `tab:${tab.id}`;
          const on = pins.includes(id);
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              data-context-pin={id}
              onClick={() => togglePin(id)}
              className={"h-11 shrink-0 rounded-pill border px-2 text-xs " + (on ? "border-cyan text-cyan" : "border-line text-muted")}
            >
              {tab.title}
            </button>
          );
        })}
        <button
          type="button"
          aria-pressed={pins.includes("problems")}
          data-context-pin="problems"
          onClick={() => togglePin("problems")}
          className={"h-11 shrink-0 rounded-pill border px-2 text-xs " + (pins.includes("problems") ? "border-cyan text-cyan" : "border-line text-muted")}
        >
          Problems {problemCount}
        </button>
        <button
          type="button"
          aria-pressed={pins.includes("git")}
          data-context-pin="git"
          onClick={() => togglePin("git")}
          className={"h-11 shrink-0 rounded-pill border px-2 text-xs " + (pins.includes("git") ? "border-cyan text-cyan" : "border-line text-muted")}
        >
          {gitText}
        </button>
      </div>
      <p data-token-estimate="" className="px-3 pt-1 font-mono text-xs text-subtle">
        {estimate.tokens} tok · {estimate.chars} ch
      </p>
      <label className="block border-b border-line px-3 py-2">
        <span className="text-xs text-subtle">Task</span>
        <textarea
          value={task}
          disabled={live || paused}
          onChange={(event) => setTask(event.target.value)}
          className="mt-1 h-14 w-full resize-none rounded-sm border border-line bg-bg0 px-3 py-2 text-sm text-fg outline-none focus:border-cyan disabled:text-muted"
        />
      </label>

      {aiOpen ? (
        <section className="flex flex-col gap-2 border-b border-line px-3 py-3" aria-label="Add a web AI">
          <p className="text-xs text-subtle">Scan a page, then probe it. A saved seat answers by typing into that page.</p>
          <div className="flex flex-wrap items-center gap-2">
            <label className="min-w-[8rem] flex-1">
              <span className="sr-only">AI name</span>
              <input
                data-ai-name=""
                value={aiName}
                onChange={(event) => setAiName(event.target.value)}
                placeholder="Name"
                className="h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none focus:border-cyan"
              />
            </label>
            <label className="min-w-[10rem] flex-1">
              <span className="sr-only">Page source</span>
              <select
                data-ai-source=""
                value={aiSource}
                onChange={(event) => setAiSource(event.target.value as "northwind" | "ledger" | "paste")}
                className="h-11 w-full rounded-sm border border-line bg-bg0 px-2 text-sm text-fg"
              >
                <option value="northwind">Northwind capture</option>
                <option value="ledger">Ledger capture</option>
                <option value="paste">Pasted page</option>
              </select>
            </label>
            <button type="button" onClick={runScan} className="min-h-11 rounded-sm border border-cyan bg-bg3 px-4 text-sm font-medium text-cyan">
              Scan
            </button>
            <button
              type="button"
              data-ai-probe=""
              onClick={() => void probe()}
              disabled={!scan?.ok || probing || live || paused}
              className="min-h-11 rounded-sm border border-line px-3 text-sm text-fg disabled:cursor-not-allowed disabled:text-subtle"
            >
              Probe
            </button>
            <button
              type="button"
              data-ai-save=""
              onClick={saveAi}
              disabled={!scan?.ok}
              className="min-h-11 rounded-sm border border-line px-3 text-sm text-fg disabled:cursor-not-allowed disabled:text-subtle"
            >
              Save
            </button>
          </div>
          {aiSource === "paste" ? (
            <textarea
              data-ai-html=""
              value={aiHtml}
              onChange={(event) => setAiHtml(event.target.value)}
              placeholder="Paste the AI page markup"
              className="h-24 w-full resize-none rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs text-fg outline-none focus:border-cyan"
            />
          ) : null}
          <div data-scan-report={scan?.ok ? "ok" : scan ? "error" : "idle"} className="flex flex-col gap-1">
            {scan?.ok
              ? scan.provider.findings.map((finding) => (
                  <p key={finding.role} data-scan-finding={finding.role} data-scan-confidence={finding.confidence} className="font-mono text-xs text-muted">
                    <span className="text-cyan">{finding.role}</span> {finding.confidence} {finding.selector}
                  </p>
                ))
              : null}
            {probeNote ? <p className="text-sm text-muted">{probeNote}</p> : null}
            {probeCode ? (
              <pre data-scan-code="" className="font-mono text-xs leading-5 whitespace-pre-wrap text-cyan">
                {probeCode}
              </pre>
            ) : null}
          </div>
          {custom.length > 0 ? (
            <ul className="flex flex-col gap-1">
              {custom.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-fg">{item.displayName}</span>
                  <button
                    type="button"
                    disabled={live || paused}
                    onClick={() => {
                      const next = [...seats];
                      next[1] = item.id;
                      setSeats(next);
                    }}
                    className="min-h-11 rounded-sm border border-line px-3 text-sm text-cyan disabled:text-subtle"
                  >
                    Seat 2
                  </button>
                  <button
                    type="button"
                    data-ai-remove={item.id}
                    disabled={live || paused}
                    onClick={() => removeAi(item.id)}
                    className="min-h-11 rounded-sm border border-line px-3 text-sm text-danger disabled:text-subtle"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-subtle">No scanned seats yet.</p>
          )}
        </section>
      ) : null}
      <iframe
        ref={stageRef}
        title="Scanned AI page"
        data-ai-stage=""
        data-ai-speaking={speaking ?? ""}
        className={aiOpen ? "h-36 w-full border-b border-line bg-bg0" : "pointer-events-none fixed top-0 -left-96 h-36 w-80"}
      />

      <div ref={scrollerRef} className="shell-scroll min-h-0 flex-1 overflow-auto px-3 py-2">
        {snap.turns.length === 0 ? (
          <p className="py-4 text-sm text-subtle">Pick the seats, set the rounds, then start the tandem.</p>
        ) : (
          snap.turns.map((turn, index) => (
            <article key={`${index}-${turn.providerId}-${turn.role}`} className="mb-2 rounded-md border border-line bg-bg2 p-3">
              <p className={"text-xs " + (turn.fromOperator ? "text-violet" : "text-subtle")}>
                {turn.fromOperator ? "Operator override" : `${turn.role} · ${nameOf(turn.providerId)} · round ${turn.round}`}
              </p>
              {turn.code ? <pre className="mt-2 overflow-auto rounded-sm bg-bg0 p-2 font-mono text-xs leading-5 whitespace-pre text-cyan">{turn.code}</pre> : null}
              <p className="mt-2 text-sm leading-6 text-fg">{turn.reply.split("```")[0].trim()}</p>
            </article>
          ))
        )}
      </div>

      {landed ? (
        <p className="flex items-center gap-2 border-t border-line bg-bg2 px-3 py-2 text-xs text-ok">Landed as {landedName}</p>
      ) : null}

      <form
        className="flex flex-col gap-2 border-t border-line bg-bg1 px-3 py-2"
        onSubmit={(event) => {
          event.preventDefault();
          injectOverride();
        }}
      >
        {paused ? (
          <label className="min-w-0">
            <span className="sr-only">Manual override</span>
            <input
              value={override}
              onChange={(event) => setOverride(event.target.value)}
              placeholder="Override for the next speaker"
              className="h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none focus:border-cyan"
            />
          </label>
        ) : null}
        <div className="grid grid-cols-6 gap-1">
          {mode.ui.splitEditors ? (
            <button
              type="button"
              aria-pressed={landDiff}
              data-land-diff={landDiff ? "1" : "0"}
              onClick={() => setLandDiff((value) => !value)}
              className={"col-span-6 h-11 rounded-sm border px-2 text-xs " + (landDiff ? "border-cyan text-cyan" : "border-line text-muted")}
            >
              {landDiff ? "Land as diff" : "Land in a tab"}
            </button>
          ) : null}
          {mode.ui.neuralPulse ? (
            <button
              type="button"
              aria-pressed={pulseOn}
              data-neural-pulse={pulseOn ? "1" : "0"}
              onClick={() => setPulseOn((value) => !value)}
              className={"col-span-6 h-11 rounded-sm border px-2 text-xs " + (pulseOn ? "border-violet text-violet" : "border-line text-muted")}
            >
              {pulseOn ? "Neural pulse on" : "Neural pulse"}
            </button>
          ) : null}
          <button
            type="button"
            onClick={start}
            disabled={!idleLike}
            className="col-span-2 h-11 rounded-sm border border-cyan bg-bg3 px-2 text-xs font-medium text-cyan disabled:cursor-not-allowed disabled:border-line disabled:text-subtle"
          >
            Start
          </button>
          <button
            type="button"
            onClick={() => engine.pause()}
            disabled={!live}
            className="col-span-2 h-11 rounded-sm border border-line px-2 text-xs text-fg disabled:cursor-not-allowed disabled:text-subtle"
          >
            Pause
          </button>
          <button
            type="submit"
            disabled={!paused || override.trim().length === 0}
            className="col-span-2 h-11 rounded-sm border border-line px-2 text-xs text-fg disabled:cursor-not-allowed disabled:text-subtle"
          >
            Override
          </button>
          <button
            type="button"
            onClick={() => engine.resume()}
            disabled={!paused}
            className="col-span-3 h-11 rounded-sm border border-line px-2 text-xs text-fg disabled:cursor-not-allowed disabled:text-subtle"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={() => engine.cancelRun()}
            disabled={idleLike}
            className="col-span-3 h-11 rounded-sm border border-line px-2 text-xs text-danger disabled:cursor-not-allowed disabled:text-subtle"
          >
            Stop
          </button>
        </div>
      </form>
      <textarea data-orch-editor="" readOnly value={snap.finalCode} className="sr-only" tabIndex={-1} aria-hidden="true" />
    </div>
  );
}
