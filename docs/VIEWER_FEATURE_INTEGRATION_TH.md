# แผนตรวจสอบและรวมฟีเจอร์จาก Antigravity Prism Viewer

วันที่ตรวจสอบ: 2026-11-29
Repository อ้างอิง: <https://github.com/Andrew-liu/antigravity-prism-viewer>
รุ่นที่ตรวจสอบ: `2.0.1`
เป้าหมาย: `Obsidian Prism Thai Edition`

## สรุปการตรวจสอบ

Viewer เป็น fork/วิวัฒนาการต่อจาก Obsidian Prism และรวมงานจากหลายโครงการ จึงมีฟีเจอร์จำนวนมากที่ Thai Edition มีอยู่แล้ว ไม่ควรยกทั้งชุดมาทับของเดิม

| ฟีเจอร์ | สถานะใน Thai Edition | ข้อสรุป |
|---|---|---|
| agy CLI Statusline | ยังไม่มี | **Phase 1: เพิ่มแล้ว** ที่ `cli/` รองรับ `th-TH`, `en`, `zh-CN`, `zh-TW` |
| Usage Dashboard / รายวัน-รายสัปดาห์ / เลือกปี | มีอยู่ใน `vendor/pulse-dashboard/compat/usage-ui.cjs` | ไม่สร้าง Dashboard ซ้ำ |
| Activity Heatmap | มีปฏิทินการใช้งานและ year picker อยู่แล้ว | ไม่เพิ่ม Heatmap ซ้ำ; ตรวจความเทียบเท่า 52/53 สัปดาห์ใน UI จริงภายหลัง |
| Token / Cache / Context / Quota telemetry | มีใน Pulse Vial และ Context Vial | ไม่แทนที่แถบเดิมด้วย 4-icon strip ของ Viewer |
| TPS / TTFT / Cache hit rate | มีอยู่แล้วใน Pulse Dashboard | ใช้ข้อมูลและ UI เดิม |
| Request Log แบบรายคำขอ พร้อมค้นหา/กรอง | เดิมมีข้อมูลราย request ใน Usage Ledger แต่ไม่มีหน้าเฉพาะ | **Phase 2: เพิ่มแล้ว** แสดง 500 รายการล่าสุด ค้นหาโมเดล และกรอง anomaly/partial |
| Cache anomaly detection (cleared / dropped / missed / compaction) | เดิมยังไม่มีตัววิเคราะห์เฉพาะ | **Phase 2: เพิ่มแล้ว** ตรวจ cleared/dropped/missed และ reset baseline เมื่อพบ compaction marker |
| Composer Beam | มี stream choreography / thinking spark / composer effects อยู่แล้ว | ต้องเทียบ UX และ performance ก่อนตัดสินใจ ไม่เพิ่มเอฟเฟกต์ซ้ำ |
| Pixel Companions | มีระบบ mascot หลายตัวและ stacking อยู่แล้ว | ไม่เพิ่มซ้ำ |
| Theme / light-dark palettes | มีระบบธีมและ palette อยู่แล้ว | ไม่เพิ่มซ้ำ |

## Phase 1 — agy CLI Statusline

ไฟล์ที่เพิ่ม:

- `cli/metrics.mjs` — normalize payload จาก CLI
- `cli/render.mjs` — terminal renderer และภาษาไทย
- `cli/statusline.mjs` — stdin entrypoint และ preview
- `test/cli-statusline.test.mjs` — tests ภาษาไทย, ภาษาเดิม, preview และ stdin
- `docs/CLI_STATUSLINE_TH.md` — คู่มือตั้งค่า

คำสั่ง:

```bash
npm run statusline:preview
node cli/statusline.mjs --help
```

การติดตั้ง Statusline ใน Antigravity CLI ยังเป็น manual opt-in เพื่อไม่เปลี่ยน `~/.gemini/antigravity-cli/settings.json` โดยพลการ

## Phase 2 — Request Log และ Cache Anomaly — เสร็จแล้ว

สิ่งที่เพิ่ม:

1. ใช้ `UsageLedger` เดิมทั้ง JSON และ SQLite summary path
2. เพิ่ม conversation fingerprint แบบ SHA-256 เพื่อจัดกลุ่มคำขอโดยไม่เก็บ conversation ID จริง
3. แสดงเฉพาะเวลา โมเดล จำนวน uncached/cache-read/output และสถานะ anomaly
4. เพิ่มค้นหาโมเดล กรอง anomaly type และ partial records พร้อมแสดงทีละ 50 รายการ
5. เก็บ request log ใน summary สูงสุด 500 รายการ และใช้ข้อมูลไม่เกิน 5,000 รายการสำหรับวิเคราะห์
6. analyzer แยก `cleared`, `dropped`, `missed` และ reset baseline เมื่อพบ compaction marker
7. ไม่แสดง prompt, response body, credential, raw request ID, conversation ID หรือ private workspace path
8. เพิ่ม tests สำหรับ anomaly, compaction reset, bounded output, malformed data และ parity ระหว่าง JSON/SQLite

**ข้อห้าม:** ห้ามคัดลอก `trajectory-sqlite-reader.mjs` ของ Viewer มาเปิด `conversations/*.db` โดยตรง ห้ามแตะ `state.vscdb` และห้ามเปลี่ยนขอบเขตความปลอดภัยเดิมเพื่อให้เหมือน Viewer การรวมต้องใช้ API/ledger ภายในของ Thai Edition เท่านั้น

## ข้อจำกัดข้อมูลย้อนหลัง

Usage Ledger รุ่นก่อนหน้าไม่ได้เก็บ conversation fingerprint จึงไม่สามารถจัดกลุ่ม request เก่าเพื่อสร้าง Request Log ย้อนหลังได้อย่างปลอดภัย การแสดง Request Log และ Cache Anomaly จะเริ่มสะสมจากข้อมูลใหม่หลังอัปเดตเท่านั้น ข้อมูลสรุป Token เดิมยังคงอยู่และไม่ถูกลบหรือเขียนทับ

## Phase 3 — UX parity audit — ปิดการตรวจสอบ

- **52/53-week Activity Heatmap:** มีอยู่แล้วใน `usage-ui.cjs` โดยคำนวณจำนวนสัปดาห์จากวันจันทร์แรกของปีถึง 31 ธันวาคม พร้อม year picker และ day/week modes จึงไม่เพิ่มซ้ำ
- **Fullscreen Usage Dashboard:** มี Usage Dashboard เดิมและเส้นทางเปิดผ่าน Pulse Dashboard อยู่แล้ว จึงไม่สร้าง dashboard อีกชุด
- **4-icon Telemetry Strip:** ไม่ยก UI Viewer มาทับ Pulse Vial/Context Vial เดิม เพราะมี Token, Cache, Context และ Quota อยู่แล้ว และรองรับข้อมูล telemetry เพิ่มเติม
- **Thinking Composer Orbital Beam:** Viewer ใช้ WebGL + SVG fallback 386 บรรทัด ขณะที่ Thai Edition มี prism-rim-canvas, composer rim และ thinking spark/stream choreography อยู่แล้ว จึงยังไม่รวม effect อีกชั้นเพื่อเลี่ยงภาพซ้อน GPU lifecycle และ visual noise; เก็บเป็น optional future enhancement หากต้องการเปิด/ปิดแยกได้

## หลักฐานการทดสอบ Phase 1

- `node --test test/cli-statusline.test.mjs test/request-analytics.test.mjs` — PASS 9/9 (รวม JSON/SQLite parity, compaction reset, incomplete-data guard และ UI contract)
- `npm run validate:locales` — PASS
- `npm run test:gates` — PASS 3/3
- `git diff --check` — PASS
- `npm run test:fast` — PASS 657, FAIL 0, SKIP 3 (660 tests)
- `node --test test/bundle.test.mjs` — PASS 11/11
- Full `npm test` (full-suite run before the final partial-data guard test) — 819 tests: PASS 798, FAIL 4, SKIP 17. The full suite was not rerun after the final guard/test addition. Failures: macOS universal build toolchain (known Swift x86_64 library limitation) + 3 timing-sensitive tests (mascot farewell, model-selector scan count, vendor worker-listener assertion); all 3 non-toolchain failures passed when their test files were rerun individually. Do not report the full suite as green.

## สถานะ Git

- Branch: `feature/viewer-unique-features-th`
- ยังไม่มี commit หรือ push
- การเปลี่ยนแปลงเดิมที่ยังไม่ commit (`README.md`, `i18n-locales.js`, `test/thai-locale.test.mjs`, `docs/UPSTREAM_AUDIT_BETA6_TH.md`) ถูกเก็บรักษาไว้ ไม่ได้ reset หรือทับ


## หลักฐานการติดตั้งใน Antigravity (2026-11-30)

- `tools/install-plugin.cjs --install --no-shortcuts --no-launcher` — PASS (`ok: true`)
- คัดลอกไฟล์ 112 รายการ; `preservedConfig: true`; `registrySynced: true`; ไม่มี optional files ขาด
- Daemon เริ่มทำงานและยืนยัน PID ได้; ติดตั้งทับปลั๊กอินเดิมโดยไม่ลบ config
- `--status` หลังติดตั้งยืนยัน `installed: true` และ `daemonAlive: true`
- ไฟล์ `request-analytics.mjs` และ UI label “ประวัติคำขอ” ปรากฏอยู่ในปลั๊กอินปลายทาง
- Live CDP พบ Antigravity `1.0.8-beta.3` เชื่อมต่อ 1 หน้าและ `hasRepoBridge: true` แต่ `hasSidebarBridge: false`; จึงยังไม่นับเป็นการตรวจ UI Request Log แบบ end-to-end
- CLI Statusline preview ภาษาไทยทำงาน; ยังไม่แก้ `~/.gemini/antigravity-cli/settings.json` ตามหลัก opt-in
- ยังไม่ commit/push; ต้องตรวจ Request Log จากคำขอใหม่จริงใน Usage Dashboard ก่อนปิดรับรอง live UI
