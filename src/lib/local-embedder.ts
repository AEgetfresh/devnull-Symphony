/** On-device 64-d hasher. Same bytes in the C++ LocalEmbedder. Not an ONNX model. */

export const EMBED_DIM = 64;

const PATTERNS = [
  "Neural pulse: consider a lock-free single-producer queue.",
  "Neural pulse: consider splitting the frame codec from the widget.",
  "Neural pulse: consider a small explicit state machine.",
];

export function fnv1a(text: string): number {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index) & 0xff;
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}

export function tokenize(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9_]+/g) ?? ["_"];
}

export function embedText(text: string): number[] {
  const vector = new Array<number>(EMBED_DIM).fill(0);
  for (const token of tokenize(text)) {
    const hash = fnv1a(token);
    const bucket = hash % EMBED_DIM;
    const sign = (hash & 1) === 0 ? 1 : -1;
    vector[bucket] += sign;
  }
  let sum = 0;
  for (const value of vector) sum += value * value;
  const norm = Math.sqrt(sum) || 1;
  return vector.map((value) => value / norm);
}

export function cosine(left: number[], right: number[]): number {
  let dot = 0;
  const count = Math.min(left.length, right.length);
  for (let index = 0; index < count; index += 1) dot += left[index] * right[index];
  return dot;
}

export function pulseLine(task: string): string {
  return PATTERNS[fnv1a(task.toLowerCase()) % PATTERNS.length];
}

export const EMBEDDER_ID = "local-hash-v1";

export const EMBEDDER_NOTE =
  "Local hash embedder, 64 dimensions. An ONNX path can be stored. No ONNX runtime is linked, so that path is not loaded and nothing leaves the machine.";
