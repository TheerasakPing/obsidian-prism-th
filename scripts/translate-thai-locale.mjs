#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(root, 'locales/en-US/messages.json');
const targetPath = path.join(root, 'locales/th-TH/messages.json');
const queuePath = path.join(root, 'locales/th-TH/translation-queue.json');
const glossaryPath = path.join(root, 'locales/th-TH/glossary.json');
const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');

const PHRASES = {
  'Save changes': 'บันทึกการเปลี่ยนแปลง', 'Restore defaults': 'คืนค่าเริ่มต้น', 'Try again': 'ลองอีกครั้ง',
  'Enabled': 'เปิดใช้งาน', 'Disabled': 'ปิดใช้งาน', 'Settings': 'การตั้งค่า', 'Display language': 'ภาษาที่แสดง',
  'Choose the language used by Obsidian Prism': 'เลือกภาษาที่ใช้ใน Obsidian Prism', 'Ready': 'พร้อมใช้งาน',
  'An error occurred': 'เกิดข้อผิดพลาด', 'Update available': 'มีอัปเดต', 'Loading…': 'กำลังโหลด…',
  'Save': 'บันทึก', 'Cancel': 'ยกเลิก', 'Close': 'ปิด', 'Open': 'เปิด', 'Delete': 'ลบ', 'Remove': 'นำออก',
  'Apply': 'นำไปใช้', 'Reset': 'รีเซ็ต', 'Refresh': 'รีเฟรช', 'Update': 'อัปเดต', 'Check for updates': 'ตรวจสอบการอัปเดต',
  'Appearance': 'รูปลักษณ์', 'Interaction': 'การโต้ตอบ', 'General': 'ทั่วไป', 'Advanced': 'ขั้นสูง',
  'Language': 'ภาษา', 'English': 'อังกฤษ', 'Thai': 'ไทย', 'On': 'เปิด', 'Off': 'ปิด', 'Yes': 'ใช่', 'No': 'ไม่',
  'Success': 'สำเร็จ', 'Error': 'ข้อผิดพลาด', 'Warning': 'คำเตือน', 'Information': 'ข้อมูล',
  'Search': 'ค้นหา', 'Search…': 'ค้นหา…', 'Copy': 'คัดลอก', 'Copied': 'คัดลอกแล้ว', 'Download': 'ดาวน์โหลด',
  'Upload': 'อัปโหลด', 'Import': 'นำเข้า', 'Export': 'ส่งออก', 'Backup': 'สำรองข้อมูล', 'Restore': 'กู้คืน',
  'Model': 'โมเดล', 'Models': 'โมเดล', 'Session': 'เซสชัน', 'Sessions': 'เซสชัน', 'Workspace': 'พื้นที่ทำงาน',
  'Agent': 'เอเจนต์', 'Provider': 'ผู้ให้บริการ', 'Token': 'โทเค็น', 'Tokens': 'โทเค็น', 'Cache': 'แคช',
  'About': 'เกี่ยวกับ', 'Help': 'ช่วยเหลือ', 'Documentation': 'เอกสารประกอบ', 'Version': 'เวอร์ชัน',
  'Restart': 'เริ่มใหม่', 'Restart required': 'จำเป็นต้องเริ่มระบบใหม่', 'Never': 'ไม่เลย', 'Always': 'เสมอ',
  'Auto update': 'อัปเดตอัตโนมัติ', 'Automatic': 'อัตโนมัติ', 'Manual': 'ด้วยตนเอง', 'Stable': 'เสถียร',
  'Beta': 'เบตา', 'Status': 'สถานะ', 'Name': 'ชื่อ', 'Description': 'คำอธิบาย', 'Details': 'รายละเอียด',
  'Enabled successfully': 'เปิดใช้งานสำเร็จ', 'Disabled successfully': 'ปิดใช้งานสำเร็จ',
};

function placeholders(value) {
  return [...String(value).matchAll(/\{(?:\d+|[A-Za-z_][A-Za-z0-9_]*)\}|%[sdif]/g)].map((m) => m[0]).sort();
}
function readJson(file) { return JSON.parse(fs.readFileSync(file, 'utf8')); }
function writeJson(file, value) { fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`); }
function isTranslatable(key, source, target) {
  if (typeof source !== 'string' || !source.trim()) return false;
  if (/^(?:https?:\/\/|mailto:)/i.test(source) || /^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(source)) return false;
  if (/^(?:[A-Z0-9_./:-]+)$/.test(source) && !/[a-z]{3,}/.test(source)) return false;
  if (/^(?:app\.name|app\.language(?:\.|$))/.test(key)) return false;
  return force || typeof target !== 'string' || !target.trim() || target === source;
}
function offlineTranslate(value, glossary) {
  if (Object.hasOwn(PHRASES, value)) return PHRASES[value];
  let result = value;
  for (const [source, translated] of Object.entries({ ...glossary, ...PHRASES }).sort((a, b) => b[0].length - a[0].length)) {
    if (!source || source === translated) continue;
    result = result.replace(new RegExp(source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), translated);
  }
  // Only accept a result when a known Thai term was actually inserted; otherwise keep source text for human review.
  return /[ก-๙]/.test(result) ? result : null;
}

const source = readJson(sourcePath);
const target = readJson(targetPath);
const glossary = fs.existsSync(glossaryPath) ? readJson(glossaryPath) : {};
const queue = [];
let translatedCount = 0;
for (const [key, value] of Object.entries(source)) {
  // New upstream keys must receive a safe English fallback before parity validation.
  // Known phrases are translated below; unknown phrases stay visible and enter the human-review queue.
  if (!Object.hasOwn(target, key)) target[key] = value;
  if (!isTranslatable(key, value, target[key])) continue;
  const translated = offlineTranslate(value, glossary);
  if (translated && JSON.stringify(placeholders(translated)) === JSON.stringify(placeholders(value))) {
    target[key] = translated;
    translatedCount += 1;
  } else {
    queue.push({ key, source: value, current: target[key] ?? null, placeholders: placeholders(value), reason: 'needs-human-translation' });
  }
}
const missing = Object.keys(source).filter((key) => typeof target[key] !== 'string' || !target[key].trim());
const extra = Object.keys(target).filter((key) => !Object.hasOwn(source, key));
if (missing.length || extra.length) throw new Error(`Locale key parity failed. Missing=${missing.join(',')} Extra=${extra.join(',')}`);
writeJson(queuePath, { sourceLocale: 'en-US', targetLocale: 'th-TH', method: 'offline-glossary-and-phrasebook', count: queue.length, translatedCount, items: queue });
console.log(`Offline Thai translation: ${translatedCount} translated; ${queue.length} queued for human review.`);
if (!dryRun) writeJson(targetPath, target);
