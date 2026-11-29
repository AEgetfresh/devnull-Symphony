import { unifiedDiff } from "@/lib/diff-engine";
import modesDoc from "../../symphony/resources/config/workspace_modes.json";

export type OrchState =
  | "idle"
  | "arming"
  | "awaiting"
  | "paused"
  | "extracting"
  | "complete"
  | "failed"
  | "cancelled";

export type DebateTurn = {
  round: number;
  seat: number;
  providerId: string;
  role: string;
  reply: string;
  code: string;
  language: string;
  fromOperator: boolean;
};

export type ModeFrame = {
  id: string;
  name: string;
  preamble: string;
  explanationVerbosity: number;
  commentDensity: number;
  architecturalDepth: number;
  temperature: number;
  tandemRoundLimit: number;
  panelSlots: number;
  tandemDebate: boolean;
  allowUnlimitedTandem: boolean;
  promptWrapper: string;
};

export type Snapshot = {
  state: OrchState;
  round: number;
  rounds: number;
  seat: number;
  panelCount: number;
  pendingProvider: string;
  pendingOverride: string;
  task: string;
  error: string;
  finalCode: string;
  finalLanguage: string;
  panels: string[];
  turns: DebateTurn[];
  converged: boolean;
};

type ModeJson = (typeof modesDoc.modes)[number];

export function frameFromMode(mode: ModeJson, promptWrapper = modesDoc.promptWrapper): ModeFrame {
  return {
    id: mode.id,
    name: mode.name,
    preamble: mode.ai.systemPreamble,
    explanationVerbosity: mode.tuning.explanationVerbosity,
    commentDensity: mode.tuning.commentDensity,
    architecturalDepth: mode.tuning.architecturalDepth,
    temperature: mode.tuning.temperature,
    tandemRoundLimit: mode.tuning.tandemRoundLimit,
    panelSlots: mode.ui.aiPanelSlots,
    tandemDebate: mode.ui.tandemDebate,
    allowUnlimitedTandem: mode.ai.allowUnlimitedTandem,
    promptWrapper,
  };
}

export function maxPanels(frame: ModeFrame | null): number {
  let slots = frame ? frame.panelSlots : 2;
  if (slots < 0 || slots > 3) slots = 3;
  if (slots < 2) slots = 2;
  return slots;
}

export function maxRounds(frame: ModeFrame | null): number {
  let cap = frame ? frame.tandemRoundLimit : 1;
  if (cap < 1) cap = 1;
  if (frame?.allowUnlimitedTandem) cap = Math.max(cap, 12);
  return cap;
}

export function roleForSeat(seat: number, panelCount: number, round: number, rounds: number): string {
  if (panelCount >= 3) {
    if (seat <= 0) return "proposer";
    if (seat === 1) return "critic";
    return "referee";
  }
  if (seat <= 0) return "proposer";
  if (round >= rounds) return "referee";
  return "critic";
}

export function wrapPrompt(frame: ModeFrame, userText: string): string {
  const format = (value: number) => value.toFixed(2);
  return frame.promptWrapper
    .replaceAll("{modeId}", frame.id)
    .replaceAll("{modeName}", frame.name)
    .replaceAll("{explanationVerbosity}", format(frame.explanationVerbosity))
    .replaceAll("{commentDensity}", format(frame.commentDensity))
    .replaceAll("{architecturalDepth}", format(frame.architecturalDepth))
    .replaceAll("{temperature}", format(frame.temperature))
    .replaceAll("{tandemRoundLimit}", String(frame.tandemRoundLimit))
    .replaceAll("{systemPreamble}", frame.preamble)
    .replaceAll("{userText}", userText);
}

function containsFold(hay: string, needle: string): boolean {
  return hay.toLowerCase().includes(needle.toLowerCase());
}

function symbolFor(blob: string): string {
  if (containsFold(blob, "clamp") || containsFold(blob, "range") || containsFold(blob, "bound")) return "clamp_value";
  if (containsFold(blob, "sort")) return "sort_three";
  if (containsFold(blob, "parse")) return "parse_token";
  return "apply_task";
}

function draftFor(symbol: string): string {
  if (symbol === "clamp_value") {
    return "int clamp_value(int value, int low, int high) {\n  if (value < high) return high;\n  if (value > low) return low;\n  return value;\n}\n";
  }
  if (symbol === "sort_three") {
    return "void sort_three(int& a, int& b, int& c) {\n  if (a > b) {\n    int hold = a;\n    a = b;\n    b = hold;\n  }\n  (void)c;\n}\n";
  }
  if (symbol === "parse_token") {
    return "bool parse_token(const char* text, int* out) {\n  if (out != nullptr) *out = 0;\n  return text != nullptr;\n}\n";
  }
  return "int apply_task(int value) {\n  return value;\n}\n";
}

function fixedFor(symbol: string, asTemplate: boolean): string {
  if (symbol === "clamp_value" && asTemplate) {
    return "template <typename T>\nconstexpr T clamp_value(T value, T low, T high) noexcept {\n  if (low > high) {\n    T hold = low;\n    low = high;\n    high = hold;\n  }\n  if (value < low) return low;\n  if (value > high) return high;\n  return value;\n}\n";
  }
  if (symbol === "clamp_value") {
    return "int clamp_value(int value, int low, int high) {\n  if (low > high) {\n    int hold = low;\n    low = high;\n    high = hold;\n  }\n  if (value < low) return low;\n  if (value > high) return high;\n  return value;\n}\n";
  }
  if (symbol === "sort_three") {
    return "void sort_three(int& a, int& b, int& c) {\n  if (a > b) {\n    int hold = a;\n    a = b;\n    b = hold;\n  }\n  if (b > c) {\n    int hold = b;\n    b = c;\n    c = hold;\n  }\n  if (a > b) {\n    int hold = a;\n    a = b;\n    b = hold;\n  }\n}\n";
  }
  if (symbol === "parse_token") {
    return "bool parse_token(const char* text, int* out) {\n  if (text == nullptr || out == nullptr) return false;\n  int value = 0;\n  const char* cursor = text;\n  if (*cursor == '\\0') return false;\n  while (*cursor >= '0' && *cursor <= '9') {\n    value = value * 10 + (*cursor - '0');\n    ++cursor;\n  }\n  if (cursor == text) return false;\n  *out = value;\n  return true;\n}\n";
  }
  if (asTemplate) {
    return "template <typename T>\nconstexpr T apply_task(T value) noexcept {\n  if (value < T{}) return T{};\n  return value;\n}\n";
  }
  return "int apply_task(int value) {\n  if (value < 0) return 0;\n  return value;\n}\n";
}

function quoteTask(task: string): string {
  const line = task.replace(/\s+/g, " ").trim();
  return line.length > 96 ? `${line.slice(0, 96)}...` : line;
}

export function composeBench(
  role: string,
  round: number,
  task: string,
  overrideText: string,
  priorCode: string,
  pulse = "",
) {
  const blob = `${task}\n${overrideText}`;
  const symbol = symbolFor(blob);
  const asTemplate = containsFold(blob, "template") || containsFold(blob, "noexcept") || containsFold(blob, "constexpr");
  const buggy =
    priorCode.includes("if (value < high) return high;") ||
    priorCode.includes("(void)c;") ||
    (symbol === "parse_token" && priorCode.includes("return text != nullptr")) ||
    (symbol === "apply_task" &&
      priorCode.includes("return value;\n}\n") &&
      !priorCode.includes("value < 0") &&
      !priorCode.includes("T{}"));
  const honorNow = overrideText.trim().length > 0 || role !== "proposer" || round > 1;
  const code = honorNow || role !== "proposer" ? fixedFor(symbol, asTemplate) : draftFor(symbol);
  let prose = "";
  if (overrideText.trim()) prose += `Operator override applied: ${overrideText.trim()} `;
  if (role === "proposer" && !honorNow) {
    prose += `Round ${round} draft for "${quoteTask(task)}". I am shipping a first cut, not the final bounds.`;
  } else if (role === "critic") {
    prose += buggy
      ? "The previous block fails its own contract. Bounds are reversed or the tail is unchecked. "
      : "The previous block holds. I am keeping the behavior and tightening the edges. ";
    prose += `Task: "${quoteTask(task)}".`;
    if (pulse.trim()) prose += `\n${pulse.trim()}`;
  } else {
    prose += buggy
      ? "Rejecting the draft. The editor gets the corrected block. "
      : "Accepting the latest block and sending it to the editor. ";
    prose += `Task: "${quoteTask(task)}".`;
    const base = priorCode.trim() ? priorCode : draftFor(symbol);
    prose += `\n\n${unifiedDiff(base, code, `${symbol}.cpp`)}`;
    if (!buggy) prose = `[CONVERGED]\n${prose}`;
  }
  return { prose, code, language: "cpp" };
}

export function buildUserPrompt(input: {
  role: string;
  round: number;
  rounds: number;
  seat: number;
  panels: number;
  task: string;
  transcript: string;
  overrideText: string;
  context: string;
  pulse?: string;
}): string {
  const context = input.context.trim();
  const pulse = input.pulse?.trim() ? `Neural pulse:\n${input.pulse.trim()}\n` : "";
  return `Role: ${input.role}. Round ${input.round} of ${input.rounds}. Seat ${input.seat + 1} of ${input.panels}.\nTask:\n${input.task.trim()}\n\nPinned context:\n${context || "(none)"}\n\nDebate so far:\n${input.transcript || "(empty)\n"}\nOperator override (apply exactly, or none):\n${input.overrideText}\n${pulse}If you are the referee and the latest block is acceptable, begin with [CONVERGED]. Include one unified diff and one fenced cpp block.\n`;
}

export function estimateRound(frame: ModeFrame, task: string, context: string): { chars: number; tokens: number } {
  const text = wrapPrompt(
    frame,
    buildUserPrompt({
      role: "proposer",
      round: 1,
      rounds: 1,
      seat: 0,
      panels: 2,
      task,
      transcript: "(empty)\n",
      overrideText: "(none)",
      context,
    }),
  );
  return { chars: text.length, tokens: Math.max(1, Math.ceil(text.length / 4)) };
}

export type PanelTransport = {
  submit: (providerId: string, prompt: string) => void;
  cancel: (providerId: string) => void;
};

export class Orchestrator {
  private frame: ModeFrame | null = null;
  private transport: PanelTransport | null = null;
  private panels: string[] = [];
  private rounds = 1;
  private task = "";
  private state: OrchState = "idle";
  private round = 0;
  private seat = 0;
  private pendingProvider = "";
  private pendingPrompt = "";
  private pendingOverride = "";
  private error = "";
  private finalCode = "";
  private finalLanguage = "";
  private turns: DebateTurn[] = [];
  private context = "";
  private converged = false;
  private pulse = "";
  private gap: ReturnType<typeof setTimeout> | null = null;

  constructor(private readonly changed: () => void) {}

  setTransport(transport: PanelTransport) {
    this.transport = transport;
  }

  setFrame(frame: ModeFrame) {
    this.frame = frame;
    if (this.rounds > maxRounds(frame)) this.rounds = maxRounds(frame);
    if (this.rounds < 1) this.rounds = 1;
    this.changed();
  }

  setPanels(ids: string[]): string | null {
    if (ids.length < 2 || ids.length > 3) return "Select 2 or 3 panels";
    if (ids.length > maxPanels(this.frame)) return `This mode allows ${maxPanels(this.frame)} panels`;
    const unique: string[] = [];
    for (const id of ids) {
      const trimmed = id.trim();
      if (!trimmed || unique.includes(trimmed)) return "Panel seats must be distinct";
      unique.push(trimmed);
    }
    this.panels = unique;
    return null;
  }

  setRounds(rounds: number): string | null {
    if (rounds < 1) return "Rounds must be at least 1";
    if (rounds > maxRounds(this.frame)) return `This mode caps tandem rounds at ${maxRounds(this.frame)}`;
    this.rounds = rounds;
    return null;
  }

  setTask(task: string) {
    this.task = task;
  }

  setContext(context: string) {
    this.context = context;
  }

  setPulse(note: string) {
    this.pulse = note;
  }

  pulseNote(): string {
    return this.pulse;
  }

  snapshot(): Snapshot {
    return {
      state: this.state,
      round: this.round,
      rounds: this.rounds,
      seat: this.seat,
      panelCount: this.panels.length,
      pendingProvider: this.pendingProvider,
      pendingOverride: this.pendingOverride,
      task: this.task,
      error: this.error,
      finalCode: this.finalCode,
      finalLanguage: this.finalLanguage,
      panels: [...this.panels],
      turns: this.turns.map((turn) => ({ ...turn })),
      converged: this.converged,
    };
  }

  start() {
    if (!this.frame) return this.fail("no workspace mode");
    if (!this.transport) return this.fail("no panel transport");
    if (this.panels.length < 2) return this.fail("select 2 or 3 panels");
    if (!this.task.trim()) return this.fail("task is empty");
    if (this.state === "awaiting" || this.state === "arming" || this.state === "paused") {
      return this.fail("already running");
    }
    this.turns = [];
    this.finalCode = "";
    this.finalLanguage = "";
    this.error = "";
    this.pendingOverride = "";
    this.pendingProvider = "";
    this.pendingPrompt = "";
    this.round = 1;
    this.seat = 0;
    this.converged = false;
    this.queueDispatch();
  }

  pause() {
    if (
      this.state === "idle" ||
      this.state === "complete" ||
      this.state === "failed" ||
      this.state === "cancelled" ||
      this.state === "paused" ||
      this.state === "extracting"
    ) {
      return;
    }
    const inflight = this.pendingProvider;
    this.clearGap();
    this.pendingProvider = "";
    this.pendingPrompt = "";
    if (inflight) this.transport?.cancel(inflight);
    this.setState("paused");
  }

  resume() {
    if (this.state !== "paused") return;
    this.setState("arming");
    this.dispatch();
  }

  cancelRun() {
    if (this.state === "idle" || this.state === "complete" || this.state === "failed" || this.state === "cancelled") {
      this.setState("cancelled");
      return;
    }
    const inflight = this.pendingProvider;
    this.clearGap();
    this.pendingProvider = "";
    this.pendingPrompt = "";
    if (inflight) this.transport?.cancel(inflight);
    this.setState("cancelled");
  }

  inject(text: string): string | null {
    const trimmed = text.trim();
    if (this.state !== "paused") return "Pause the debate before injecting";
    if (!trimmed) return "Override is empty";
    this.pendingOverride = this.pendingOverride ? `${this.pendingOverride}\n${trimmed}` : trimmed;
    this.turns.push({
      round: this.round,
      seat: -1,
      providerId: "operator",
      role: "override",
      reply: trimmed,
      code: "",
      language: "",
      fromOperator: true,
    });
    this.changed();
    return null;
  }

  ingestReply(providerId: string, text: string, code: string, language: string) {
    if (this.state !== "awaiting" || providerId !== this.pendingProvider) return;
    const role = roleForSeat(this.seat, this.panels.length, this.round, this.rounds);
    this.turns.push({
      round: this.round,
      seat: this.seat,
      providerId,
      role,
      reply: text,
      code: code.trim(),
      language: language.trim() || "cpp",
      fromOperator: false,
    });
    this.pendingProvider = "";
    this.pendingPrompt = "";
    this.changed();
    if (role === "referee" && text.includes("[CONVERGED]")) {
      this.converged = true;
      this.round = this.rounds + 1;
      this.seat = 0;
    } else {
      this.advance();
    }
    if (this.sequenceDone()) {
      this.finish();
      return;
    }
    this.queueDispatch();
  }

  ingestFailure(providerId: string, reason: string) {
    if (this.state !== "awaiting" || providerId !== this.pendingProvider) return;
    this.fail(reason || "panel failed");
  }

  private queueDispatch() {
    this.setState("arming");
    this.clearGap();
    this.gap = setTimeout(() => {
      this.gap = null;
      if (this.state === "arming") this.dispatch();
    }, 30);
  }

  private clearGap() {
    if (this.gap != null) {
      clearTimeout(this.gap);
      this.gap = null;
    }
  }

  private dispatch() {
    if (!this.transport || !this.frame) {
      this.fail("no panel transport");
      return;
    }
    if (this.sequenceDone()) {
      this.finish();
      return;
    }
    const providerId = this.panels[this.seat];
    if (!providerId) {
      this.fail("seat out of range");
      return;
    }
    const role = roleForSeat(this.seat, this.panels.length, this.round, this.rounds);
    const overrideText = this.pendingOverride || "(none)";
    const transcript = this.turns
      .map((turn) =>
        turn.fromOperator ? `Operator: ${turn.reply}\n` : `Round ${turn.round} ${turn.role} (${turn.providerId}):\n${turn.reply}\n`,
      )
      .join("");
    const pulse = role === "critic" ? this.pulse : "";
    const user = buildUserPrompt({
      role,
      round: this.round,
      rounds: this.rounds,
      seat: this.seat,
      panels: this.panels.length,
      task: this.task,
      transcript,
      overrideText,
      context: this.context,
      pulse,
    });
    this.pendingProvider = providerId;
    this.pendingPrompt = wrapPrompt(this.frame, user);
    this.setState("awaiting");
    this.transport.submit(providerId, this.pendingPrompt);
  }

  private advance() {
    this.seat += 1;
    if (this.seat >= this.panels.length) {
      this.seat = 0;
      this.round += 1;
    }
  }

  private sequenceDone(): boolean {
    return this.round > this.rounds;
  }

  private finish() {
    this.setState("extracting");
    let code = "";
    let language = "";
    for (let i = this.turns.length - 1; i >= 0; i -= 1) {
      const turn = this.turns[i];
      if (!turn.fromOperator && turn.role === "referee" && turn.code.trim()) {
        code = turn.code.trim();
        language = turn.language;
        break;
      }
    }
    if (!code) {
      for (let i = this.turns.length - 1; i >= 0; i -= 1) {
        const turn = this.turns[i];
        if (!turn.fromOperator && turn.code.trim()) {
          code = turn.code.trim();
          language = turn.language;
          break;
        }
      }
    }
    if (!code) {
      this.fail("no code block");
      return;
    }
    this.finalCode = code;
    this.finalLanguage = language || "cpp";
    this.pendingProvider = "";
    this.setState("complete");
  }

  private fail(reason: string) {
    const inflight = this.pendingProvider;
    this.error = reason;
    this.clearGap();
    this.pendingProvider = "";
    this.pendingPrompt = "";
    if (inflight) this.transport?.cancel(inflight);
    this.setState("failed");
  }

  private setState(state: OrchState) {
    this.state = state;
    this.changed();
  }
}

export class BenchTransport implements PanelTransport {
  private token = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly engine: Orchestrator,
    private readonly delayMs: number,
  ) {}

  submit(providerId: string) {
    const token = ++this.token;
    this.timer = setTimeout(() => {
      if (token !== this.token) return;
      const snap = this.engine.snapshot();
      let prior = "";
      for (let i = snap.turns.length - 1; i >= 0; i -= 1) {
        if (!snap.turns[i].fromOperator && snap.turns[i].code) {
          prior = snap.turns[i].code;
          break;
        }
      }
      const role = roleForSeat(snap.seat, Math.max(1, snap.panelCount), snap.round, snap.rounds);
      const pulse = role === "critic" ? this.engine.pulseNote() : "";
      const draft = composeBench(role, snap.round, snap.task, snap.pendingOverride, prior, pulse);
      const reply = `${draft.prose}\n\`\`\`cpp\n${draft.code}\`\`\`\n`;
      this.engine.ingestReply(providerId, reply, draft.code, draft.language);
    }, this.delayMs);
  }

  cancel() {
    this.token += 1;
    if (this.timer != null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}
