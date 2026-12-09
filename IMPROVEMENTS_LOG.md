# Improvements Log - devnull-Symphony v0.2.0

Date: 2026-12-09

## Research Sources
- Multi-agent coding tools 2026 (ai.dosa.dev, DEV Community, TheTechBasket): git worktrees per agent, coordinator patterns, isolation, review steps before merge, parallel agents with shared boards.
- ADE explainers 2026: worktree isolation, task dependencies, local-first coordination.

## Implemented
- Features: Explicit worktree-per-seat isolation notes, coordinator review gate before accept, simple shared debate board.
- UI: Clearer seat status (working/blocked/done), keyboard-first accept/trial/discard.
- Function: Crash-safe local claim/release for patches, no-network guarantee preserved.

Previous: baseline
New: 0.2.0
