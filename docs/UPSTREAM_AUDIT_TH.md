# รายงานตรวจสอบ Upstream — Obsidian Prism Thai Edition

ตรวจสอบเมื่อ: 2026-11-27
Upstream: https://github.com/RMvdesi/obsidian-prism
Branch: `main`
Commit ที่ตรวจสอบ: `41cc4817bf6da79688236f42905450bdf93f40b1`
Release metadata: `1.0.8-beta.3`

## 1. ผลการตรวจสอบโครงสร้าง

| รายการ | ผล |
|---|---:|
| ไฟล์ทั้งหมด (blob) | 242 |
| directory entries | 39 |
| ขนาดรวมตาม Git tree | 25,733,806 bytes (ประมาณ 24.5 MiB) |
| JavaScript modules (.js) | 53 |
| ES modules (.mjs) | 126 |
| Markdown (.md) | 12 |
| JSON (.json) | 8 |
| CSS (.css) | 6 |
| WebP assets | 6 |

ไฟล์สำคัญที่พบ ได้แก่ `package.json`, `plugin.json`, `i18n-core.js`, `i18n-locales.js`, `ui-runtime.js`, `settings-panel.js`, `style.css`, `inject.js`, `remove.js`, `sidecars/`, `vendor/`, `installer/`, `tools/`, `workbench/` และ `test/`

## 2. Metadata และ runtime

- package version: `1.0.8-beta.3`
- license: `GPL-3.0-only`
- Node.js engine: `>=22.0.0`
- upstream test command: `npm test`
- test runner: Node.js built-in test runner
- มี workflow สำหรับ CI, CodeQL และ Release

## 3. Localization ที่มีอยู่แล้วใน upstream

พบ `i18n-core.js` และ `i18n-locales.js` ซึ่งเป็นจุดเริ่มต้นสำหรับตรวจระบบ locale เดิมก่อนออกแบบ Thai-first resolver ห้ามสร้าง i18n runtime ซ้ำโดยยังไม่ตรวจ call sites และ fallback behavior ของ upstream

## 4. ผลการนำเข้า source จริง

**นำ source upstream เข้ามาแล้วใน local integration branch**:
- Local repository: /Volumes/Data/workspace/DWB/obsidian-prism-th
- Branch: integration/upstream-v1.0.8-beta.3
- Upstream remote: upstream
- Origin tracking: `origin/integration/upstream-v1.0.8-beta.3` (push สำเร็จและตั้ง upstream tracking แล้ว)
- Commit baseline: 41cc4817bf6da79688236f42905450bdf93f40b1
- วิธีนำเข้า: git merge --allow-unrelated-histories เพื่อรักษา commit provenance
- Conflict ที่จัดการ: .gitignore, README.md, package.json
- ย้าย community contribution guide ไป docs/CONTRIBUTING_TH.md เพื่อให้ผ่าน upstream repository hygiene gate
- upstream source files ที่นำเข้ามาครบตาม tree; integration branch ถูก push ไป GitHub แล้วและตั้ง upstream tracking สำเร็จ

package.json คง package identity และ version ของ upstream (obsidian-prism, 1.0.8-beta.3) เพื่อรักษาความเข้ากันได้กับ plugin manifest, installer และ updater พร้อมเพิ่ม validate:locales script และ metadata ของ Thai Edition

ไฟล์ LICENSE, NOTICE และ THIRD_PARTY_NOTICES.md คงตาม upstream โดยตรง ไม่มีการแทนที่ด้วยข้อความสรุป

## 5. การแก้ไขเพื่อให้ผ่าน macOS path validation

บน macOS /tmp เป็น system symlink ไป /private/tmp ทำให้ upstream path guard ปฏิเสธ temp paths ที่ปลอดภัยใน unit tests

แก้ไข helper ใน:
- remove.js
- tools/install-plugin.cjs
- vendor/wallpaper/wallpaper-service.mjs

หลักการแก้: อนุญาตเฉพาะ system temp-root alias ที่ OS กำหนดเป็น trusted boundary แต่ยังตรวจ symlink ใน path components ใต้ root และคง redline/path restrictions เดิม

ผลทดสอบเฉพาะ:
- test/gates/repo-hygiene.test.mjs: 3 passed
- test/uninstall-and-storage.test.mjs: 8 passed
- Wallpaper service และ red-team tests ที่เลือก: 9 passed
- Thai/English locale validation: 18 keys ต่อภาษา, parity ผ่าน
- Brand/license contract test: ผ่าน
- README installation/diagnostics contract test: ผ่าน

## 6. ผลทดสอบ CI matrix ล่าสุด

GitHub Actions, Node.js 22, วันที่ 2026-11-27 — แต่ละ runner รันทดสอบ 812 cases:

| Runner | ผ่าน | ไม่ผ่าน | ข้าม | สถานะ |
|---|---:|---:|---:|---|
| Ubuntu 24.04 | 794 | 0 | 18 | ผ่าน |
| macOS 26 Intel | 795 | 0 | 17 | ผ่าน |
| Windows | 810 | 1 | 1 | ไม่ผ่าน |

- CodeQL Security Analysis: ผ่าน
- Windows failure: การทดสอบ warm config rebuild วัดได้ 205.76 ms เกินเกณฑ์ตายตัว 150 ms
- ตัวนับ cache ในการทดสอบเดียวกันยืนยันว่าไม่มีการ compile unified bundle, JS mangling หรือ CSS minification ซ้ำ จึงเป็น timing flake จาก shared runner ไม่ใช่หลักฐานว่า cache correctness ผิด
- กำลังปรับ test ให้ตรวจพฤติกรรมผ่าน counters แบบ deterministic แทนการบังคับ wall-clock threshold

macOS CI ผ่านทั้ง suite แล้ว แต่ยังต้องทำ Host QA บน Antigravity จริงก่อนพิจารณา release

## 7. Acceptance criteria ของ Phase 1

- [x] source tree จาก commit ที่ระบุถูกนำเข้ามาใน integration branch
- [x] upstream commit provenance ตรวจสอบย้อนกลับได้
- [x] package scripts และ installer source ถูกนำเข้าครบ
- [x] LICENSE, NOTICE และ third-party notices คงตาม upstream
- [x] Node.js 22 ใช้งานได้
- [x] locale validator ผ่าน
- [x] CI matrix รันครบ 812 tests ต่อ runner; macOS และ Ubuntu ผ่าน ส่วน Windows มี timing assertion ที่กำลังแก้
- [ ] macOS universal build ผ่านบน Xcode toolchain ที่รองรับ x86_64
- [x] source-to-localization inventory ก่อนเริ่มแก้ UI (`docs/LOCALIZATION_INVENTORY_TH.md`)

## 7. สคริปต์เตรียม import

เพิ่ม `scripts/prepare-upstream-import.sh` เพื่อเตรียม import แบบมี guard:
- บังคับให้รันจาก clone ของ Thai Edition บน branch `main`
- ปฏิเสธเมื่อ working tree ไม่สะอาด
- fetch upstream และตรวจว่า SHA ตรงกับ baseline ที่ audit ไว้
- สร้าง branch แยก `integration/upstream-v1.0.8-beta.3`
- merge แบบไม่ commit เพื่อให้ตรวจและแก้ conflict ด้วยคนก่อน

สคริปต์นี้ถูก execute แล้วบน local clone; merge conflict ถูกแก้ไขและ source import อยู่ใน `integration/upstream-v1.0.8-beta.3` ซึ่ง push ขึ้น GitHub แล้วตามข้อมูลในหัวข้อ 4; ยังไม่มีการ merge เข้า `main` และยังไม่มีการสร้าง release
