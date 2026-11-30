# Mac / Antigravity Host QA Checklist — Obsidian Prism Thai Edition

เอกสารนี้รวมเฉพาะขั้นตอนที่ต้องใช้ macOS จริงหรือ Antigravity Host จริง หลังจากงาน source-level และ GitHub checks เสร็จแล้ว

**ข้อห้าม:** ห้ามทำขณะ Antigravity เปิดอยู่, ห้ามใช้ `--purge-data`, ห้ามลบหรือย้ายฐานข้อมูล/Session เดิมเพื่อให้ test ผ่าน และห้ามประกาศ Release จาก CI ของ macOS Intel เพียงอย่างเดียว

## 0. Preconditions

- [ ] ใช้เครื่อง Apple Silicon (M-series) จริง; จดรุ่นเครื่องและ macOS version
- [ ] ปิด Antigravity ทุกหน้าต่างและ background process ก่อน build/install/rollback
- [ ] ยืนยันว่าไม่มี agent/worker อื่นกำลังเขียน repository หรือ plugin profile
- [ ] ยืนยัน working tree สะอาดและ checkout Integration branch ล่าสุด
- [ ] จด commit SHA ที่ทดสอบ; ต้องตรงกับ Integration head ที่อนุมัติ
- [ ] พื้นที่ดิสก์เพียงพอสำหรับ backup, build และ log

## 1. Repository and automated tests

จาก repository root:

```bash
git status --short
git branch --show-current
git rev-parse HEAD
git fetch origin
git pull --ff-only origin integration/upstream-v1.0.8-beta.3
node --version
npm run validate:locales
npm run test:gates
npm test
```

- [ ] บันทึก stdout/stderr ของทุกคำสั่งและ exit code
- [ ] Locale Validation, gates และ full test suite ต้องผ่าน
- [ ] หาก test ล้มเหลว ให้หยุดก่อนติดตั้งและเก็บ log; ห้ามแก้ผลทดสอบด้วย mock data

## 2. Native Apple Silicon build (ไม่ติดตั้ง)

ใช้ output path ชั่วคราวเพื่อไม่ทับแอปที่ใช้งานอยู่:

```bash
node scripts/build-macos.mjs \
  --arch arm64 \
  --no-dmg \
  --app-out /tmp/Obsidian-Prism-M4-QA.app
```

ตรวจสอบ app bundle:

```bash
test -d /tmp/Obsidian-Prism-M4-QA.app
plutil -lint /tmp/Obsidian-Prism-M4-QA.app/Contents/Info.plist
codesign --verify --deep --strict --verbose=2 /tmp/Obsidian-Prism-M4-QA.app
find /tmp/Obsidian-Prism-M4-QA.app/Contents -type f -perm -111 -exec file {} \;
```

- [ ] ยืนยัน executable หลักและ native helpers เป็น arm64
- [ ] ตรวจ bundle identifier, version, plist และ code-signature
- [ ] ตรวจ bundle structure และ helper binaries โดยยังไม่ launch installer/launcher; อย่าเปิดแอปที่อาจเปลี่ยน plugin/profile ก่อนทำ backup ในขั้นตอน 3

## 3. Backup before touching the real host

ต้องปิด Antigravity ก่อนสำรอง:

```bash
set -euo pipefail
STAMP=$(date +%Y%m%d-%H%M%S)
BACKUP="$HOME/Obsidian-Prism-QA-Backup-$STAMP"
mkdir -p "$BACKUP"
if [ -d "$HOME/.gemini/config/plugins/obsidian-prism" ]; then
  ditto "$HOME/.gemini/config/plugins/obsidian-prism" "$BACKUP/obsidian-prism"
else
  echo "ABSENT: plugin directory"
fi
if [ -f "$HOME/.gemini/config/config.json" ]; then
  ditto "$HOME/.gemini/config/config.json" "$BACKUP/config.json"
else
  echo "ABSENT: host config.json"
fi
if [ -d "$HOME/.gemini/antigravity/sidecar_data/obsidian-prism" ]; then
  ditto "$HOME/.gemini/antigravity/sidecar_data/obsidian-prism" "$BACKUP/sidecar_data"
else
  echo "ABSENT: Prism sidecar data directory"
fi
printf 'Backup: %s\n' "$BACKUP"
```

- [ ] ตรวจว่า backup มีไฟล์จริงและเปิดอ่านได้
- [ ] ค้นหาและสำรองตำแหน่ง host conversation database / session data จริงจาก host config และ diagnostics เพิ่มเติม (อย่าสมมติ path); บันทึกขนาด, จำนวนไฟล์ และ manifest/hash ก่อนเปลี่ยนแปลง
- [ ] หาก path ใดไม่มีอยู่ ให้บันทึกว่า absent; อย่าสร้างไฟล์เปล่ามาแทนข้อมูลจริง; คำสั่งสำรองต้อง fail หาก `ditto` ล้มเหลว
- [ ] เก็บ backup ไว้นอก repository และห้าม commit ขึ้น GitHub

## 4. Host status and controlled install

ก่อนติดตั้งให้ยืนยันว่า Antigravity ปิดอยู่ และอ่านสถานะก่อน:

```bash
pgrep -fl Antigravity || true
node tools/install-plugin.cjs --status
```

หากยังพบ host process ให้หยุดและปิด host ให้หมดก่อน. หลังตรวจ backup แล้วจึงติดตั้ง:

```bash
node tools/install-plugin.cjs --install
node tools/install-plugin.cjs --status
```

- [ ] ยืนยัน `installed: true`, `daemonAlive: true` และ component readiness ที่เกี่ยวข้อง
- [ ] เปิด Antigravity ผ่าน launcher/shortcut ที่รองรับ CDP flag ตามขั้นตอน installer
- [ ] ตรวจ diagnostics และ log จริง; ห้ามอาศัย mock data
- [ ] ห้ามถอนการติดตั้งด้วย `--purge-data`

## 5. Real-host functional and Thai visual QA

- [ ] Settings เปิดได้ ไม่มี white screen / renderer error
- [ ] เปลี่ยนภาษา Thai ↔ English แล้ว Settings, Dashboard, Home Studio และ dynamic labels เปลี่ยนตามทันที
- [ ] Mascot Stage canvas accessible name/aria-label เปลี่ยนตาม locale
- [ ] ตรวจสระ/วรรณยุกต์, line-height, truncation, tooltip, dialogs, empty states และ long text
- [ ] ตรวจ light/dark theme และหน้าต่างหลายขนาด
- [ ] CLI Statusline แสดงภาษาไทย, metrics และ fallback ถูกต้องใน host terminal
- [ ] Request Analytics อ่านข้อมูลจริง, ไม่ซ้ำ, ไม่รั่ว credential และไม่ทำให้ host ช้าลง
- [ ] ตรวจ Thought Translator / Omni / Wallpaper / Inline Diff ตาม feature ที่เปิดใช้; ยืนยัน disabled state ไม่เริ่ม background work โดยไม่จำเป็น
- [ ] ทดสอบ host restart และ plugin reload โดยไม่สูญเสีย settings/session
- [ ] ตรวจ runtime logs, daemon lifecycle, CPU/memory idle และ error/rejection counts

## 6. Database and session preservation

- [ ] เปรียบเทียบ pre/post manifest และ hashes ของ profile, database และ session files
- [ ] ยืนยันจำนวน session เดิมและเปิดอ่าน session ตัวอย่างได้
- [ ] ยืนยัน database integrity ด้วยวิธีอ่านอย่างเดียวที่เหมาะกับ DB จริง
- [ ] ยืนยันไม่มีการสร้าง isolated/duplicate database แทนฐานเดิม
- [ ] บันทึก inode/size/hash ที่เกี่ยวข้องและแนบหลักฐานโดยไม่เปิดเผยเนื้อหาแชตหรือ secrets

## 7. Rollback drill

ทำเฉพาะเมื่อ backup ผ่านการตรวจและ Antigravity ปิดแล้ว:

- [ ] บันทึกสาเหตุและ log ก่อน rollback
- [ ] คืน plugin/profile/config/sidecar data จาก backup ที่ตรงกับ snapshot เดิม
- [ ] ห้ามใช้ `--purge-data` หรือคำสั่งลบข้อมูล
- [ ] เปิด host และยืนยัน settings, database และ sessions กลับมาทำงาน
- [ ] เปรียบเทียบ hash/manifest หลัง rollback กับ baseline
- [ ] หาก restore ไม่สมบูรณ์ ให้หยุดและเก็บสำเนาข้อมูลปัจจุบันไว้ก่อน ห้าม retry แบบเขียนทับ

## 8. Evidence package and sign-off

แนบใน QA report:
- [ ] Mac model, chip, macOS, Antigravity version, Node version
- [ ] Integration commit SHA และ clean working-tree evidence
- [ ] test outputs + exit codes
- [ ] app bundle architecture, plist, codesign evidence
- [ ] install/status output และ sanitized diagnostics
- [ ] Thai visual screenshots (ปิดบังข้อมูลส่วนตัว/แชต)
- [ ] pre/post DB & session manifest/hash comparison
- [ ] rollback result
- [ ] ผู้ทดสอบและวันเวลาตรวจรับ

**Release gate:** Native Apple Silicon build, real-host E2E, visual QA, database/session preservation และ rollback ต้อง PASS ทั้งหมดก่อนเสนอปิด Host QA. License/provenance และ native Thai reviewer sign-off เป็นคนละ gate และไม่สามารถแทนด้วย Mac CI ได้.
