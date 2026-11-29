import { useRef, useState } from "react";
import selectorsDoc from "../../symphony/resources/config/ai_selectors.json";
import bridgeSource from "../../symphony/resources/bridge/dom_bridge.js?raw";

type Provider = (typeof selectorsDoc.providers)[number];
type BridgeMessage = {
  type: string;
  kind?: string;
  landed?: boolean;
  how?: string;
  reason?: string;
  text?: string;
  code?: string;
  language?: string;
  codeSource?: string;
};

type BridgeApi = {
  arm: (prompt: string, emit: (message: BridgeMessage) => void) => void;
  cancel: () => void;
};

type BridgeWindow = Window & {
  SymphonyDomBridge?: { create: (config: unknown) => BridgeApi };
  Function: typeof Function;
  HTMLTextAreaElement: typeof HTMLTextAreaElement;
  HTMLInputElement: typeof HTMLInputElement;
  Element: typeof Element;
};

function splitSelector(selector: string): string[] {
  const parts: string[] = [];
  let current = "";
  let depth = 0;
  for (let i = 0; i < selector.length; i += 1) {
    const char = selector[i];
    if (char === "[") depth += 1;
    if (char === "]") depth = Math.max(0, depth - 1);
    if (depth === 0 && (char === ">" || char === " " || char === "+")) {
      if (current.trim()) parts.push(current.trim());
      current = "";
      continue;
    }
    current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts.length ? parts : ["div"];
}

function decorate(el: HTMLElement, simple: string) {
  const id = simple.match(/#([\w-]+)/);
  if (id) el.id = id[1];
  for (const match of simple.matchAll(/\.((?:\\.|[\w-])+)/g)) el.classList.add(match[1].replace(/\\/g, ""));
  for (const match of simple.matchAll(/\[([^[\]]+)\]/g)) {
    const body = match[1];
    const parsed = body.match(/^([^\s~|^$*=]+)(?:(\*=|\^=|\$=|~=|\|=|=)(['"]?)([\s\S]*?)\3)?$/);
    if (!parsed) continue;
    const name = parsed[1];
    if (!parsed[2]) {
      el.setAttribute(name, "");
      continue;
    }
    el.setAttribute(name, parsed[4] ?? "");
  }
}

function mount(selector: string, parent: HTMLElement, owner: Document): HTMLElement {
  let node = parent;
  let last = parent;
  for (const part of splitSelector(selector)) {
    const tag = part.match(/^[a-zA-Z][\w-]*/)?.[0] ?? "div";
    const el = owner.createElement(tag);
    decorate(el, part);
    node.appendChild(el);
    node = el;
    last = el;
  }
  return last;
}

function providerConfig(provider: Provider) {
  return {
    id: provider.id,
    input: provider.input,
    submit: provider.submit,
    stop: provider.stop,
    assistantMessages: provider.assistantMessages,
    codeBlocks: provider.codeBlocks,
    ready: provider.ready,
    streaming: provider.streaming,
    paste: selectorsDoc.paste,
    observer: selectorsDoc.observer,
    codeFence: selectorsDoc.codeFence,
  };
}

export function BridgeLab() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [providerId, setProviderId] = useState(selectorsDoc.providers[0].id);
  const [prompt, setPrompt] = useState("Write a C++ main that returns 0.");
  const [log, setLog] = useState<string[]>(["Idle. Arm a provider to paste into its composer."]);
  const [code, setCode] = useState("");
  const provider = selectorsDoc.providers.find((item) => item.id === providerId) ?? selectorsDoc.providers[0];

  function push(line: string) {
    setLog((current) => [...current.slice(-12), line]);
  }

  function arm() {
    const frame = frameRef.current;
    const doc = frame?.contentDocument;
    const win = frame?.contentWindow as BridgeWindow | null;
    if (!doc?.body || !win) {
      push("Page frame is not ready.");
      return;
    }
    doc.body.replaceChildren();
    const composer = mount(provider.input.selectors[0], doc.body, doc);
    if (composer instanceof win.HTMLTextAreaElement || composer instanceof win.HTMLInputElement) {
      composer.style.cssText = "width:100%;height:72px;background:#0c0e14;color:#e7e9ef;border:1px solid #232836";
    } else {
      composer.setAttribute("contenteditable", "true");
      composer.style.cssText = "min-height:72px;padding:8px;background:#0c0e14;color:#e7e9ef;border:1px solid #232836";
    }
    const send = mount(provider.submit.selectors[0], doc.body, doc);
    send.textContent = "Send";
    const stop = mount(provider.streaming.selectors[0], doc.body, doc);
    stop.textContent = "Stop";
    stop.style.display = "none";

    win.Function(`${bridgeSource}\nreturn window.SymphonyDomBridge;`)();
    const bridge = win.SymphonyDomBridge?.create(providerConfig(provider));
    if (!bridge) {
      push("SymphonyDomBridge did not install.");
      return;
    }
    setCode("");
    setLog([`Arming ${provider.displayName}`]);
    const assistantSelector = provider.assistantMessages.selectors[0];
    const previous = (doc as Document & { symphonyArm?: EventListener }).symphonyArm;
    if (previous) doc.removeEventListener("click", previous, true);
    const onSend: EventListener = (event) => {
      const target = event.target;
      if (!(target instanceof win.Element) || !target.closest(provider.submit.selectors[0])) return;
      stop.style.display = "inline-block";
      const assistant = mount(assistantSelector, doc.body, doc);
      const pre = doc.createElement("pre");
      const codeNode = doc.createElement("code");
      codeNode.className = "language-cpp";
      pre.appendChild(codeNode);
      assistant.appendChild(pre);
      const full = "int main() {\n  return 0;\n}\n";
      let count = 0;
      const step = () => {
        count += 8;
        codeNode.textContent = full.slice(0, count);
        if (count < full.length) win.setTimeout(step, 90);
        else stop.style.display = "none";
      };
      win.setTimeout(step, 60);
    };
    (doc as Document & { symphonyArm?: EventListener }).symphonyArm = onSend;
    doc.addEventListener("click", onSend, true);
    bridge.arm(prompt, (message) => {
      if (message.type === "pasted") push(`Pasted ${message.kind ?? "composer"} · landed ${String(message.landed)}`);
      else if (message.type === "submitted") push(`Submitted via ${message.how}`);
      else if (message.type === "mutation") {
        setLog((current) =>
          current[current.length - 1] === "MutationObserver recorded a change"
            ? current
            : [...current.slice(-12), "MutationObserver recorded a change"],
        );
      } else if (message.type === "streaming") {
        setLog((current) =>
          current[current.length - 1] === "Streaming" ? current : [...current.slice(-12), "Streaming"],
        );
      } else if (message.type === "complete") {
        push(`Stable · ${message.codeSource ?? "text"} · ${message.language || "no language"}`);
        setCode(message.code || message.text || "");
      } else if (message.type === "failed") push(`Failed: ${message.reason ?? "unknown"}`);
      else push(message.type);
    });
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Provider</span>
          <select
            value={provider.id}
            onChange={(event) => setProviderId(event.target.value)}
            className="h-11 w-full rounded-sm border border-line bg-bg0 px-2 text-sm text-fg"
          >
            {selectorsDoc.providers.map((item) => (
              <option key={item.id} value={item.id}>
                {item.displayName}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={arm}
          className="min-h-11 rounded-pill border border-cyan bg-bg3 px-4 text-sm font-medium text-cyan"
        >
          Arm
        </button>
      </div>
      <label className="block border-b border-line px-3 py-2">
        <span className="text-xs text-subtle">Prompt</span>
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          className="mt-1 h-16 w-full resize-none rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs text-fg outline-none focus:border-cyan"
        />
      </label>
      <iframe
        ref={frameRef}
        title="Provider page"
        srcDoc="<!doctype html><html><body style='margin:0;background:#07080c;color:#e7e9ef;font:12px/1.4 ui-monospace,monospace'></body></html>"
        className="h-36 w-full border-b border-line bg-bg0"
      />
      <div className="shell-scroll min-h-0 flex-1 overflow-auto px-3 py-2 font-mono text-xs leading-5 text-muted">
        {log.map((line, index) => (
          <p key={`${index}-${line}`}>{line}</p>
        ))}
        {code ? <pre className="mt-3 whitespace-pre-wrap text-fg">{code}</pre> : null}
      </div>
    </div>
  );
}
