import { useMemo, useState, type ReactNode } from "react";
import { Braces, FileCode2 } from "lucide-react";
import { BridgeLab } from "@/components/bridge-lab";
import { HandlerDock } from "@/components/handler-dock";
import modesDoc from "../../symphony/resources/config/workspace_modes.json";
import selectorsDoc from "../../symphony/resources/config/ai_selectors.json";
import cmakeText from "../../symphony/CMakeLists.txt?raw";
import qrcText from "../../symphony/resources/symphony.qrc?raw";
import modesText from "../../symphony/resources/config/workspace_modes.json?raw";
import selectorsText from "../../symphony/resources/config/ai_selectors.json?raw";
import mainText from "../../symphony/src/main.cpp?raw";
import themeHeader from "../../symphony/src/theme/ThemeEngine.h?raw";
import themeSource from "../../symphony/src/theme/ThemeEngine.cpp?raw";
import bridgeHeader from "../../symphony/src/bridge/DomBridge.h?raw";
import bridgeSource from "../../symphony/src/bridge/DomBridge.cpp?raw";
import bridgeJs from "../../symphony/resources/bridge/dom_bridge.js?raw";
import orchHeader from "../../symphony/src/orchestrator/OrchestratorEngine.h?raw";
import orchSource from "../../symphony/src/orchestrator/OrchestratorEngine.cpp?raw";
import dockHeader from "../../symphony/src/dock/HandlerDock.h?raw";
import dockSource from "../../symphony/src/dock/HandlerDock.cpp?raw";

const BOOL_KEYS = [
  "codeEditor",
  "runBuild",
  "console",
  "splitEditors",
  "gitPanel",
  "compilerFlags",
  "lspDiagnostics",
  "dapDebugger",
  "registersHex",
  "lspSymbolTree",
  "tandemDebate",
  "promptTemplateEditor",
  "sha256Signing",
  "domInjector",
  "selectorHotReload",
  "jsonRpcInspector",
  "memoryProfiler",
  "qssTweaker",
  "selfCompiler",
  "rawJsonConfigs",
  "designCanvas",
  "neuralPulse",
] as const;

const FILES = [
  { id: "cmake", name: "CMakeLists.txt", body: cmakeText },
  { id: "qrc", name: "resources/symphony.qrc", body: qrcText },
  { id: "modes", name: "resources/config/workspace_modes.json", body: modesText },
  { id: "selectors", name: "resources/config/ai_selectors.json", body: selectorsText },
  { id: "main", name: "src/main.cpp", body: mainText },
  { id: "theme-h", name: "src/theme/ThemeEngine.h", body: themeHeader },
  { id: "theme-cpp", name: "src/theme/ThemeEngine.cpp", body: themeSource },
  { id: "bridge-h", name: "src/bridge/DomBridge.h", body: bridgeHeader },
  { id: "bridge-cpp", name: "src/bridge/DomBridge.cpp", body: bridgeSource },
  { id: "bridge-js", name: "resources/bridge/dom_bridge.js", body: bridgeJs },
  { id: "orch-h", name: "src/orchestrator/OrchestratorEngine.h", body: orchHeader },
  { id: "orch-cpp", name: "src/orchestrator/OrchestratorEngine.cpp", body: orchSource },
  { id: "dock-h", name: "src/dock/HandlerDock.h", body: dockHeader },
  { id: "dock-cpp", name: "src/dock/HandlerDock.cpp", body: dockSource },
] as const;

const SWATCHES = [
  { name: "bg0", className: "bg-bg0" },
  { name: "bg2", className: "bg-bg2" },
  { name: "bg4", className: "bg-bg4" },
  { name: "fg", className: "bg-fg" },
  { name: "accent", className: "bg-cyan" },
  { name: "accentAlt", className: "bg-violet" },
  { name: "ok", className: "bg-ok" },
  { name: "warn", className: "bg-warn" },
  { name: "danger", className: "bg-danger" },
] as const;

type Mode = (typeof modesDoc.modes)[number];
type Provider = (typeof selectorsDoc.providers)[number];
type Center =
  | { kind: "handler" }
  | { kind: "bridge" }
  | { kind: "surface" }
  | { kind: "file"; id: (typeof FILES)[number]["id"] };

function issues(): string[] {
  const found: string[] = [];
  const ids = modesDoc.modes.map((mode) => mode.id);
  for (const id of ["beginner", "intermediate", "advanced", "developer"]) {
    if (!ids.includes(id)) found.push(`missing mode ${id}`);
  }
  if (!modesDoc.promptWrapper.includes("{systemPreamble}") || !modesDoc.promptWrapper.includes("{userText}")) {
    found.push("promptWrapper is incomplete");
  }
  if (selectorsDoc.providers.length < 1) found.push("no providers");
  if (selectorsDoc.paste.method !== "clipboard-then-paste-event") found.push("paste method drifted");
  return found;
}

function slotLabel(slots: number): string {
  return slots < 0 ? "unlimited" : String(slots);
}

export function FoundationShell() {
  const problems = useMemo(() => issues(), []);
  const [modeId, setModeId] = useState(modesDoc.activeModeId);
  const [providerId, setProviderId] = useState<string | null>(null);
  const [center, setCenter] = useState<Center>({ kind: "handler" });
  const [filter, setFilter] = useState("");
  const [mobile, setMobile] = useState<"work" | "detail">("work");

  const mode: Mode = modesDoc.modes.find((item) => item.id === modeId) ?? modesDoc.modes[0];
  const provider: Provider | undefined = selectorsDoc.providers.find((item) => item.id === providerId);
  const file = center.kind === "file" ? FILES.find((item) => item.id === center.id) : undefined;
  const lines = (file?.body ?? "").replace(/\n$/, "").split("\n");
  const visible = filter.trim()
    ? lines.map((line, index) => ({ line, index })).filter((entry) => entry.line.toLowerCase().includes(filter.toLowerCase()))
    : lines.map((line, index) => ({ line, index }));

  return (
    <main className="flex h-dvh min-h-0 flex-col bg-bg0 text-fg">
      <header className="flex h-11 shrink-0 items-center gap-3 border-b border-line bg-bg1 px-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-subtle" />
          <span className="size-2.5 rounded-full bg-subtle" />
          <span className="size-2.5 rounded-full bg-subtle" />
        </div>
        <p className="truncate text-sm">
          <span className="text-muted">/dev/null</span> <span className="font-medium text-cyan">Symphony</span>
        </p>
        <p className="ml-auto hidden text-xs text-subtle sm:block">Handler</p>
      </header>

      {problems.length > 0 ? (
        <div className="border-b border-line bg-bg1 px-4 py-2 text-sm text-danger">
          Config check failed. {problems.join(" · ")}
        </div>
      ) : null}

      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line bg-bg1 px-3 py-2">
        {modesDoc.modes.map((item) => {
          const selected = item.id === mode.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setModeId(item.id);
                setProviderId(null);
                if (center.kind !== "handler") setMobile("detail");
              }}
              className={
                "shell-fade min-h-11 rounded-pill border px-3 text-sm font-medium transition-colors duration-150 " +
                (selected
                  ? "border-cyan bg-bg3 text-cyan"
                  : "border-transparent text-muted hover:border-line hover:bg-bg2 hover:text-fg")
              }
            >
              {item.name}
            </button>
          );
        })}
        <p className="ml-auto text-xs text-muted">
          AI panels {slotLabel(mode.ui.aiPanelSlots)}
        </p>
      </div>

      <div className="flex shrink-0 gap-2 border-b border-line bg-bg0 px-3 py-2 lg:hidden">
        <button
          type="button"
          className={
            "min-h-11 flex-1 rounded-sm border text-sm " +
            (mobile === "work" ? "border-cyan text-cyan" : "border-line text-muted")
          }
          onClick={() => setMobile("work")}
        >
          Surface
        </button>
        <button
          type="button"
          className={
            "min-h-11 flex-1 rounded-sm border text-sm " +
            (mobile === "detail" ? "border-cyan text-cyan" : "border-line text-muted")
          }
          onClick={() => setMobile("detail")}
        >
          Detail
        </button>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)_320px]">
        <nav
          className="shell-scroll hidden min-h-0 overflow-auto border-line bg-bg1 lg:block lg:border-r"
          aria-label="Boot tree"
        >
          <TreeButton active={center.kind === "handler"} onClick={() => setCenter({ kind: "handler" })}>
            Handler
          </TreeButton>
          <TreeButton active={center.kind === "bridge"} onClick={() => setCenter({ kind: "bridge" })}>
            DomBridge
          </TreeButton>
          <TreeButton active={center.kind === "surface"} onClick={() => setCenter({ kind: "surface" })}>
            Surface
          </TreeButton>
          <p className="px-3 pt-3 pb-1 text-xs text-subtle">Modes</p>
          {modesDoc.modes.map((item) => (
            <TreeButton
              key={item.id}
              active={item.id === mode.id && providerId === null}
              onClick={() => {
                setModeId(item.id);
                setProviderId(null);
                if (center.kind !== "handler") setMobile("detail");
              }}
            >
              {item.name}
            </TreeButton>
          ))}
          <p className="px-3 pt-3 pb-1 text-xs text-subtle">Providers</p>
          {selectorsDoc.providers.map((item) => (
            <TreeButton
              key={item.id}
              active={item.id === providerId}
              onClick={() => {
                setProviderId(item.id);
                setMobile("detail");
              }}
            >
              {item.displayName}
            </TreeButton>
          ))}
          <p className="px-3 pt-3 pb-1 text-xs text-subtle">Core</p>
          {FILES.map((item) => (
            <TreeButton
              key={item.id}
              active={center.kind === "file" && center.id === item.id}
              onClick={() => {
                setCenter({ kind: "file", id: item.id });
                setFilter("");
                setMobile("work");
              }}
            >
              <span className="flex items-center gap-2">
                {item.name.endsWith(".json") ? (
                  <Braces className="size-3.5 shrink-0 text-subtle" aria-hidden="true" />
                ) : (
                  <FileCode2 className="size-3.5 shrink-0 text-subtle" aria-hidden="true" />
                )}
                <span className="truncate">{item.name.split("/").pop()}</span>
              </span>
            </TreeButton>
          ))}
        </nav>

        <section
          className={
            "shell-scroll flex min-h-0 min-w-0 flex-1 flex-col overflow-auto bg-bg0 lg:border-r lg:border-line " +
            (mobile === "work" ? "flex" : "hidden lg:flex")
          }
        >
          {center.kind === "handler" ? (
            <>
              <WorkSelect
                value="handler"
                onChange={(value) => {
                  if (value === "surface") setCenter({ kind: "surface" });
                  else if (value === "bridge") setCenter({ kind: "bridge" });
                  else if (value !== "handler") {
                    setCenter({ kind: "file", id: value as (typeof FILES)[number]["id"] });
                    setFilter("");
                  }
                }}
              />
              <HandlerDock mode={mode} />
            </>
          ) : center.kind === "bridge" ? (
            <>
              <WorkSelect
                value="bridge"
                onChange={(value) => {
                  if (value === "surface") setCenter({ kind: "surface" });
                  else if (value === "handler") setCenter({ kind: "handler" });
                  else if (value !== "bridge") {
                    setCenter({ kind: "file", id: value as (typeof FILES)[number]["id"] });
                    setFilter("");
                  }
                }}
              />
              <BridgeLab />
            </>
          ) : file ? (
            <>
              <div className="flex flex-col gap-2 border-b border-line px-3 py-2 sm:flex-row sm:items-center">
                <WorkSelect
                  value={center.kind === "file" ? center.id : center.kind}
                  onChange={(value) => {
                    if (value === "surface") setCenter({ kind: "surface" });
                    else if (value === "bridge") setCenter({ kind: "bridge" });
                    else if (value === "handler") setCenter({ kind: "handler" });
                    else {
                      setCenter({ kind: "file", id: value as (typeof FILES)[number]["id"] });
                      setFilter("");
                    }
                  }}
                />
                <p className="truncate font-mono text-xs text-muted">{file.name}</p>
                <label className="min-w-0 sm:ml-auto sm:w-64">
                  <span className="sr-only">Filter lines</span>
                  <input
                    value={filter}
                    onChange={(event) => setFilter(event.target.value)}
                    placeholder="Filter lines"
                    className="h-11 w-full rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
                  />
                </label>
              </div>
              <div className="shell-scroll min-h-0 flex-1 overflow-auto">
                <pre className="m-0 p-0 font-mono text-xs leading-5">
                  {visible.map((entry) => (
                    <div key={entry.index} className="flex hover:bg-bg1">
                      <span className="w-12 shrink-0 pr-3 text-right text-subtle select-none">
                        {entry.index + 1}
                      </span>
                      <code className="pr-4 whitespace-pre text-fg">{entry.line || " "}</code>
                    </div>
                  ))}
                </pre>
              </div>
            </>
          ) : (
            <div className="shell-scroll min-h-0 flex-1 overflow-auto p-4">
              <WorkSelect
                value="surface"
                onChange={(value) => {
                  if (value === "handler") setCenter({ kind: "handler" });
                  else if (value === "bridge") setCenter({ kind: "bridge" });
                  else if (value !== "surface") {
                    setCenter({ kind: "file", id: value as (typeof FILES)[number]["id"] });
                    setFilter("");
                  }
                }}
              />
              <p className="text-xs text-subtle">Palette</p>
              <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {SWATCHES.map((swatch) => (
                  <li key={swatch.name} className="flex items-center gap-2 rounded-sm border border-line bg-bg1 px-2 py-2">
                    <span className={`size-3.5 border border-line-strong ${swatch.className}`} />
                    <span className="font-mono text-xs text-muted">{swatch.name}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-subtle">Controls</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex min-h-11 items-center rounded-pill border border-cyan bg-bg3 px-4 text-sm font-medium text-cyan">
                  Run
                </span>
                <span className="inline-flex min-h-11 items-center rounded-sm border border-line bg-bg2 px-3 text-sm text-fg">
                  Build
                </span>
                <span className="inline-flex min-h-11 items-center rounded-sm border border-transparent px-3 text-sm text-muted">
                  Ghost
                </span>
              </div>
              <label className="mt-4 block max-w-md">
                <span className="text-xs text-subtle">Prompt</span>
                <input
                  readOnly
                  value="Explain the active mode, then the patch."
                  className="mt-1 h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
                />
              </label>
              <div className="mt-4 max-w-md rounded-sm border border-line bg-bg1 p-3">
                <div className="mb-2 h-1.5 overflow-hidden rounded-pill bg-bg3">
                  <div className="h-full w-1/3 bg-cyan" />
                </div>
                <p className="font-mono text-xs leading-5 text-muted">
                  QPushButton, QTabBar, QSplitter, QScrollBar, QDockWidget
                </p>
              </div>
              <p className="mt-6 max-w-xl text-sm leading-6 text-muted">
                Cyan is the working accent. Violet stays the second mark. The stylesheet itself is generated in
                ThemeEngine and ships inside the native core.
              </p>
            </div>
          )}
        </section>

        <aside
          className={
            "shell-scroll min-h-0 overflow-auto bg-bg1 p-4 " + (mobile === "detail" ? "block" : "hidden lg:block")
          }
        >
          {provider ? (
            <>
              <label className="mb-3 block lg:hidden">
                <span className="sr-only">Provider</span>
                <select
                  className="h-11 w-full rounded-sm border border-line bg-bg0 px-2 text-sm text-fg"
                  value={provider.id}
                  onChange={(event) => setProviderId(event.target.value || null)}
                >
                  <option value="">Mode brief</option>
                  {selectorsDoc.providers.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.displayName}
                    </option>
                  ))}
                </select>
              </label>
              <h1 className="text-base font-medium">{provider.displayName}</h1>
              <p className="mt-1 text-sm text-muted">{provider.vendor}</p>
              <p className="mt-2 font-mono text-xs leading-5 break-all text-subtle">{provider.startUrl}</p>
              <p className="mt-1 font-mono text-xs text-subtle">profile {provider.profileName}</p>
              <SelectorGroup title="input" selectors={provider.input.selectors} />
              <SelectorGroup title="submit" selectors={provider.submit.selectors} />
              <SelectorGroup title="assistant" selectors={provider.assistantMessages.selectors} />
              <SelectorGroup title="code" selectors={provider.codeBlocks.selectors} />
              <p className="mt-4 text-xs text-subtle">stable {provider.streaming.stableMs} ms</p>
            </>
          ) : (
            <>
              <label className="mb-3 block lg:hidden">
                <span className="sr-only">Provider</span>
                <select
                  className="h-11 w-full rounded-sm border border-line bg-bg0 px-2 text-sm text-fg"
                  value=""
                  onChange={(event) => setProviderId(event.target.value || null)}
                >
                  <option value="">Mode brief</option>
                  {selectorsDoc.providers.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.displayName}
                    </option>
                  ))}
                </select>
              </label>
              <h1 className="text-base font-medium">{mode.name}</h1>
              <p className="mt-1 text-sm text-muted">{mode.subtitle}</p>
              <dl className="mt-4 space-y-1.5">
                <Row k="Project tree" v={mode.ui.projectTree} />
                <Row k="AI panels" v={slotLabel(mode.ui.aiPanelSlots)} />
                {BOOL_KEYS.map((key) => (
                  <Row key={key} k={key} v={mode.ui[key] ? "on" : "off"} />
                ))}
                <Row k="Verbosity" v={mode.ai.verbosity} />
                <Row k="Depth" v={mode.ai.explanationDepth} />
                <Row k="Comments" v={mode.ai.commentDensity} />
                <Row k="Architecture" v={mode.ai.architecturalDepth} />
                <Row k="Output" v={mode.ai.outputShape} />
                <Row k="Temperature" v={mode.tuning.temperature.toFixed(2)} />
                <Row k="Tandem rounds" v={String(mode.tuning.tandemRoundLimit)} />
              </dl>
              <p className="mt-4 text-sm leading-6 text-muted">{mode.ai.systemPreamble}</p>
            </>
          )}
        </aside>
      </div>

      <footer className="flex h-8 shrink-0 items-center gap-3 border-t border-line bg-bg1 px-3 font-mono text-xs text-muted">
        <span>v0.1.0</span>
        <span>{mode.id}</span>
        <span>{selectorsDoc.providers.length} providers</span>
        <span className="ml-auto">{problems.length === 0 ? "config ok" : "config invalid"}</span>
      </footer>
    </main>
  );
}

function WorkSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="block border-b border-line px-3 py-2 lg:hidden">
      <span className="sr-only">Open a core file</span>
      <select
        className="h-11 w-full rounded-sm border border-line bg-bg0 px-2 text-sm text-fg"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="handler">Handler</option>
        <option value="bridge">DomBridge</option>
        <option value="surface">Surface</option>
        {FILES.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function TreeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "flex min-h-11 w-full items-center px-3 text-left text-sm lg:min-h-8 " +
        (active ? "bg-bg3 text-cyan" : "text-fg hover:bg-bg2")
      }
    >
      {children}
    </button>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  const quiet = v === "off" || v === "hidden";
  return (
    <div className="flex items-baseline gap-3 text-sm">
      <dt className="text-subtle">{k}</dt>
      <dd className={"ml-auto font-mono text-xs " + (quiet ? "text-subtle" : "text-cyan")}>{v}</dd>
    </div>
  );
}

function SelectorGroup({ title, selectors }: { title: string; selectors: readonly string[] }) {
  return (
    <div className="mt-4">
      <p className="text-xs text-subtle">{title}</p>
      <ul className="mt-1 space-y-1">
        {selectors.map((selector) => (
          <li key={selector} className="font-mono text-xs leading-5 break-all text-fg">
            {selector}
          </li>
        ))}
      </ul>
    </div>
  );
}
