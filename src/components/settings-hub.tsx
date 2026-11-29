import { useState } from "react";
import { cablaAllow, type CablaView } from "@/lib/cabla";
import { EMBEDDER_ID, EMBEDDER_NOTE } from "@/lib/local-embedder";
import {
  PROFILES,
  createVault,
  loadSettings,
  openSecret,
  saveSettings,
  sealSecret,
  unlocks,
  type ProfileId,
  type SettingsState,
} from "@/lib/settings-hub";

export function SettingsHub({
  view,
  onClose,
}: {
  view: CablaView;
  onClose: () => void;
}) {
  const [state, setState] = useState<SettingsState>(() => loadSettings());
  const [passphrase, setPassphrase] = useState("");
  const [passkey, setPasskey] = useState("");
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState("");
  const [secret, setSecret] = useState("");
  const [revealed, setRevealed] = useState("");
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [rate, setRate] = useState("30");
  const [profileName, setProfileName] = useState("symphony-custom");
  const [live, setLive] = useState(false);

  function commit(next: SettingsState, message: string) {
    saveSettings(next);
    setState(next);
    setNote(message);
  }

  function applyProfile(id: ProfileId) {
    const next = { ...state, profile: id, profileApplied: true, neuralPulse: id === "swarm" };
    commit(next, `${id} applied`);
  }

  function lockVault() {
    if (passphrase.trim().length < 4) {
      setNote("passphrase needs 4 characters");
      return;
    }
    const vault = createVault(passphrase, passkey);
    commit({ ...state, vault }, `vault sealed ${vault?.check.slice(0, 12) ?? ""}`);
    setOpen(false);
    setRevealed("");
  }

  function tryUnlock() {
    if (!state.vault) {
      setNote("no vault");
      return;
    }
    const allowed = cablaAllow("operator", view, "vault-reveal");
    if (!allowed.allowed) {
      setNote(allowed.reason);
      return;
    }
    if (!unlocks(state.vault, passphrase, passkey)) {
      setOpen(false);
      setNote("vault mismatch");
      return;
    }
    setOpen(true);
    setNote("vault open");
  }

  function storeSecret() {
    if (!state.vault || !open) {
      setNote("unlock the vault first");
      return;
    }
    if (!label.trim() || !secret) {
      setNote("label and secret");
      return;
    }
    const sealed = sealSecret(passphrase, state.vault.salt, secret);
    const entries = state.vault.entries.filter((entry) => entry.id !== label.trim());
    entries.push({ id: label.trim(), label: label.trim(), blob: sealed.blob, seal: sealed.seal });
    commit({ ...state, vault: { ...state.vault, entries } }, `vault seal ${label.trim()} ${sealed.seal.slice(0, 12)}`);
    setSecret("");
  }

  function reveal(id: string) {
    if (!state.vault || !open) return;
    const entry = state.vault.entries.find((item) => item.id === id);
    if (!entry) return;
    setRevealed(openSecret(passphrase, state.vault.salt, entry.blob));
  }

  function addProvider() {
    const decision = live ? cablaAllow("operator", view, "live-provider") : { allowed: true, reason: "simulated" };
    if (!decision.allowed) {
      setNote(decision.reason);
      return;
    }
    if (!name.trim()) {
      setNote("provider name");
      return;
    }
    const id = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "custom";
    const providers = state.providers.filter((item) => item.id !== id);
    providers.push({
      id,
      displayName: name.trim(),
      baseUrl: url.trim(),
      ratePerMin: Math.max(1, Number(rate) || 30),
      profileName: profileName.trim() || `symphony-${id}`,
      live,
    });
    commit({ ...state, providers }, live ? "live endpoint stored locally" : "simulated endpoint stored");
    setName("");
    setUrl("");
  }

  const vaultState = !state.vault ? "unset" : open ? "open" : "locked";

  return (
    <div className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-bg0/80 px-3 py-6" data-settings-hub="">
      <section className="w-full max-w-lg rounded-md border border-line bg-bg1 p-3" role="dialog" aria-modal="true" aria-label="Settings">
        <header className="mb-3 flex items-center gap-2">
          <h2 className="min-w-0 flex-1 text-sm text-fg">Settings</h2>
          <button type="button" onClick={onClose} className="h-11 rounded-sm border border-line px-3 text-xs text-muted">
            Close
          </button>
        </header>
        <p className="mb-3 text-xs text-subtle">Local only. No telemetry. Secrets stay in this browser under a passphrase seal.</p>

        <h3 className="mb-2 text-xs text-cyan">Workspace profile</h3>
        <div className="mb-3 grid gap-2" data-settings-profile={state.profile}>
          {PROFILES.map((profile) => {
            const selected = state.profileApplied && state.profile === profile.id;
            return (
              <button
                key={profile.id}
                type="button"
                aria-pressed={selected}
                onClick={() => applyProfile(profile.id)}
                className={"min-h-11 rounded-sm border px-3 text-left " + (selected ? "border-cyan text-fg" : "border-line text-muted")}
              >
                <span className="block text-sm">{profile.name}</span>
                <span className="block text-xs text-subtle">{profile.blurb}</span>
              </button>
            );
          })}
        </div>

        <h3 className="mb-2 text-xs text-cyan">Key vault</h3>
        <p className="mb-2 font-mono text-xs text-subtle" data-vault-state={vaultState}>
          {vaultState}
        </p>
        <div className="mb-2 grid gap-2">
          <input
            type="password"
            value={passphrase}
            onChange={(event) => setPassphrase(event.target.value)}
            placeholder="Passphrase"
            autoComplete="off"
            className="h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
          />
          <input
            type="password"
            value={passkey}
            onChange={(event) => setPasskey(event.target.value)}
            placeholder="Passkey (optional second digest)"
            autoComplete="off"
            className="h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={lockVault} className="h-11 rounded-sm border border-line text-xs text-fg">
              Seal vault
            </button>
            <button type="button" onClick={tryUnlock} className="h-11 rounded-sm border border-cyan text-xs text-cyan">
              Unlock
            </button>
          </div>
        </div>
        {open && state.vault ? (
          <div className="mb-3 grid gap-2">
            <input
              value={label}
              onChange={(event) => setLabel(event.target.value)}
              placeholder="Label"
              className="h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
            />
            <input
              type="password"
              value={secret}
              onChange={(event) => setSecret(event.target.value)}
              placeholder="Secret"
              autoComplete="off"
              className="h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
            />
            <button type="button" onClick={storeSecret} className="h-11 rounded-sm border border-line text-xs text-fg">
              Store secret
            </button>
            <ul className="grid gap-1">
              {state.vault.entries.map((entry) => (
                <li key={entry.id}>
                  <button type="button" onClick={() => reveal(entry.id)} className="h-11 w-full rounded-sm border border-line px-3 text-left text-xs text-muted">
                    {entry.label} · {entry.seal.slice(0, 12)}
                  </button>
                </li>
              ))}
            </ul>
            {revealed ? <p className="break-all font-mono text-xs text-ok">{revealed}</p> : null}
          </div>
        ) : null}

        <h3 className="mb-2 text-xs text-cyan">Provider registry</h3>
        <div className="mb-3 grid gap-2">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Display name"
            className="h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
          />
          <input
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="Base URL (stored, not called)"
            className="h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              value={rate}
              onChange={(event) => setRate(event.target.value)}
              placeholder="Rate / min"
              className="h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
            />
            <input
              value={profileName}
              onChange={(event) => setProfileName(event.target.value)}
              placeholder="Profile name"
              className="h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
            />
          </div>
          <label className="flex min-h-11 items-center gap-2 text-xs text-muted">
            <input type="checkbox" checked={live} onChange={(event) => setLive(event.target.checked)} />
            Mark live (developer mode only, still not contacted)
          </label>
          <button type="button" onClick={addProvider} className="h-11 rounded-sm border border-line text-xs text-fg">
            Save endpoint
          </button>
          <ul className="grid gap-1">
            {state.providers.map((provider) => (
              <li key={provider.id} className="font-mono text-xs text-subtle">
                {provider.displayName} · {provider.live ? "live" : "simulated"} · {provider.ratePerMin}/min · {provider.profileName}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mb-2 text-xs text-cyan">Embedder</h3>
        <p className="mb-2 text-xs text-subtle" data-embedder={EMBEDDER_ID}>
          {EMBEDDER_NOTE}
        </p>
        <input
          value={state.onnxPath}
          onChange={(event) => commit({ ...state, onnxPath: event.target.value }, "onnx path stored")}
          placeholder="ONNX path (stored, not loaded)"
          className="mb-3 h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
        />
        {note ? <p className="font-mono text-xs text-ok">{note}</p> : null}
      </section>
    </div>
  );
}
