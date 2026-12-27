# Corrections Log - devnull-Symphony

Date: 2026-12-27 (updated)

## Issues Found and Corrected

1. **Broken test file**: `scripts/grok-pwa-plugin.test.mjs` contained only `PLACEHOLDER_TEST`, causing ReferenceError and test failure.
   - Fixed: Replaced with minimal valid tests verifying the module exports `GROK_OG_IDENTITY_ID` and loads correctly.

2. **Incompatible test script**: `package.json` "test" script used:
   - Quoted glob `'scripts/**/*.test.mjs'` which Node's `--test` does not expand.
   - `--experimental-strip-types` flag, unsupported on Node 20 (available in Node 22+).
   - Fixed: Updated to `node --test scripts/*.test.mjs && npx tsx --test <ts files>` for compatibility. Added `tsx` as a devDependency.

3. **C++ Symphony component**: Requires Qt6 Widgets. Not available in the test environment (sandbox lacks Qt). Build not attempted. Recommend installing Qt6 for full verification of the desktop IDE portion.

4. **Lint warnings (non-blocking)**: 8 warnings from eslint (react-hooks/exhaustive-deps, react-refresh, unused vars). No errors.

## Verification (2026-12-27, Node v20.20.2)
- After prior fixes: `npm test` passes all JS and TS tests (59 tests).
- Typecheck (`tsc --noEmit`) passes.
- Lint: 0 errors, 8 warnings.

## Notes on other projects
- uNGIGO, meadow-moon-yonder-branch, CABLA-Vidocq share similar test script patterns (Node 22+ assumption with --experimental-strip-types). Recommend applying the same tsx-based fix for broader compatibility.
- No other critical runtime errors observed in scripted tests for the primary project.
