import { cosine, embedText } from "@/lib/local-embedder";

export type BrainChunk = { id: string; source: string; text: string; vector: number[] };

export type BrainWeights = {
  temperatureBias: number;
  converged: number;
  rejected: number;
  trialsPassed: number;
  trialsFailed: number;
  buildsOk: number;
  buildsFailed: number;
};

export type BrainState = { version: 1; chunks: BrainChunk[]; weights: BrainWeights };

export type RecallHit = { source: string; text: string; score: number };

const KEY = "symphony.brain.v1";
const MAX_CHUNKS = 48;

const EMPTY_WEIGHTS: BrainWeights = {
  temperatureBias: 0,
  converged: 0,
  rejected: 0,
  trialsPassed: 0,
  trialsFailed: 0,
  buildsOk: 0,
  buildsFailed: 0,
};

function empty(): BrainState {
  return { version: 1, chunks: [], weights: { ...EMPTY_WEIGHTS } };
}

function storage(): Storage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

export function loadBrain(): BrainState {
  const store = storage();
  if (!store) return empty();
  try {
    const parsed = JSON.parse(store.getItem(KEY) || "") as BrainState;
    if (parsed?.version !== 1 || !Array.isArray(parsed.chunks)) return empty();
    return { version: 1, chunks: parsed.chunks, weights: { ...EMPTY_WEIGHTS, ...parsed.weights } };
  } catch {
    return empty();
  }
}

function save(state: BrainState) {
  storage()?.setItem(KEY, JSON.stringify(state));
}

function clip(text: string): string {
  const trimmed = text.replace(/\s+/g, " ").trim();
  return trimmed.length > 400 ? trimmed.slice(0, 400) : trimmed;
}

export function brainTrain(pieces: { source: string; text: string }[]): string {
  const state = loadBrain();
  let added = 0;
  for (const piece of pieces) {
    const text = clip(piece.text);
    if (text.length < 8) continue;
    const id = `${piece.source}:${text.slice(0, 24)}`;
    const next: BrainChunk = { id, source: piece.source, text, vector: embedText(text) };
    const index = state.chunks.findIndex((chunk) => chunk.id === id);
    if (index >= 0) state.chunks[index] = next;
    else state.chunks.push(next);
    added += 1;
  }
  state.chunks = state.chunks.slice(-MAX_CHUNKS);
  save(state);
  return `trained ${added} chunk(s), ${state.chunks.length} stored`;
}

export function brainRecall(query: string, limit = 3): RecallHit[] {
  const needle = query.trim();
  if (!needle) return [];
  const vector = embedText(needle);
  return loadBrain()
    .chunks.map((chunk) => ({ source: chunk.source, text: chunk.text, score: cosine(vector, chunk.vector) }))
    .sort((left, right) => right.score - left.score)
    .slice(0, limit)
    .filter((hit) => hit.score > 0.05);
}

export function brainReset(): string {
  save(empty());
  return "brain reset";
}

export function brainStatus(): string {
  const state = loadBrain();
  const weights = state.weights;
  return `chunks ${state.chunks.length}  bias ${weights.temperatureBias.toFixed(2)}  converged ${weights.converged}  trials ${weights.trialsPassed}/${weights.trialsPassed + weights.trialsFailed}  builds ${weights.buildsOk}/${weights.buildsOk + weights.buildsFailed}`;
}

export function brainPredict(input: { problems: string; buffer: string; line: number }): string[] {
  const notes: string[] = [];
  const problems = input.problems.toLowerCase();
  if (problems.includes("brace") || problems.includes("unclosed") || problems.includes("{")) {
    notes.push("Pin the problems list before the next round.");
  }
  if (input.buffer.includes("clamp_value")) notes.push("Warm clamp_value before debating bounds.");
  else if (input.line > 1 && input.buffer.trim()) notes.push("Cursor is in the open buffer. Pin that tab.");
  return notes.slice(0, 3);
}

export type BrainEvent = "converged" | "rejected" | "trial-pass" | "trial-fail" | "build-ok" | "build-fail";

export function brainNote(event: BrainEvent) {
  const state = loadBrain();
  const weights = state.weights;
  if (event === "converged") {
    weights.converged += 1;
    weights.temperatureBias -= 0.01;
  } else if (event === "rejected") {
    weights.rejected += 1;
    weights.temperatureBias += 0.01;
  } else if (event === "trial-pass") {
    weights.trialsPassed += 1;
    weights.temperatureBias += 0.01;
  } else if (event === "trial-fail") {
    weights.trialsFailed += 1;
    weights.temperatureBias -= 0.02;
  } else if (event === "build-ok") {
    weights.buildsOk += 1;
    weights.temperatureBias += 0.01;
  } else {
    weights.buildsFailed += 1;
    weights.temperatureBias -= 0.02;
  }
  weights.temperatureBias = Math.max(-0.2, Math.min(0.2, Math.round(weights.temperatureBias * 100) / 100));
  save(state);
}

export function tunedTemperature(base: number): number {
  const bias = loadBrain().weights.temperatureBias;
  const next = Math.round((base + bias) * 100) / 100;
  return Math.min(1, Math.max(0.05, next));
}
