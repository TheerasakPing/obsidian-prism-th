# ระบบติดตาม Upstream และอัปเดต Thai Edition (Offline)

## Pipeline

1. GitHub Actions ทำงานทุกวันเวลา 03:17 UTC หรือสั่งด้วย `workflow_dispatch`
2. Fetch upstream tags และ branch ที่กำหนด (ค่าเริ่มต้น `main`)
3. Merge upstream commit เข้ากับ branch `integration/upstream-v1.0.8-beta.3` ใน branch automation แยกต่างหาก
4. บันทึก upstream ref, version/tag และ commit SHA ลง `package.json`
5. แปลข้อความ locale ที่รู้จักด้วย phrasebook และ glossary ภายในเครื่อง โดยไม่เรียก API หรือบริการแปลภายนอก
6. ข้อความที่ไม่มั่นใจจะอยู่ใน `locales/th-TH/translation-queue.json` เพื่อให้ผู้ตรวจภาษาไทยทำ human review และตรวจทาน
7. รัน Locale Validation และ Fast Regression Suite แล้วเปิด/ปรับปรุง PR

## ข้อกำหนดการแปลแบบ Offline

- ไม่ใช้ API Key, Cloud AI, external translation endpoint หรือ network translation service
- รักษา placeholders เช่น `{name}`, `{0}`, `%s`, `%d` และไม่แปล identifiers, commands, URLs หรือ product names
- ใช้ `locales/th-TH/glossary.json` และ phrasebook ใน `scripts/translate-thai-locale.mjs`
- ข้อความที่ไม่มีคำแปลที่เชื่อถือได้จะไม่ถูกแปลแบบเดาสุ่ม แต่คงต้นฉบับและถูกบันทึกเป็น localization debt ใน translation queue
- `npm run translate:th` ใช้แปลและอัปเดต locale; `npm run translation:queue` แสดงรายการโดยไม่แก้ locale

## ขอบเขตความปลอดภัย

- ไม่มี auto-merge, auto-release หรือ auto-install
- Checkout ปิด `persist-credentials`; token ถูกส่งให้เฉพาะขั้นตอน push/เปิด PR ไม่ติดไปกับการรันโค้ด upstream ระหว่างทดสอบ
- Workflow ใช้สิทธิ์อ่านเป็นค่าเริ่มต้น และยกระดับ `contents`/`pull-requests` เฉพาะ job ซิงก์ที่จำเป็น
- หากเกิด merge conflict workflow จะหยุดและไม่เขียนทับไฟล์ที่ขัดแย้ง
- ไม่แก้ไขข้อมูลผู้ใช้, Conversation DB, Sessions หรือการตั้งค่า Host
- ไม่เปิด ACP หรือ provider ใด ๆ
- PR ต้องผ่านการตรวจโค้ด, Thai localization, vendor provenance, platform tests และผู้ดูแลอนุมัติเอง

## ข้อจำกัด

ระบบ Offline แปลได้เฉพาะคำและประโยคที่มีใน phrasebook/glossary เท่านั้น ไม่ได้มีความสามารถเทียบเท่า AI translator ข้อความใหม่ที่ซับซ้อนจะถูกส่งเข้า queue และต้องแปลโดยผู้ตรวจภาษาไทยก่อน merge ห้ามนับ fallback ภาษาอังกฤษเป็นคำแปลที่เสร็จสมบูรณ์
