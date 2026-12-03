# QA Checklist — ฉบับภาษาไทย

## Locale / content
- [ ] ภาษาเริ่มต้นเป็น Thai (`th-TH`) เมื่อยังไม่มี preference
- [ ] ผู้ใช้เลือก English (`en-US`) ได้
- [ ] locale parity validation ผ่าน
- [ ] ไม่มี placeholder หายหรือเปลี่ยนชื่อ
- [ ] ไม่มีข้อความ UI ที่ควรแปลหลุดเป็นภาษาที่ไม่คาดหมาย
- [x] Mascot Stage canvas accessible name follows the active locale (PR #8)
- [x] Thai dashboard, cache, quota, Thought and Omni wording corrections are covered by regression assertions (PR #9)
- [x] Thai Prompt Suggester and Omni Workbench key/placeholder parity checks added (PR #10)
- [ ] glossary ใช้สม่ำเสมอ

## Thai typography / layout
- [ ] สระและวรรณยุกต์ไม่ชนกัน
- [ ] line-height อ่านง่าย
- [ ] ข้อความยาวไม่ทับปุ่มหรือ icon
- [ ] tooltip และ dialog ไม่ล้น viewport
- [ ] ทดสอบหน้าต่างขนาดเล็กและใหญ่
- [ ] ทดสอบ light และ dark themes

## Functional regression
- [ ] Settings บันทึกและโหลดค่าภาษาได้
- [ ] เปลี่ยนภาษาแล้ว UI อัปเดตโดยไม่ต้อง reinstall (ถ้าระบบรองรับ)
- [ ] fallback ทำงานเมื่อ key ไม่มี
- [ ] feature behavior ไม่เปลี่ยนจาก localization โดยไม่ตั้งใจ
- [ ] installer / uninstaller ผ่าน regression tests

## Evidence
- [ ] แนบ commit SHA และ diff
- [ ] แนบ test command และผลลัพธ์จริง
- [ ] แนบ screenshot ของหน้าจอที่เปลี่ยน
- [ ] ทดสอบกับ Antigravity จริง
- [ ] ตรวจ license, NOTICE และ third-party attribution


## Automated evidence — 2026-11-30

- [x] Locale parity validation ผ่านบน GitHub Actions.
- [x] Full automated test suite ผ่านบน Node.js 22 / Ubuntu 24.04.
- [x] Full automated test suite ผ่านบน Node.js 22 / macOS 26 Intel.
- [x] Full automated test suite ผ่านบน Node.js 22 / Windows.
- [x] CodeQL JavaScript/TypeScript ผ่าน.
- [x] CodeQL GitHub Actions ผ่าน.
- [ ] Native Apple Silicon build/install test บนเครื่อง M-series จริง (GitHub macOS Intel ไม่ทดแทน).
- [ ] Host-level E2E บน Antigravity จริง.
- [ ] ยืนยัน Sessions / Database เดิมคงอยู่หลังติดตั้งและ rollback.
- [ ] Thai typography, responsive layout, dialogs, tooltips และ notifications ผ่าน visual QA.

**Latest Locale Validation:** `46371105023` (PASS) on candidate `1625cf741a7fdc63993e2d1547d425601c9107ee`. CI `46371105084` passed on all three runners; CodeQL `46371105003` passed on Actions and JavaScript/TypeScript.

Automated CI success must not be interpreted as Host QA or Release approval.


- [x] PR #11 vendor source lineage inventory (63 files; 19 exact blob matches, 44 unmatched) documented; legal classification of unmatched files remains open.

## Native Mac / host checks

- [ ] ทำตาม `docs/MAC_HOST_QA_CHECKLIST_TH.md` บน Apple Silicon และ Antigravity จริง; GitHub macOS Intel CI ไม่ทดแทนขั้นตอนเหล่านี้.


**Latest candidate:** `1625cf741a7fdc63993e2d1547d425601c9107ee`
- CI `46371105084`: Ubuntu 804/822 pass, macOS Intel 805/822 pass, Windows 821/822 pass; all 0 failures.
- CodeQL `46371105003`: both analyzers pass.
- Locale Validation `46371105023`: pass.
