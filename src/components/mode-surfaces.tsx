import { useEffect, useMemo, useState, type ReactNode } from "react";
import { DesignCanvas } from "@/components/design-canvas";
import selectorsDoc from "../../symphony/resources/config/ai_selectors.json";
import modesDoc from "../../symphony/resources/config/workspace_modes.json";
import { loadCustomAis, matchConfidence, saveCustomAis, type MatchConfidence } from "@/lib/ai-scan";
import { configureLine } from "@/lib/build-runner";
import { frameFromMode, wrapPrompt } from "@/lib/orchestrator";
import {
  CUSTOM_AI_EVENT,
  INJECT_EVENT,
  INJECT_RESULT_EVENT,
  flagToken,
  outlineSymbols,
  type Problem,
} from "@/lib/surfaces";

type Mode = (typeof modesDoc.modes)[number];
type Ui = Mode["ui"];

export type BottomId =
  | "console"
  | "problems"
  | "flags"
  | "debug"
  | "rpc"
  | "prompt"
  | "inject"
  | "selectors"
  | "memory"
  | "theme"
  | "json"
  | "design";

export type SideId = "tree" | "git" | "symbols";

export type GitChange = {
  key: string;
  label: string;
  kind: "M" | "A";
};

export type GitCommit = {
  message: string;
  files: string[];
};

const BOTTOM: { id: BottomId; label: string; flag: keyof Ui | "console" }[] = [
  { id: "console", label: "Console", flag: "console" },
  { id: "problems", label: "Problems", flag: "lspDiagnostics" },
  { id: "flags", label: "Flags", flag: "compilerFlags" },
  { id: "debug", label: "Debug", flag: "dapDebugger" },
  { id: "prompt", label: "Prompt", flag: "promptTemplateEditor" },
  { id: "rpc", label: "RPC", flag: "jsonRpcInspector" },
  { id: "inject", label: "Inject", flag: "domInjector" },
  { id: "selectors", label: "Selectors", flag: "selectorHotReload" },
  { id: "memory", label: "Memory", flag: "memoryProfiler" },
  { id: "theme", label: "Theme", flag: "qssTweaker" },
  { id: "json", label: "JSON", flag: "rawJsonConfigs" },
  { id: "design", label: "Design", flag: "designCanvas" },
];

export function bottomTabs(ui: Ui): { id: BottomId; label: string }[] {
  return BOTTOM.filter((item) => (item.flag === "console" ? ui.console : Boolean(ui[item.flag]))).map((item) => ({
    id: item.id,
    label: item.label,
  }));
}

export function sideTabs(ui: Ui): { id: SideId; label: string }[] {
  const tabs: { id: SideId; label: string }[] = [{ id: "tree", label: "Tree" }];
  if (ui.gitPanel) tabs.push({ id: "git", label: "Git" });
  if (ui.lspSymbolTree) tabs.push({ id: "symbols", label: "Symbols" });
  return tabs;
}

function TabRow({
  label,
  tabs,
  current,
  onPick,
}: {
  label: string;
  tabs: { id: string; label: string }[];
  current: string;
  onPick: (id: string) => void;
}) {
  return (
    <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-line px-2 py-1" role="tablist" aria-label={label}>
      {tabs.map((item) => {
        const selected = item.id === current;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            data-tool-tab={item.id}
            onClick={() => onPick(item.id)}
            className={
              "shell-fade min-h-11 shrink-0 rounded-sm px-3 text-xs " + (selected ? "bg-bg3 text-cyan" : "text-muted")
            }
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function GitPanel({
  changes,
  commits,
  onOpen,
  onCommit,
}: {
  changes: GitChange[];
  commits: GitCommit[];
  onOpen: (key: string) => void;
  onCommit: (message: string, keys: string[]) => void;
}) {
  const [staged, setStaged] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [note, setNote] = useState("");
  const live = staged.filter((key) => changes.some((change) => change.key === key));

  function toggle(key: string) {
    setStaged((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]));
  }

  function commit() {
    if (!message.trim()) {
      setNote("Write a commit message.");
      return;
    }
    if (!live.length) {
      setNote("Stage a buffer first.");
      return;
    }
    onCommit(message.trim(), live);
    setMessage("");
    setStaged([]);
    setNote(`Committed ${live.length} on local main.`);
  }

  return (
    <div data-git-panel="" className="flex flex-col">
      <p className="px-3 py-2 text-xs text-subtle">Local main. Open buffers only. Nothing is pushed.</p>
      {changes.length === 0 ? (
        <p className="px-3 py-2 text-sm text-muted">Working tree clean.</p>
      ) : (
        changes.map((change) => {
          const on = live.includes(change.key);
          return (
            <div key={change.key} className="flex items-center border-t border-line">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(change.key)}
                className={"min-h-11 px-3 font-mono text-xs " + (on ? "text-cyan" : "text-subtle")}
              >
                {on ? "staged" : "stage"}
              </button>
              <button
                type="button"
                onClick={() => onOpen(change.key)}
                className="flex min-h-11 min-w-0 flex-1 items-center gap-2 pr-3 text-left font-mono text-xs text-fg"
              >
                <span className={change.kind === "A" ? "text-ok" : "text-warn"}>{change.kind}</span>
                <span className="truncate">{change.label}</span>
              </button>
            </div>
          );
        })
      )}
      <label className="block px-3 py-2">
        <span className="sr-only">Commit message</span>
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Commit message"
          className="h-11 w-full rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
        />
      </label>
      <div className="px-3 pb-2">
        <button type="button" onClick={commit} className="min-h-11 w-full rounded-sm border border-line bg-bg2 px-3 text-sm text-fg">
          Commit
        </button>
        {note ? <p className="pt-2 text-xs text-muted">{note}</p> : null}
      </div>
      {commits.length ? (
        <ul className="border-t border-line">
          {commits.map((commitItem, index) => (
            <li key={`${commitItem.message}-${index}`} className="px-3 py-2 font-mono text-xs text-muted">
              {commitItem.message}
              <span className="text-subtle"> · {commitItem.files.length}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function SymbolPanel({
  body,
  language,
  onJump,
}: {
  body: string;
  language: string;
  onJump: (line: number) => void;
}) {
  const hits = useMemo(() => outlineSymbols(body, language), [body, language]);
  return (
    <div data-symbol-tree="">
      <p className="px-3 py-2 text-xs text-subtle">Symbols in the active buffer.</p>
      {hits.length === 0 ? (
        <p className="px-3 py-2 text-sm text-muted">No symbols in this buffer.</p>
      ) : (
        hits.map((hit) => (
          <button
            key={`${hit.line}-${hit.name}`}
            type="button"
            onClick={() => onJump(hit.line)}
            className="flex min-h-11 w-full items-center gap-2 border-t border-line px-3 text-left font-mono text-xs"
          >
            <span className="w-12 shrink-0 text-subtle">{hit.kind}</span>
            <span className="truncate text-fg">{hit.name}</span>
            <span className="ml-auto text-subtle">{hit.line}</span>
          </button>
        ))
      )}
    </div>
  );
}

const SEVERITY_CLASS = {
  error: "text-danger",
  warning: "text-warn",
  note: "text-muted",
};

function ProblemsPanel({ problems, onJump }: { problems: Problem[]; onJump: (problem: Problem) => void }) {
  return (
    <div data-problems="" className="shell-scroll min-h-0 flex-1 overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">Brace balance on the open buffer, plus diagnostics from the last build.</p>
      {problems.length === 0 ? (
        <p className="px-3 py-2 text-sm text-muted">No problems.</p>
      ) : (
        problems.map((problem, index) => (
          <button
            key={`${problem.source}-${problem.file}-${problem.line}-${index}`}
            type="button"
            onClick={() => onJump(problem)}
            className="flex min-h-11 w-full items-baseline gap-2 border-t border-line px-3 text-left font-mono text-xs"
          >
            <span className={SEVERITY_CLASS[problem.severity]}>{problem.severity}</span>
            <span className="truncate text-fg">
              {problem.file}:{problem.line}:{problem.column} {problem.message}
            </span>
            <span className="ml-auto shrink-0 text-subtle">{problem.source}</span>
          </button>
        ))
      )}
    </div>
  );
}

function FlagsPanel({ flags, onFlags }: { flags: string[]; onFlags: (flags: string[]) => void }) {
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  function add() {
    const token = draft.trim();
    if (!flagToken(token)) {
      setNote("Use -DNAME or -Wflag.");
      return;
    }
    if (flags.includes(token)) {
      setNote("That flag is already listed.");
      return;
    }
    onFlags([...flags, token]);
    setDraft("");
    setNote("");
  }
  return (
    <div data-flags="" className="shell-scroll min-h-0 flex-1 overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">These -D and -W flags ride the next build.</p>
      <form
        className="flex gap-2 px-3"
        onSubmit={(event) => {
          event.preventDefault();
          add();
        }}
      >
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="-DNAME or -Wall"
          className="h-11 min-w-0 flex-1 rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
        />
        <button type="submit" className="min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-fg">
          Add
        </button>
      </form>
      {note ? <p className="px-3 pt-2 text-xs text-warn">{note}</p> : null}
      <ul className="py-2">
        {flags.length === 0 ? (
          <li className="px-3 text-sm text-muted">No extra flags.</li>
        ) : (
          flags.map((flag) => (
            <li key={flag} className="flex items-center border-t border-line">
              <span className="min-w-0 flex-1 truncate px-3 font-mono text-xs text-cyan">{flag}</span>
              <button
                type="button"
                onClick={() => onFlags(flags.filter((item) => item !== flag))}
                className="min-h-11 px-3 text-xs text-subtle"
              >
                Remove
              </button>
            </li>
          ))
        )}
      </ul>
      <p className="px-3 pb-2 font-mono text-xs leading-5 text-muted">{configureLine(flags)}</p>
    </div>
  );
}

const REGISTERS = ["RIP", "RSP", "RBP", "RAX", "RBX", "RCX", "RDX", "RSI", "RDI", "R8", "R9", "R10", "R11", "R12", "R13", "R14"];

function registerWords(frame: string): string[] {
  const bytes = Array.from(new TextEncoder().encode(frame)).slice(0, REGISTERS.length * 2);
  return REGISTERS.map((_, index) => {
    const hi = bytes[index * 2] ?? 0;
    const lo = bytes[index * 2 + 1] ?? 0;
    return ((hi << 8) | lo).toString(16).padStart(4, "0");
  });
}

function DebugPanel({
  path,
  line,
  showRegisters,
  lastDap,
  onDebug,
  onJump,
}: {
  path: string;
  line: number;
  showRegisters: boolean;
  lastDap: string;
  onDebug: (line: string) => void;
  onJump: (line: number) => void;
}) {
  const [marks, setMarks] = useState<number[]>([]);
  const words = useMemo(() => (lastDap ? registerWords(lastDap) : []), [lastDap]);
  const commands = [
    ["Initialize", "dap initialize"],
    ["Launch", "dap launch"],
    ["Continue", "dap continue"],
    ["Next", "dap next"],
    ["Pause", "dap pause"],
    ["Disconnect", "dap disconnect"],
  ] as const;
  return (
    <div data-debug="" className="shell-scroll min-h-0 flex-1 overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">DAP on the active buffer. This preview has no debuggee, so the frames are the client requests.</p>
      <div className="flex flex-wrap gap-1 px-3">
        {commands.map(([label, command]) => (
          <button
            key={command}
            type="button"
            onClick={() => onDebug(command)}
            className="min-h-11 rounded-sm border border-line bg-bg2 px-3 text-xs text-fg"
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onDebug("dap break")}
          className="min-h-11 rounded-sm border border-line bg-bg2 px-3 text-xs text-cyan"
        >
          Break at caret
        </button>
      </div>
      <div className="flex items-center gap-2 px-3 py-2">
        <button
          type="button"
          onClick={() => setMarks((current) => (current.includes(line) ? current : [...current, line].sort((a, b) => a - b)))}
          className="min-h-11 rounded-sm border border-line px-3 text-xs text-fg"
        >
          Mark line {line}
        </button>
        <span className="truncate font-mono text-xs text-subtle">{path || "untitled"}</span>
      </div>
      {marks.length === 0 ? (
        <p className="px-3 text-sm text-muted">No marks.</p>
      ) : (
        <ul>
          {marks.map((mark) => (
            <li key={mark} className="flex items-center border-t border-line">
              <button type="button" onClick={() => onJump(mark)} className="min-h-11 flex-1 px-3 text-left font-mono text-xs text-fg">
                {path || "untitled"}:{mark}
              </button>
              <button
                type="button"
                onClick={() => {
                  onJump(mark);
                  onDebug(`dap break ${mark}`);
                }}
                className="min-h-11 px-3 text-xs text-cyan"
              >
                Arm
              </button>
              <button
                type="button"
                onClick={() => setMarks((current) => current.filter((item) => item !== mark))}
                className="min-h-11 px-3 text-xs text-subtle"
              >
                Clear
              </button>
            </li>
          ))}
        </ul>
      )}
      {showRegisters ? (
        <div data-registers="" className="border-t border-line px-3 py-2">
          <p className="pb-2 text-xs text-subtle">Register file from the last DAP frame, not a live CPU.</p>
          {words.length === 0 ? (
            <p className="text-sm text-muted">Initialize to fill the register file.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 font-mono text-xs sm:grid-cols-4">
              {REGISTERS.map((name, index) => (
                <p key={name} className="flex min-h-11 items-center justify-between gap-2">
                  <span className="text-subtle">{name}</span>
                  <span className="text-cyan">{words[index]}</span>
                </p>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

function RpcPanel({ frames }: { frames: { label: string; text: string }[] }) {
  return (
    <div data-rpc="" className="shell-scroll min-h-0 flex-1 overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">JSON-RPC frames the console has sent.</p>
      {frames.length === 0 ? (
        <p className="px-3 text-sm text-muted">No frames yet. Use lsp or dap.</p>
      ) : (
        frames.map((frame, index) => (
          <details key={`${frame.label}-${index}`} className="border-t border-line px-3 py-2">
            <summary className="min-h-11 cursor-pointer font-mono text-xs text-fg">{frame.label}</summary>
            <pre className="m-0 font-mono text-xs leading-5 whitespace-pre-wrap text-muted">{frame.text}</pre>
          </details>
        ))
      )}
    </div>
  );
}

function wrapperError(value: string): string | null {
  if (!value.includes("{systemPreamble}") || !value.includes("{userText}")) {
    return "Keep {systemPreamble} and {userText} in the wrapper.";
  }
  return null;
}

function PromptPanel({
  mode,
  wrapper,
  preamble,
  onWrapper,
  onPreamble,
}: {
  mode: Mode;
  wrapper: string;
  preamble: string;
  onWrapper: (value: string) => void;
  onPreamble: (value: string) => void;
}) {
  const [draft, setDraft] = useState(wrapper);
  const error = wrapperError(draft);
  const preview = useMemo(() => {
    if (error) return "";
    return wrapPrompt(
      { ...frameFromMode(mode, draft), preamble },
      "Write a C++ function that clamps an int to a closed range.",
    );
  }, [mode, draft, preamble, error]);

  useEffect(() => {
    setDraft(wrapper);
  }, [wrapper]);

  return (
    <div data-prompt-template="" className="shell-scroll min-h-0 flex-1 overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">Wrapper and preamble for the next tandem. Switching mode reloads that mode's preamble.</p>
      <label className="block px-3">
        <span className="text-xs text-muted">Preamble</span>
        <textarea
          value={preamble}
          onChange={(event) => onPreamble(event.target.value)}
          className="mt-1 h-24 w-full resize-y rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs leading-5 text-fg outline-none focus:border-cyan"
        />
      </label>
      <label className="block px-3 py-2">
        <span className="text-xs text-muted">Wrapper</span>
        <textarea
          value={draft}
          onChange={(event) => {
            const next = event.target.value;
            setDraft(next);
            if (!wrapperError(next)) onWrapper(next);
          }}
          className="mt-1 h-24 w-full resize-y rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs leading-5 text-fg outline-none focus:border-cyan"
        />
      </label>
      {error ? <p className="px-3 text-xs text-warn">{error}</p> : null}
      <pre className="m-0 px-3 py-2 font-mono text-xs leading-5 whitespace-pre-wrap text-muted">{preview.split("\n").slice(0, 14).join("\n")}</pre>
      <div className="px-3 pb-3">
        <button
          type="button"
          onClick={() => {
            onWrapper(modesDoc.promptWrapper);
            onPreamble(mode.ai.systemPreamble);
          }}
          className="min-h-11 rounded-sm border border-line px-3 text-sm text-muted"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

function InjectPanel() {
  const [selector, setSelector] = useState("body");
  const [html, setHtml] = useState('<p data-injected="1">injected</p>');
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState("");
  const [confidence, setConfidence] = useState<MatchConfidence | "">("");

  useEffect(() => {
    const onResult = (event: Event) => {
      const detail = (event as CustomEvent<{ message: string }>).detail;
      if (detail?.message) setNote(detail.message);
    };
    window.addEventListener(INJECT_RESULT_EVENT, onResult);
    return () => window.removeEventListener(INJECT_RESULT_EVENT, onResult);
  }, []);

  function inject() {
    const markup = html.slice(0, 8000);
    const target = selector.trim() || "body";
    let parsed = true;
    if (/[{}<>]/.test(target)) parsed = false;
    else {
      try {
        document.querySelector(target);
      } catch {
        parsed = false;
      }
    }
    const rank: MatchConfidence = !parsed ? "MISSING" : matchConfidence(target, 1);
    const rule = rank === "MISSING" ? "" : `${target}{outline:2px solid Highlight;background:color-mix(in srgb, Highlight 22%, transparent)}`;
    setConfidence(rank);
    setPreview(`<!DOCTYPE html><html><head><style>html,body{margin:0;padding:8px;font:12px ui-monospace,monospace}${rule}</style></head><body>${markup}</body></html>`);
    window.dispatchEvent(new CustomEvent(INJECT_EVENT, { detail: { selector: target, html: markup } }));
  }

  return (
    <div data-dom-inject="" className="shell-scroll min-h-0 flex-1 overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">Inserts markup into the handler stage, and highlights the selector in a sandboxed preview.</p>
      <label className="block px-3">
        <span className="sr-only">Target selector</span>
        <input
          value={selector}
          onChange={(event) => setSelector(event.target.value)}
          placeholder="Target selector"
          className="h-11 w-full rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
        />
      </label>
      <label className="block px-3 py-2">
        <span className="sr-only">Markup</span>
        <textarea
          value={html}
          onChange={(event) => setHtml(event.target.value)}
          className="h-20 w-full resize-y rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs leading-5 text-fg outline-none focus:border-cyan"
        />
      </label>
      <div className="px-3 pb-2">
        <button type="button" onClick={inject} className="min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-fg">
          Inject
        </button>
        {confidence ? (
          <p data-scan-confidence={confidence} className="pt-2 font-mono text-xs text-muted">
            Match {confidence}
          </p>
        ) : null}
        {note ? <p className="pt-2 text-xs text-muted">{note}</p> : null}
      </div>
      {preview ? (
        <div className="px-3 pb-3">
          <iframe title="Inject preview" sandbox="" srcDoc={preview} className="block h-24 w-full border border-line bg-bg0" />
        </div>
      ) : null}
    </div>
  );
}

type SelectorChoice = {
  id: string;
  label: string;
  input: string;
  submit: string;
  stop: string;
  assistant: string;
};

function choicesFromDocs(): SelectorChoice[] {
  const custom = loadCustomAis();
  const builtin = selectorsDoc.providers.map((provider) => ({
    id: provider.id,
    label: provider.displayName,
    input: provider.input.selectors[0] ?? "",
    submit: provider.submit.selectors[0] ?? "",
    stop: provider.stop.selectors[0] ?? "",
    assistant: provider.assistantMessages.selectors[0] ?? "",
  }));
  const scanned = custom.map((provider) => ({
    id: provider.id,
    label: provider.displayName,
    input: provider.input.selectors[0] ?? "",
    submit: provider.submit.selectors[0] ?? "",
    stop: provider.stop.selectors[0] ?? "",
    assistant: provider.assistantMessages.selectors[0] ?? "",
  }));
  return [...builtin, ...scanned];
}

function selectorError(selector: string): string | null {
  if (!selector.trim()) return "Selector is empty.";
  try {
    document.querySelector(selector);
    return null;
  } catch {
    return "Selector did not parse.";
  }
}

function stageCount(selector: string): number | null {
  const frame = document.querySelector<HTMLIFrameElement>("[data-ai-stage]");
  const doc = frame?.contentDocument;
  if (!doc) return null;
  try {
    return doc.querySelectorAll(selector).length;
  } catch {
    return null;
  }
}

function SelectorsPanel() {
  const [options, setOptions] = useState<SelectorChoice[]>([]);
  const [id, setId] = useState("");
  const [fields, setFields] = useState({ input: "", submit: "", stop: "", assistant: "" });
  const [note, setNote] = useState("");

  useEffect(() => {
    const list = choicesFromDocs();
    setOptions(list);
    if (list[0]) {
      setId(list[0].id);
      setFields({ input: list[0].input, submit: list[0].submit, stop: list[0].stop, assistant: list[0].assistant });
    }
  }, []);

  function pick(nextId: string) {
    setId(nextId);
    const found = options.find((item) => item.id === nextId);
    if (found) setFields({ input: found.input, submit: found.submit, stop: found.stop, assistant: found.assistant });
    setNote("");
  }

  function check(): string | null {
    for (const value of Object.values(fields)) {
      const error = selectorError(value);
      if (error) {
        setNote(error);
        return null;
      }
    }
    const counts = (Object.keys(fields) as (keyof typeof fields)[]).map((key) => {
      const count = stageCount(fields[key]);
      return `${key} ${count === null ? "no stage" : count}`;
    });
    const message = counts.join(" · ");
    setNote(message);
    return message;
  }

  function reload() {
    const message = check();
    if (!message) return;
    const custom = loadCustomAis();
    const found = custom.find((item) => item.id === id);
    if (!found) {
      setNote(`${message} · built-in seats stay on the bench.`);
      return;
    }
    const next = custom.map((item) =>
      item.id === id
        ? {
            ...item,
            input: { ...item.input, selectors: [fields.input, ...item.input.selectors.slice(1)] },
            submit: { ...item.submit, selectors: [fields.submit, ...item.submit.selectors.slice(1)] },
            stop: { selectors: [fields.stop, ...item.stop.selectors.slice(1)] },
            assistantMessages: { selectors: [fields.assistant, ...item.assistantMessages.selectors.slice(1)] },
            ready: { selectors: [fields.input, ...item.ready.selectors.slice(1)] },
          }
        : item,
    );
    saveCustomAis(next);
    window.dispatchEvent(new CustomEvent(CUSTOM_AI_EVENT));
    setNote("Reloaded on the scanned seat.");
  }

  const fieldList = [
    ["input", "Composer"],
    ["submit", "Send"],
    ["stop", "Stop"],
    ["assistant", "Assistant"],
  ] as const;

  return (
    <div data-selector-reload="" className="shell-scroll min-h-0 flex-1 overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">Check selectors against the handler stage. Reload writes them onto a scanned seat.</p>
      <label className="block px-3">
        <span className="sr-only">Provider</span>
        <select
          value={id}
          onChange={(event) => pick(event.target.value)}
          className="h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
        >
          {options.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      {fieldList.map(([key, label]) => {
        const confidence = matchConfidence(fields[key], fields[key].trim() ? 1 : 0);
        return (
          <label key={key} className="block px-3 py-1">
            <span className="flex items-center justify-between text-xs text-muted">
              <span>{label}</span>
              <span
                data-scan-confidence={confidence}
                className={confidence === "EXACT" ? "text-ok" : confidence === "MISSING" ? "text-danger" : "text-warn"}
              >
                {confidence}
              </span>
            </span>
            <input
              value={fields[key]}
              onChange={(event) => setFields((current) => ({ ...current, [key]: event.target.value }))}
              className="mt-1 h-11 w-full rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
            />
          </label>
        );
      })}
      <div className="flex gap-2 px-3 py-2">
        <button type="button" onClick={check} className="min-h-11 rounded-sm border border-line px-3 text-sm text-fg">
          Check
        </button>
        <button type="button" onClick={reload} className="min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-cyan">
          Reload
        </button>
      </div>
      {note ? <p className="px-3 pb-3 font-mono text-xs text-muted">{note}</p> : null}
    </div>
  );
}

type Heap = { usedJSHeapSize: number; totalJSHeapSize: number; jsHeapSizeLimit: number };

function readHeap(): Heap | null {
  const perf = performance as Performance & { memory?: Heap };
  return perf.memory ?? null;
}

function MemoryPanel({ tabs }: { tabs: { title: string; bytes: number }[] }) {
  const [heap, setHeap] = useState<Heap | null>(null);
  const [stamp, setStamp] = useState(0);
  function sample() {
    setHeap(readHeap());
    setStamp((value) => value + 1);
  }
  useEffect(() => {
    sample();
  }, []);
  const largest = tabs.reduce((best, tab) => (tab.bytes > best ? tab.bytes : best), 1);
  const total = tabs.reduce((sum, tab) => sum + tab.bytes, 0);
  return (
    <div data-memory="" className="shell-scroll min-h-0 flex-1 overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">Buffer sizes are counted here. Heap appears when the browser exposes it.</p>
      <div className="flex items-center gap-2 px-3">
        <button type="button" onClick={sample} className="min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-fg">
          Sample
        </button>
        <span className="font-mono text-xs text-muted">{total} buffer bytes · sample {stamp}</span>
      </div>
      <p className="px-3 py-2 font-mono text-xs text-muted">
        {heap ? `heap ${heap.usedJSHeapSize} / ${heap.jsHeapSizeLimit}` : "This browser does not expose a heap reading."}
      </p>
      <ul>
        {tabs.map((tab) => (
          <li key={tab.title} className="px-3 py-1">
            <div className="flex items-center justify-between font-mono text-xs text-muted">
              <span className="truncate">{tab.title}</span>
              <span>{tab.bytes}</span>
            </div>
            <div className="mt-1 h-1.5 bg-bg3">
              <div className="h-1.5 bg-cyan" style={{ width: `${Math.max(4, Math.round((tab.bytes / largest) * 100))}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const TOKENS: { name: string; variable: string }[] = [
  { name: "bg0", variable: "--color-bg0" },
  { name: "bg1", variable: "--color-bg1" },
  { name: "bg2", variable: "--color-bg2" },
  { name: "bg3", variable: "--color-bg3" },
  { name: "fg", variable: "--color-fg" },
  { name: "muted", variable: "--color-muted" },
  { name: "cyan", variable: "--color-cyan" },
  { name: "violet", variable: "--color-violet" },
  { name: "danger", variable: "--color-danger" },
  { name: "ok", variable: "--color-ok" },
  { name: "warn", variable: "--color-warn" },
];

function readTokens(): Record<string, string> {
  if (typeof document === "undefined") return {};
  const style = getComputedStyle(document.documentElement);
  const next: Record<string, string> = {};
  for (const token of TOKENS) next[token.name] = style.getPropertyValue(token.variable).trim();
  return next;
}

function ThemePanel() {
  const [values, setValues] = useState<Record<string, string>>(readTokens);
  function write(name: string, variable: string, value: string) {
    document.documentElement.style.setProperty(variable, value);
    setValues((current) => ({ ...current, [name]: value }));
  }
  function reset() {
    for (const token of TOKENS) document.documentElement.style.removeProperty(token.variable);
    setValues(readTokens());
  }
  return (
    <div data-qss="" className="shell-scroll min-h-0 flex-1 overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">Overrides the page tokens. Does not write a QSS file.</p>
      <ul>
        {TOKENS.map((token) => {
          const value = values[token.name] ?? "";
          const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "";
          return (
            <li key={token.name} className="flex items-center gap-2 px-3 py-1">
              <span className="w-14 font-mono text-xs text-muted">{token.name}</span>
              {hex ? (
                <input
                  aria-label={token.name}
                  type="color"
                  value={hex}
                  onChange={(event) => write(token.name, token.variable, event.target.value)}
                  className="h-11 w-11 shrink-0 border border-line bg-bg0"
                />
              ) : (
                <span className="h-11 w-11 shrink-0 border border-line bg-bg3" />
              )}
              <input
                value={value}
                onChange={(event) => write(token.name, token.variable, event.target.value)}
                className="h-11 min-w-0 flex-1 rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
              />
            </li>
          );
        })}
      </ul>
      <div className="px-3 py-2">
        <button type="button" onClick={reset} className="min-h-11 rounded-sm border border-line px-3 text-sm text-muted">
          Reset tokens
        </button>
      </div>
    </div>
  );
}

function JsonPanel({ onWrapper }: { onWrapper: (value: string) => void }) {
  const [which, setWhich] = useState<"modes" | "selectors">("modes");
  const [text, setText] = useState(() => JSON.stringify(modesDoc, null, 2));
  const [note, setNote] = useState("");

  function load(next: "modes" | "selectors") {
    setWhich(next);
    setText(JSON.stringify(next === "modes" ? modesDoc : selectorsDoc, null, 2));
    setNote("");
  }

  function parsed(): unknown | null {
    try {
      return JSON.parse(text) as unknown;
    } catch (error) {
      setNote(error instanceof Error ? error.message : "Invalid JSON");
      return null;
    }
  }

  function apply() {
    const value = parsed();
    if (!value || typeof value !== "object") {
      setNote("JSON must be an object.");
      return;
    }
    const record = value as { promptWrapper?: unknown; providers?: unknown };
    if (which === "modes") {
      if (typeof record.promptWrapper !== "string" || wrapperError(record.promptWrapper)) {
        setNote(wrapperError(typeof record.promptWrapper === "string" ? record.promptWrapper : "") ?? "promptWrapper is missing.");
        return;
      }
      onWrapper(record.promptWrapper);
      setNote("Wrapper applied to the next tandem.");
      return;
    }
    if (!Array.isArray(record.providers)) {
      setNote("providers must be a list.");
      return;
    }
    setNote(`Selectors document ok. ${record.providers.length} providers. Seated benches keep their compiled profiles.`);
  }

  return (
    <div data-raw-json="" className="shell-scroll flex min-h-0 flex-1 flex-col overflow-auto">
      <p className="px-3 py-2 text-xs text-subtle">Validate the mode and selector documents. Applying a wrapper updates the next tandem.</p>
      <div className="flex gap-1 px-3">
        <button type="button" onClick={() => load("modes")} className={"min-h-11 rounded-sm px-3 text-xs " + (which === "modes" ? "bg-bg3 text-cyan" : "text-muted")}>
          Modes
        </button>
        <button
          type="button"
          onClick={() => load("selectors")}
          className={"min-h-11 rounded-sm px-3 text-xs " + (which === "selectors" ? "bg-bg3 text-cyan" : "text-muted")}
        >
          Selectors
        </button>
      </div>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        spellCheck={false}
        className="mx-3 mt-2 min-h-24 flex-1 resize-y rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs leading-5 text-fg outline-none focus:border-cyan"
      />
      <div className="flex items-center gap-2 px-3 py-2">
        <button
          type="button"
          onClick={() => {
            try {
              JSON.parse(text);
              setNote("JSON ok.");
            } catch (error) {
              setNote(error instanceof Error ? error.message : "Invalid JSON");
            }
          }}
          className="min-h-11 rounded-sm border border-line px-3 text-sm text-fg"
        >
          Validate
        </button>
        <button type="button" onClick={apply} className="min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-cyan">
          Apply
        </button>
        {note ? <span className="text-xs text-muted">{note}</span> : null}
      </div>
    </div>
  );
}

export function ToolDeck({
  mode,
  tab,
  onTab,
  consoleView,
  problems,
  onProblem,
  flags,
  onFlags,
  caretPath,
  caretLine,
  onDebug,
  onJumpLine,
  lastDap,
  frames,
  wrapper,
  preamble,
  onWrapper,
  onPreamble,
  buffers,
  onDesignApply,
}: {
  mode: Mode;
  tab: BottomId;
  onTab: (id: BottomId) => void;
  consoleView: ReactNode;
  problems: Problem[];
  onProblem: (problem: Problem) => void;
  flags: string[];
  onFlags: (flags: string[]) => void;
  caretPath: string;
  caretLine: number;
  onDebug: (line: string) => void;
  onJumpLine: (line: number) => void;
  lastDap: string;
  frames: { label: string; text: string }[];
  wrapper: string;
  preamble: string;
  onWrapper: (value: string) => void;
  onPreamble: (value: string) => void;
  buffers: { title: string; bytes: number }[];
  onDesignApply: (title: string, body: string, language: string) => void;
}) {
  const tabs = bottomTabs(mode.ui).map((item) =>
    item.id === "problems" && problems.length ? { ...item, label: `Problems ${problems.length}` } : item,
  );
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {tabs.length > 1 ? (
        <TabRow label="Bottom tools" tabs={tabs} current={tab} onPick={(id) => onTab(id as BottomId)} />
      ) : (
        <div className="flex items-center border-b border-line px-3 py-1">
          <p className="text-xs text-muted">Console</p>
        </div>
      )}
      {tab === "console" || tabs.length <= 1 ? consoleView : null}
      {tab === "problems" && mode.ui.lspDiagnostics ? <ProblemsPanel problems={problems} onJump={onProblem} /> : null}
      {tab === "flags" && mode.ui.compilerFlags ? <FlagsPanel flags={flags} onFlags={onFlags} /> : null}
      {tab === "debug" && mode.ui.dapDebugger ? (
        <DebugPanel
          path={caretPath}
          line={caretLine}
          showRegisters={mode.ui.registersHex}
          lastDap={lastDap}
          onDebug={onDebug}
          onJump={onJumpLine}
        />
      ) : null}
      {tab === "rpc" && mode.ui.jsonRpcInspector ? <RpcPanel frames={frames} /> : null}
      {tab === "prompt" && mode.ui.promptTemplateEditor ? (
        <PromptPanel mode={mode} wrapper={wrapper} preamble={preamble} onWrapper={onWrapper} onPreamble={onPreamble} />
      ) : null}
      {tab === "inject" && mode.ui.domInjector ? <InjectPanel /> : null}
      {tab === "selectors" && mode.ui.selectorHotReload ? <SelectorsPanel /> : null}
      {tab === "memory" && mode.ui.memoryProfiler ? <MemoryPanel tabs={buffers} /> : null}
      {tab === "theme" && mode.ui.qssTweaker ? <ThemePanel /> : null}
      {tab === "json" && mode.ui.rawJsonConfigs ? <JsonPanel onWrapper={onWrapper} /> : null}
      {tab === "design" && mode.ui.designCanvas ? (
        <DesignCanvas
          view={{
            modeId: mode.id,
            signing: mode.ui.sha256Signing,
            selfCompiler: mode.ui.selfCompiler,
            inject: mode.ui.domInjector,
            design: mode.ui.designCanvas,
            pulse: mode.ui.neuralPulse,
          }}
          onApply={onDesignApply}
        />
      ) : null}
    </div>
  );
}
