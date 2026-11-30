# Release Gate Status — Obsidian Prism Thai Edition

ตรวจสอบล่าสุด: 2026-11-30  
Repository: `TheerasakPing/obsidian-prism-th`  
Integration branch: `integration/upstream-v1.0.8-beta.3`  
Latest Integration candidate: `d96b1cc8057704c3aff2d5309419f0d2aa77273f`

> เอกสารนี้เป็น engineering status snapshot ไม่ใช่การรับรองทางกฎหมายหรือการอนุมัติ Release

> ขั้นตอนทดสอบบน Apple Silicon และ Antigravity จริงถูกรวมไว้ที่ [Mac / Host QA Checklist](./MAC_HOST_QA_CHECKLIST_TH.md).

## 1. Automated checks — latest candidate d96b1cc

| Check | Run | ผลล่าสุด |
|---|---:|---|
| Locale Validation | `46369439095` | PASS |
| CodeQL — Actions | `46369439296` | PASS |
| CodeQL — JavaScript/TypeScript | `46369439296` | RUNNING ณ เวลาตรวจ |
| CI — Ubuntu 24.04 / Node 22 | `46369439093` | RUNNING ณ เวลาตรวจ |
| CI — Windows / Node 22 | `46369439093` | RUNNING ณ เวลาตรวจ |
| CI — macOS 26 Intel / Node 22 | `46369439093` | RUNNING ณ เวลาตรวจ |

Locale Validation ผ่านบน latest candidate หลัง PR #8 และ #9. CI และ CodeQL JavaScript/TypeScript ยังทำงานอยู่ ณ เวลาปรับปรุงเอกสาร; ห้ามนำผล PASS จาก candidate เก่ามาแทนผลของ commit ปัจจุบัน. GitHub macOS Intel runner ไม่ใช่ native Apple Silicon validation.

หมายเหตุ: workflow `ci.yml` และ `codeql.yml` ตั้ง `pull_request.branches` ไว้เฉพาะ `main`/`master`; การตรวจ latest Integration candidate เกิดผ่าน PR #1 ที่ target `main`.

## 2. Changes already integrated

- PR #2: Thai CLI Statusline, Request Analytics และ ARM64 macOS build support — merged.
- PR #3: ปรับ CI evidence และ QA checklist — merged.
- PR #4: ปรับ Thai coverage และเพิ่ม license audit inventory — merged.
- PR #5: กำหนด `i18n-locales.js` (`UI_TABLE` + `THAI_UI`) เป็น canonical runtime source สำหรับ beta.3 — merged.
- PR #6: เพิ่ม regression check ให้ Thai interpolation placeholders ตรงกับ English — merged.
- PR #7: แยก GPL attribution ออกจาก MIT notice block, เพิ่ม source-lineage spot checks และ refresh release-gate docs — merged.
- PR #8: แก้ Mascot Stage canvas aria-label ให้เปลี่ยนตาม locale — merged.
- PR #9: ปรับ Thai terminology ใน dashboard, cache, quota, Thought และ Omni actions พร้อม assertions — merged.
- PR #1 (Integration → main) ยังคงเปิดอยู่และยังไม่อนุมัติให้ merge.

## 3. License notice consistency finding

การตรวจ `THIRD_PARTY_NOTICES.md` พบว่า copyright ของ `Andrew-liu/antigravity-prism-viewer` (ระบุ GPL-3.0-only ในส่วน attribution) ถูกวางอยู่ภายใน code block ที่มีหัวข้อ “Preserved Upstream MIT License Text”. ทำให้การจัดกลุ่ม license ในเอกสารกำกวมและไม่ถูกต้องตามประเภทที่เอกสารเดียวกันระบุไว้

PR นี้แก้เอกสารโดย:
- นำ copyright ของ Antigravity Prism Viewer ออกจาก MIT license-text block
- แยกเป็นหัวข้อ GPL-3.0-only พร้อม source repository, version และไฟล์ที่ระบุว่า adapt
- เพิ่มรายการ `wycocoyu/agy-context-dashboard` ใน `NOTICE` ให้สอดคล้องกับ origin attribution ใน `THIRD_PARTY_NOTICES.md`
- ย้ำว่า root `LICENSE` เป็นแหล่ง license text ที่ใช้อ้างอิง และยังต้องตรวจ corresponding source กับ release bundle ก่อนแจกจ่าย

การแก้ไขนี้เป็นการจัดเอกสารให้ชัดเจนขึ้น ไม่ใช่ legal clearance และไม่ได้ยืนยันว่าไฟล์ทุกบรรทัดใน CLI มี provenance ครบถ้วนแล้ว

## 4. Vendor provenance still open

Repository inventory แสดง vendor directories ที่ยังต้องทำ source-to-file mapping และยืนยัน license/asset origin อย่างน้อยดังนี้:

- `vendor/clawd-mascot/`
- `vendor/inline-diff/`
- `vendor/periodic-picker/`
- `vendor/sidebar-studio/`
- `vendor/thought-translator/`
- `vendor/wallpaper/`

นอกจากนี้ต้องตรวจ:
- Embedded Gemini / Antigravity SVG ใน `vendor/sidebar-studio/sidebar-client.js`
- Octopath Traveler HD-2D naming และ atlas/assets ใน `vendor/clawd-mascot/`
- `assets/logo.svg` และ screenshots ใน `assets/screenshots/`
- Binary/build tooling ที่รวมใน installer และ generated release bundle

การค้น commit message ด้วยชื่อ vendor directory ไม่พบผลลัพธ์ที่ยืนยัน source lineage ได้ จึงไม่ใช้ absence of results เป็นหลักฐานว่าเป็น original code. ต้องใช้ upstream diff, file-level history, contributor records และ source license ที่ตรงรุ่นจริง.

การตรวจ blob SHA เพิ่มเติมยืนยันว่า `vendor/clawd-mascot/octopath-stage-webgl.js` และ `tavern-atlas-data.js` ตรงกับไฟล์ใน upstream `RMvdesi/obsidian-prism` main ณ เวลาตรวจ; ส่วน `sidebar-client.js` และ `periodic-picker.js` มี blob SHA ต่างจาก upstream main จึงต้องตรวจ diff/history ต่อ. สำหรับ CLI พบว่า `cli/metrics.mjs` ตรงกับ `Andrew-liu/antigravity-prism-viewer` v2.0.1 ทุก byte; `cli/render.mjs` และ `cli/statusline.mjs` มีการแก้ไขจากต้นทาง. รายละเอียด SHA อยู่ใน `docs/RELEASE_LICENSE_AUDIT_TH.md`.

## 5. Thai localization quality

- Structural dictionary coverage: 345/345 keys; Locale Validation ผ่าน.
- Placeholder parity regression: เพิ่มใน PR #6; candidate CI ต้องจบครบทุก platform.
- Human linguistic review ยังไม่เสร็จ โดยเฉพาะคำศัพท์, tone, long strings และ 23 keys ที่มีการ override ซ้ำ.
- Hard-coded strings นอก dictionary, tooltips, notifications, errors, aria labels และ empty states ยังต้อง audit.
- JSON locale catalogs 18 keys ยังคงเป็น parity fixtures; ไม่ใช่ runtime source ของ beta.3.

## 6. Gates requiring the Mac / real host

รายการเหล่านี้ห้ามปิดจาก GitHub CI เพียงอย่างเดียว:

- Native Apple Silicon build / install / launch test
- Antigravity real-host E2E และ Thai UI visual review
- CLI Statusline / Request Analytics บน host จริง
- Installer, upgrade, uninstall และ rollback lifecycle
- ยืนยันว่า profile, database และ sessions เดิมคงอยู่
- ตรวจ runtime logs และ diagnostics โดยไม่ใช้ mock data

## 6A. Remaining non-Mac sign-offs

งาน source-level ที่ทำได้โดยไม่ใช้ Mac ได้ดำเนินการต่อแล้ว แต่ยังมีงานที่ไม่ใช่ Mac gate ซึ่งต้องอาศัยผู้รับผิดชอบภายนอก:
- Native Thai reviewer ต้องตรวจรับคำแปล 345 keys และคำศัพท์/23 overrides; model-assisted review ไม่ใช่ human sign-off.
- ผู้รับผิดชอบ license/legal ต้องยืนยัน source-to-vendor mapping, embedded asset rights, GPL corresponding source, SBOM/build tools และ notices ใน release bundle.
- Full repository-wide hard-coded UI audit ยังต้องทำต่อ; การตรวจไฟล์หลักเป็น spot check ไม่ใช่ complete scan.

## 7. Release decision

**Current status: NOT READY FOR RELEASE**

เงื่อนไขก่อนพิจารณา:
1. CI matrix candidate ผ่านครบทุก platform
2. Vendor source-to-file provenance และ license notices ครบ
3. Branding / embedded assets ผ่านการตรวจสิทธิ์และแนวทางเครื่องหมายการค้า
4. Corresponding source, build scripts, SBOM/source inventory และ release artifact notices พร้อม
5. Human Thai review และ hard-coded UI audit เสร็จ
6. Native Apple Silicon + real Antigravity Host QA ผ่าน
7. ผู้ดูแลโครงการอนุมัติ PR #1 แยกต่างหาก

ห้าม merge PR #1 เข้า `main` หรือสร้าง Release จนกว่า gate ข้างต้นจะมีหลักฐานและได้รับอนุมัติ.
