<div align="center">

<img src="assets/logo.svg" width="104" alt="Obsidian Prism logo" />

# Obsidian Prism — Thai Edition

**ปรับประสบการณ์ Google Antigravity ให้คมชัด ลื่นไหล และใช้งานภาษาไทยได้เป็นธรรมชาติ**

ชุดปรับแต่งหน้าตาและเครื่องมือเสริมแบบติดตั้งในเครื่อง เน้นการทำงานร่วมกับ Antigravity เดิมอย่างระมัดระวัง พร้อมภาษาไทยเป็นค่าเริ่มต้นและภาษาอังกฤษเป็นทางเลือก

<p>
  <a href="https://github.com/TheerasakPing/obsidian-prism-th"><img src="https://img.shields.io/github/stars/TheerasakPing/obsidian-prism-th?style=for-the-badge&logo=github&label=Stars" alt="GitHub stars" /></a>
  <a href="https://github.com/TheerasakPing/obsidian-prism-th/releases"><img src="https://img.shields.io/github/v/tag/TheerasakPing/obsidian-prism-th?style=for-the-badge&label=Version" alt="Version" /></a>
  <a href="https://github.com/TheerasakPing/obsidian-prism-th/blob/integration/upstream-v1.0.8-beta.3/LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-blue?style=for-the-badge" alt="GPL-3.0-only" /></a>
  <a href="https://github.com/TheerasakPing/obsidian-prism-th/issues"><img src="https://img.shields.io/github/issues/TheerasakPing/obsidian-prism-th?style=for-the-badge&label=Issues" alt="Issues" /></a>
</p>

[ภาพรวม](#ภาพรวม) · [ความสามารถ](#ความสามารถหลัก) · [ติดตั้ง](#การติดตั้ง) · [ตั้งค่า](#การตั้งค่าเริ่มต้น) · [แก้ปัญหา](#การแก้ไขปัญหา) · [เอกสาร](#เอกสารโครงการ)

<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/screenshots/hero-light.webp" />
  <img src="assets/screenshots/hero-dark.webp" width="100%" alt="ภาพรวม Obsidian Prism บน Antigravity" />
</picture>

<sub>ภาพประกอบจากหน้าจอ Workbench ของโครงการ · ความสามารถบางรายการเป็น Beta และอาจเปลี่ยนแปลงได้</sub>

</div>

> [!IMPORTANT]
> **สถานะรุ่น:** โครงการนี้ต่อยอดจาก Obsidian Prism upstream รุ่น 1.0.8-beta.3 และอยู่ระหว่าง integration บน branch แยก โดย UI dictionary แปลไทยแล้ว 333/345 keys (96.5%); อีก 12 keys เป็นชื่อแบรนด์ ธีม ฟอนต์ และหน่วยที่คงรูปเดิม ยังต้องผ่าน Host QA และ Release Gate ก่อนถือเป็นรุ่นพร้อมใช้งาน โปรดสำรองข้อมูลก่อนติดตั้งหรืออัปเดตทุกครั้ง

## ภาพรวม

Obsidian Prism เป็นชุดปรับแต่ง UI และเครื่องมือเสริมสำหรับ Google Antigravity โดยเพิ่มชั้นการแสดงผลและบริการภายในเครื่อง โดยไม่ตั้งใจเปลี่ยน business logic ของ host application

**Thai Edition** เพิ่มภาษาไทย (th-TH) เป็นภาษาเริ่มต้น พร้อมคงภาษาอังกฤษ (en-US) และรักษาโครงสร้างการทำงานจาก upstream ให้มากที่สุด

| รายการ | รายละเอียด |
|---|---|
| รุ่นซอร์ส | 1.0.8-beta.3 |
| รุ่น upstream | 1.0.8-beta.3 |
| ภาษา | ไทย th-TH (ค่าเริ่มต้น), English en-US |
| ความครอบคลุมข้อความ UI ภาษาไทย | 333 / 345 keys (96.5%); 12 brand/theme/font/unit labels retain canonical text |
| Runtime | Node.js 22.0.0 ขึ้นไป สำหรับติดตั้งจากซอร์ส |
| ระบบเป้าหมาย | Antigravity Desktop บน macOS / Windows (ขึ้นกับแพ็กเกจและรุ่นที่ทดสอบ) |
| รูปแบบ | Local plugin + local daemon / sidecar |

## ภาพตัวอย่าง

### ธีมสีเข้มและสว่าง 4 รูปแบบ

เลือกโทนที่เหมาะกับสภาพแวดล้อมการทำงาน พร้อมรองรับการเปลี่ยนตามโหมดสว่าง/มืดของ host

<p align="center">
  <img src="assets/screenshots/palettes.webp" width="100%" alt="ตัวอย่างธีม Obsidian Dark, Warm Charcoal, Daylight Crystal และ Warm Alabaster" />
</p>

### agy CLI Statusline (ภาษาไทย)

แสดง Token, Cache, Context และโควตา 5 ชั่วโมง/รายสัปดาห์ใน Terminal ของ Antigravity CLI พร้อมรองรับภาษาไทยและภาษาเดิม ทดลองได้ด้วย `npm run statusline:preview` ดูวิธีตั้งค่าได้ที่ [คู่มือ agy CLI Statusline](docs/CLI_STATUSLINE_TH.md)

Usage Dashboard ยังมีหน้า **ประวัติคำขอ (Request Log)** เพิ่มเติม ค้นหาโมเดลและกรอง Cache anomaly ได้ โดยไม่เก็บข้อความสนทนา

### Context Vial และแถบ Reasoning Effort

ดูการใช้งาน context และปรับระดับ reasoning จากพื้นที่ทำงานได้สะดวก

<p align="center">
  <img src="assets/screenshots/optics.webp" width="100%" alt="Context Vial และ Reasoning Effort Slider" />
</p>
### Pixel Companions

องค์ประกอบตกแต่งขนาดเล็กบริเวณช่องพิมพ์ข้อความ สามารถปิดได้จากการตั้งค่า

<p align="center">
  <img src="assets/screenshots/companions.webp" width="100%" alt="Pixel companions บริเวณ composer" />
</p>

### Chat Mode (Beta)

พื้นที่สนทนาสำหรับงานทั่วไป แยกจาก coding workspace โดยความสามารถนี้เป็น Beta และปิดไว้เป็นค่าเริ่มต้น

<p align="center">
  <img src="assets/screenshots/chat-mode.webp" width="100%" alt="หน้าจอ Chat Mode" />
</p>

## ความสามารถหลัก

- **Thai-first interface** — ภาษาไทยเป็นค่าเริ่มต้น พร้อมภาษาอังกฤษเป็นทางเลือก
- **Four visual themes** — Obsidian Dark, Warm Charcoal, Daylight Crystal และ Warm Alabaster
- **Context usage display** — แสดงข้อมูล context และ quota ในรูปแบบ Context Vial
- **agy CLI Statusline** — แสดง Token / Cache / Context / Quota ใน Terminal พร้อมภาษาไทย โดยอ่านเฉพาะ JSON จาก stdin และไม่อ่านฐานข้อมูลบทสนทนา
- **Reasoning effort control** — แถบปรับระดับ reasoning ใน model menu
- **Thought & Title Translator** — เครื่องมือแปลข้อความ reasoning และชื่อบทสนทนา เปิดใช้งานเองเมื่อจำเป็น
- **Workbench enhancements** — ปรับปรุงการอ่านโค้ด การนำทางบทสนทนา และการแสดงผลไฟล์
- **Omni viewer / browser integration** — เครื่องมือเปิดลิงก์และตรวจดูไฟล์ใน side pane ตามชนิดไฟล์ที่รองรับ
- **Wallpaper และ Chat Mode** — ความสามารถทดลองแบบ on-demand และปิดไว้เป็นค่าเริ่มต้นในบางโมดูล
- **Local-first services** — daemon และบริการประกอบทำงานภายในเครื่อง โดยออกแบบให้ bind กับ loopback เมื่อมี local server

> [!NOTE]
> รายการข้างต้นเป็นภาพรวมความสามารถของซอร์สรุ่นนี้ ไม่ได้หมายความว่าทุกโมดูลเปิดใช้งานอยู่โดยอัตโนมัติ ฟีเจอร์ Beta, การเชื่อมต่อ host และความสามารถเฉพาะระบบปฏิบัติการอาจมีข้อกำหนดเพิ่มเติม

## สถาปัตยกรรมโดยย่อ

~~~mermaid
flowchart TB
    U["ผู้ใช้"] --> H["Antigravity Desktop"]
    P["Obsidian Prism Plugin"] --> H
    H <--> R["Prism UI Runtime<br/>Themes · Workbench · i18n"]
    R <--> B["Local Bridge / CDP"]
    B <--> D["Prism Daemon"]
    D <--> M["Local Modules<br/>Translator · Archive · Wallpaper"]
    L["Locale th-TH / en-US"] --> R
    C["User Configuration"] <--> D
~~~

**หลักการทำงาน**
1. Antigravity ยังคงเป็นแอปหลักและเป็นเจ้าของ workspace / conversation
2. Prism เพิ่ม UI runtime และ localization layer ในขอบเขตที่กำหนด
3. Local bridge ใช้เชื่อมต่อ host กับ daemon และโมดูลเสริม
4. การตั้งค่าและข้อมูลประกอบถูกจัดเก็บใน profile ของผู้ใช้ ไม่ควรลบโฟลเดอร์ข้อมูลเดิมระหว่างอัปเดต

## ความต้องการก่อนติดตั้ง

### ผู้ใช้ทั่วไป
- ติดตั้ง Google Antigravity Desktop และเปิดใช้งานได้ตามปกติ
- ปิด Antigravity ก่อนเริ่มติดตั้งหรืออัปเดต หากตัวติดตั้งร้องขอ
- สำรองโฟลเดอร์ ~/.gemini และข้อมูลสำคัญของ Antigravity ก่อนดำเนินการ

### ติดตั้งจากซอร์ส
- Node.js 22.0.0 ขึ้นไป
- npm ที่มาพร้อม Node.js
- Git
- macOS หรือ Windows ที่ติดตั้ง Antigravity แล้ว
- สิทธิ์เขียนใน user profile ที่ Antigravity ใช้งานจริง

ตรวจสอบเวอร์ชัน:

~~~bash
node --version
npm --version
git --version
~~~
## การติดตั้ง

### วิธี A — ติดตั้งจากซอร์ส (macOS)

วิธีนี้เหมาะสำหรับผู้ทดสอบและผู้พัฒนา ใช้โฟลเดอร์ repository ปัจจุบันเป็นแหล่งติดตั้ง

**1. Clone repository**

~~~bash
git clone https://github.com/TheerasakPing/obsidian-prism-th.git
cd obsidian-prism-th
~~~

หากมี repository อยู่แล้ว ให้เข้าโฟลเดอร์โครงการและอัปเดต branch ที่ต้องการแทนการ clone ซ้ำ

~~~bash
git switch integration/upstream-v1.0.8-beta.3
git pull --ff-only
~~~

**2. ตรวจสอบ user profile ก่อนติดตั้ง**

~~~bash
echo "HOME=$HOME"
~~~

ต้องเป็น home directory ของบัญชี macOS ที่ใช้เปิด Antigravity จริง เช่น /Users/ชื่อผู้ใช้ หากคำสั่งแสดง path ของ worker, sandbox หรือ runtime แยก ให้หยุดก่อนและเปิด Terminal ปกติของ macOS ใหม่

**3. ติดตั้ง plugin**

~~~bash
npm install
npm run validate:locales
npm run install:plugin
~~~

ตัวติดตั้งจะซิงก์ไฟล์ plugin ไปยัง:

~~~text
~/.gemini/config/plugins/obsidian-prism
~~~

**4. ตรวจสอบผลการติดตั้ง**

~~~bash
node tools/install-plugin.cjs --status
~~~

ตรวจสอบว่าแสดง ok: true, plugin directory ถูกต้อง และ daemon มีสถานะทำงาน หากมีข้อผิดพลาด อย่ารันติดตั้งซ้ำแบบไม่ตรวจสอบสาเหตุ

**5. เปิด Antigravity ใหม่**

เปิด Antigravity จากบัญชีผู้ใช้เดิม แล้วตรวจสอบเมนู Settings → Appearance → Obsidian Prism

### วิธี B — ติดตั้งบน Windows จากซอร์ส

1. ติดตั้ง Node.js 22 ขึ้นไป และ Git
2. เปิด PowerShell ปกติภายใต้บัญชี Windows ที่ใช้ Antigravity
3. Clone repository และเข้าโฟลเดอร์โครงการ
4. รันคำสั่งต่อไปนี้

~~~powershell
git clone https://github.com/TheerasakPing/obsidian-prism-th.git
cd obsidian-prism-th
node --version
npm install
npm run validate:locales
npm run install:plugin
node tools/install-plugin.cjs --status
~~~

จากนั้นเปิด Antigravity ใหม่ด้วยบัญชี Windows เดิม

> [!WARNING]
> อย่ารันคำสั่งติดตั้งจาก environment ที่กำหนด HOME หรือ USERPROFILE ไปยังโฟลเดอร์ worker / sandbox เพราะ plugin จะถูกติดตั้งลง profile นั้นแทน profile จริงของ Antigravity

### วิธี C — สร้างแพ็กเกจ macOS สำหรับทดสอบ

การ build แอปติดตั้ง macOS จากซอร์สต้องใช้ macOS toolchain ที่รองรับทั้ง arm64 และ x86_64 (Universal binary) รวมถึง Swift compiler, SDK และเครื่องมือของ Xcode

~~~bash
npm run build:macos
~~~

สคริปต์จะสร้าง Universal app (arm64 + x86_64) และ DMG ในโฟลเดอร์โครงการตามค่าเริ่มต้น หากต้องการ build สำหรับ Apple Silicon (M1–M4) โดยตรง สามารถใช้ `npm run build:macos -- --arch arm64 --no-dmg --app-out /tmp/Obsidian-Prism-M4.app` ได้ โดยไม่ต้องใช้ x86_64 compatibility libraries ทั้งนี้ Universal release ยังคงต้องใช้ toolchain ที่มีไลบรารีครบทั้งสองสถาปัตยกรรม หาก build ล้มเหลวเพราะ Swift SDK ไม่ครบ ให้ติดตั้ง/เลือกใช้ Xcode toolchain ที่สมบูรณ์ก่อน ไม่ควรแก้ไข system toolchain ด้วยการคัดลอก library เอง

## การตั้งค่าเริ่มต้น

หลังเปิด Antigravity ให้เข้า **Settings → Appearance → Obsidian Prism** แล้วตรวจสอบค่าต่อไปนี้

| การตั้งค่า | ค่าเริ่มต้น / คำแนะนำ |
|---|---|
| Language | Thai (th-TH) |
| Theme | Obsidian Dark หรือเลือก preset ที่ต้องการ |
| Thought Translator | ปิดไว้ (off) จนกว่าจะตั้งค่าและทดสอบการเชื่อมต่อ |
| Wallpaper | เปิดเมื่อจำเป็น เนื่องจากเป็นโมดูลทดลอง |
| Chat Mode | Beta — เปิดใช้งานเมื่อยอมรับข้อจำกัดได้ |
| Auto Update | ปิดไว้จนกว่าจะกำหนด update channel ที่ต้องการ |

### เปิดใช้งาน Thought Translator

1. เข้า Settings → Appearance → Obsidian Prism
2. เปิดโมดูล Thought Translator และเลือกรูปแบบการแปล
3. ตรวจสอบ endpoint / proxy / model ตามผู้ให้บริการที่เลือก
4. ใช้ปุ่ม **วินิจฉัยในคลิกเดียว (1-Click Diagnose)** เพื่อตรวจ daemon bridge และการเชื่อมต่อ
5. หากไม่ต้องการใช้งาน ให้ปิดโมดูลกลับเป็น off

> [!CAUTION]
> **ห้ามใช้ `npm run inject` เพียงอย่างเดียวในการติดตั้ง** เพราะคำสั่งนี้ไม่ซิงก์ runtime และ daemon ทั้งชุด ให้ใช้ `npm run install:plugin` เท่านั้น แล้วตรวจสอบด้วย `node tools/install-plugin.cjs --status`

> [!TIP]
> Thought Translator ปิดไว้เป็นค่าเริ่มต้น เพื่อไม่ให้มีการแปลหรือส่งข้อความไปยัง endpoint โดยที่ผู้ใช้ยังไม่ได้เปิดใช้งานและกำหนดค่าเอง

## อัปเดตและถอนการติดตั้ง

### อัปเดตจาก repository

สำรองข้อมูลก่อน แล้วใช้คำสั่ง:

~~~bash
git pull --ff-only
npm install
npm run validate:locales
npm run install:plugin
node tools/install-plugin.cjs --status
~~~

ปิดและเปิด Antigravity ใหม่เมื่อจำเป็น อย่าลบ ~/.gemini ทั้งโฟลเดอร์เพื่อแก้ปัญหาการติดตั้ง เพราะอาจทำให้การตั้งค่าและข้อมูลอื่นของผู้ใช้สูญหาย

### ถอนการติดตั้ง

ใช้คำสั่งถอนการติดตั้งของตัวติดตั้งจาก repository:

~~~bash
node tools/install-plugin.cjs --uninstall
~~~

ตรวจสอบผลลัพธ์ก่อนลบไฟล์หรือโฟลเดอร์ใดเพิ่มเติม และเก็บ backup ไว้จนกว่าจะยืนยันว่า Antigravity และข้อมูลผู้ใช้กลับมาทำงานปกติ

## การตรวจสอบคุณภาพ

คำสั่งที่ใช้ตรวจสอบใน repository:

| คำสั่ง | วัตถุประสงค์ |
|---|---|
| npm run validate:locales | ตรวจโครงสร้างและความครบถ้วนของ locale |
| npm run test:fast | รันทดสอบชุดเร็ว |
| npm run test:gates | รันทดสอบ release gates |
| npm test | รันทดสอบทั้งหมด |
| node tools/install-plugin.cjs --status | ตรวจสถานะ plugin และ daemon |

การผ่าน unit tests ไม่ได้แทนการทดสอบบน Antigravity จริง ควรตรวจการเปิดแอป การแสดงผลภาษาไทย การสลับธีม การทำงานของ daemon และการคงอยู่ของข้อมูลผู้ใช้หลังติดตั้ง/อัปเดตด้วย
## การแก้ไขปัญหา

### ไม่เห็นเมนู Obsidian Prism ใน Settings
- ตรวจสอบว่า Antigravity ใช้ user profile เดียวกับที่ติดตั้ง plugin
- รัน node tools/install-plugin.cjs --status
- ตรวจสอบว่าโฟลเดอร์ ~/.gemini/config/plugins/obsidian-prism มีอยู่จริง
- ปิดและเปิด Antigravity ใหม่

### Daemon ไม่ทำงานหรือไม่เชื่อมต่อ
- รันคำสั่ง status เพื่อดู PID และสถานะ daemon
- ตรวจสอบ log ที่ตัวติดตั้งหรือ daemon รายงาน
- ตรวจสอบว่าไม่มีโปรแกรมอื่นใช้พอร์ต local ที่จำเป็น
- อย่าลบ lock file หรือ process ด้วยตนเองก่อนตรวจสอบ PID และ command line

### ภาษาไทยแสดงผลไม่ครบหรือมีข้อความภาษาอังกฤษ
- ตรวจสอบ Language เป็น th-TH
- ตรวจสอบ locale ด้วย npm run validate:locales
- ส่งชื่อหน้าจอและข้อความที่พบ พร้อมภาพหน้าจอใน GitHub Issues

### ติดตั้งแล้วโปรเจกต์หรือบทสนทนาเดิมหายไป
โดยทั่วไปข้อมูลเหล่านี้อยู่ใน user profile ของ Antigravity ไม่ใช่ใน repository ของ Prism ให้ตรวจสอบ HOME / USERPROFILE ที่ใช้เปิดแอปและติดตั้ง plugin ก่อน ห้ามรีเซ็ต profile หรือลบฐานข้อมูลเพื่อทดลองแก้ปัญหาโดยไม่มี backup

## โครงสร้าง repository

~~~text
obsidian-prism-th/
├── assets/                 # โลโก้และภาพตัวอย่าง
├── docs/                   # เอกสารโครงการภาษาไทย
├── installer/              # โค้ด native installer / watcher
├── locales/
│   ├── en-US/              # English locale
│   └── th-TH/              # Thai locale
├── scripts/                # Build, QA และ locale validation
├── sidecars/daemon/        # Local background daemon
├── test/                   # Unit, integration และ regression tests
├── tools/                  # Plugin installer และ utilities
├── vendor/                 # Third-party modules พร้อม attribution
├── workbench/              # Workbench / demo assets
├── README.md               # เอกสารหลักภาษาไทย
└── README.en.md            # เอกสารภาษาอังกฤษ
~~~

## เอกสารโครงการ

- [แผนโครงการและ PRD](docs/PROJECT_PLAN_TH.md)
- [แนวทางการแปลภาษาไทย](docs/LOCALIZATION_GUIDE_TH.md)
- [บัญชีรายการ localization และ runtime](docs/LOCALIZATION_INVENTORY_TH.md)
- [ตรวจสอบใบอนุญาตและที่มาของส่วนประกอบก่อน Release](docs/RELEASE_LICENSE_AUDIT_TH.md)
- [สถานะ Release Gates และหลักฐานล่าสุด](docs/RELEASE_GATE_STATUS_TH.md)
- [แนวทางการมีส่วนร่วม](docs/CONTRIBUTING_TH.md)
- [QA Checklist](docs/QA_CHECKLIST_TH.md)
- [การตรวจสอบ upstream](docs/UPSTREAM_AUDIT_TH.md)
- [คู่มือ agy CLI Statusline ภาษาไทย](docs/CLI_STATUSLINE_TH.md)
- [แผนรวมฟีเจอร์จาก Antigravity Prism Viewer](docs/VIEWER_FEATURE_INTEGRATION_TH.md)
- [แนวทางนำ upstream เข้ามา](docs/UPSTREAM_INTEGRATION.md)
- [Changelog](CHANGELOG.md)
- [Third-party notices](THIRD_PARTY_NOTICES.md)

## การมีส่วนร่วมและรายงานปัญหา

ยินดีรับรายงานปัญหา ข้อเสนอแนะ และ Pull Request โดยเฉพาะการปรับปรุงภาษาไทยและการทดสอบบน Antigravity รุ่นต่าง ๆ

- [เปิด Issue](https://github.com/TheerasakPing/obsidian-prism-th/issues)
- [เสนอการเปลี่ยนแปลง (Pull Requests)](https://github.com/TheerasakPing/obsidian-prism-th/pulls)
- อ่าน [แนวทางการมีส่วนร่วม](docs/CONTRIBUTING_TH.md) ก่อนส่ง PR
- แนบขั้นตอนทำซ้ำ รุ่น Antigravity / OS และ log ที่ตัดข้อมูลส่วนตัวออกแล้ว

## ที่มา ลิขสิทธิ์ และเครดิต

โครงการนี้พัฒนาต่อยอดจาก [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism) รุ่น 1.0.8-beta.3 โดยอ้างอิง upstream commit:

41cc4817bf6da79688236f42905450bdf93f40b1

ซอร์สโครงการอยู่ภายใต้เงื่อนไขที่ระบุใน [LICENSE](LICENSE) (GPL-3.0-only) โปรดอ่าน [NOTICE](NOTICE), [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) และ [CITATION.cff](CITATION.cff) เพื่อดูเครดิตและเงื่อนไขของส่วนประกอบจากบุคคลที่สาม การแจกจ่ายซอร์สที่ดัดแปลงต้องปฏิบัติตามใบอนุญาตที่เกี่ยวข้อง

Obsidian Prism is an independent open-source project and is not affiliated with or endorsed by Google LLC.

### Third-party projects

โครงการมีการนำแนวคิด โค้ด หรือส่วนประกอบจากหลาย repository มาใช้ โดยรายละเอียดใบอนุญาตและ attribution ให้ยึดตามไฟล์ NOTICE และ THIRD_PARTY_NOTICES.md เป็นหลัก เช่น:

- [agy-claude-style](https://github.com/0DNANCY/agy-claude-style)
- [antigrative-dashboard](https://github.com/ATtacK030130/antigrative-dashboard)
- [antigravity-Codex-Claude-effort-slider](https://github.com/LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider)
- [antigravity-chinese](https://github.com/yiheng8023/antigravity-chinese)
- [dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)
- [dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)
- [dsh-performance-slider](https://github.com/mobius/dsh-performance-slider)
- [claude-web](https://github.com/claudenoshujin/claude-web)
- [dsh-TUI](https://github.com/wp3171216237/dsh-TUI)

> **ข้อสงวนสิทธิ์:** Obsidian Prism เป็นโครงการโอเพนซอร์สอิสระ ไม่ได้เป็นส่วนหนึ่ง ไม่ได้รับการรับรอง หรือได้รับการสนับสนุนจาก Google LLC การกล่าวถึง Google และ Antigravity มีไว้เพื่ออธิบายความเข้ากันได้เท่านั้น

---

<div align="center">

**สร้างขึ้นเพื่อให้การทำงานกับ Antigravity เป็นธรรมชาติขึ้น — รวมถึงผู้ใช้ภาษาไทย**

[กลับไปด้านบน](#obsidian-prism--thai-edition)

</div>
