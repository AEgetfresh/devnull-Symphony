import bridgeSource from "../../symphony/resources/bridge/dom_bridge.js?raw";
import { answerPrompt, type ScannedProvider } from "@/lib/ai-scan";
import { BenchTransport, type Orchestrator, type PanelTransport } from "@/lib/orchestrator";

export type DriveResult = { text: string; code: string; language: string };

type BridgeMessage = {
  type: string;
  reason?: string;
  text?: string;
  code?: string;
  language?: string;
};

type BridgeApi = { arm: (prompt: string, emit: (message: BridgeMessage) => void) => void; cancel: () => void };

type BridgeWindow = Window & { SymphonyDomBridge?: { create: (config: unknown) => BridgeApi }; Function: typeof Function };

let driveToken = 0;

export function cancelScannedDrive() {
  driveToken += 1;
}

function decorate(el: HTMLElement, selector: string) {
  const classes = selector.match(/\.([\w-]+)/g) ?? [];
  for (const token of classes) el.classList.add(token.slice(1));
  for (const match of selector.matchAll(/\[([^\]=]+)='([^']*)'\]/g)) el.setAttribute(match[1], match[2]);
}

function replyHost(doc: Document, selector: string): HTMLElement {
  if (selector.includes("#")) {
    const found = showable(doc.querySelector(selector));
    if (found) return found;
  }
  const tag = selector.match(/^[a-zA-Z][\w-]*/)?.[0] ?? "div";
  const el = doc.createElement(tag);
  decorate(el, selector);
  const existing = doc.querySelector(selector);
  const parent = existing?.parentElement ?? doc.body;
  parent.appendChild(el);
  return el;
}

function providerConfig(provider: ScannedProvider) {
  return {
    id: provider.id,
    input: provider.input,
    submit: provider.submit,
    stop: provider.stop,
    assistantMessages: provider.assistantMessages,
    codeBlocks: provider.codeBlocks,
    ready: provider.ready,
    streaming: provider.streaming,
    paste: { method: "clipboard-then-paste-event", settleMs: 40, inputEvent: true, clearBeforePaste: true },
    observer: { subtree: true, childList: true, characterData: true, attributes: false },
    codeFence: { open: "```", preferLanguage: ["cpp", "c++", "cmake", "json", "text"], extract: "last-complete-fence" },
  };
}

function readComposer(node: Element | null): string {
  if (!node) return "";
  if (node.tagName === "TEXTAREA" || node.tagName === "INPUT") return (node as HTMLTextAreaElement).value;
  return node.textContent || "";
}

function showable(node: Element | null): HTMLElement | null {
  if (!node || node.nodeType !== 1) return null;
  return node as HTMLElement;
}

function installPage(doc: Document, win: BridgeWindow, provider: ScannedProvider) {
  const submit = provider.submit.selectors[0];
  const stopSelector = provider.stop.selectors[0];
  const assistant = provider.assistantMessages.selectors[0];
  const composerSelector = provider.input.selectors[0];
  for (const seed of [...doc.querySelectorAll(assistant)]) seed.remove();
  const showStop = (visible: boolean) => {
    const stop = showable(stopSelector ? doc.querySelector(stopSelector) : null);
    if (stop) stop.hidden = !visible;
  };
  const respond = () => {
    const draft = answerPrompt(readComposer(doc.querySelector(composerSelector)));
    showStop(true);
    const host = replyHost(doc, assistant);
    host.replaceChildren();
    const prose = doc.createElement("p");
    const pre = doc.createElement("pre");
    const code = doc.createElement("code");
    code.className = "language-cpp";
    pre.appendChild(code);
    host.appendChild(prose);
    host.appendChild(pre);
    const full = `${draft.prose}\n${draft.code}`;
    let count = 0;
    const step = () => {
      count += 28;
      const slice = full.slice(0, count);
      const split = slice.lastIndexOf("\n");
      const head = split > 0 ? slice.slice(0, split) : slice;
      prose.textContent = head;
      if (count >= draft.prose.length) code.textContent = draft.code.slice(0, Math.max(0, count - draft.prose.length));
      if (count < full.length) win.setTimeout(step, 35);
      else showStop(false);
    };
    win.setTimeout(step, 40);
  };
  doc.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!target || typeof (target as Element).closest !== "function") return;
      if (!(target as Element).closest(submit)) return;
      event.preventDefault();
      respond();
    },
    true,
  );
  doc.addEventListener(
    "keydown",
    (event) => {
      const key = event as KeyboardEvent;
      if (key.key !== "Enter" || key.shiftKey) return;
      const composer = doc.querySelector(composerSelector);
      if (event.target !== composer) return;
      event.preventDefault();
      respond();
    },
    true,
  );
  doc.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
    },
    true,
  );
}

function pageHtml(provider: ScannedProvider, token: number): string {
  const stripped = provider.html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  return `${stripped}\n<!-- ${token} -->`;
}

export function driveScannedProvider(frame: HTMLIFrameElement, provider: ScannedProvider, prompt: string): Promise<DriveResult> {
  const token = ++driveToken;
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      if (token !== driveToken) return;
      reject(new Error("the scanned page did not answer"));
    }, 8000);
    const fail = (reason: string) => {
      window.clearTimeout(timer);
      if (token !== driveToken) return;
      reject(new Error(reason));
    };
    frame.onload = () => {
      if (token !== driveToken) return;
      const doc = frame.contentDocument;
      const win = frame.contentWindow as BridgeWindow | null;
      if (!doc?.body || !win) {
        fail("the scanned page is not ready");
        return;
      }
      installPage(doc, win, provider);
      win.Function(`${bridgeSource}\nreturn window.SymphonyDomBridge;`)();
      const bridge = win.SymphonyDomBridge?.create(providerConfig(provider));
      if (!bridge) {
        fail("the page bridge did not install");
        return;
      }
      bridge.arm(prompt, (message) => {
        if (token !== driveToken) return;
        if (message.type === "complete") {
          window.clearTimeout(timer);
          resolve({ text: message.text || "", code: message.code || "", language: message.language || "cpp" });
        } else if (message.type === "failed") {
          fail(message.reason || "the page bridge failed");
        }
      });
    };
    frame.srcdoc = pageHtml(provider, token);
  });
}

// Built-in seats stay on the bench. A saved scan is pasted into its own page,
// and the page's send control is what produces the reply.
export class ScannedRouter implements PanelTransport {
  private readonly bench: BenchTransport;
  private generation = 0;

  constructor(
    private readonly engine: Orchestrator,
    private readonly lookup: (id: string) => ScannedProvider | undefined,
    private readonly frame: () => HTMLIFrameElement | null,
    private readonly onActive: (id: string | null) => void,
    delayMs = 680,
  ) {
    this.bench = new BenchTransport(engine, delayMs);
  }

  submit(providerId: string, prompt: string) {
    const provider = this.lookup(providerId);
    const node = this.frame();
    if (!provider || !node) {
      this.onActive(null);
      this.bench.submit(providerId);
      return;
    }
    const generation = ++this.generation;
    this.onActive(provider.id);
    driveScannedProvider(node, provider, prompt).then(
      (result) => {
        if (generation !== this.generation) return;
        this.onActive(null);
        if (!result.code.trim()) {
          this.engine.ingestFailure(providerId, "no code block");
          return;
        }
        this.engine.ingestReply(providerId, result.text, result.code, result.language || "cpp");
      },
      (error: unknown) => {
        if (generation !== this.generation) return;
        this.onActive(null);
        const reason = error instanceof Error ? error.message : "the scanned page did not answer";
        this.engine.ingestFailure(providerId, reason);
      },
    );
  }

  cancel() {
    this.generation += 1;
    this.bench.cancel();
    cancelScannedDrive();
    this.onActive(null);
  }
}
