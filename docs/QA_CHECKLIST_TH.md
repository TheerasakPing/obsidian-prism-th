# QA Checklist — ฉบับภาษาไทย

## Locale / content
- [ ] ภาษาเริ่มต้นเป็น Thai (`th-TH`) เมื่อยังไม่มี preference
- [ ] ผู้ใช้เลือก English (`en-US`) ได้
- [ ] locale parity validation ผ่าน
- [ ] ไม่มี placeholder หายหรือเปลี่ยนชื่อ
- [ ] ไม่มีข้อความ UI ที่ควรแปลหลุดเป็นภาษาที่ไม่คาดหมาย
- [x] แก้ Mascot Stage canvas accessible name ให้เปลี่ยนตาม locale และเพิ่ม regression guard (PR #8)
- [x] ปรับคำแปลไทยที่คลาดเคลื่อนใน Dashboard / Cache / Quota / Thought / Omni actions พร้อม assertions (PR #9)
- [ ] glossary ใช้สม่ำเสมอ

## Thai typography / layout
- [ ] Native visual review ของคำแปลที่แก้ไขบน Antigravity (ต้องใช้ Mac)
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
- [ ] Native Apple Silicon build/install test บนเครื่อง M-series จริง.
- [ ] Host-level E2E บน Antigravity จริง.
- [ ] ยืนยัน Sessions / Database เดิมคงอยู่หลังติดตั้งและ rollback.
- [ ] Thai typography, responsive layout, dialogs, tooltips และ notifications ผ่าน visual QA.

**Evidence commit:** `f2b7ac7f84a8b91d472f5f3ecddc5bf4c039b1de`  
**Workflow runs:** CI `46364053300`; CodeQL `46364053235`; Locale Validation `46364053194`.

Automated CI success must not be interpreted as Host QA or Release approval.
