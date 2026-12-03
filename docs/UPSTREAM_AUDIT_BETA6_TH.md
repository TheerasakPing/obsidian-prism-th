# รายงาน Upstream Diff Audit — v1.0.8-beta.6

วันที่ตรวจสอบ: 2026-11-28
Repository ต้นฉบับ: https://github.com/RMvdesi/obsidian-prism
Upstream tag: `v1.0.8-beta.6`
Upstream commit: `e1845e83f04743aa44c831bf33d92b5444813f41`
Baseline ของ Thai Edition: `41cc4817bf6da79688236f42905450bdf93f40b1`
Local integration HEAD ก่อนตรวจ: `4de34dc5763799493302db2b3d522a907845a973`

## 1. สรุปผล

**มีอัปเดตสำคัญและควรนำเข้า แต่ยังไม่ควร merge หรือ release ทันที**

จาก beta.3 ถึง beta.6 เปลี่ยน 339 ไฟล์ (+109,521 / -63,009 บรรทัด) ครอบคลุม Core, Daemon, Channel Registry, Installer, Security, Localization, UI และ Tests ไม่ใช่เพียงการเพิ่มฟีเจอร์เฉพาะจุด

| ช่วงเวอร์ชัน | ไฟล์เปลี่ยน | เพิ่ม / ลบ |
|---|---:|---:|
| beta.3 → beta.4 | 296 | +73,234 / -50,460 |
| beta.4 → beta.5 | 155 | +24,978 / -12,408 |
| beta.5 → beta.6 | 148 | +17,765 / -6,597 |
| beta.3 → beta.6 | 339 | +109,521 / -63,009 |

## 2. รายการที่แนะนำให้นำเข้า

### P1 — ควรนำเข้าเป็นชุดเดียว (มี dependency ระหว่างโมดูล)

- **Microkernel / Channel Registry:** แยก `cdp.js` และ Daemon เป็น `src/` แบบมีขอบเขต, explicit composition, session FSM และ registry ของ 16 delayed channels
- **Config schema:** `src/config/schema.cjs` เป็นแหล่งจริงของ config; ต้องรักษา parity กับ `config.example.json`, Windows C# และ macOS Swift (ปัจจุบันทดสอบ 56 keys)
- **Atomic upgrade / sync manifest:** `install-manifest.cjs` และ `sync-manifest.cjs` ทำให้ `src/**` ถูก sync/packaging ครบ ลดความเสี่ยงอัปเดตแล้ว Daemon ขาดโมดูล
- **Security hardening:** SSRF/DNS rebinding, path/symlink/junction guards, log redaction, CDP allowlist, zero runtime `innerHTML` และ installer hardening
- **Runtime / compiler:** shared DOM bus, CSS flatten/pack, channel teardown/error boundaries, cache invalidation และ performance gates

### P2 — นำเข้าหลัง Core ผ่าน

- 300Hz / Wave P3 performance, GPU transition fixes, zero runtime universal-via-`:is`
- Project Partitions Channel 17 (default off), Home Glow แยกจาก Ripple
- Conversation wallpaper scrim `convOverlay`, video wallpaper fixes
- Custom chat/code fonts, ignoreReducedMotion, model glyphs และ Sidebar/Inline Diff polish
- Thought Translator Google/Bing fallback และ GPT-5/o-series parameter compatibility

## 3. จุดเสี่ยงเฉพาะ Thai Edition

### R1 — Locale collision (BLOCKER)

Upstream beta.6 มี Turkish (`tr`) เป็น locale ที่ 9 ส่วน Thai Edition ใช้ช่องลำดับที่ 9 สำหรับ `th-TH` อยู่แล้ว การนำ `i18n-core.js`, `i18n-locales.js`, `src/runtime/i18n-tr-locale.js` และ host-i18n เข้ามาตรง ๆ จะชน index/locale resolver และมีโอกาสแสดงภาษาไม่ตรง

**แนวทาง:** เก็บ Thai เป็น locale หลักเดิมและเพิ่ม Turkish เป็น locale ที่ 10; ปรับทุก locale table, resolver, settings selector, host/Swarm/Inline Diff/Omni/effort/workbench translations และ tests ให้ใช้ mapping ที่ชัดเจน ห้ามอาศัย index แบบ hard-coded โดยไม่ตรวจครบทุก call site

### R2 — Thai payload / Channel 1 budget (BLOCKER)

Thai Edition เคยมี Channel 1 payload 546,914 bytes ภายใต้ hard limit 546,954 bytes ขณะที่ upstream beta.4+ ย้ายโมดูลไป channels และกำหนดงบ Channel 1 ต่ำกว่า 390 KB

**แนวทาง:** วัด payload ใหม่จาก compiler จริงหลังย้าย locale; รักษาความครบ 345 Thai UI keys และตรวจทุก delayed channel ไม่แก้โดยลดคำแปลหรือปิดฟีเจอร์แบบเงียบ ๆ

### R3 — Updater ชี้ไป Repository ต้นฉบับ (BLOCKER)

Upstream `sidecars/daemon/update-service.mjs` กำหนด `GITHUB_REPO = 'RMvdesi/obsidian-prism'` ซึ่งจะทำให้ระบบตรวจ Release ของต้นฉบับ ไม่ใช่ Thai Edition หากนำเข้าตรง ๆ อาจอัปเดตทับ Thai build ด้วยแพ็กเกจ upstream

**แนวทาง:** เปลี่ยน release/update source ให้ชี้ `TheerasakPing/obsidian-prism-th` หรือปิด automatic apply จนกว่าจะมี release pipeline ของ Thai Edition ที่ตรวจ SHA-256 และ compatibility ครบ; อย่าสับสนกับ Addon Registry ที่อาจตั้งใจดาวน์โหลด add-ons จาก upstream และต้อง audit แยกต่างหาก

## 4. ผลตรวจสอบและทดสอบ upstream แบบแยก worktree

ตรวจ source ที่ commit `e1845e8` ใน detached worktree `/private/tmp/obsidian-prism-upstream-beta6-audit` เพื่อไม่แตะ working tree ของ Thai Edition

| การตรวจ | ผล |
|---|---:|
| `npm run test:gates` | PASS — 28/28 |
| `npm run version:check` | PASS — 25 version anchors |
| `npm test` | 1,169 tests: 1,140 pass / 10 fail / 19 skip |

Failure ที่พบซ้ำได้เมื่อรัน test files แยก:

1. **2 tests — purge usage cache override:** `remove.js` และ `uninstall-and-storage` ไม่ลบ `PRISM_USAGE_CACHE_PATH` ที่ผ่าน safe override ตาม acceptance test
2. **7 tests — wallpaper:** config path override, media blob/picker, red-team TOCTOU/path boundary และ video/scrim behavior มี assertion ไม่ผ่าน
3. **1 test — macOS universal build:** Swift linker ไม่สามารถสร้าง `x86_64-apple-macos11.0` Watcher ได้ เพราะ Command Line Tools/SDK ในเครื่องนี้ขาด Swift compatibility libraries สำหรับ x86_64

รายการเหล่านี้เป็น **upstream baseline failures ที่ต้อง triage ก่อน release** ไม่ควรลด/ข้าม test เพื่อให้ตัวเลขผ่าน และยังไม่ควรสรุปว่าเป็นปัญหาจาก Thai Edition เพราะทดสอบบน upstream worktree แยกแล้ว

ข้อจำกัด platform: 19 tests ถูก skip ตาม platform (ส่วนใหญ่ Windows-only) จึงยังต้องใช้ Windows CI/เครื่องจริงยืนยัน C# installer, Watcher และ shortcut flows

## 5. ข้อกำหนดด้านการนำเข้าและการเผยแพร่

- คง package identity ที่ Antigravity ใช้ติดตั้งได้ แต่ต้องตรวจ `package.json`, `plugin.json`, repository metadata, release workflow และ updater target ให้เป็น Thai Edition อย่างสอดคล้อง
- ห้ามเปลี่ยน updater ให้ชี้ upstream official โดยไม่ตั้งใจ; แยก release updater ออกจาก Addon Registry allowlist ที่อาจต้องใช้ upstream source
- คง `LICENSE`, `NOTICE`, `THIRD_PARTY_NOTICES.md`, copyright headers และ attribution ของ upstream/ชุมชนทุกส่วน
- เก็บ local macOS path guard fixes ที่รองรับ `/tmp → /private/tmp` symlink โดยตรวจเทียบกับ upstream implementation ใหม่ ห้ามทิ้ง regression protection
- อย่าแก้ native installer binary/ติดตั้งทับ Antigravity ระหว่าง audit; ต้องทำ backup และ acceptance test แยกก่อน
- ทุกการเปลี่ยนแปลงต้องผ่าน gates, locale validation, bundle budgets, full suite และ platform CI

## 6. แผนดำเนินการที่แนะนำ

1. สร้าง branch ใหม่ `integration/upstream-v1.0.8-beta.6` โดยคง beta.3 branch และ working changes เดิมไว้
2. รวม upstream เป็นชุดเดียวเพื่อรักษา dependency/provenance; resolve conflict ใน Thai locale, README, package metadata และ macOS path guards อย่างมี test
3. เพิ่ม Thai เป็น locale ที่ 10 โดยคง Turkish เป็น locale ที่ 9 หรือปรับ mapping ให้ไม่พึ่ง array index; ตรวจทุก UI/host/Swarm/vendor translation surface
4. แก้ updater/release target ให้เป็น Thai Edition และตรวจ Addon Registry allowlist แยกจาก updater
5. ปิด upstream baseline failures ทั้ง 10 รายการหรือบันทึก platform limitation ที่ยอมรับได้โดยผู้ดูแล; ห้ามแก้ test เพื่อซ่อน regression
6. รัน full tests + gates + locale/payload checks; จากนั้นทำ live Antigravity smoke test และตรวจ installer/upgrade/uninstall โดยไม่กระทบ user profile
7. จึงค่อยขออนุมัติ commit/push และเตรียม release

## 7. สถานะ ณ เวลาปิด audit

- [x] Fetch upstream tags และ `upstream/main`
- [x] ยืนยัน beta.6 SHA และ diff range จาก beta.3
- [x] ตรวจ release notes, architecture, locale, config schema และ updater targets
- [x] ทดสอบ upstream ใน detached worktree แยก
- [x] บันทึก audit report
- [ ] Merge/import source เข้าสู่ Thai Edition
- [ ] แก้ locale collision และ updater target
- [ ] แก้/triage 10 upstream test failures
- [ ] ทดสอบ live host และ native installers

**ไม่มีการ merge, commit, push, release หรือเปลี่ยนไฟล์ติดตั้งจริงในขั้นตอน audit นี้** งานที่แก้ค้างอยู่ใน `README.md`, `i18n-locales.js` และ `test/thai-locale.test.mjs` ยังคงอยู่ใน working tree เดิม
