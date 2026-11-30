# Source-to-Localization Inventory — Obsidian Prism Thai Edition

ตรวจสอบเมื่อ: 2026-11-30
Branch: `integration/upstream-v1.0.8-beta.3`
Upstream baseline: `41cc4817bf6da79688236f42905450bdf93f40b1`

## 1. Executive summary

**สถานะ: เปิดภาษาไทยเป็นค่าเริ่มต้นของ Thai Edition แล้ว — source ปัจจุบันมี Thai values ครบ 345/345 UI keys** โดย Locale Validator ยืนยันว่า Thai values ต่างจาก English ครบ 345 keys; ยังต้องทำ human linguistic review และตรวจ UI strings นอก dictionary

- ระบบ UI localization เดิมใช้ JavaScript table ใน `i18n-locales.js` ไม่ได้อ่าน `locales/*/messages.json`
- ระบบ locale metadata และ runtime รองรับ 9 ภาษาแล้ว: `zh-CN`, `zh-TW`, `en`, `ja`, `ko`, `es`, `fr`, `de`, `th-TH`
- `UI_TABLE` มี 345 message keys; runtime เติม Thai values จาก `THAI_UI` ให้ครบ 345 unique keys; Locale Validator ตรวจว่าค่า index 8 ต่างจาก English index 2 ครบ 345 keys
- `th-TH` ถูก normalize เป็นภาษาไทยแล้ว; source ปัจจุบันมีค่า Thai ครบทุก key ใน `UI_TABLE`; fallback English ยังคงเป็น safety net เมื่อเกิด key ที่ไม่มีค่า
- Settings language selector, settings schema, CDP config validators และ tests รองรับ locale ที่ 9 (`th-TH`) แล้ว
- Runtime มี early-boot locale slice 77 keys; เพิ่ม Thai แล้วและผ่าน Channel 1 size gate (546,914 bytes จากเพดาน 546,954 bytes)

## 2. Localization architecture map

| Layer | Source files | Current behavior | Thai work required |
|---|---|---|---|
| Language metadata | `i18n-core.js` | 9 language IDs, labels, normalization, Intl/HTML lang mapping | เพิ่ม `th-TH`, label `ไทย`, metadata และ aliases แล้ว |
| Main UI dictionary | `i18n-locales.js` | `UI_TABLE` มี 345 keys × 9 locales; `THAI_UI` เติม Thai values ครบ 345 unique keys | เพิ่ม Thai table, formatters และ helper formats แล้ว; ยังต้อง human review |
| Settings selector | `settings-panel.js` | Language options sourced from `i18nCore.LANG_OPTIONS` | เพิ่ม Thai option แล้ว; ค่าเริ่มต้น Thai Edition เป็น `th-TH` |
| Settings schema | `settings-panel.js` | `language` allowlist มี 9 locales; default เป็น `th-TH` | เพิ่ม `th-TH`; ตั้งค่า default Thai Edition เป็น `th-TH` แล้ว |
| Config transport | `cdp.js` | `language` and `lang` validators รองรับ 9 locales | เพิ่ม Thai ใน validators และ boot config paths แล้ว |
| Main UI runtime | `ui-runtime.js` | `getLang()` normalizes selected/browser language; `uiText()` reads full locale module | รองรับ Thai ใน normalization, html lang, early runtime and generated strings |
| Early boot slice | `cdp.js`, `ui-runtime.js` | 77 runtime UI keys are sent before full locale module loads; has separate compact formatter tables | เพิ่ม Thai values; 77-key slice ผ่าน size gate และมี regression tests แล้ว |
| Daemon locale | `sidecars/daemon/main.mjs` | Independent language resolver for storage/daemon status messages | เพิ่ม Thai resolution แล้ว; ตรวจข้อความ dynamic เพิ่มเติมต่อ |
| Home/feature panels | `home-studio-panel.js`, `settings-panel.js`, `ui-runtime.js` | Main panels consume `getUiStrings()`; Home Studio also has a separate compact locale table | เพิ่ม Thai ในทั้ง main dictionary และ Home Studio's separate table แล้ว; audit aria labels/remaining literals ต่อ |
| Host UI translation | `vendor/host-i18n/host-i18n-runtime.js`, `vendor/host-i18n/swarm-i18n-runtime.js` | Separate host DOM translator with Chinese-provider detection/yield behavior; not the Prism UI dictionary | Treat as separate scope; do not assume translating Prism UI translates Antigravity host UI |
| Usage analytics | `usage-core.js` | Separate 9-locale labels for ranges, dates, quota pace and ETA | เพิ่ม Thai เป็น locale ที่ 9 และแปล ranges, date formatting, quota labels/ETA แล้ว |
| Storage archive Workbench | `sidecars/daemon/conversation-archive.mjs` | Independent 9-locale report dictionary | เพิ่ม Thai labels/report templates and language normalization; tests cover Thai |
| Pulse fallback widget | `vendor/pulse-dashboard/inline-fallback.js` | Independent provider-facing fallback labels | เพิ่ม Thai fallback labels and `th-TH` resolver; compatibility widget is separate |
| Omni Viewer | `vendor/omni-viewer/workbench-page.mjs`, `omni-client.js`, `omni-server.mjs` | Independent 8+1 locale tables and server allowlist | เพิ่ม Thai Workbench dictionary, client fallback, server allowlist and tests |
| Prompt Suggester | `vendor/prompt-suggester/suggester-settings-ui.js`, `suggester-service.mjs` | Independent 8-locale settings and service resolver | เพิ่ม Thai dictionary (38 keys) and service normalization |
| Effort Slider / Host Workbench | `vendor/effort-slider/upstream-client.js`, `host-workbench-enhancer.js` | Separate fallback dictionaries for slider and sidebar controls | เพิ่ม Thai labels and locale normalization แล้ว |
| Locale JSON scaffold | `locales/en-US/messages.json`, `locales/th-TH/messages.json` | 18 keys each; validated for parity but not imported by runtime | Keep as parity fixture for 1.0.8-beta.3; do not treat as canonical runtime source |

## 3. Verified counts and behavior

- `i18n-core.js`: 9 `LANG_OPTIONS`; Thai (`th-TH`) is listed with label `ไทย` and is the Thai Edition default.
- `i18n-locales.js`: `LANG_IDS` = 9; `UI_TABLE` = 345 keys; source arrays are initialized for the original 8 locales and then extended with `THAI_UI`; `THAI_UI` has 345 unique keys. CI validator confirms all 345 Thai values differ from English. This is structural coverage, not linguistic sign-off.
- `getUiStrings()` returns 349 keys because it adds derived/helper strings beyond `UI_TABLE`.
- `RUNTIME_UI_KEYS`: 77 keys used for the early boot slice.
- `DICT_ROWS`: empty; `resolveLocaleBundle()` returns no DOM dictionary for `en` and only exposes the supported CJK bundles.
- `getUiStrings('th-TH')` resolves to Thai UI copy; brand/technical identifiers remain in their canonical form; dynamic Swarm and Show More formatters have Thai variants.
- `locales/en-US/messages.json` and `locales/th-TH/messages.json`: 18 keys each; locale parity script passes, but these scaffold JSON catalogs are not yet the source of the main UI dictionary.
- Main UI consumers: `ui-runtime.js`, `settings-panel.js`, `home-studio-panel.js`, and `sidecars/daemon/main.mjs`; independent locale consumers `usage-core.js`, `conversation-archive.mjs`, and Pulse fallback now have Thai support too. Third-party Pulse compatibility UI and Antigravity host UI remain separate scope.
- Main UI boot payload: 77 runtime keys, Thai slice JSON size 2,928 bytes (strings 2,901 bytes); Channel 1 generated payload 546,914 bytes (under the 546,954-byte hard limit).
- Focused Thai/i18n regression run (2026-11-27): 28 passed, 0 failed, 0 skipped.
- GitHub Actions CI matrix (2026-11-30, merge commit `f2b7ac7f84a8b91d472f5f3ecddc5bf4c039b1de`): Node.js 22 full test suite passed on Ubuntu 24.04, macOS 26 Intel, and Windows; CodeQL passed for JavaScript/TypeScript and GitHub Actions; Locale Validation passed. Workflow runs: CI `46364053300`, CodeQL `46364053235`, Locale Validation `46364053194`. This supersedes the earlier 2026-11-27 runner results. GitHub macOS runner is Intel and does not replace native Apple Silicon or Antigravity host QA.
- Additional vendor-locale regression baseline: 124 passed, 0 failed. The known macOS universal Swift build limitation is unchanged.

## 4. Critical compatibility constraints

1. Do not add Thai only to `LANG_OPTIONS`. The same language set is duplicated in settings schema, `cdp.js` validators, locale table indexes, daemon resolution, early-boot slices and tests.
2. Preserve all original eight locale IDs and translations; Thai is appended as locale 9 without changing existing index/order semantics.
3. `isCjkLanguage()` must remain false for Thai. Thai line breaking/font handling must not be routed through CJK-only behavior.
4. Preserve `auto` as a setting value; resolve Thai browser preferences (`th`, `th-TH`, `th_TH.UTF-8`) to `th-TH` without changing legacy `yue` migration.
5. Keep host DOM translation separate from Prism's own interface. The existing host translator has provider detection and rollback protections that must not be bypassed.
6. Keep placeholders, formatting tokens, enum values, API names, CSS selectors and command strings unchanged.

## 5. Recommended implementation order

1. [x] กำหนด locale contract และ fallback policy สำหรับ Thai Edition.
2. [x] เพิ่ม Thai normalization, metadata และ unit tests.
3. [x] เพิ่ม locale ที่ 9; เติม Thai values ครบ 345/345 UI keys; คง technical identifiers และ product terms ตามความเหมาะสม.
4. [x] เพิ่ม Thai ใน early-boot 77-key slice และ compact formatters; ผ่าน Channel 1 byte gate.
5. [x] เพิ่ม Thai ใน Settings, config schema, CDP validators, Home Studio และ daemon.
6. [x] เพิ่ม Thai ใน Usage Analytics, Storage Archive Workbench และ Pulse fallback; มี regression tests.
7. [ ] Host application QA บน Antigravity จริง; ตรวจ Xcode full toolchain แล้ว build universal macOS อีกครั้ง.

## 6. Not in scope for the first Thai UI milestone

- Translating Antigravity's own host interface or third-party extension UI. The separate Pulse compatibility widget remains EN/Chinese-oriented and needs its own pass.
- Translating user-authored prompts, chat content, code, model names, protocol identifiers or upstream technical identifiers.
- Claiming production readiness before testing on the real host application.


## CI refresh — 2026-11-30

- GitHub Actions CI matrix (2026-11-30, merge commit `f2b7ac7f84a8b91d472f5f3ecddc5bf4c039b1de`): Node.js 22 full test suite passed on Ubuntu 24.04, macOS 26 Intel, and Windows; CodeQL passed for JavaScript/TypeScript and GitHub Actions; Locale Validation passed. Workflow runs: CI `46364053300`, CodeQL `46364053235`, Locale Validation `46364053194`. This supersedes the earlier 2026-11-27 runner results noted below. GitHub macOS runner is Intel and does not replace native Apple Silicon or Antigravity host QA.


## Audit refresh — 2026-11-30

- The earlier 333/345 (96.5%) statement was stale and has been superseded by source inspection.
- `THAI_UI` contains 345 unique keys. The runtime appends `THAI_UI[key] || row[2]` into locale index 8 for each `UI_TABLE` row.
- Locale Validation run `46364053194` reported 345 keys × 9 locales and 345 Thai values different from English.
- 23 property names occur more than once across the `THAI_UI` literal and its later `Object.assign` overrides. These may be intentional final wording overrides; they need a reviewer pass.
- Structural completeness does not prove natural Thai, correct technical meaning, placeholder integrity in all dynamic contexts, or visual fit. Those remain open QA items.
- License and vendor provenance findings are tracked in `docs/RELEASE_LICENSE_AUDIT_TH.md`.


## Canonical source decision — 2026-11-30

- Current canonical runtime source: `i18n-locales.js` (`UI_TABLE` + `THAI_UI`).
- `locales/en-US/messages.json` and `locales/th-TH/messages.json` remain 18-key parity fixtures only; runtime does not import them.
- No runtime migration is planned before Antigravity Host QA. A future JSON-first migration must include deterministic generation/loading, locale-order compatibility, placeholder checks, early-boot payload size gates, and regression tests.
