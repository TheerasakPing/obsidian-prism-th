# Feature Acceptance Audit — Obsidian Prism Thai Edition

วันที่ตรวจ Source: 2026-12-03  
Branch: `integration/upstream-v1.0.8-beta.3`  
ฐานตรวจ: PRD (`docs/PROJECT_PLAN_TH.md`), README, Viewer integration plan, runtime source, test inventory และ release-gate records

> สถานะนี้เป็น Source-level audit ไม่ใช่การรับรองการทำงานบน Antigravity Host จริง และไม่ใช่การรับรองคุณภาพคำแปลโดยเจ้าของภาษา

## เกณฑ์สถานะ

- **Implemented** — พบ implementation และมี automated regression coverage ที่เกี่ยวข้อง
- **Partial** — มี implementation บางส่วน แต่ยังมีเส้นทาง/เงื่อนไขที่ไม่ได้ครอบคลุม
- **Missing** — ยังไม่พบ implementation ตาม requirement
- **Not verified** — มีโค้ดหรือเอกสาร แต่ต้องทดสอบกับ Host/อุปกรณ์จริงหรือผู้ตรวจภายนอก
- **Blocked** — ทำต่อไม่ได้โดยไม่เปลี่ยนข้อจำกัดความปลอดภัยหรือไม่ได้รับอนุญาต

## Feature inventory

| Area | Feature / acceptance target | Source evidence | Tests / evidence | Status | Remaining work |
|---|---|---|---|---|---|
| Localization | Thai-first default + English fallback | `i18n-core.js`, `i18n-locales.js` | `i18n-core`, `thai-locale`, locale CI | Implemented | Host preference persistence + visual confirmation |
| Localization | Thai/English selector in Settings | `settings-panel.js`, locale runtime | `thought-and-settings`, locale tests | Implemented | Verify selector and persistence in real Host |
| Localization | Locale dictionary parity | `i18n-locales.js` (`UI_TABLE`/`THAI_UI`) | `validate:locales`; 345 keys × 9 locales | Implemented (structural) | Human Thai review; validate duplicate overrides/context |
| Localization | All hard-coded UI strings translated | Multiple modules; Workbench has direct literals | Existing focused tests only | Partial | Inventory and migrate user-visible literals by module; retain identifiers/protocol strings |
| Localization | Tooltips, notifications, errors, empty states, ARIA labels | Mixed dictionary + direct strings | Focused tests exist for selected surfaces | Partial | Add per-surface coverage and Host screen-reader/visual checks |
| UX | Four themes + light/dark support | `style.css`, settings/runtime | theme, contrast, overlay tests | Implemented (source) | Host visual QA at multiple sizes and scale factors |
| UX | Context Vial / reasoning effort / model selector | `pulse-vial-bridge.js`, `vial-core.js`, `settings-panel.js` | vial, model-selector, effort tests | Implemented (source) | Host interaction QA and provider compatibility |
| UX | Mascots / motion / composer effects | `dual-mascot-rig.js`, `motion-engine.js`, `stream-choreography.js` | mascot, motion, performance tests | Implemented (source) | GPU/performance QA on supported host hardware |
| Workbench | Sidebar/workbench navigation and code/file surfaces | `workbench/`, `host-workbench-enhancer.js` | workbench, host-enhancer tests | Partial | Verify actual host DOM variants; separate demo/replica surfaces from production runtime |
| Workbench | Studio panel and workspace operations | `home-studio-panel.js`, `workbench/studio.js` | home-studio, sidebar, workbench tests | Partial | Audit direct Thai/Chinese literals, permission boundaries and real-host behavior |
| Usage | Usage dashboard, daily/weekly/year selection, heatmap | `vendor/pulse-dashboard/compat/usage-ui.cjs` | usage/vendor tests | Implemented (source) | Confirm 52/53-week rendering in Host |
| Usage | Request log, filters and cache anomaly detection | Usage Ledger + analytics modules | `request-analytics`, `omni-viewer` tests | Implemented (source) | Verify new real requests in Host; old history intentionally not backfilled |
| CLI | agy CLI Statusline | `cli/` | `cli-statusline` tests | Implemented | Manual opt-in integration test with actual CLI settings (no automatic settings mutation) |
| Translator | Thought/title translation | `thought` modules + daemon | thought proxy/translator tests | Implemented (source) | Host compatibility and explicit opt-in verification |
| Viewer parity | Omni viewer/browser integration | Omni modules | omni client/server/viewer tests | Partial | Verify supported file types and actual host side pane |
| Optional modules | Wallpaper and Chat Mode | wallpaper/chat modules; beta notice | beta/runtime tests | Partial / opt-in | Host QA; preserve default-off behavior |
| Local services | Loopback daemon/bridge and RPC | `sidecars/daemon/`, `cdp.js` | daemon/security/omni tests | Implemented (source) | Real-host lifecycle, port collision, crash recovery |
| Storage safety | Preserve host profile, conversations and sessions | installer/daemon/storage modules | storage, uninstall, archive, security tests | Implemented (automated) | Real-host backup/upgrade/rollback acceptance; no DB/session access during this audit |
| Installer | Windows/macOS/Linux packaging | `installer/`, `scripts/build-*` | installer/macos-installer/bundle tests; CI artifact checks | Partial | Native Apple Silicon and Windows install/upgrade/uninstall E2E |
| Release | Tag/version validation, payload denylist, checksums/notices | `scripts/`, workflows, notices | release-tag, bundle, repo hygiene tests | Implemented (source) | Provenance/legal sign-off and inspect actual release artifacts |
| Upstream | Update tracking and offline translation queue | `scripts/`, `docs/UPSTREAM_AUTOMATION_TH.md` | upstream automation + translation tests | Implemented (source) | Human triage of upstream changes; no automated guessed translation |
| Compliance | GPL/NOTICE/vendor provenance | `NOTICE`, `THIRD_PARTY_NOTICES.md`, audit docs | hygiene checks and blob inventory | Partial | Classify unmatched vendor files and legal owner sign-off |

## Priority work required for feature completeness

### P0 — Functional correctness and localization

1. Complete a module-by-module hard-coded user-visible string inventory, beginning with Workbench/Studio and host enhancer surfaces.
2. Move user-facing text to locale keys without changing protocol tokens, CSS selectors, API identifiers, model IDs, or command syntax.
3. Add automated checks for missing locale keys, interpolation placeholders, duplicate key overrides, and fallback behavior.
4. Add tests for error, notification, tooltip, empty-state, and accessibility-label paths for each touched module.
5. Validate settings persistence and feature toggles using actual host state, not fixtures alone.

### P1 — Feature behavior and compatibility

1. Run a real-host acceptance pass for Workbench, Omni Viewer, Usage/Request Log, Translator, themes, model selector, and optional modules.
2. Verify all modules fail closed when daemon/host bridge is unavailable; avoid inert controls and misleading success states.
3. Validate performance, GPU lifecycle, memory cleanup, and multi-window behavior on supported hardware.
4. Verify installer upgrade/uninstall/rollback while preserving existing host profile data.

### P1 — Security, provenance, and release

1. Complete vendor provenance classification and legal review.
2. Complete independent source review and human Thai-language review.
3. Close ACP/OpenBot safety acceptance only with explicit user authorization for any host process/settings changes.
4. Inspect CI artifacts and native installer behavior; do not infer host acceptance from CI.

## Explicitly excluded from this audit

- No ACP/provider test or ACP configuration change.
- No OpenBot shutdown, restart, or autostart change.
- No Conversation DB or Sessions access, mutation, export, or migration.
- No production install/restart/rollback.
- No mock data used as evidence of production behavior.

## Completion rule

A feature is complete only when its source implementation, automated regression test, documented user behavior, and applicable host acceptance evidence all agree. Features requiring human/legal review remain Not verified until signed off.


## Host acceptance evidence — 2026-12-03 (read-only)

| Check | Observed result | Acceptance |
|---|---|---|
| Antigravity process | PID 6867, launched with `--remote-debugging-port=0` | Process present; GUI readiness not established |
| CDP `/json/version` | HTTP 200; Antigravity 2.37.0 / Chrome 152; browser WebSocket endpoint returned | CDP endpoint reachable |
| CDP `/json/list` | Empty array (`[]`) | **Blocked** — no page/renderer target available for Prism attach |
| Renderer process scan | No `Antigravity Helper --type=renderer` process found | Consistent with no attachable page target |
| Prism daemon | Installer status reports PID 7098 alive; process is a Sidecar SDK helper child of Host language server PID 7062 | Daemon process alive only; not proof of Host bridge or UI integration |
| GUI window metadata | macOS System Events denied Accessibility access (`-25211`) | Not verified; no UI interaction attempted |
| Sidebar/Workbench | No real Host target to inspect | Not verified; do not mark accepted |
| ACP safety | No ACP provider test/configuration performed; no ACP provider process observed in the targeted scan | Scope preserved; not an ACP acceptance test |

### Host acceptance decision

Host E2E remains **Blocked / Not verified**. The current evidence proves that the Host process and CDP browser endpoint exist, but CDP exposes no page targets and macOS denied window metadata access. Do not restart Host, change Accessibility permissions, enable Sidebar Studio, or alter ACP settings as part of this read-only pass. Resume GUI acceptance only after an Antigravity window/page target is available and the user has granted any required macOS UI-access permission.

### Test run after install

`npm test`: exit code 0; 844 tests total, 827 passed, 0 failed, 17 skipped. Windows-only skips are expected on macOS. This is repository automated-test evidence, not a substitute for Host E2E.

## Workbench localization triage — 2026-12-03 (source-only)

A targeted literal-string scan was performed on `workbench/`, `home-studio-panel.js`, and `host-workbench-enhancer.js` to avoid treating development fixtures as production UI:

- `/` and `/c/*` are routed to `workbench/replica.html`; `workbench/replica.js` explicitly creates a mock React fiber context (`buildMockFiberContext`). These surfaces are a host-mirror/replica and simulation harness, not proof of production Host UI. Their Chinese labels and fixture conversation text are intentionally excluded from the production localization backlog unless the product explicitly promotes the replica to a user-facing feature.
- `/studio` serves `workbench/studio.html` behind the Studio request-security check. Its UI exposes fixture/reset operations, and `workbench/studio.js` calls `/api/studio/fixture` and `/api/studio/reset`; tests verify a separate temporary sandbox root and zero global permission writes. Treat this as an isolated developer acceptance harness, not production UI copy.
- `/legacy` serves `workbench/index.html`, an engineering/visual preview with explicit demo controls. Its literals should be tracked as preview-localization debt, not silently counted as production Host UI strings.
- `home-studio-panel.js` contains locale-specific embedded strings for multiple locales and one English fallback (`Loading…`) in the quota refresh button. This fallback is a genuine candidate for a locale-key-backed fix and should be covered by a focused regression test before changing it.

Validation on this pass: `npm run validate:locales` passed (345 UI keys × 9 locales; Thai differs from English on all 345 keys); `npm run test:gates` passed (3/3). No UI text or runtime behavior was modified in this triage. This classification narrows the P0 string-inventory task to actual production surfaces and prevents mock/replica fixtures from being mistaken for live Host functionality.

## Quota panel Thai fallback hardening — 2026-12-03

- Removed hardcoded English fallback strings from the quota panel refresh button, loading state, empty state, and quota section title. These now resolve from locale keys (`thinkingEllipsis`, `quotaLoading`, `refreshBtnTitle`, `quotaEmptyHint`, `quotaPoolsTitle` / `tabQuotas`) and fail closed to an empty label rather than silently displaying English in a localized UI.
- Added regression coverage in `test/home-studio-models-colors.test.mjs`, including exact Thai values for the loading, refresh, empty-state, and title strings.
- Focused validation: 9/9 tests passed (home-studio model + Thai locale suites); `npm run validate:locales` passed (345 keys × 9 locales, all 345 Thai values differ from English); `npm run test:gates` passed (3/3); `git diff --check` passed.
- Full `npm test` completed with exit code 0 on macOS. Windows-only tests remain intentionally skipped on this host; no Windows runtime acceptance is implied.

## Production UI fallback sweep — 2026-12-03

- Removed remaining hardcoded English fallback labels from the live Home panel (quota period labels, tabs, workspace filter, KPI labels, empty state, model session unit, cache label, and show-less control) and the live Outline trigger accessible label. These controls now rely on the locale catalog rather than silently displaying English in Thai mode.
- Added a regression test that rejects the identified English UI literals in production surfaces and verifies the required Thai catalog keys are present.
- Focused suites: 10/10 passed; locale validation passed (345 UI keys × 9 locales; all 345 Thai values differ from English); gate suite passed (3/3); `git diff --check` passed.
- Full `npm test`: 846 total, 829 passed, 0 failed, 17 skipped; exit code 0. The 17 skips are platform-specific Windows runtime/E2E cases on this macOS host. This does not constitute Windows runtime acceptance.
- This remains source-level and automated acceptance only. Host GUI/Sidebar E2E, independent human Thai review, legal/provenance sign-off, and current GitHub Actions checks remain separate release gates.
