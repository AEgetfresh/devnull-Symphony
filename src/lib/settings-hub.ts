import { sha256Hex, sha256HexBytes } from "@/lib/sha256";

export type ProfileId = "embedded-cpp" | "swarm" | "deep-work";

export type ProviderEndpoint = {
  id: string;
  displayName: string;
  baseUrl: string;
  ratePerMin: number;
  profileName: string;
  live: boolean;
};

export type VaultEntry = { id: string; label: string; blob: string; seal: string };

export type SettingsState = {
  version: 1;
  profile: ProfileId;
  profileApplied: boolean;
  neuralPulse: boolean;
  onnxPath: string;
  providers: ProviderEndpoint[];
  vault: { salt: string; check: string; passkey: string; entries: VaultEntry[] } | null;
};

export const PROFILES: { id: ProfileId; name: string; blurb: string }[] = [
  { id: "embedded-cpp", name: "Embedded C++", blurb: "Cooler prompts, tight context, pulse off." },
  { id: "swarm", name: "AI Agent Swarm", blurb: "Wider context. Pulse may be armed. Still three seats." },
  { id: "deep-work", name: "Minimalist Deep Work", blurb: "Half the context budget. Quiet temperature." },
];

const KEY = "symphony.settings.v1";

export const DEFAULT_SETTINGS: SettingsState = {
  version: 1,
  profile: "embedded-cpp",
  profileApplied: false,
  neuralPulse: false,
  onnxPath: "",
  providers: [],
  vault: null,
};

function storage(): Storage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

export function loadSettings(): SettingsState {
  const store = storage();
  if (!store) return { ...DEFAULT_SETTINGS, providers: [] };
  try {
    const parsed = JSON.parse(store.getItem(KEY) || "") as SettingsState;
    if (parsed?.version !== 1) return { ...DEFAULT_SETTINGS, providers: [] };
    return { ...DEFAULT_SETTINGS, ...parsed, providers: parsed.providers ?? [], vault: parsed.vault ?? null };
  } catch {
    return { ...DEFAULT_SETTINGS, providers: [] };
  }
}

export function saveSettings(next: SettingsState) {
  storage()?.setItem(KEY, JSON.stringify(next));
}

export function contextBudget(profile: ProfileId, applied: boolean): number {
  if (!applied) return 12000;
  if (profile === "deep-work") return 900;
  if (profile === "embedded-cpp") return 1200;
  return 1800;
}

export function profileBias(profile: ProfileId, applied: boolean): number {
  if (!applied) return 0;
  if (profile === "embedded-cpp") return -0.05;
  if (profile === "deep-work") return -0.1;
  return 0;
}

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let index = 0; index < out.length; index += 1) out[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
  return out;
}

function bytesToHex(bytes: Uint8Array): string {
  let hex = "";
  for (const byte of bytes) hex += byte.toString(16).padStart(2, "0");
  return hex;
}

function randomSalt(): string {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let index = 0; index < bytes.length; index += 1) bytes[index] = (Date.now() + index * 17) & 0xff;
  return bytesToHex(bytes);
}

/** SHA-256 keystream seal. Not AES. The digest of the ciphertext is the local log line. */
export function sealSecret(passphrase: string, salt: string, plain: string): { blob: string; seal: string } {
  const bytes = new TextEncoder().encode(plain);
  const out = new Uint8Array(bytes.length);
  for (let index = 0; index < bytes.length; index += 32) {
    const block = hexToBytes(sha256Hex(`${passphrase}:${salt}:${index / 32}`));
    for (let offset = 0; offset < 32 && index + offset < bytes.length; offset += 1) {
      out[index + offset] = bytes[index + offset] ^ block[offset];
    }
  }
  const blob = bytesToHex(out);
  return { blob, seal: sha256HexBytes(out) };
}

export function openSecret(passphrase: string, salt: string, blob: string): string {
  const bytes = hexToBytes(blob);
  const out = new Uint8Array(bytes.length);
  for (let index = 0; index < bytes.length; index += 32) {
    const block = hexToBytes(sha256Hex(`${passphrase}:${salt}:${index / 32}`));
    for (let offset = 0; offset < 32 && index + offset < bytes.length; offset += 1) {
      out[index + offset] = bytes[index + offset] ^ block[offset];
    }
  }
  return new TextDecoder().decode(out);
}

export function vaultCheck(passphrase: string, salt: string, passkey = ""): string {
  return sha256Hex(`${passphrase}:${salt}:${passkey}`);
}

export function createVault(passphrase: string, passkey = ""): SettingsState["vault"] {
  const salt = randomSalt();
  return { salt, check: vaultCheck(passphrase, salt, passkey), passkey: passkey ? sha256Hex(passkey) : "", entries: [] };
}

export function unlocks(vault: NonNullable<SettingsState["vault"]>, passphrase: string, passkey = ""): boolean {
  if (vault.passkey && sha256Hex(passkey) !== vault.passkey) return false;
  return vaultCheck(passphrase, vault.salt, passkey) === vault.check;
}
