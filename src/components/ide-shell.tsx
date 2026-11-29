import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Bot, Columns2, FileCode2, FileSignature, Folder, FolderOpen, FolderTree, Hammer, Monitor, RefreshCw, Terminal } from "lucide-react";
import { HandlerDock } from "@/components/handler-dock";
import { SimWindow } from "@/components/sim-window";
import { SettingsHub } from "@/components/settings-hub";
import { BrainDock } from "@/components/brain-dock";
import {
  GitPanel,
  SymbolPanel,
  ToolDeck,
  bottomTabs,
  sideTabs,
  type BottomId,
  type SideId,
} from "@/components/mode-surfaces";
import { CORE_FILES, fileByPath, listDirectory, projectTree, type TreeNode } from "@/lib/core-files";
import { highlightLine, TOKEN_CLASS } from "@/lib/highlight";
import { DapSession, LspSession, takeFrame } from "@/lib/protocol";
import { buildScript, parseDiagnostic, type BuildState } from "@/lib/build-runner";
import { sha256HexBytes } from "@/lib/sha256";
import { selfManifestDigest, selfPlanText, selfScript, type SelfState } from "@/lib/self-updater";
import { scanBuffer, outlineSymbols, type Problem } from "@/lib/surfaces";
import { unifiedDiff } from "@/lib/diff-engine";
import { renderJournal } from "@/lib/journal";
import type { Snapshot } from "@/lib/orchestrator";
import { cablaAllow, type CablaView } from "@/lib/cabla";
import { brainNote, brainRecall, brainReset, brainStatus, brainTrain } from "@/lib/cass-brain";
import modesDoc from "../../symphony/resources/config/workspace_modes.json";
import selectorsDoc from "../../symphony/resources/config/ai_selectors.json";

type Mode = (typeof modesDoc.modes)[number];
type Pane = "editor" | "tree" | "handler" | "console" | "sim";
type Level = "info" | "ok" | "warn" | "error";
type LogEntry = { level: Level; text: string; file?: string; line?: number; column?: number };
type Seal = { label: string; source: "text" | "editor"; hex: string; bytes: number; text?: string };
type Tab = {
  id: string;
  path: string;
  title: string;
  body: string;
  language: string;
  dirty: boolean;
  landed: boolean;
};

const LEVEL_CLASS: Record<Level, string> = {
  info: "text-fg",
  ok: "text-ok",
  warn: "text-warn",
  error: "text-danger",
};

function fileTitle(path: string): string {
  const slash = path.lastIndexOf("/");
  return slash < 0 ? path : path.slice(slash + 1);
}

function landedTitle(language: string): string {
  if (language === "json") return "landed.json";
  if (language === "javascript") return "landed.js";
  if (language === "cmake") return "landed.cmake";
  if (language === "text") return "landed.txt";
  return "landed.cpp";
}

function langLabel(language: string): string {
  if (language === "cpp") return "C++";
  if (language === "javascript") return "JS";
  if (language === "cmake") return "CMake";
  if (language === "json") return "JSON";
  return language.toUpperCase();
}

function cursorAt(body: string, offset: number): { line: number; column: number } {
  const sliced = body.slice(0, offset);
  const parts = sliced.split("\n");
  return { line: parts.length, column: parts[parts.length - 1].length + 1 };
}

let tabSeed = 1;

export function IdeShell() {
  const first = CORE_FILES[0];
  const [modeId, setModeId] = useState(modesDoc.activeModeId);
  const [pane, setPane] = useState<Pane>("editor");
  const [showTree, setShowTree] = useState(true);
  const [showHandler, setShowHandler] = useState(true);
  const [showConsole, setShowConsole] = useState(true);
  const [showSim, setShowSim] = useState(false);
  const [simTrial, setSimTrial] = useState(false);
  const [simVerdict, setSimVerdict] = useState("no-entry");
  const [simNonce, setSimNonce] = useState(0);
  const [split, setSplit] = useState(false);
  const [patch, setPatch] = useState<{ base: string; next: string; language: string } | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [brainOpen, setBrainOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [filter, setFilter] = useState("");
  const [tabs, setTabs] = useState<Tab[]>([
    {
      id: "t0",
      path: first.path,
      title: fileTitle(first.path),
      body: first.body,
      language: first.language,
      dirty: false,
      landed: false,
    },
  ]);
  const [activeId, setActiveId] = useState("t0");
  const [cursor, setCursor] = useState({ line: 1, column: 1 });
  const [buildState, setBuildState] = useState<BuildState>("idle");
  const [selfState, setSelfState] = useState<SelfState>("idle");
  const [signHex, setSignHex] = useState("");
  const [log, setLog] = useState<LogEntry[]>([{ level: "info", text: "Symphony console. Type help." }]);
  const [draft, setDraft] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [flagList, setFlagList] = useState<string[]>([]);
  const [buildProblems, setBuildProblems] = useState<Problem[]>([]);
  const [frames, setFrames] = useState<{ label: string; text: string }[]>([]);
  const [lastDap, setLastDap] = useState("");
  const [wrapper, setWrapper] = useState(modesDoc.promptWrapper);
  const [preamble, setPreamble] = useState(modesDoc.modes[0].ai.systemPreamble);
  const [heads, setHeads] = useState<Record<string, string>>({});
  const [commits, setCommits] = useState<{ message: string; files: string[] }[]>([]);
  const [sideTab, setSideTab] = useState<SideId>("tree");
  const [bottomTab, setBottomTab] = useState<BottomId>("console");
  const logRef = useRef<HTMLPreElement>(null);
  const paletteRef = useRef<HTMLInputElement>(null);
  const lspRef = useRef(new LspSession());
  const dapRef = useRef(new DapSession());
  const buildGen = useRef(0);
  const buildTimer = useRef(0);
  const selfGen = useRef(0);
  const selfTimer = useRef(0);
  const selfDigest = useRef("");
  const sealRef = useRef<Seal | null>(null);
  const debateRef = useRef<Snapshot | null>(null);
  const lkgRef = useRef<{ id: string; title: string; body: string; digest: string } | null>(null);
  const jumpRef = useRef<{ path: string; line: number; column: number } | null>(null);

  const mode: Mode = modesDoc.modes.find((item) => item.id === modeId) ?? modesDoc.modes[0];
  const treeMode = mode.ui.projectTree;
  const treeKind = treeMode === "hidden" || treeMode === "simplified" || treeMode === "full" ? treeMode : "full";
  const lspOn = mode.ui.lspDiagnostics;
  const dapOn = mode.ui.dapDebugger;
  const inspect = mode.ui.jsonRpcInspector;
  const splitOn = mode.ui.splitEditors && split;
  const signingOn = mode.ui.sha256Signing;
  const selfOn = mode.ui.selfCompiler;
  const building = buildState === "configuring" || buildState === "building";
  const selfBusy = selfState === "configuring" || selfState === "compiling";
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
  const nodes = useMemo(() => projectTree(treeKind), [treeKind]);
  const projectTools = useMemo(() => sideTabs(mode.ui), [mode]);
  const liveProblems = useMemo(
    () => (active ? scanBuffer(active.path || active.title, active.body) : []),
    [active],
  );
  const problems = useMemo(() => [...liveProblems, ...buildProblems], [liveProblems, buildProblems]);
  const changes = useMemo(
    () =>
      tabs.flatMap((tab) => {
        const key = tab.path || tab.id;
        const head = heads[key] ?? (tab.path ? (fileByPath(tab.path)?.body ?? "") : "");
        if (tab.body === head) return [];
        return [{ key, label: tab.path || tab.title, kind: tab.path ? ("M" as const) : ("A" as const) }];
      }),
    [tabs, heads],
  );
  const painted = useMemo(() => {
    if (!active) return [];
    const rows: ReturnType<typeof highlightLine>[] = [];
    let comment = false;
    for (const line of active.body.split("\n")) {
      const next = highlightLine(line, active.language, comment);
      rows.push(next);
      comment = next.inComment;
    }
    return rows;
  }, [active]);

  useEffect(() => {
    setPreamble(mode.ai.systemPreamble);
    if (!mode.ui.splitEditors) {
      setPatch(null);
      setSimTrial(false);
    }
    if (!projectTools.some((item) => item.id === sideTab)) setSideTab("tree");
    if (bottomTab !== "console") {
      const allowed =
        (bottomTab === "problems" && mode.ui.lspDiagnostics) ||
        (bottomTab === "flags" && mode.ui.compilerFlags) ||
        (bottomTab === "debug" && mode.ui.dapDebugger) ||
        (bottomTab === "prompt" && mode.ui.promptTemplateEditor) ||
        (bottomTab === "rpc" && mode.ui.jsonRpcInspector) ||
        (bottomTab === "inject" && mode.ui.domInjector) ||
        (bottomTab === "selectors" && mode.ui.selectorHotReload) ||
        (bottomTab === "memory" && mode.ui.memoryProfiler) ||
        (bottomTab === "theme" && mode.ui.qssTweaker) ||
        (bottomTab === "json" && mode.ui.rawJsonConfigs) ||
        (bottomTab === "design" && mode.ui.designCanvas);
      if (!allowed) setBottomTab("console");
    }
  }, [modeId]);

  useEffect(() => {
    const node = logRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [log]);

  useEffect(() => {
    const jump = jumpRef.current;
    if (!jump || active?.path !== jump.path) return;
    jumpRef.current = null;
    const area = document.querySelector<HTMLTextAreaElement>("[data-ide-input]");
    if (!area || !active) return;
    const lines = active.body.split("\n");
    const clampedLine = Math.min(jump.line, Math.max(1, lines.length));
    const column = Math.max(1, jump.column);
    const offset = lines.slice(0, clampedLine - 1).join("\n").length + (clampedLine > 1 ? 1 : 0) + (column - 1);
    const bounded = Math.min(offset, area.value.length);
    area.focus();
    area.setSelectionRange(bounded, bounded);
    const scroller = document.querySelector<HTMLElement>("[data-ide-editor]");
    if (scroller) scroller.scrollTop = Math.max(0, (clampedLine - 1) * 20 - 48);
    setCursor({ line: clampedLine, column });
  }, [active, activeId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        setPaletteQuery("");
        setPaletteIndex(0);
        return;
      }
      if ((event.ctrlKey || event.metaKey) && event.key === ",") {
        event.preventDefault();
        setSettingsOpen(true);
        return;
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setSettingsOpen(false);
        setBrainOpen(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  useEffect(() => {
    if (!paletteOpen) return;
    paletteRef.current?.focus();
  }, [paletteOpen]);

  const buildSeen = useRef<BuildState>("idle");
  useEffect(() => {
    if (buildSeen.current === buildState) return;
    buildSeen.current = buildState;
    if (buildState === "succeeded") brainNote("build-ok");
    if (buildState === "failed") brainNote("build-fail");
  }, [buildState]);

  const verdictSeen = useRef("");
  useEffect(() => {
    if (simVerdict !== "passed" && simVerdict !== "failed") return;
    const key = `${simNonce}:${simVerdict}`;
    if (verdictSeen.current === key) return;
    verdictSeen.current = key;
    brainNote(simVerdict === "passed" ? "trial-pass" : "trial-fail");
  }, [simVerdict, simNonce]);

  function push(level: Level, text: string, link?: { file: string; line: number; column: number }) {
    const parts = text.split("\n");
    setLog((current) => [
      ...current,
      ...parts.map((line, index) => ({
        level,
        text: line,
        ...(link && index === parts.length - 1 ? link : {}),
      })),
    ]);
  }

  function jumpTo(path: string, line: number, column: number) {
    jumpRef.current = { path, line, column };
    openPath(path);
    setCursor({ line, column });
    setPane("editor");
  }

  function openPath(path: string) {
    const file = fileByPath(path);
    if (!file) {
      push("error", `not a file: ${path}`);
      return;
    }
    const existing = tabs.find((tab) => tab.path === path);
    if (existing) {
      setActiveId(existing.id);
    } else {
      const id = `t${tabSeed++}`;
      setTabs((current) => [
        ...current,
        {
          id,
          path: file.path,
          title: fileTitle(file.path),
          body: file.body,
          language: file.language,
          dirty: false,
          landed: false,
        },
      ]);
      setActiveId(id);
    }
    setPane("editor");
    push("ok", `opened ${path}`);
  }

  function revealConsole() {
    setShowConsole(true);
    setBottomTab("console");
    if (window.matchMedia("(max-width: 1023px)").matches) setPane("console");
  }

  function editorLabel(tab: Tab): string {
    return tab.path || tab.title || "editor";
  }

  function land(code: string, language: string, asDiff = false) {
    const lang = language || "cpp";
    if (asDiff && mode.ui.splitEditors && active) {
      setPatch({ base: active.body, next: code, language: lang });
      setSplit(true);
      setPane("editor");
      push("ok", "patch ready in the split");
      return;
    }
    const title = landedTitle(lang);
    const existing = tabs.find((tab) => tab.landed);
    if (existing) {
      setTabs((current) =>
        current.map((tab) => (tab.id === existing.id ? { ...tab, title, body: code, language: lang, dirty: false } : tab)),
      );
      setActiveId(existing.id);
    } else {
      const id = `t${tabSeed++}`;
      setTabs((current) => [...current, { id, path: "", title, body: code, language: lang, dirty: false, landed: true }]);
      setActiveId(id);
    }
    setPane("editor");
    push("ok", `editor received ${lang}`);
  }

  function acceptPatch() {
    if (!patch || !active) return;
    const next = patch.next;
    const lang = patch.language;
    setTabs((current) => current.map((tab) => (tab.id === active.id ? { ...tab, body: next, language: lang || tab.language, dirty: true } : tab)));
    setPatch(null);
    setSimTrial(false);
    push("ok", "patch accepted");
  }

  function discardPatch() {
    setPatch(null);
    setSimTrial(false);
    push("info", "patch discarded");
  }

  function revealSim() {
    setShowSim(true);
    if (window.matchMedia("(max-width: 1023px)").matches) setPane("sim");
  }

  function runBuffer() {
    setSimTrial(false);
    setSimNonce((value) => value + 1);
    revealSim();
    push("info", "guest running the editor");
  }

  function runPatch() {
    if (!patch) {
      push("warn", "no patch");
      return;
    }
    setSimTrial(true);
    setSimNonce((value) => value + 1);
    revealSim();
    push("info", "trial running in the guest");
  }

  function runSim(args: string[]): { level: Level; text: string } {
    const sub = args[0] ?? "status";
    if (sub === "status") return { level: "info", text: `sim ${simVerdict}${simTrial ? " trial" : ""}` };
    if (args.length > 1) return { level: "error", text: "usage: sim status|run|trial" };
    if (sub === "run") {
      runBuffer();
      return { level: "info", text: "sim run" };
    }
    if (sub === "trial") {
      if (!patch) return { level: "warn", text: "no patch" };
      runPatch();
      return { level: "info", text: "sim trial" };
    }
    return { level: "error", text: "usage: sim status|run|trial" };
  }

  function describe(label: string, frame: string): string {
    const taken = takeFrame(frame);
    const text =
      taken.status !== "ok"
        ? `${label} frame ${taken.status}`
        : inspect
          ? `${label}  ${taken.payload.length} bytes\n${frame}`
          : `${label}  ${taken.payload.length} bytes`;
    setFrames((current) => [...current, { label, text }].slice(-24));
    if (label.startsWith("dap")) setLastDap(frame);
    return text;
  }

  function run(line: string) {
    const trimmed = line.trim();
    if (!trimmed) return;
    setHistory((current) => [...current, trimmed]);
    setHistoryIndex(history.length + 1);
    push("info", `> ${trimmed}`);
    const tokens = trimmed.match(/"([^"]*)"|(\S+)/g)?.map((token) => token.replace(/^"|"$/g, "")) ?? [];
    const name = tokens[0] ?? "";
    const args = tokens.slice(1);
    const reply = command(name, args);
    if (reply) push(reply.level, reply.text);
  }

  function command(name: string, args: string[]): { level: Level; text: string } | null {
    if (name === "help") {
      return {
        level: "info",
        text: "clear  echo  pwd  ls  open  goto  version  history  mode  tabs  split  lsp  dap  build  sign  self  journal  sim  brain  settings",
      };
    }
    if (name === "clear") {
      setLog([]);
      return null;
    }
    if (name === "echo") return { level: "info", text: args.join(" ") };
    if (name === "pwd") return { level: "info", text: "symphony" };
    if (name === "ls") {
      const path = args[0] ?? "";
      const entries = listDirectory(path);
      if (path && entries.length === 0 && !fileByPath(path)) return { level: "error", text: `not a directory: ${path}` };
      return { level: "info", text: entries.length ? entries.join("\n") : "(empty)" };
    }
    if (name === "open") {
      if (!args[0]) return { level: "error", text: "usage: open <path>" };
      openPath(args[0]);
      return null;
    }
    if (name === "goto") {
      const line = Number(args[0]);
      const column = args[1] ? Number(args[1]) : 1;
      if (!Number.isInteger(line) || line < 1 || !Number.isInteger(column) || column < 1) {
        return { level: "error", text: "usage: goto <line> [column]" };
      }
      if (!active) return { level: "error", text: "no editor" };
      const lines = active.body.split("\n");
      const clamped = Math.min(line, Math.max(1, lines.length));
      const offset = lines.slice(0, clamped - 1).join("\n").length + (clamped > 1 ? 1 : 0) + (column - 1);
      setCursor({ line: clamped, column });
      const area = document.querySelector<HTMLTextAreaElement>("[data-ide-input]");
      if (area) {
        area.focus();
        area.setSelectionRange(offset, offset);
      }
      return { level: "info", text: `${clamped}:${column}` };
    }
    if (name === "version") return { level: "info", text: `/dev/null: Symphony 0.1.0  ${mode.id}` };
    if (name === "history") return { level: "info", text: history.length ? history.join("\n") : "(empty)" };
    if (name === "mode") {
      if (!args[0]) return { level: "info", text: mode.id };
      if (!modesDoc.modes.some((item) => item.id === args[0])) return { level: "error", text: `unknown mode: ${args[0]}` };
      setModeId(args[0]);
      return { level: "info", text: args[0] };
    }
    if (name === "tabs") return { level: "info", text: `${tabs.length} tab(s)` };
    if (name === "split") {
      if (!mode.ui.splitEditors) return { level: "warn", text: "split editors are off in this mode" };
      const on = args[0] ? args[0] !== "off" : !split;
      setSplit(on);
      return { level: "info", text: on ? "split on" : "split off" };
    }
    if (name === "lsp") return runLsp(args);
    if (name === "dap") return runDap(args);
    if (name === "build") return runBuild(args);
    if (name === "sign") return runSign(args);
    if (name === "self") return runSelf(args);
    if (name === "journal") return runJournal(args[0] === "json" ? "json" : "markdown");
    if (name === "sim") return runSim(args);
    if (name === "brain") return runBrain(args);
    if (name === "settings") {
      setSettingsOpen(true);
      return { level: "info", text: "settings" };
    }
    return { level: "error", text: `unknown command: ${name}` };
  }

  function cablaView(): CablaView {
    return {
      modeId: mode.id,
      signing: mode.ui.sha256Signing,
      selfCompiler: mode.ui.selfCompiler,
      inject: mode.ui.domInjector,
      design: mode.ui.designCanvas,
      pulse: mode.ui.neuralPulse,
    };
  }

  function runBrain(args: string[]): { level: Level; text: string } {
    const sub = args[0] || "status";
    if (sub === "status") return { level: "info", text: brainStatus() };
    if (sub === "train") {
      const decision = cablaAllow("operator", cablaView(), "brain-train");
      if (!decision.allowed) return { level: "warn", text: decision.reason };
      const pieces = active ? [{ source: active.title || "editor", text: active.body }] : [];
      const journal = debateRef.current?.turns.map((turn) => turn.reply).join("\n") ?? "";
      if (journal.trim()) pieces.push({ source: "journal", text: journal });
      if (!pieces.length) return { level: "warn", text: "nothing to train" };
      return { level: "ok", text: brainTrain(pieces) };
    }
    if (sub === "recall") {
      const query = args.slice(1).join(" ") || active?.body.slice(0, 80) || "";
      const hits = brainRecall(query, 3);
      if (!hits.length) return { level: "info", text: "recall empty" };
      return { level: "ok", text: hits.map((hit) => `${hit.source} ${hit.score.toFixed(2)} ${hit.text}`).join("\n") };
    }
    if (sub === "reset") {
      const decision = cablaAllow("operator", cablaView(), "brain-reset");
      if (!decision.allowed) return { level: "warn", text: decision.reason };
      return { level: "ok", text: brainReset() };
    }
    if (sub === "dock") {
      setBrainOpen(true);
      return { level: "info", text: "brain dock" };
    }
    return { level: "error", text: "usage: brain status|train|recall <query>|reset|dock" };
  }

  function applyDesign(title: string, body: string, language: string) {
    const decision = cablaAllow("operator", cablaView(), "design-apply");
    if (!decision.allowed) {
      push("warn", decision.reason);
      return;
    }
    const id = `t${tabSeed++}`;
    setTabs((current) => [...current, { id, path: "", title, body, language, dirty: true, landed: false }]);
    setActiveId(id);
    setPane("editor");
    push("ok", `wrote ${title}`);
  }

  function runJournal(kind: "markdown" | "json"): { level: Level; text: string } {
    const snap = debateRef.current;
    const hash = active ? sha256HexBytes(new TextEncoder().encode(active.body)) : snap?.finalCode ? sha256HexBytes(new TextEncoder().encode(snap.finalCode)) : "";
    const doc = renderJournal({
      mode: mode.id,
      task: snap?.task ?? "",
      turns: snap?.turns ?? [],
      finalCode: snap?.finalCode || active?.body || "",
      hash,
    });
    try {
      localStorage.setItem("symphony.journal.md", doc.markdown);
      localStorage.setItem("symphony.journal.json", doc.json);
    } catch {
      /* the console still has the log */
    }
    const body = kind === "json" ? doc.json : doc.markdown;
    return { level: "ok", text: `wrote symphony-journal.${kind === "json" ? "json" : "md"}\n${body.slice(0, 1200)}` };
  }

  function workspaceJsonError(): string | null {
    try {
      const modes = JSON.parse(JSON.stringify(modesDoc)) as { modes?: unknown };
      const selectors = JSON.parse(JSON.stringify(selectorsDoc)) as { providers?: unknown };
      if (!Array.isArray(modes.modes) || modes.modes.length < 1) return "modes json invalid";
      if (!Array.isArray(selectors.providers) || selectors.providers.length < 1) return "selectors json invalid";
      return null;
    } catch {
      return "json invalid";
    }
  }

  function runBuild(args: string[]): { level: Level; text: string } | null {
    const sub = args[0];
    if (sub === "status") return { level: "info", text: `build ${buildState}` };
    if (!mode.ui.runBuild) return { level: "warn", text: "build is off in this mode" };
    if (sub === "stop") {
      window.clearTimeout(buildTimer.current);
      buildGen.current += 1;
      setBuildState("cancelled");
      push("warn", "build cancelled");
      return { level: "info", text: "build stopped" };
    }
    const unknown = args.filter(
      (arg) => arg !== "clean" && arg !== "break" && arg !== "status" && arg !== "stop" && !arg.startsWith("-D") && !arg.startsWith("-W"),
    );
    if (unknown.length) return { level: "error", text: `unknown build argument: ${unknown[0]}` };
    const typed = args.filter((arg) => arg.startsWith("-D") || arg.startsWith("-W"));
    if (typed.length && !mode.ui.compilerFlags) return { level: "warn", text: "compiler flags are off in this mode" };
    if (building) return { level: "warn", text: "build already running" };
    const kind = sub === "clean" ? "clean" : sub === "break" ? "break" : "build";
    const merged = mode.ui.compilerFlags ? Array.from(new Set([...flagList, ...typed])) : [];
    const script = buildScript(kind, kind === "clean" ? [] : merged);
    window.clearTimeout(buildTimer.current);
    const gen = ++buildGen.current;
    revealConsole();
    let index = 0;
    const step = () => {
      if (gen !== buildGen.current) return;
      const line = script.lines[index];
      if (!line) return;
      if (line.state) setBuildState(line.state);
      const diagnostic = parseDiagnostic(line.text);
      if (index === 0) setBuildProblems([]);
      if (diagnostic) {
        setBuildProblems((current) => [
          ...current,
          {
            file: diagnostic.file,
            line: diagnostic.line,
            column: diagnostic.column,
            severity: diagnostic.severity,
            message: diagnostic.message,
            source: "build",
          },
        ]);
      }
      push(
        line.level,
        line.text,
        diagnostic ? { file: diagnostic.file, line: diagnostic.line, column: diagnostic.column } : undefined,
      );
      index += 1;
      if (index < script.lines.length) buildTimer.current = window.setTimeout(step, 50);
    };
    step();
    return null;
  }

  function runSign(args: string[]): { level: Level; text: string } {
    if (args[0] === "status") {
      if (!mode.ui.sha256Signing) return { level: "warn", text: "sign off" };
      return { level: "info", text: signHex ? `sign ${signHex.slice(0, 12)}` : "sign none" };
    }
    if (!mode.ui.sha256Signing) return { level: "warn", text: "signing is off in this mode" };
    if (args.length === 0) {
      if (!active) return { level: "error", text: "no editor" };
      const bytes = new TextEncoder().encode(active.body);
      const hex = sha256HexBytes(bytes);
      sealRef.current = { label: editorLabel(active), source: "editor", hex, bytes: bytes.length };
      setSignHex(hex);
      revealConsole();
      return { level: "ok", text: `sha256 ${hex}  ${bytes.length} bytes  ${editorLabel(active)}` };
    }
    if (args[0] === "verify") {
      const seal = sealRef.current;
      if (!seal) return { level: "warn", text: "nothing signed" };
      const current =
        seal.source === "text"
          ? new TextEncoder().encode(seal.text ?? "")
          : active && editorLabel(active) === seal.label
            ? new TextEncoder().encode(active.body)
            : null;
      if (!current) return { level: "error", text: "signature mismatch" };
      const hex = sha256HexBytes(current);
      if (hex === seal.hex) return { level: "ok", text: `signature matches  ${hex}` };
      return { level: "error", text: "signature mismatch" };
    }
    if (args[0] === "text") {
      if (args.length < 2) return { level: "error", text: "usage: sign text <payload>" };
      const text = args.slice(1).join(" ");
      const bytes = new TextEncoder().encode(text);
      const hex = sha256HexBytes(bytes);
      sealRef.current = { label: "text", source: "text", hex, bytes: bytes.length, text };
      setSignHex(hex);
      revealConsole();
      return { level: "ok", text: `sha256 ${hex}  ${bytes.length} bytes  text` };
    }
    return { level: "error", text: "usage: sign [text <payload>|verify|status]" };
  }

  function runSelf(args: string[]): { level: Level; text: string } | null {
    const sub = args[0] ?? "build";
    if (sub === "status") {
      if (!mode.ui.selfCompiler) return { level: "warn", text: "self compiler is off in this mode" };
      return { level: "info", text: `self ${selfState}` };
    }
    if (!mode.ui.selfCompiler) return { level: "warn", text: "self compiler is off in this mode" };
    if (args.length > 1) return { level: "error", text: "usage: self status|plan|build|apply|stop|rollback" };
    if (sub === "plan") return { level: "info", text: selfPlanText() };
    if (sub === "stop") {
      if (!selfBusy) return { level: "info", text: "self compiler is idle" };
      window.clearTimeout(selfTimer.current);
      selfGen.current += 1;
      setSelfState("cancelled");
      push("warn", "self compiler cancelled");
      return null;
    }
    if (sub === "apply") {
      if (selfState !== "staged") return { level: "warn", text: "nothing staged" };
      if (problems.length > 0) return { level: "error", text: `problems block apply (${problems.length})` };
      const jsonError = workspaceJsonError();
      if (jsonError) return { level: "error", text: jsonError };
      const digest = selfManifestDigest();
      if (digest !== selfDigest.current) return { level: "error", text: "signature mismatch" };
      setSelfState("applied");
      revealConsole();
      return { level: "ok", text: `signature matches  ${digest}\napplied  ${digest}` };
    }
    if (sub === "rollback") {
      const snap = lkgRef.current;
      if (!snap) return { level: "warn", text: "no lkg snapshot" };
      setTabs((current) => current.map((tab) => (tab.id === snap.id ? { ...tab, body: snap.body, dirty: true } : tab)));
      setSelfState("idle");
      return { level: "ok", text: `rolled back ${snap.title}  ${snap.digest.slice(0, 12)}` };
    }
    if (sub === "build") {
      if (selfBusy) return { level: "warn", text: "self compiler already running" };
      if (active) {
        const digest = sha256HexBytes(new TextEncoder().encode(active.body));
        lkgRef.current = { id: active.id, title: active.title, body: active.body, digest };
        push("info", `lkg snapshot ${digest.slice(0, 12)}  ${active.title}`);
      }
      selfDigest.current = selfManifestDigest();
      const script = selfScript();
      window.clearTimeout(selfTimer.current);
      const gen = ++selfGen.current;
      revealConsole();
      let index = 0;
      const step = () => {
        if (gen !== selfGen.current) return;
        const line = script[index];
        if (!line) return;
        if (line.state) setSelfState(line.state);
        const parts = line.text.split(" ");
        if (parts[0] === "sha256" && parts[1]) selfDigest.current = parts[1];
        push(line.level, line.text);
        index += 1;
        if (index < script.length) selfTimer.current = window.setTimeout(step, 40);
      };
      step();
      return { level: "info", text: "self compiler started" };
    }
    return { level: "error", text: "usage: self status|plan|build|apply|stop|rollback" };
  }

  function runLsp(args: string[]): { level: Level; text: string } {
    const commandName = args[0];
    if (!commandName) {
      return { level: "info", text: "usage: lsp status|initialize|initialized|open|hover|complete|definition|shutdown|exit" };
    }
    if (commandName === "status") {
      return { level: "info", text: `lsp idle  pending ${lspRef.current.pending.size}` };
    }
    if (!lspOn) return { level: "warn", text: "lsp is off in this mode" };
    if (commandName === "initialize") {
      const framed = lspRef.current.initialize("file:///symphony");
      return { level: "info", text: describe(`lsp initialize #${framed.id}`, framed.frame) };
    }
    if (commandName === "initialized") {
      lspRef.current.notify("initialized", {});
      return { level: "info", text: "lsp initialized" };
    }
    if (commandName === "open" || commandName === "change") {
      if (!active) return { level: "error", text: "no editor" };
      const uri = active.path ? `file:///symphony/${active.path}` : `untitled:${active.title}`;
      const method = commandName === "open" ? "textDocument/didOpen" : "textDocument/didChange";
      const note =
        commandName === "open"
          ? lspRef.current.notify(method, {
              textDocument: { uri, languageId: active.language, version: 1, text: active.body },
            })
          : lspRef.current.notify(method, {
              textDocument: { uri, version: 2 },
              contentChanges: [{ text: active.body }],
            });
      return { level: "info", text: describe(`lsp ${method}`, note.frame) };
    }
    if (commandName === "hover" || commandName === "complete" || commandName === "definition") {
      if (!active) return { level: "error", text: "no editor" };
      const line = args[1] ? Number(args[1]) - 1 : cursor.line - 1;
      const character = args[2] ? Number(args[2]) - 1 : cursor.column - 1;
      const method =
        commandName === "hover"
          ? "textDocument/hover"
          : commandName === "complete"
            ? "textDocument/completion"
            : "textDocument/definition";
      const uri = active.path ? `file:///symphony/${active.path}` : `untitled:${active.title}`;
      const framed = lspRef.current.request(method, {
        textDocument: { uri },
        position: { line, character },
      });
      return { level: "info", text: describe(`lsp ${method} #${framed.id}`, framed.frame) };
    }
    if (commandName === "shutdown") {
      const framed = lspRef.current.request("shutdown");
      return { level: "info", text: `lsp shutdown #${framed.id}` };
    }
    if (commandName === "exit") {
      lspRef.current.notify("exit");
      return { level: "info", text: "lsp exit" };
    }
    return { level: "error", text: `unknown lsp command: ${commandName}` };
  }

  function runDap(args: string[]): { level: Level; text: string } {
    const commandName = args[0];
    if (!commandName) return { level: "info", text: "usage: dap status|initialize|launch|break|threads|continue|disconnect" };
    if (commandName === "status") return { level: "info", text: `dap idle  pending ${dapRef.current.pending.size}` };
    if (!dapOn) return { level: "warn", text: "dap is off in this mode" };
    const session = dapRef.current;
    if (commandName === "initialize") {
      const framed = session.request("initialize", {
        clientID: "devnull-symphony",
        clientName: "/dev/null: Symphony",
        adapterID: "symphony",
        linesStartAt1: true,
        columnsStartAt1: true,
        pathFormat: "path",
      });
      return { level: "info", text: describe(`dap initialize #${framed.id}`, framed.frame) };
    }
    if (commandName === "launch" || commandName === "attach") {
      const framed = session.request(commandName, {
        noDebug: false,
        ...(args[1] ? { program: args.slice(1).join(" ") } : {}),
      });
      return { level: "info", text: describe(`dap ${commandName} #${framed.id}`, framed.frame) };
    }
    if (commandName === "break") {
      if (!active) return { level: "error", text: "no editor" };
      const line = args[1] ? Number(args[1]) : cursor.line;
      const path = active.path || active.title;
      const framed = session.request("setBreakpoints", { source: { path }, breakpoints: [{ line }] });
      return { level: "info", text: describe(`dap setBreakpoints #${framed.id} ${path}:${line}`, framed.frame) };
    }
    if (commandName === "configured") {
      const framed = session.request("configurationDone");
      return { level: "info", text: `dap configurationDone #${framed.id}` };
    }
    if (commandName === "threads") {
      const framed = session.request("threads");
      return { level: "info", text: `dap threads #${framed.id}` };
    }
    if (commandName === "continue" || commandName === "next" || commandName === "pause") {
      const framed = session.request(commandName === "continue" ? "continue" : commandName, { threadId: Number(args[1] ?? 1) });
      return { level: "info", text: `dap ${commandName} #${framed.id}` };
    }
    if (commandName === "disconnect") {
      const framed = session.request("disconnect", { terminateDebuggee: true });
      return { level: "info", text: `dap disconnect #${framed.id}` };
    }
    return { level: "error", text: `unknown dap command: ${commandName}` };
  }

  function edit(body: string) {
    if (!active) return;
    setTabs((current) => current.map((tab) => (tab.id === active.id ? { ...tab, body, dirty: true } : tab)));
  }

  function closeTab(id: string) {
    const remaining = tabs.filter((tab) => tab.id !== id);
    setTabs(remaining);
    if (activeId === id) setActiveId(remaining[0]?.id ?? "");
  }

  function focusLine(line: number, column = 1) {
    if (!active) return;
    if (active.path) {
      jumpTo(active.path, line, column);
      return;
    }
    const lines = active.body.split("\n");
    const clamped = Math.min(Math.max(1, line), Math.max(1, lines.length));
    setCursor({ line: clamped, column });
    setPane("editor");
    window.setTimeout(() => {
      const area = document.querySelector<HTMLTextAreaElement>("[data-ide-input]");
      if (!area) return;
      const offset = lines.slice(0, clamped - 1).join("\n").length + (clamped > 1 ? 1 : 0) + (column - 1);
      const bounded = Math.min(offset, area.value.length);
      area.focus();
      area.setSelectionRange(bounded, bounded);
    }, 0);
  }

  function openChange(key: string) {
    const tab = tabs.find((item) => (item.path || item.id) === key);
    if (!tab) return;
    if (tab.path) openPath(tab.path);
    else {
      setActiveId(tab.id);
      setPane("editor");
    }
  }

  function commitGit(message: string, keys: string[]) {
    setHeads((current) => {
      const next = { ...current };
      for (const tab of tabs) {
        const key = tab.path || tab.id;
        if (keys.includes(key)) next[key] = tab.body;
      }
      return next;
    });
    setTabs((current) => current.map((tab) => (keys.includes(tab.path || tab.id) ? { ...tab, dirty: false } : tab)));
    setCommits((current) => [{ message, files: keys }, ...current].slice(0, 12));
  }

  function openProblem(problem: Problem) {
    if (problem.file && fileByPath(problem.file)) jumpTo(problem.file, problem.line, problem.column);
    else focusLine(problem.line, problem.column);
  }

  const editorPane = (
    <section
      className={
        "min-h-0 min-w-0 flex-col bg-bg0 " +
        (pane === "editor" ? "flex min-h-0 flex-1 " : "max-lg:hidden ") +
        "lg:flex lg:min-h-0 lg:flex-1"
      }
    >
      <div className="flex shrink-0 overflow-auto border-b border-line bg-bg1" data-ide-tabs>
        {tabs.map((tab) => {
          const selected = tab.id === active?.id;
          return (
            <div key={tab.id} className={"flex items-center border-r border-line " + (selected ? "bg-bg0" : "bg-bg1")}>
              <button
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={"inline-flex min-h-11 items-center gap-2 px-3 font-mono text-xs " + (selected ? "text-fg" : "text-muted")}
              >
                <FileCode2 className="size-3.5 shrink-0 text-cyan" aria-hidden="true" />
                {tab.title}
                {tab.dirty ? " *" : ""}
              </button>
              <button
                type="button"
                aria-label={`Close ${tab.title}`}
                onClick={() => closeTab(tab.id)}
                className="min-h-11 px-2 text-xs text-subtle"
              >
                x
              </button>
            </div>
          );
        })}
      </div>
      {active ? (
        <div
          className={
            "grid min-h-0 flex-1 grid-rows-1 " +
            (patch ? "max-lg:grid-rows-2 lg:grid-cols-2" : splitOn ? "lg:grid-cols-2" : "grid-cols-1")
          }
        >
          <EditorSurface
            body={active.body}
            rows={painted}
            cursorLine={cursor.line}
            problemLines={lspOn ? liveProblems.map((problem) => problem.line) : []}
            onChange={edit}
            onCursor={(line, column) => setCursor({ line, column })}
          />
          {splitOn || patch ? (
            <div
              data-patch-view={patch ? "diff" : "split"}
              className={
                "flex min-h-0 flex-col border-line " +
                (patch ? "border-t lg:border-t-0 lg:border-l" : "hidden border-l lg:flex")
              }
            >
              <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-2 py-1">
                <p className="font-mono text-xs text-subtle">{patch ? "Proposed" : "Split"}</p>
                {patch ? (
                  <>
                    <button
                      type="button"
                      data-patch-accept=""
                      onClick={acceptPatch}
                      className="ml-auto h-11 rounded-sm border border-ok px-2 text-xs text-ok lg:h-8"
                    >
                      Accept Patch
                    </button>
                    <button
                      type="button"
                      data-patch-run=""
                      onClick={runPatch}
                      className="h-11 rounded-sm border border-cyan px-2 text-xs text-cyan lg:h-8"
                    >
                      Run Patch
                    </button>
                    <button
                      type="button"
                      data-patch-discard=""
                      onClick={discardPatch}
                      className="h-11 rounded-sm border border-line px-2 text-xs text-muted lg:h-8"
                    >
                      Discard
                    </button>
                  </>
                ) : null}
              </div>
              <pre className="shell-scroll m-0 min-h-0 flex-1 overflow-auto px-3 py-2 font-mono text-xs leading-5 whitespace-pre text-muted">
                {patch ? patch.next : (tabs.find((tab) => tab.id !== active.id)?.body ?? "Open another file to fill the split.")}
              </pre>
              {patch ? (
                <pre
                  data-patch-diff=""
                  className="shell-scroll m-0 max-h-28 shrink-0 overflow-auto border-t border-line px-3 py-2 font-mono text-xs leading-5 whitespace-pre text-cyan"
                >
                  {unifiedDiff(patch.base, patch.next, active.title || "buffer")}
                </pre>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : (
        <p className="px-4 py-6 text-sm text-subtle">No editor</p>
      )}
    </section>
  );

  const paletteCommands: { id: string; group: string; label: string; run: () => void }[] = [
    ...modesDoc.modes.map((item) => ({
      id: `mode-${item.id}`,
      group: "Mode",
      label: item.name,
      run: () => setModeId(item.id),
    })),
    {
      id: "tree",
      group: "View",
      label: showTree ? "Hide tree" : "Show tree",
      run: () => setShowTree((value) => !value),
    },
    {
      id: "handler",
      group: "View",
      label: showHandler ? "Hide handler" : "Show handler",
      run: () => setShowHandler((value) => !value),
    },
    {
      id: "console",
      group: "View",
      label: showConsole ? "Hide console" : "Show console",
      run: () => setShowConsole((value) => !value),
    },
    {
      id: "split",
      group: "View",
      label: split ? "Close split" : "Split editor",
      run: () => run("split"),
    },
    {
      id: "sim",
      group: "View",
      label: showSim ? "Close simulation" : "Open simulation",
      run: () => {
        const next = !showSim;
        setShowSim(next);
        if (!next) setPane((current) => (current === "sim" ? "editor" : current));
      },
    },
    {
      id: "build",
      group: "Run",
      label: building ? "Stop build" : "Build",
      run: () => run(building ? "build stop" : "build"),
    },
    { id: "sign", group: "Run", label: "Sign buffer", run: () => run("sign") },
    { id: "settings", group: "View", label: "Settings", run: () => setSettingsOpen(true) },
    { id: "brain", group: "View", label: "Cass Brain", run: () => setBrainOpen(true) },
    ...(mode.ui.designCanvas
      ? [{ id: "design", group: "View", label: "Design canvas", run: () => { setShowConsole(true); setBottomTab("design"); } }]
      : []),
    {
      id: "self",
      group: "Run",
      label: selfBusy ? "Stop self" : selfState === "staged" ? "Apply self" : "Self rebuild",
      run: () => run(selfBusy ? "self stop" : selfState === "staged" ? "self apply" : "self build"),
    },
    {
      id: "sim-run",
      group: "Run",
      label: "Run buffer in sim",
      run: () => runBuffer(),
    },
    ...(patch
      ? [
          {
            id: "sim-trial",
            group: "Run",
            label: "Run proposed patch",
            run: () => runPatch(),
          },
        ]
      : []),
    ...(active
      ? outlineSymbols(active.body, active.language)
          .slice(0, 40)
          .map((hit) => ({
            id: `sym-${hit.line}-${hit.name}`,
            group: "Symbol",
            label: `${hit.name} · ${hit.line}`,
            run: () => focusLine(hit.line),
          }))
      : []),
  ];
  const paletteNeedle = paletteQuery.trim().toLowerCase();
  const paletteShown = paletteCommands
    .filter((command) => !paletteNeedle || `${command.group} ${command.label}`.toLowerCase().includes(paletteNeedle))
    .slice(0, 12);
  const palettePick = paletteShown.length === 0 ? 0 : Math.min(paletteIndex, paletteShown.length - 1);

  function chooseCommand(command: { run: () => void }) {
    command.run();
    setPaletteOpen(false);
    setPaletteQuery("");
    setPaletteIndex(0);
  }

  return (
    <main className="flex h-dvh min-h-0 flex-col overflow-hidden bg-bg0 text-fg">
      <header className="shrink-0 border-b border-line bg-bg1">
        <div className="flex flex-wrap items-center gap-2 px-2 py-1.5 lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-2 lg:px-3">
          <div className="flex items-center gap-1">
            <button
              type="button"
              data-build-button
              disabled={!mode.ui.runBuild}
              onClick={() => run(building ? "build stop" : "build")}
              className="inline-flex h-11 items-center gap-1.5 rounded-sm border border-line bg-bg2 px-2.5 text-xs font-medium text-cyan disabled:cursor-not-allowed disabled:text-subtle lg:h-8"
            >
              <Hammer className="size-3.5" aria-hidden="true" />
              {building ? "Stop" : "Build"}
            </button>
            <button
              type="button"
              data-sign-button
              disabled={!signingOn}
              onClick={() => run("sign")}
              className="inline-flex h-11 items-center gap-1.5 rounded-sm border border-line bg-bg2 px-2.5 text-xs font-medium text-fg disabled:cursor-not-allowed disabled:text-subtle lg:h-8"
            >
              <FileSignature className="size-3.5" aria-hidden="true" />
              Sign
            </button>
            <button
              type="button"
              data-self-button
              disabled={!selfOn}
              onClick={() => run(selfBusy ? "self stop" : selfState === "staged" ? "self apply" : "self build")}
              className={
                "inline-flex h-11 items-center gap-1.5 rounded-sm border bg-bg2 px-2.5 text-xs font-medium disabled:cursor-not-allowed disabled:text-subtle lg:h-8 " +
                (selfOn && selfState === "staged" ? "border-ok text-ok" : "border-line text-fg")
              }
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              {!selfOn ? "Self" : selfBusy ? "Stop" : selfState === "staged" ? "Apply" : "Self"}
            </button>
            <button
              type="button"
              data-command-button=""
              onClick={() => {
                setPaletteOpen(true);
                setPaletteQuery("");
                setPaletteIndex(0);
              }}
              title="Command palette (Ctrl+K)"
              className="inline-flex h-11 items-center rounded-sm border border-line bg-bg2 px-2.5 text-xs font-medium text-fg lg:hidden"
            >
              Cmd
            </button>
          </div>

          <div className="order-3 flex w-full min-w-0 flex-col items-center gap-1 lg:order-none lg:w-auto">
            <p className="truncate text-sm">
              <span className="text-muted">/dev/null:</span> <span className="font-medium text-fg">Symphony</span>
            </p>
            <div className="flex w-full gap-1 rounded-md bg-bg0 p-1 lg:w-auto" role="group" aria-label="Workspace mode">
              {modesDoc.modes.map((item) => {
                const selected = item.id === mode.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setModeId(item.id)}
                    className={
                      "shell-fade h-11 min-w-0 flex-1 truncate rounded-sm px-1 text-xs font-medium lg:h-8 lg:min-w-max lg:flex-none lg:overflow-visible lg:px-2.5 " +
                      (selected ? "bg-bg3 text-fg" : "text-muted")
                    }
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ml-auto flex items-center justify-end gap-1 lg:ml-0">
            <div className="hidden shrink-0 gap-1 lg:flex">
              <IconToggle
                on={showTree && treeKind !== "hidden"}
                label="Tree"
                description="Show the project tree"
                disabled={treeKind === "hidden"}
                onClick={() => setShowTree((value) => !value)}
              >
                <FolderTree className="size-4" aria-hidden="true" />
              </IconToggle>
              <IconToggle on={showHandler} label="Handler" description="Show the AI handler" onClick={() => setShowHandler((value) => !value)}>
                <Bot className="size-4" aria-hidden="true" />
              </IconToggle>
              <IconToggle
                on={showConsole && mode.ui.console}
                label="Console"
                description="Show the console"
                disabled={!mode.ui.console}
                onClick={() => setShowConsole((value) => !value)}
              >
                <Terminal className="size-4" aria-hidden="true" />
              </IconToggle>
              <IconToggle
                on={splitOn}
                label="Split"
                description="Split the editor"
                disabled={!mode.ui.splitEditors}
                onClick={() => setSplit((value) => !value)}
              >
                <Columns2 className="size-4" aria-hidden="true" />
              </IconToggle>
              <IconToggle
                on={showSim}
                label="Sim"
                description="Open the simulation window"
                onClick={() => {
                  const next = !showSim;
                  setShowSim(next);
                  if (!next) setPane((current) => (current === "sim" ? "editor" : current));
                }}
              >
                <Monitor className="size-4" aria-hidden="true" />
              </IconToggle>
              <button
                type="button"
                data-command-button=""
                onClick={() => {
                  setPaletteOpen(true);
                  setPaletteQuery("");
                  setPaletteIndex(0);
                }}
                title="Command palette (Ctrl+K)"
                className="inline-flex h-8 items-center rounded-sm border border-line bg-bg2 px-2 text-xs font-medium text-fg"
              >
                Cmd
              </button>
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-danger" />
              <span className="size-2.5 rounded-full bg-warn" />
              <span className="size-2.5 rounded-full bg-ok" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex gap-1 border-b border-line bg-bg1 p-1 lg:hidden">
        {(
          [
            ["editor", "Edit", "Editor", FileCode2],
            ["tree", "Tree", "Project tree", FolderTree],
            ["handler", "AI", "AI handler", Bot],
            ["console", "Term", "Console", Terminal],
            ["sim", "Sim", "Simulation window", Monitor],
          ] as const
        ).map(([item, label, description, Icon]) => (
          <button
            key={item}
            type="button"
            aria-pressed={pane === item}
            aria-label={description}
            title={description}
            data-pane={item}
            onClick={() => {
              setPane(item);
              if (item === "sim") setShowSim(true);
            }}
            className={
              "group relative inline-flex h-11 min-w-0 flex-1 items-center justify-center rounded-sm " +
              (pane === item ? "bg-bg3 text-cyan" : "text-muted")
            }
          >
            <Icon className="size-4" aria-hidden="true" />
            <span className="sr-only">{label}</span>
            <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1 hidden -translate-x-1/2 rounded-sm border border-line bg-bg3 px-2 py-1 text-xs whitespace-nowrap text-fg group-hover:block group-focus-visible:block">
              {description}
            </span>
          </button>
        ))}
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        <div className={"flex min-h-0 flex-1 flex-col lg:flex-row " + (pane === "sim" ? "max-lg:hidden" : "")}>
          <nav
            aria-label="Project"
            data-ide-tree
            className={
              "min-h-0 w-full flex-col overflow-hidden border-line bg-bg1 lg:w-56 lg:border-r " +
              (pane === "tree" ? "flex " : "hidden ") +
              (showTree && treeKind !== "hidden" ? "lg:flex" : "lg:hidden")
            }
          >
            {projectTools.length > 1 ? (
              <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-line px-2 py-1" role="tablist" aria-label="Project tools">
                {projectTools.map((item) => {
                  const selected = item.id === sideTab;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      data-tool-tab={item.id}
                      onClick={() => setSideTab(item.id)}
                      className={
                        "shell-fade min-h-11 shrink-0 rounded-sm px-3 text-xs " + (selected ? "bg-bg3 text-cyan" : "text-muted")
                      }
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center border-b border-line px-3 py-2">
                <p className="text-xs text-muted">Tree ({mode.name} view)</p>
              </div>
            )}
            <div className="shell-scroll min-h-0 flex-1 overflow-auto">
              {sideTab === "git" && mode.ui.gitPanel ? (
                <GitPanel changes={changes} commits={commits} onOpen={openChange} onCommit={commitGit} />
              ) : null}
              {sideTab === "symbols" && mode.ui.lspSymbolTree ? (
                <SymbolPanel body={active?.body ?? ""} language={active?.language ?? "text"} onJump={(line) => focusLine(line)} />
              ) : null}
              {sideTab === "tree" || !projectTools.some((item) => item.id === sideTab) ? (
                <>
                  <label className="block border-b border-line px-2 py-2">
                    <span className="sr-only">Filter files</span>
                    <input
                      value={filter}
                      onChange={(event) => setFilter(event.target.value)}
                      placeholder="Filter files"
                      className="h-11 w-full rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
                    />
                  </label>
                  {treeKind === "hidden" ? (
                    <p className="px-3 py-3 text-sm text-subtle">Project tree is hidden in this mode.</p>
                  ) : filter.trim() ? (
                    CORE_FILES.filter((file) => file.path.toLowerCase().includes(filter.trim().toLowerCase())).map((file) => (
                      <button
                        key={file.path}
                        type="button"
                        data-project-file={file.path}
                        onClick={() => openPath(file.path)}
                        className={
                          "flex min-h-11 items-center gap-2 px-3 text-left font-mono text-xs " +
                          (active?.path === file.path ? "bg-bg3 text-cyan" : "text-muted")
                        }
                      >
                        <FileCode2 className="size-3.5 shrink-0 text-subtle" aria-hidden="true" />
                        <span className="truncate">{file.path}</span>
                      </button>
                    ))
                  ) : (
                    nodes.map((node) => <TreeBranch key={node.path} node={node} depth={0} active={active?.path} onOpen={openPath} />)
                  )}
                </>
              ) : null}
            </div>
          </nav>

          {editorPane}

          <aside
            className={
              "min-h-0 w-full flex-col overflow-hidden border-line bg-bg1 lg:w-80 lg:border-l " +
              (pane === "handler" ? "flex " : "hidden ") +
              (showHandler ? "lg:flex" : "lg:hidden")
            }
          >
            <div className="flex items-center border-b border-line px-3 py-2">
              <p className="text-xs text-muted">Handler</p>
            </div>
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
              <HandlerDock
                mode={mode}
                onLanded={land}
                onSnapshot={(snapshot) => {
                  debateRef.current = snapshot;
                }}
                promptWrapper={wrapper}
                preamble={preamble}
                tabs={tabs.map((tab) => ({ id: tab.id, title: tab.title, body: tab.body }))}
                problemCount={problems.length}
                problemText={
                  problems.length
                    ? problems
                        .slice(0, 8)
                        .map((problem) => `${problem.file}:${problem.line} ${problem.message}`)
                        .join("\n")
                    : "Problems: none"
                }
                gitText={changes.length ? `Git ${changes.length} dirty` : "Git clean"}
              />
            </div>
          </aside>
        </div>

        <section
          data-sim-window
          className={
            "min-h-0 flex-col border-line bg-bg0 " +
            (pane === "sim" ? "flex flex-1 " : "hidden ") +
            (showSim ? "lg:flex lg:h-56 lg:flex-none lg:shrink-0 lg:border-t" : "lg:hidden")
          }
        >
          <SimWindow
            source={simTrial && patch ? patch.next : (active?.body ?? "")}
            fileName={simTrial && patch ? `${active?.title || "buffer"} trial` : active?.title || "buffer"}
            trial={simTrial && patch != null}
            runKey={simNonce}
            onVerdict={setSimVerdict}
          />
        </section>

        <section
          className={
            "min-h-0 flex-col border-line bg-bg1 lg:shrink-0 lg:border-t " +
            (bottomTabs(mode.ui).length > 1 ? "lg:h-48 " : "lg:h-36 ") +
            (pane === "console" ? "flex flex-1 " : "hidden ") +
            (showConsole && mode.ui.console ? "lg:flex" : "lg:hidden")
          }
        >
          <ToolDeck
            mode={mode}
            tab={bottomTab}
            onTab={setBottomTab}
            problems={problems}
            onProblem={openProblem}
            flags={flagList}
            onFlags={setFlagList}
            caretPath={active?.path || active?.title || ""}
            caretLine={cursor.line}
            onDebug={(line) => run(line)}
            onJumpLine={(line) => focusLine(line)}
            lastDap={lastDap}
            frames={frames}
            wrapper={wrapper}
            preamble={preamble}
            onWrapper={setWrapper}
            onPreamble={setPreamble}
            buffers={tabs.map((tab) => ({ title: tab.title, bytes: new TextEncoder().encode(tab.body).length }))}
            onDesignApply={applyDesign}
            consoleView={
              <>
                <pre
                  ref={logRef}
                  data-console-log
                  className="shell-scroll m-0 min-h-0 flex-1 overflow-auto px-3 py-2 font-mono text-xs leading-5"
                >
                  {log.map((entry, index) => (
                    <div key={`${index}-${entry.text}`} className={LEVEL_CLASS[entry.level]}>
                      {entry.file ? (
                        <button
                          type="button"
                          data-build-jump={`${entry.file}:${entry.line}`}
                          onClick={() => jumpTo(entry.file!, entry.line ?? 1, entry.column ?? 1)}
                          className="text-left underline"
                        >
                          {entry.text || " "}
                        </button>
                      ) : (
                        entry.text || " "
                      )}
                    </div>
                  ))}
                </pre>
                <form
                  className="flex items-center gap-2 border-t border-line px-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    run(draft);
                    setDraft("");
                  }}
                >
                  <span className="font-mono text-xs text-ok" aria-hidden="true">
                    symphony$
                  </span>
                  <input
                    data-console-input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowUp" && history.length) {
                        event.preventDefault();
                        const next = Math.max(0, historyIndex - 1);
                        setHistoryIndex(next);
                        setDraft(history[next] ?? "");
                      } else if (event.key === "ArrowDown" && history.length) {
                        event.preventDefault();
                        const next = Math.min(history.length, historyIndex + 1);
                        setHistoryIndex(next);
                        setDraft(next >= history.length ? "" : history[next]);
                      }
                    }}
                    placeholder="help, build, sign, self"
                    className="h-11 w-full bg-transparent font-mono text-xs text-fg outline-none"
                  />
                </form>
              </>
            }
          />
        </section>
      </div>

      <footer
        className="flex h-7 shrink-0 items-center gap-4 overflow-x-auto border-t border-line bg-bg1 px-3 font-mono text-xs whitespace-nowrap text-muted"
        data-ide-status
        data-build-state={buildState}
        data-sign-state={signingOn ? (signHex ? "ready" : "idle") : "off"}
        data-self-state={selfOn ? selfState : "off"}
      >
        <span className="text-subtle">Status line</span>
        <span>MODE: {mode.name.toUpperCase()}</span>
        <span>LANG: {langLabel(active?.language ?? "text")}</span>
        <span>
          CARET: Ln {cursor.line}, Col {cursor.column}
        </span>
        <span>LSP: {lspOn ? "LIVE" : "OFF"}</span>
        <span>DAP: {dapOn ? "LIVE" : "OFF"}</span>
        <span>BUILD: {buildState.toUpperCase()}</span>
        <span>SIGN: {!signingOn ? "OFF" : signHex ? signHex.slice(0, 12).toUpperCase() : "IDLE"}</span>
        <span>SELF: {!selfOn ? "OFF" : selfState.toUpperCase()}</span>
        <span className={simVerdict === "passed" ? "text-ok" : simVerdict === "failed" ? "text-danger" : ""}>
          SIM: {showSim || pane === "sim" ? `${simVerdict.toUpperCase()}${simTrial && patch ? " TRIAL" : ""}` : "OFF"}
        </span>
        {mode.ui.gitPanel ? <span>GIT: {changes.length}</span> : null}
        {mode.ui.lspDiagnostics ? <span>DIAG: {problems.length}</span> : null}
        {mode.ui.compilerFlags ? <span>FLAGS: {flagList.length}</span> : null}
        <span>Ctrl+K</span>
        <span className="ml-auto">{tabs.length} tabs</span>
      </footer>
      {paletteOpen ? (
        <div className="fixed inset-0 z-30 flex items-start justify-center bg-bg0/80 px-3 pt-16" data-command-palette="">
          <div className="w-full max-w-lg rounded-md border border-line bg-bg1 shadow-lg" role="dialog" aria-modal="true" aria-label="Command palette">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const command = paletteShown[palettePick];
                if (command) chooseCommand(command);
              }}
            >
              <input
                ref={paletteRef}
                value={paletteQuery}
                onChange={(event) => {
                  setPaletteQuery(event.target.value);
                  setPaletteIndex(0);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setPaletteIndex((value) => value + 1);
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setPaletteIndex((value) => Math.max(0, value - 1));
                  }
                }}
                placeholder="Mode, view, build, symbol"
                className="h-11 w-full border-b border-line bg-transparent px-3 font-mono text-sm text-fg outline-none"
              />
            </form>
            <ul className="max-h-80 overflow-auto py-1">
              {paletteShown.length === 0 ? (
                <li className="px-3 py-3 text-sm text-subtle">No matching command</li>
              ) : (
                paletteShown.map((command, index) => (
                  <li key={command.id}>
                    <button
                      type="button"
                      data-palette-command={command.id}
                      onClick={() => chooseCommand(command)}
                      className={
                        "flex min-h-11 w-full items-center gap-3 px-3 text-left text-sm " +
                        (index === palettePick ? "bg-bg3 text-fg" : "text-muted")
                      }
                    >
                      <span className="w-16 shrink-0 font-mono text-xs text-subtle">{command.group}</span>
                      <span className="truncate">{command.label}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      ) : null}
      {settingsOpen ? <SettingsHub view={cablaView()} onClose={() => setSettingsOpen(false)} /> : null}
      {brainOpen ? (
        <BrainDock
          view={cablaView()}
          buffer={active?.body ?? ""}
          problems={problems.map((problem) => problem.message).join("\n")}
          line={cursor.line}
          onClose={() => setBrainOpen(false)}
        />
      ) : null}
    </main>
  );
}

function IconToggle({
  on,
  label,
  description,
  disabled,
  onClick,
  children,
}: {
  on: boolean;
  label: string;
  description: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={description}
      title={description}
      data-toggle={label.toLowerCase()}
      disabled={disabled}
      onClick={onClick}
      className={
        "group relative inline-flex size-8 shrink-0 items-center justify-center rounded-sm disabled:cursor-not-allowed disabled:text-subtle " +
        (on ? "bg-bg3 text-cyan" : "text-muted")
      }
    >
      {children}
      <span className="pointer-events-none absolute top-full right-0 z-30 mt-1 hidden rounded-sm border border-line bg-bg3 px-2 py-1 text-xs whitespace-nowrap text-fg group-hover:block group-focus-visible:block">
        {description}
      </span>
    </button>
  );
}

function TreeBranch({
  node,
  depth,
  active,
  onOpen,
}: {
  node: TreeNode;
  depth: number;
  active?: string;
  onOpen: (path: string) => void;
}) {
  const [open, setOpen] = useState(depth < 2);
  const pad = depth <= 0 ? "pl-3" : depth === 1 ? "pl-6" : depth === 2 ? "pl-9" : "pl-12";
  if (!node.directory) {
    const selected = node.path === active;
    return (
      <button
        type="button"
        data-project-file={node.path}
        onClick={() => onOpen(node.path)}
        className={
          "flex min-h-11 w-full items-center gap-2 border-l-2 pr-3 text-left font-mono text-xs " +
          pad +
          " " +
          (selected ? "border-cyan bg-bg3 text-cyan" : "border-transparent text-muted")
        }
      >
        <FileCode2 className="size-3.5 shrink-0 text-subtle" aria-hidden="true" />
        <span className="truncate">{node.name}</span>
      </button>
    );
  }
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={"flex min-h-11 w-full items-center gap-2 pr-3 text-left font-mono text-xs text-fg " + pad}
      >
        {open ? (
          <FolderOpen className="size-3.5 shrink-0 text-subtle" aria-hidden="true" />
        ) : (
          <Folder className="size-3.5 shrink-0 text-subtle" aria-hidden="true" />
        )}
        <span className="truncate">{node.name}</span>
      </button>
      {open ? node.children.map((child) => <TreeBranch key={child.path + child.name} node={child} depth={depth + 1} active={active} onOpen={onOpen} />) : null}
    </div>
  );
}

function EditorSurface({
  body,
  rows,
  cursorLine,
  problemLines,
  onChange,
  onCursor,
}: {
  body: string;
  rows: ReturnType<typeof highlightLine>[];
  cursorLine: number;
  problemLines: number[];
  onChange: (body: string) => void;
  onCursor: (line: number, column: number) => void;
}) {
  const marked = new Set(problemLines);
  return (
    <div className="shell-scroll flex h-full min-h-0 w-full flex-1 items-start overflow-auto" data-ide-editor>
      <div className="sticky left-0 w-12 shrink-0 select-none bg-bg1 pr-2 text-right font-mono text-xs leading-5 tabular-nums">
        {rows.map((_, index) => (
          <div
            key={index}
            className={index + 1 === cursorLine ? "bg-bg3 text-cyan" : marked.has(index + 1) ? "text-danger" : "text-subtle"}
          >
            {index + 1}
          </div>
        ))}
      </div>
      <div className="relative w-max min-w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 left-0 bg-bg2"
          style={{ top: `${(cursorLine - 1) * 1.25}rem`, height: "1.25rem" }}
        />
        <pre className="pointer-events-none relative m-0 px-3 font-mono text-xs leading-5 whitespace-pre">
          {rows.map((row, index) => (
            <div key={index}>
              {row.tokens.map((token, tokenIndex) => (
                <span key={tokenIndex} className={TOKEN_CLASS[token.kind]}>
                  {token.text}
                </span>
              ))}
            </div>
          ))}
        </pre>
        <textarea
          data-ide-input
          value={body}
          spellCheck={false}
          onChange={(event) => {
            onChange(event.target.value);
            const next = cursorAt(event.target.value, event.target.selectionStart);
            onCursor(next.line, next.column);
          }}
          onKeyUp={(event) => {
            const next = cursorAt(event.currentTarget.value, event.currentTarget.selectionStart);
            onCursor(next.line, next.column);
          }}
          onClick={(event) => {
            const next = cursorAt(event.currentTarget.value, event.currentTarget.selectionStart);
            onCursor(next.line, next.column);
          }}
          className="absolute inset-0 m-0 resize-none overflow-hidden whitespace-pre border-0 bg-transparent px-3 py-0 font-mono text-xs leading-5 text-transparent caret-cyan outline-none selection:bg-bg4"
        />
      </div>
    </div>
  );
}
