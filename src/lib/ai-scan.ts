import { composeBench } from "@/lib/orchestrator";

export type MatchConfidence = "EXACT" | "HEURISTIC" | "MISSING";

export type ScanFinding = {
  role: "input" | "submit" | "stop" | "assistant" | "code";
  selector: string;
  score: number;
  label: string;
  confidence: MatchConfidence;
};

export type ScannedProvider = {
  id: string;
  displayName: string;
  vendor: string;
  startUrl: string;
  profileName: string;
  hibernateWhenHidden: true;
  html: string;
  input: { kind: "textarea" | "contenteditable" | "auto"; selectors: string[] };
  submit: { selectors: string[]; fallback: "enter"; modifier: "none" };
  stop: { selectors: string[] };
  assistantMessages: { selectors: string[] };
  codeBlocks: { selectors: string[] };
  ready: { selectors: string[] };
  streaming: { selectors: string[]; stableMs: number };
  findings: ScanFinding[];
};

export type ScanResult = { ok: true; provider: ScannedProvider } | { ok: false; error: string };

const STORE_KEY = "symphony.custom-ais";

export const NORTHWIND_HTML = `<!DOCTYPE html>
<html>
<body>
<main id="northwind-chat">
  <ol id="northwind-log">
    <li data-speaker="assistant"><div class="nw-answer"><pre><code class="language-cpp">int ready(){return 1;}</code></pre></div></li>
  </ol>
  <form id="northwind-composer">
    <textarea id="nw-box" placeholder="Ask Northwind"></textarea>
    <button type="submit" data-action="nw-send" aria-label="Send to Northwind">Send</button>
    <button type="button" data-action="nw-stop" aria-label="Stop Northwind" hidden>Stop</button>
  </form>
</main>
</body>
</html>`;

export const LEDGER_HTML = `<!DOCTYPE html>
<html>
<body>
<section class="ledger-app">
  <div class="ledger-thread">
    <article data-role="assistant" class="ledger-turn"><div class="ledger-body"><pre><code class="language-cpp">int ledger(){return 0;}</code></pre></div></article>
  </div>
  <div class="ledger-compose">
    <div class="ledger-input" contenteditable="true" role="textbox" aria-label="Message Ledger"></div>
    <button type="button" aria-label="Send message">Send</button>
    <button type="button" aria-label="Stop response" hidden>Stop</button>
  </div>
</section>
</body>
</html>`;

export function slugId(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "custom-ai";
}

function escapeAttr(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function hintText(el: Element): string {
  return [el.id, el.getAttribute("name"), el.getAttribute("placeholder"), el.getAttribute("aria-label"), el.getAttribute("class"), el.textContent]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function inputScore(el: Element): number {
  const tag = el.tagName.toLowerCase();
  let score = 0;
  if (tag === "textarea") score = 80;
  else if (el.getAttribute("contenteditable") === "true" || el.getAttribute("contenteditable") === "") score = 70;
  else if (tag === "input") {
    const type = (el.getAttribute("type") || "text").toLowerCase();
    if (type === "text" || type === "search") score = 40;
  }
  if (!score) return 0;
  if (/(prompt|message|composer|ask|chat)/.test(hintText(el))) score += 25;
  if (el.getAttribute("role") === "textbox") score += 15;
  return score;
}

function buttonText(el: Element): string {
  return [el.getAttribute("aria-label"), el.getAttribute("title"), el.getAttribute("data-testid"), el.getAttribute("data-action"), el.textContent]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function isButton(el: Element): boolean {
  const tag = el.tagName.toLowerCase();
  return tag === "button" || el.getAttribute("role") === "button";
}

function submitScore(el: Element): number {
  if (!isButton(el)) return 0;
  const text = buttonText(el);
  if (text.includes("stop")) return 0;
  if (/(send|submit)/.test(text)) return 70;
  if ((el.getAttribute("type") || "").toLowerCase() === "submit") return 35;
  return 0;
}

function stopScore(el: Element): number {
  if (!isButton(el)) return 0;
  return buttonText(el).includes("stop") ? 70 : 0;
}

function assistantScore(el: Element): number {
  const role = (el.getAttribute("data-message-author-role") || "").toLowerCase();
  const speaker = (el.getAttribute("data-speaker") || el.getAttribute("data-role") || "").toLowerCase();
  if (role === "assistant") return 90;
  if (speaker === "assistant") return 85;
  const blob = `${el.getAttribute("class") || ""} ${el.getAttribute("data-testid") || ""}`.toLowerCase();
  if (/(assistant|model-response|agent-turn)/.test(blob)) return 60;
  return 0;
}

function uniqueSelector(el: Element, root: ParentNode, selector: string): boolean {
  try {
    return root.querySelectorAll(selector).length === 1;
  } catch {
    return false;
  }
}

function selectorFor(el: Element, root: ParentNode, allowShared: boolean): string {
  const tag = el.tagName.toLowerCase();
  if (/^[A-Za-z][\w:-]*$/.test(el.id) && uniqueSelector(el, root, `#${el.id}`)) return `${tag}#${el.id}`;
  const names = ["data-testid", "data-action", "data-speaker", "data-role", "data-message-author-role", "aria-label", "name", "placeholder"];
  for (const name of names) {
    const value = el.getAttribute(name);
    if (!value || value.length > 80) continue;
    const selector = `${tag}[${name}='${escapeAttr(value)}']`;
    if (allowShared || uniqueSelector(el, root, selector)) return selector;
  }
  const classes = (el.getAttribute("class") || "").split(/\s+/).filter((item) => /^[A-Za-z][\w-]*$/.test(item));
  for (const name of classes) {
    const selector = `${tag}.${name}`;
    if (allowShared || uniqueSelector(el, root, selector)) return selector;
  }
  if (el.getAttribute("contenteditable") != null) return `${tag}[contenteditable='true']`;
  return tag;
}

function best(elements: Element[], score: (el: Element) => number): { el: Element; score: number } | null {
  let winner: { el: Element; score: number } | null = null;
  for (const el of elements) {
    const value = score(el);
    if (value <= 0) continue;
    if (!winner || value >= winner.score) winner = { el, score: value };
  }
  return winner;
}

export function matchConfidence(selector: string, score = 1): MatchConfidence {
  if (!selector.trim() || score <= 0) return "MISSING";
  if (selector.includes("#")) return "EXACT";
  return "HEURISTIC";
}

function labelOf(el: Element): string {
  const text = (el.getAttribute("aria-label") || el.getAttribute("placeholder") || el.textContent || el.tagName).trim();
  return text.replace(/\s+/g, " ").slice(0, 48);
}

function finding(role: ScanFinding["role"], selector: string, score: number, label: string): ScanFinding {
  return { role, selector, score, label, confidence: matchConfidence(selector, score) };
}

export function scanDocument(doc: Document, displayName: string, html: string): ScanResult {
  const name = displayName.trim();
  if (!name) return { ok: false, error: "Name the AI first." };
  const root = doc.body ?? doc.documentElement;
  if (!root) return { ok: false, error: "That page has no body." };
  const elements = [...root.querySelectorAll("*")];
  const input = best(elements, inputScore);
  const submit = best(elements, submitScore);
  const stop = best(elements, stopScore);
  const assistant = best(elements, assistantScore);
  if (!input) return { ok: false, error: "No composer on this page." };
  if (!submit) return { ok: false, error: "No send control on this page." };
  if (!assistant) return { ok: false, error: "No assistant transcript on this page." };

  const inputSelector = selectorFor(input.el, root, false);
  const submitSelector = selectorFor(submit.el, root, false);
  const stopSelector = stop ? selectorFor(stop.el, root, false) : "";
  const assistantSelector = selectorFor(assistant.el, root, true);
  const codeSelector = `${assistantSelector} pre code`;
  const tag = input.el.tagName.toLowerCase();
  const editable = input.el.getAttribute("contenteditable") != null;
  const kind = tag === "textarea" ? "textarea" : editable ? "contenteditable" : "auto";
  const id = slugId(name);
  const findings: ScanFinding[] = [
    finding("input", inputSelector, input.score, labelOf(input.el)),
    finding("submit", submitSelector, submit.score, labelOf(submit.el)),
    stop && stopSelector
      ? finding("stop", stopSelector, stop.score, labelOf(stop.el))
      : finding("stop", "", 0, "stop"),
    finding("assistant", assistantSelector, assistant.score, labelOf(assistant.el)),
    finding("code", codeSelector, assistant.score, "pre code"),
  ];

  return {
    ok: true,
    provider: {
      id,
      displayName: name,
      vendor: "Scanned",
      startUrl: `symphony://scanned/${id}`,
      profileName: `symphony-${id}`,
      hibernateWhenHidden: true,
      html,
      input: { kind, selectors: [inputSelector] },
      submit: { selectors: [submitSelector], fallback: "enter", modifier: "none" },
      stop: { selectors: stopSelector ? [stopSelector] : [] },
      assistantMessages: { selectors: [assistantSelector] },
      codeBlocks: { selectors: [codeSelector, "pre code"] },
      ready: { selectors: [inputSelector] },
      streaming: { selectors: stopSelector ? [stopSelector] : [], stableMs: 200 },
      findings,
    },
  };
}

export function scanHtml(html: string, displayName: string): ScanResult {
  const trimmed = html.trim();
  if (!trimmed) return { ok: false, error: "Paste the page or pick a capture." };
  const doc = new DOMParser().parseFromString(trimmed, "text/html");
  return scanDocument(doc, displayName, trimmed);
}

export function answerPrompt(prompt: string): { prose: string; code: string; language: string } {
  const roleMatch = /Role:\s*(proposer|critic|referee)/i.exec(prompt);
  const role = roleMatch?.[1]?.toLowerCase() ?? "referee";
  const round = Number(/Round\s+(\d+)/i.exec(prompt)?.[1] ?? 1);
  const task = /Task:\n([\s\S]*?)\n\nPinned context:/.exec(prompt)?.[1]?.trim() || /Task:\n([\s\S]*?)\n\nDebate so far:/.exec(prompt)?.[1]?.trim() || prompt;
  const overrideRaw = /Operator override \(apply exactly, or none\):\n([^\n]*)/.exec(prompt)?.[1] ?? "";
  const override = overrideRaw.trim() === "(none)" ? "" : overrideRaw.trim();
  const priorBlocks = [...prompt.matchAll(/```(?:cpp|c\+\+)?\n([\s\S]*?)```/gi)];
  const prior = priorBlocks.length ? priorBlocks[priorBlocks.length - 1][1] : "";
  const pulse = /Neural pulse:\n([^\n]*)/.exec(prompt)?.[1] ?? "";
  return composeBench(role, round, task, override, prior, pulse);
}

function validStored(value: unknown): value is ScannedProvider {
  if (!value || typeof value !== "object") return false;
  const item = value as ScannedProvider;
  return Boolean(item.id && item.displayName && item.html && item.input?.selectors?.length && item.assistantMessages?.selectors?.length);
}

export function loadCustomAis(): ScannedProvider[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || "[]") as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(validStored);
  } catch {
    return [];
  }
}

export function saveCustomAis(list: ScannedProvider[]) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(list));
  } catch {
    /* the seat list still lives for this session */
  }
}
