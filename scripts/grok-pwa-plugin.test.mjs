import { test } from "node:test";
import assert from "node:assert/strict";
import { GROK_OG_IDENTITY_ID } from "./grok-pwa-plugin.mjs";

test("exports GROK_OG_IDENTITY_ID", () => {
  assert.equal(GROK_OG_IDENTITY_ID, "virtual:grok-og-identity");
});

test("module loads without error", async () => {
  const mod = await import("./grok-pwa-plugin.mjs");
  assert.ok(mod);
  assert.equal(typeof mod.GROK_OG_IDENTITY_ID, "string");
});
