import { useEffect, useRef, useState } from "react";
import { AppWindow, Brain, Monitor, Play, TabletSmartphone, Terminal } from "lucide-react";
import { GUESTS, bootLines, invokeGuest, runGuest, type GuestId, type GuestReport } from "@/lib/guest-run";

const ICONS = {
  linux: Terminal,
  harbor: AppWindow,
  deck: TabletSmartphone,
  "cass-os": Brain,
} as const;

export function SimWindow({
  source,
  fileName,
  trial = false,
  runKey = 0,
  onVerdict,
}: {
  source: string;
  fileName: string;
  trial?: boolean;
  runKey?: number;
  onVerdict?: (verdict: GuestReport["verdict"]) => void;
}) {
  const [environment, setEnvironment] = useState<GuestId>("linux");
  const [report, setReport] = useState<GuestReport | null>(null);
  const [booting, setBooting] = useState(true);
  const [command, setCommand] = useState("");
  const [extra, setExtra] = useState<string[]>([]);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    let live = true;
    setBooting(true);
    setExtra([]);
    const timer = window.setTimeout(() => {
      if (!live) return;
      setReport(runGuest(environment, fileName, source));
      setBooting(false);
    }, 420);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [environment, fileName, source, runId, runKey]);

  useEffect(() => {
    if (!booting && report) onVerdict?.(report.verdict);
  }, [booting, report, onVerdict]);

  const lines = booting || !report ? bootLines(environment, fileName) : [...report.lines, ...extra];
  const verdict = booting || !report ? "booting" : report.verdict;
  const prompt =
    environment === "harbor" ? "harbor$" : environment === "deck" ? "deck$" : environment === "cass-os" ? "cass$" : "null$";

  return (
    <div data-sim-env={environment} data-sim-status={verdict} data-sim-trial={trial ? "1" : "0"} className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center gap-1 border-b border-line px-2 py-1">
        <Monitor className="ml-1 size-4 shrink-0 text-cyan" aria-hidden="true" />
        <p className="min-w-0 flex-1 truncate px-2 text-xs text-muted">{fileName}</p>
        <div className="flex shrink-0 gap-1" role="group" aria-label="Simulated environment">
          {GUESTS.map((guest) => {
            const Icon = ICONS[guest.id];
            const selected = guest.id === environment;
            return (
              <button
                key={guest.id}
                type="button"
                aria-pressed={selected}
                aria-label={guest.name}
                title={guest.description}
                data-sim-pick={guest.id}
                onClick={() => setEnvironment(guest.id)}
                className={
                  "group relative inline-flex size-11 shrink-0 items-center justify-center rounded-sm lg:size-8 " +
                  (selected ? "bg-bg3 text-cyan" : "text-muted")
                }
              >
                <Icon className="size-4" aria-hidden="true" />
                <span className="pointer-events-none absolute top-full right-0 z-30 mt-1 hidden rounded-sm border border-line bg-bg3 px-2 py-1 text-xs whitespace-nowrap text-fg group-hover:block group-focus-visible:block">
                  {guest.description}
                </span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-label="Run in guest"
          title="Run the open buffer in this guest"
          onClick={() => setRunId((value) => value + 1)}
          className="group relative inline-flex size-11 shrink-0 items-center justify-center rounded-sm text-cyan lg:size-8"
        >
          <Play className="size-4" aria-hidden="true" />
          <span className="pointer-events-none absolute top-full right-0 z-30 mt-1 hidden rounded-sm border border-line bg-bg3 px-2 py-1 text-xs whitespace-nowrap text-fg group-hover:block group-focus-visible:block">
            Run the open buffer in this guest
          </span>
        </button>
      </div>
      {trial ? <p className="border-b border-line px-3 py-1 font-mono text-xs text-cyan">Trial. Not written to the editor.</p> : null}
      <GuestChrome environment={environment} lines={lines} />
      <div className="sr-only">
        {(report?.cases ?? []).map((item) => (
          <span key={item.call} data-sim-case={item.pass ? "pass" : "fail"}>
            {item.call}
          </span>
        ))}
      </div>
      <form
        className="flex h-11 shrink-0 items-center gap-2 border-t border-line px-3"
        onSubmit={(event) => {
          event.preventDefault();
          const reply = invokeGuest(source, command);
          setExtra((current) => [...current, `${prompt} ${command}`, reply]);
          setCommand("");
        }}
      >
        <span className="font-mono text-xs text-ok">{prompt}</span>
        <input
          data-sim-command
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          placeholder="clamp_value 15 0 10"
          className="h-11 w-full bg-transparent font-mono text-xs text-fg outline-none"
        />
      </form>
    </div>
  );
}

function GuestChrome({ environment, lines }: { environment: GuestId; lines: string[] }) {
  const logRef = useRef<HTMLPreElement>(null);
  useEffect(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines]);
  const transcript = (
    <pre ref={logRef} data-sim-log className="shell-scroll m-0 min-h-0 flex-1 overflow-auto px-3 py-2 font-mono text-xs leading-5 text-ok">
      {lines.map((line, index) => (
        <div key={`${index}-${line}`} className={line.startsWith("fail ") ? "text-danger" : line.startsWith("pass ") ? "text-ok" : "text-fg"}>
          {line}
        </div>
      ))}
    </pre>
  );

  if (environment === "harbor") {
    return (
      <div className="flex min-h-0 flex-1 bg-bg2 p-3">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col border border-line bg-bg0">
          <div className="flex h-8 shrink-0 items-center gap-2 border-b border-line bg-bg3 px-3">
            <span className="size-2.5 rounded-full bg-danger" />
            <span className="size-2.5 rounded-full bg-warn" />
            <span className="size-2.5 rounded-full bg-ok" />
            <span className="truncate text-xs text-muted">program — Harbor</span>
          </div>
          {transcript}
        </div>
      </div>
    );
  }

  if (environment === "deck") {
    return (
      <div className="flex min-h-0 flex-1 items-stretch justify-center bg-bg1 p-3">
        <div className="flex h-full w-full max-w-sm flex-col border border-line bg-bg0">
          <div className="flex h-8 shrink-0 items-center justify-between border-b border-line px-3 text-xs text-muted">
            <span>Deck</span>
            <span className="text-ok">100%</span>
          </div>
          {transcript}
        </div>
      </div>
    );
  }

  return <div className="flex min-h-0 flex-1 flex-col bg-bg0">{transcript}</div>;
}
