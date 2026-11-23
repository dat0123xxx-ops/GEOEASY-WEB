# GEOEASY V1 — bounded 3D risk audit, 23/11/2026

Read-only audit. No app/Git/package/server/browser/publication changes. Mono, original GLB and calibration status `unverified` are preserved. Findings below are source/CPU reproductions, not desktop/WebGL acceptance.

## Findings

1. **P2, functional/non-blocking — reset retains drag inertia and drifts away from its advertised initial view.**
   - Location: `src/features/earthSystems3d/EarthScene.tsx:47–67`; connected toolbar button at `EarthSystemsPanel.tsx:91`, keyboard Home at `EarthScene.tsx:78`, module/view changes at line 116.
   - Case: with normal motion enabled, drag the 3D model and immediately press Home or “Góc nhìn ban đầu”. `reset()` writes the canonical camera position but calls `controls.update()` with previous spherical damping still active. Subsequent frames keep changing the just-reset position.
   - Proof: `3d-source-repro.mjs` extracts and executes the current source reset implementation, uses the installed real OrbitControls, and induces residual damping with its real pointer handlers. Initial deviation after reset = **4.690°**; deviation after settling = **51.925°**; movement after reset = **47.284°** for the fixture drag. This does not depend on a GPU.
   - Suggested bounded correction: clear OrbitControls damping before deterministic camera commands; existing `EarthRuntime.clearDamping()` already shows the safe pattern. Add a regression for reset immediately after a drag; keep pure fit/rotation tests.

2. **P2, functional/non-blocking — ending a two-finger zoom can select a component unintentionally.**
   - Location: `src/features/earthSystems3d/EarthScene.tsx:76–80`; `EarthSystemsPanel.tsx:89` routes a selection into the inspector and remembered scene state.
   - Case: put down finger A and finger B; move A during pinch while B stays almost stationary; lift B. Each pointerdown overwrites the sole `down` coordinate. The pointerup of B is tested only against its own start position; the handler does not exclude multi-pointer gestures or match pointer identity/cancel. It raycasts as a tap, although the user just zoomed.
   - Proof: same script executes the exact current pointer handler source and a real Three Raycaster against a CPU sphere fixture. A valid single click produces `crust`; the two-finger sequence also incorrectly produces `crust`. `3d-source-repro-result.json` records this. No claim of testing real touchscreen hardware.
   - Suggested bounded correction: use a pointer ID + active-pointer set and cancel gesture picking on any second pointer / pointercancel, as the existing GLB `EarthRuntime` does. Meaningful regression: two-finger gesture yields no pick; real single tap still picks.

No concrete P0/P1 load/dispose/cache/state-lifetime failure was confirmed in the bounded trace. Neither finding changes curriculum, content approval or geographic calibration.

## Coverage and evidence

Read `AGENTS.md`, `.agents/skills/ponytail-audit/SKILL.md`, `handoff/TECHNICAL.md`, current V1 delivery plan; traced `EarthRuntime`, `EarthViewer`, `EarthModel`, `sharedResource`, `EarthScene`, `EarthSystemsPanel`, geometry/scene construction, `useEarthSession`/session persistence and their inline/library callers. Session hook initialization does not track changing scope itself, but both actual panel callers key components by module + lesson, so no app-level cross-scope bug was reported. Runtime cache intentionally owns shared GLB geometry/material/texture; per-viewer cleanup releases overlays, controls, observers, frames and renderer. Late GLB resolution is guarded by disposed/runtime generation.

Ran the existing relevant Node tests:

```sh
node --import tsx --test src/features/earth3d/*.test.ts src/utils/sharedResource.test.ts src/utils/earthLearningSession.test.ts src/utils/earthLearningFlow.test.ts src/utils/earthSystems.test.ts src/utils/tectonicProcesses.test.ts src/utils/atmosphere.test.ts
```

Result: **49 passed, 0 failed**, including shared load/retry, calibration storage, coordinate/math/frame lifecycle, session restoration and real scene geometry in CPU/vector paths. These tests do not currently cover the two interaction recognizers above.

Reproduce source/CPU proof:

```sh
node /workspace/work/v1-risk-audit-2026-11-23/3d-source-repro.mjs
```

## Limits

No actual browser/desktop/touch/WebGL context, renderer frame output, fullscreen/dialog interaction, original GLB GPU texture upload or low-memory device was exercised. Do not close U69 or mark calibration verified from this report. This is a bounded audit, not an exhaustive review of every scene builder or every visual path. The parent is fixing separately proven storage bugs; app mutation for these two P2 findings is left to that work plan.
