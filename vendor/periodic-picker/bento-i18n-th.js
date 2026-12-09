(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module && typeof module.exports === 'object') module.exports = api;
  if (root && typeof root === 'object') root.__agPeriodicBentoThaiI18n = api;
  if (typeof globalThis === 'object' && globalThis) globalThis.__agPeriodicBentoThaiI18n = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function () {
  'use strict';
  return Object.freeze({
    detailsOpen: 'รายละเอียด ▾', detailsClose: 'ซ่อน ▴', teleOff: 'ปิดเทเลเมทรี',
    teleOffTitle: 'เทเลเมทรีออฟไลน์', teleDisabledTitle: 'ปิดใช้เทเลเมทรี',
    teleOffSub: 'แสดงเฉพาะตัวชี้วัดบริบทจริง · ปิดข้อมูลจำลอง',
    badgeDisabled: 'ปิด', badgeOffline: 'ออฟไลน์', badgeTight: 'ใกล้เต็ม', badgeOptimal: 'เหมาะสม',
    kv: 'แคช ', free: 'ว่าง ', specBtn: 'ข้อมูล',
    flipToSpec: 'กลับไปยังข้อมูลจำเพาะ MOD-01', flipToTele: 'ไปยังเทเลเมทรี MOD-02 512K',
    metaKicker: 'ข้อมูลเมทาดาทาโมเดลจากเครื่อง', metaModel: 'โมเดล', metaEffort: 'ระดับการคิด',
    metaDefault: 'ค่าเริ่มต้น', metaId: 'แท็ก / ID',
    metaNote: 'ไม่มีในเกณฑ์ทดสอบ 2026Q4 · แสดงข้อมูลจริงจาก Host',
    ttHead: 'เกณฑ์ทดสอบ 2026Q4 และระดับการคิด', infoAria: 'คำอธิบายตัวชี้วัดและระดับการคิด',
    ttLines: ['AA v5: ดัชนีความฉลาด Artificial Analysis (0-100)', 'TermBench: ความแม่นยำของงาน Terminal และ CLI (%)', 'HLE-D / GPQA-D: วิทยาศาสตร์ขั้นสูงและการใช้เหตุผลหลายขั้น (%)', 'SWE-Pro / AutoBench: งานวิศวกรรมซอฟต์แวร์จริง (%)', 'ระดับ: Low เร็ว · Med สมดุล · High ลึก · XHigh สูงสุด'],
    locked: 'ล็อก', hoverTag: 'ตัวอย่าง', activeTag: 'ใช้งานอยู่',
    orchTopo: 'โครงสร้างกำหนดเส้นทางสองแกน', planner: 'ตัววางแผน', runner: 'ตัวประมวลผล',
    inFlowDock: 'แผงลอยในแชต', stage3d: 'ฉาก 3 มิติ',
    dockReturn: 'กลับไปยังแผงใต้ช่องป้อนข้อความ (F)', stageExpand: 'ขยายฉาก 3 มิติเต็มหน้าจอและหมุนได้อิสระ (F)',
    unmute: 'เปิดเสียง', mute: 'ปิดเสียง', closeDock: 'ปิดแผง (Esc / Enter)',
    auxPrev: 'หน้าช่วยเหลือก่อนหน้า', auxNext: 'หน้าช่วยเหลือถัดไป', pagePre: 'หน้า ', pageSuf: '',
    radarAxes: ['AA v5', 'TermBench', 'HLE-D', 'SWE-Pro', 'ความเร็ว'], radarVerts: ['AA', 'Term', 'วิทย์', 'SWE', 'ความเร็ว'],
  });
});
