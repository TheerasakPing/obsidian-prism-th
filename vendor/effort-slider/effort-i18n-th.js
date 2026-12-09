// Obsidian Prism Thai Edition — Effort Slider settings locale (separate language file).
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module && typeof module.exports === 'object') module.exports = api;
  if (root && typeof root === 'object') root.__agEffortSliderI18nTh = api;
  if (typeof globalThis === 'object' && globalThis) globalThis.__agEffortSliderI18nTh = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function () {
  'use strict';
  return Object.freeze({
    motionLbl: 'ภาพเคลื่อนไหว',
    fastLbl: 'เร็ว', fastHint: 'เลื่อนผ่านหนึ่งในสามแล้วสลับระดับอย่างรวดเร็ว (~70 ms)',
    quickLbl: 'ทันที', quickHint: 'ข้ามการเปลี่ยนผ่านและเปลี่ยนระดับทันที',
    fullLbl: 'เต็มรูปแบบ', fullHint: 'ติดตามการเคลื่อนไหวอย่างนุ่มนวลพร้อมประกายแสง',
    ticksLbl: 'เครื่องหมายระดับที่ผ่านแล้ว',
    hiLbl: 'สว่าง', hiHint: 'ค่าเริ่มต้น · เน้นเครื่องหมายระดับที่ผ่านแล้ว',
    dimLbl: 'จาง', dimHint: 'แสดงเครื่องหมายทุกระดับด้วยความโปร่งแสงอย่างนุ่มนวล',
    hidLbl: 'ซ่อน', hidHint: 'ซ่อนเครื่องหมายระดับทั้งหมด',
    copyBtn: 'คัดลอกข้อมูลวินิจฉัย', copiedBtn: 'คัดลอกแล้ว', resetBtn: 'คืนค่าเริ่มต้น', closeBtn: 'ปิด',
  });
});
