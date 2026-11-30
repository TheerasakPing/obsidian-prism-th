# agy CLI Statusline (ภาษาไทย)

Obsidian Prism Thai Edition มี Statusline สำหรับ Antigravity CLI (`agy`) แยกจาก UI หลัก แสดง Token, Cache, Context และ Quota โดยอ่าน JSON จาก stdin ตามสัญญา `statusLine` ของ CLI เท่านั้น ไม่เรียกเครือข่ายและไม่อ่านฐานข้อมูลบทสนทนา

## ทดลองแสดงผล

```bash
npm run statusline:preview
```

## ทดสอบกับ JSON จาก stdin

```bash
cat statusline-sample.json | node cli/statusline.mjs --language th-TH
```

ตัวเลือก:

- `--language th-TH|en|zh-CN|zh-TW`
- `--width 20..500`
- `--details` แสดงรุ่นโมเดลและ breakdown เพิ่มเติม
- `--no-color` ปิด ANSI color
- `--json` ส่งออก metrics ในรูป JSON
- `--preview` ใช้ข้อมูลตัวอย่างสำหรับตรวจหน้าตาเท่านั้น

## ตั้งค่า Antigravity CLI ด้วยตนเอง

สำรองไฟล์ `~/.gemini/antigravity-cli/settings.json` ก่อน จากนั้นเพิ่มหรือแก้เฉพาะ key `statusLine` โดยคงค่าอื่นไว้:

```json
{
  "statusLine": {
    "type": "command",
    "command": "node /absolute/path/to/obsidian-prism-th/cli/statusline.mjs",
    "enabled": true
  }
}
```

เปลี่ยน `/absolute/path/to/obsidian-prism-th` เป็นตำแหน่งจริงของ repository บนเครื่อง ห้ามแทนที่ settings.json ทั้งไฟล์ และหากมี `statusLine` ที่ผู้ใช้ตั้งเองอยู่แล้ว ให้สำรองและตรวจสอบก่อนเปลี่ยน

## ขอบเขตข้อมูลและความปลอดภัย

- อ่านเฉพาะ JSON ที่ CLI ส่งเข้ามาทาง stdin
- ไม่เปิด `state.vscdb` หรือ `conversations/*.db`
- ไม่ส่งข้อมูลออกเครือข่าย
- `--preview` เป็นข้อมูลสมมติสำหรับทดสอบ ไม่ใช่สถิติจริง
