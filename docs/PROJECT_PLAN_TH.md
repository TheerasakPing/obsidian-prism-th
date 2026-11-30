# แผนโครงการและ PRD — Obsidian Prism Thai Edition

- Repository: `TheerasakPing/obsidian-prism-th`
- Upstream: `RMvdesi/obsidian-prism`
- เป้าหมายภาษา: Thai-first (`th-TH`) พร้อม English (`en-US`)
- สถานะ: Integration branch รวม Thai CLI Statusline และ Request Analytics แล้ว; กำหนด `i18n-locales.js` (`UI_TABLE` + `THAI_UI`) เป็น canonical runtime source สำหรับ beta.3 และยืนยัน structural Thai coverage 345/345 keys แล้ว; ยังเหลืองาน human linguistic review, hard-coded UI audit, vendor provenance, Host QA และ Release Gates

## 1. วิสัยทัศน์

สร้างรุ่นภาษาไทยที่ผู้ใช้ภาษาไทยสามารถติดตั้ง ตั้งค่า และใช้งานความสามารถของ Obsidian Prism ได้โดยไม่ต้องพึ่งการแปล UI ด้วยตนเอง พร้อมรักษาพฤติกรรมเดิมของ upstream และเปิดให้สลับเป็นภาษาอังกฤษได้

## 2. ขอบเขตผลิตภัณฑ์

### ต้องมี (P0)
1. ภาษาไทยเป็นค่าเริ่มต้นเมื่อยังไม่มีค่าภาษาที่ผู้ใช้เลือก
2. สลับภาษาไทย/อังกฤษได้จาก Settings
3. แปล UI, Settings, dialogs, tooltips, notifications, empty states และ error messages
4. ใช้ locale keys แทนข้อความ hard-coded ในส่วนที่แก้ไข
5. ตรวจ locale parity: keys ต้องตรงกันและไม่มีค่าที่หาย
6. แสดงผลภาษาไทยถูกต้องทั้ง light/dark themes และหน้าต่างขนาดต่าง ๆ
7. รักษา upstream attribution, GPL terms, NOTICE และ third-party notices

### ควรมี (P1)
- คู่มือภาษาไทยและ README ภาษาอังกฤษ
- คำศัพท์มาตรฐานและ glossary สำหรับศัพท์เทคนิค
- ตรวจสอบ placeholder, interpolation, pluralization และข้อความยาว
- เพิ่ม CI สำหรับ locale validation และ upstream regression tests

### อาจมี (P2)
- เพิ่ม locale อื่นเมื่อ Thai/English เสถียร
- ระบบช่วยผู้ร่วมแปลและรายงานคำแปลที่ไม่เหมาะสม
- ภาพหน้าจอและคู่มือเริ่มต้นภาษาไทย

## 3. ข้อกำหนดด้านภาษา

- ใช้ภาษาไทยที่กระชับ เป็นธรรมชาติ และคงความหมายเชิงเทคนิค
- คงชื่อผลิตภัณฑ์ ชื่อโมเดล คำสั่ง CLI, API, file path และ code identifier ตามต้นฉบับ
- ใช้คำศัพท์เดียวกันตลอดแอป
- ห้ามแปลค่าที่เป็น protocol, enum, key, selector, CSS class หรือ machine-readable token
- ห้ามตัด placeholder เช่น `{name}`, `%s`, `{{value}}` หรือ ICU expressions
- ภาษาอังกฤษต้องเป็น fallback เมื่อ key ในภาษาไทยขาด แต่ CI ต้องรายงาน key ที่ขาดเสมอ

## 4. ข้อกำหนดด้านคุณภาพ

- ไม่เปลี่ยน business logic เพียงเพื่อให้แปลข้อความได้
- ไม่ลบ feature หรือเปลี่ยน default behavior โดยไม่มีเหตุผลและ regression test
- ไม่ใช้ mock data ในการยืนยันการทำงาน
- การเปลี่ยนแปลงทุกส่วนต้องมีหลักฐาน: diff, test output และขั้นตอนทำซ้ำ
- ทดสอบบน host application จริงก่อนประกาศว่าใช้งานได้

## 5. แผนดำเนินงาน

### Phase 0 — Repository foundation
- [x] สร้าง public repository
- [x] เพิ่มเอกสารและโครงสร้าง locale
- [x] ตรวจสอบ license, NOTICE และ third-party notices เบื้องต้น; จัดทำ inventory แล้ว แต่ยังต้องยืนยัน provenance ของ vendor modules และตรวจเงื่อนไขแจกจ่ายก่อน release
- [x] บันทึก upstream commit SHA และ release baseline ใน `docs/UPSTREAM_AUDIT_TH.md`

### Phase 1 — Upstream baseline
- [x] ตรวจ upstream tree, package metadata และบันทึก baseline SHA
- [x] นำ source upstream commit 41cc4817bf6da79688236f42905450bdf93f40b1 เข้ามาใน integration branch โดยรักษา Git merge provenance
- [x] ตรวจ package scripts, dependency metadata, installers และ test suite inventory
- [x] รันทดสอบ upstream suite: 790 passed / 1 failed (local Swift SDK lacks x86_64 compatibility libraries) / 17 skipped
- [x] จัดทำ source-to-localization inventory (`docs/LOCALIZATION_INVENTORY_TH.md`)

### Phase 2 — Localization architecture
- [x] ระบุ i18n runtime และจุดเรียกข้อความหลัก; บันทึก architecture map และ counts ใน `docs/LOCALIZATION_INVENTORY_TH.md`
- [x] กำหนด canonical locale source สำหรับรุ่นปัจจุบันเป็น `i18n-locales.js` (`UI_TABLE` + `THAI_UI`) เพราะเป็น runtime source จริง; JSON scaffold 18 keys คงไว้เป็น parity fixture เท่านั้น ยังไม่ migrate runtime ก่อนผ่าน Host QA
- [x] เพิ่ม locale resolver โดย default เป็น `th-TH`
- [x] เพิ่ม fallback `en-US`
- [ ] ย้ายข้อความ hard-coded เป็น locale keys ทีละส่วน
- [ ] พิจารณา migration จาก JS locale source ไป JSON catalog เป็นงานแยก หลัง Host QA และมี generator/tests ที่ป้องกัน key/order/placeholder drift
- [x] เพิ่ม locale parity validator สำหรับ locale JSON scaffold; คง JSON 18-key catalogs เป็น parity fixtures เท่านั้น ส่วน canonical runtime source ของ beta.3 คือ `i18n-locales.js` ตามการตัดสินใจวันที่ 2026-11-30

### Phase 3 — Thai localization
- [x] เติมค่า Thai UI dictionary ครบ 345/345 keys ตาม `THAI_UI`; Locale Validator ยืนยันค่าไทยต่างจาก English ครบ 345 keys (ยังต้อง human linguistic review)
- [x] เพิ่ม Thai ใน Settings selector และ schema; ตรวจ dialogs ทั้งหมดต่อใน Host QA
- [x] ตรวจแก้คำศัพท์/ข้อความที่คลาดเคลื่อนใน dashboard, quota, cache, Thought และ Omni actions ผ่าน PR #9; [ ] ให้ native Thai reviewer ตรวจรับคำแปลทั้ง 345 keys รวม 23 keys ที่มี override ภายหลัง
- [x] แก้ aria-label ของ Mascot Stage ให้เปลี่ยนตาม locale และเพิ่ม regression guard ผ่าน PR #8; [ ] ตรวจ coverage ของ tooltips, notifications, errors, aria labels และ empty states ให้ครบทุกเส้นทาง
- [x] มี README ไทย/อังกฤษและเอกสารโครงการ; release notes ภาษาไทยยังต้องทำก่อน release
- [ ] ตรวจคำศัพท์และความสอดคล้องโดย reviewer ภาษาไทย

### Phase 4 — Visual and functional QA
- [ ] ตรวจฟอนต์ไทยและ fallback font stack
- [ ] ตรวจ line-height, baseline, wrapping และ truncation
- [ ] ตรวจ responsive layout และข้อความยาว
- [ ] ทดสอบ light/dark themes
- [ ] ทดสอบ feature regression และ installer/uninstaller
- [ ] ทดสอบบน Antigravity จริงทั้งระบบที่รองรับ upstream

### Phase 5 — Release
- [ ] ตรวจ license obligations และ source distribution
- [ ] สร้าง release artifacts จาก source ที่ตรวจสอบแล้ว
- [ ] แนบ checksums และ build provenance
- [ ] เผยแพร่ changelog และ known issues
- [ ] ไม่เรียก release ว่า official

## 6. Definition of Done

งาน localization จะถือว่าเสร็จเมื่อ:
1. locale validation ผ่านและไม่มี key ขาดโดยไม่ตั้งใจ
2. ไม่มี placeholder เสียหรือข้อความ UI หลักหลุดเป็นภาษาที่ไม่คาดหมาย
3. test suite ที่เกี่ยวข้องผ่าน พร้อมบันทึกผลจริง
4. ทดสอบ host application จริงและแนบหลักฐาน
5. license/NOTICE/third-party notices ครบ
6. README ระบุ compatibility, installation, rollback และ known issues ตามจริง

## 7. ความเสี่ยง

- Upstream เปลี่ยน DOM/selector ทำให้ localization hook ใช้ไม่ได้
- ภาษาไทยมีความยาวต่างจากจีน/อังกฤษและทำให้ layout ล้น
- การคัดลอกไฟล์ vendor อาจมี license แยกจาก GPL หลัก
- การเปลี่ยน locale อาจกระทบ host UI หรือ extension อื่น
- การอัปเดต upstream อาจชนกับ patch ภาษาไทย

ลดความเสี่ยงด้วย baseline tests, minimal patches, locale isolation, attribution inventory และการบันทึก upstream SHA ทุกครั้ง


## Progress update — Thai locale runtime (2026-11-27)

- [x] เพิ่ม locale `th-TH` เป็นภาษาที่ 9 และตั้งค่าเริ่มต้น Thai Edition
- [x] (บันทึกประวัติ 2026-11-27; superseded 2026-11-30) รายงานเดิม 333/345 keys; ตรวจ source ล่าสุดแล้วพบ Thai values ครบ 345/345 keys ตาม `THAI_UI`
- [x] เพิ่ม Thai ใน Home Studio, Usage Analytics, Storage Archive Workbench, Pulse fallback, Omni Viewer, Prompt Suggester, Effort Slider และ Host Workbench; Antigravity host DOM translation เป็นขอบเขตแยก
- [x] เพิ่ม regression tests; vendor/i18n targeted suite ผ่าน 124 tests (0 failures)
- [x] Locale validation และ `git diff --check` ผ่าน
- [x] Full suite evidence เดิมจาก 2026-11-27: 812 tests, 794 passed, 1 failed, 17 skipped (ข้อจำกัด Swift SDK x86_64 บนเครื่องเดิม); superseded by PR #2 full-suite evidence: 821 total, 804 passed, 0 failed, 17 skipped. ต้องรันซ้ำบนเครื่อง M-series ปัจจุบันก่อน Host QA
- [ ] ทดสอบ UI บน Antigravity จริงและทำ build/install smoke test เมื่อมี Xcode เต็มชุด


## Progress update — CI and integration evidence (2026-11-30)

- [x] Merge Thai CLI Statusline, Request Analytics และ ARM64 macOS build support เข้า `integration/upstream-v1.0.8-beta.3` ผ่าน PR #2 (squash merge).
- [x] GitHub CI บน merge commit `f2b7ac7f84a8b91d472f5f3ecddc5bf4c039b1de`: Node.js 22 ผ่านครบ Ubuntu 24.04, macOS 26 Intel และ Windows.
- [x] CodeQL ผ่านทั้ง JavaScript/TypeScript และ GitHub Actions.
- [x] Locale Validation ผ่าน.
- [x] Local test evidence ก่อน merge: 804 passed, 0 failed, 17 skipped; focused CLI/analytics tests 9/9; macOS installer tests 8/8; ARM64 app build และ codesign/plutil checks ผ่าน.
- [ ] Sync และตรวจสอบ working tree บน Mac หลังเครื่องกลับมาใช้งานได้.
- [ ] Host QA บน Antigravity จริง รวม Thai UI, CLI Statusline, Request Analytics, installer lifecycle และการคงอยู่ของ Sessions/Database.
- [x] ตัดสินใจ canonical locale source เป็น `i18n-locales.js` แล้ว; [ ] ตรวจ hard-coded strings / tooltip / notification / error coverage ให้ครบ
- [ ] ตรวจ dependency/vendor license และจัดทำ release notes, checksums, provenance ก่อน Release.

**ข้อจำกัดของหลักฐาน:** GitHub Actions ยืนยัน automated CI บน Ubuntu, macOS Intel และ Windows เท่านั้น ไม่ใช่การทดสอบ Antigravity host จริงหรือการทดสอบ Apple Silicon M-series แบบ native. ห้ามถือว่า Host QA หรือ Release Gate ผ่านจากผล CI เหล่านี้.


## Progress update — localization and license inventory (2026-11-30)

- [x] ตรวจ source `i18n-locales.js`: `UI_TABLE` มี 345 keys และ `THAI_UI` มี 345 unique keys; runtime เติมค่า locale index 8 ให้ครบก่อน export.
- [x] GitHub Locale Validation รายงาน `345 keys × 9 locales` และ Thai values ต่างจาก English ครบ 345 keys.
- [x] แก้ข้อมูลเก่า 333/345 ในเอกสารให้ตรงกับ source ปัจจุบัน; ความครบถ้วนเชิงโครงสร้างไม่ใช่การรับรองคุณภาพภาษาโดยผู้เชี่ยวชาญ.
- [ ] Human linguistic review สำหรับคำศัพท์, placeholders, tone และ 23 keys ที่มีการ override ซ้ำภายหลัง.
- [ ] ตรวจ hard-coded strings, tooltip, aria-label, notification, error และ empty-state นอก UI dictionary.
- [x] ตรวจ metadata: root project ระบุ GPL-3.0-only; package.json ไม่มี npm dependencies; repository tree ไม่มี package-lock / npm shrinkwrap.
- [ ] ยืนยัน provenance และ license สำหรับทุก vendor module; ตรวจการเก็บ source, notices, attribution และเงื่อนไข GPL ก่อนเผยแพร่ artifact.
- [ ] ตรวจ legal wording ใน NOTICE โดยผู้รับผิดชอบด้านกฎหมาย/ใบอนุญาตก่อน release.

**Evidence:** Integration branch commit `68ab944670897305421fac5e630bd308831c4569`; GitHub Locale Validation run `46364053194`. See `docs/RELEASE_LICENSE_AUDIT_TH.md`.


## Locale source decision — 2026-11-30

สำหรับรุ่น `1.0.8-beta.3` ให้ `i18n-locales.js` เป็น canonical runtime source (UI_TABLE + THAI_UI). เหตุผลคือทุก consumer ปัจจุบันอ่าน runtime module นี้โดยตรง ขณะที่ `locales/en-US/messages.json` และ `locales/th-TH/messages.json` มีเพียง 18 keys และยังไม่ถูก import เข้า runtime.

คง JSON files ไว้เป็น parity/metadata fixture ในระยะนี้ ไม่ลบและไม่ทำ migration ก่อน Host QA. หากจะย้ายเป็น JSON-first ในอนาคต ต้องทำ generator หรือ loader ที่รักษา locale ordering, fallback, placeholders, early-boot byte budget และ regression tests ให้ครบ.


## Non-Mac source QA update — 2026-11-30

- [x] ตรวจ DOM output points ใน `settings-panel.js`, `home-studio-panel.js`, `ui-runtime.js` และ `sidecars/daemon/main.mjs` สำหรับ aria-label, title, tooltip, notifications และข้อความที่สร้างแบบ dynamic.
- [x] แก้ Mascot Stage canvas accessible name ให้ใช้ `mascotStageTitle` ตาม locale ตอนสร้างและตอน sync; PR #8 merged.
- [x] แก้ Thai dictionary ที่มีความหมายผิด/ไม่ชัดเจน 24 keys (Sessions, Messages, Active days, Favorite model, subagents, Cache, Quota, Thought, Omni actions, local-session note และอื่น ๆ); PR #9 merged.
- [x] เพิ่ม regression assertions สำหรับคำแปลสำคัญ และคง placeholder parity validation.
- [ ] Native Thai reviewer sign-off สำหรับ dictionary ทั้ง 345 keys; AI-assisted editorial review ไม่ใช่การรับรองโดยเจ้าของภาษา.
- [ ] Full repository-wide hard-coded string inventory remains open; source-level spot checks are not a complete scan of all dynamic surfaces.


## Source QA completion update — 2026-11-30

- [x] PR #8: Mascot Stage canvas `aria-label` follows active locale at creation and locale sync; regression guard added.
- [x] PR #9: Refined 24 Thai UI strings covering session/message metrics, cache/quota, Thought terminology, Omni actions, local session scope and empty states; assertions added.
- [x] Locale Validation run `46369439095` passed for Integration candidate `d96b1cc8057704c3aff2d5309419f0d2aa77273f`.
- [ ] Latest CI run `46369439093` and CodeQL run `46369439296` were cancelled before completion; rerun required before considering this candidate validated.
- [ ] Native Thai reviewer sign-off and legal/license owner review remain external non-Mac gates.
- [ ] Native Apple Silicon / Antigravity host QA is tracked in `docs/MAC_HOST_QA_CHECKLIST_TH.md`.
