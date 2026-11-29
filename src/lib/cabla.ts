/** Context-Aware Boundary-Limited Agents. One gate for both trees. */

export type CablaActor = "operator" | "agent";

export type CablaCap =
  | "debate"
  | "trial"
  | "land"
  | "sign"
  | "self-apply"
  | "inject"
  | "brain-train"
  | "brain-reset"
  | "design-generate"
  | "design-apply"
  | "neural-pulse"
  | "live-provider"
  | "vault-reveal";

export type CablaView = {
  modeId: string;
  signing: boolean;
  selfCompiler: boolean;
  inject: boolean;
  design: boolean;
  pulse: boolean;
};

export type CablaDecision = { allowed: boolean; reason: string };

export function cablaAllow(actor: CablaActor, view: CablaView, cap: CablaCap): CablaDecision {
  if (cap === "vault-reveal") {
    return actor === "operator"
      ? { allowed: true, reason: "operator vault" }
      : { allowed: false, reason: "agents cannot read the vault" };
  }
  if (cap === "debate" || cap === "trial" || cap === "land") return { allowed: true, reason: "open" };
  if (cap === "sign") {
    return view.signing
      ? { allowed: true, reason: "signing on" }
      : { allowed: false, reason: "signing is off in this mode" };
  }
  if (cap === "self-apply") {
    return view.selfCompiler
      ? { allowed: true, reason: "self on" }
      : { allowed: false, reason: "self compiler is off in this mode" };
  }
  if (cap === "inject") {
    return view.inject
      ? { allowed: true, reason: "inject on" }
      : { allowed: false, reason: "inject is off in this mode" };
  }
  if (cap === "brain-train") {
    return view.modeId === "beginner"
      ? { allowed: false, reason: "brain train is off in this mode" }
      : { allowed: true, reason: "train" };
  }
  if (cap === "brain-reset") {
    return view.modeId === "advanced" || view.modeId === "developer"
      ? { allowed: true, reason: "reset" }
      : { allowed: false, reason: "brain reset is off in this mode" };
  }
  if (cap === "design-generate" || cap === "design-apply") {
    return view.design
      ? { allowed: true, reason: "design" }
      : { allowed: false, reason: "design canvas is off in this mode" };
  }
  if (cap === "neural-pulse") {
    return view.pulse
      ? { allowed: true, reason: "pulse" }
      : { allowed: false, reason: "neural pulse is off in this mode" };
  }
  if (cap === "live-provider") {
    return view.modeId === "developer"
      ? { allowed: true, reason: "live endpoints" }
      : { allowed: false, reason: "live providers are off in this mode" };
  }
  return { allowed: false, reason: "unknown capability" };
}

export function boundContext(parts: string[], limit = 12000): string {
  const kept: string[] = [];
  let used = 0;
  for (const part of parts) {
    const text = part.trim();
    if (!text) continue;
    const room = limit - used;
    if (room <= 0) break;
    const slice = text.slice(0, room);
    kept.push(slice);
    used += slice.length + 2;
  }
  return kept.join("\n\n");
}

export function mutationGate(action: "editor-write" | "self-apply" | "trial"): { write: boolean; reason: string } {
  if (action === "trial") return { write: false, reason: "trial does not write the editor" };
  if (action === "self-apply") return { write: true, reason: "self apply needs a matching digest and a human gate" };
  return { write: true, reason: "editor write needs an explicit accept" };
}
