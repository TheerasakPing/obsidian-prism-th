(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module && typeof module.exports === 'object') module.exports = api;
  if (root && typeof root === 'object') root.__agPrismStorageWbTh = api;
  if (typeof globalThis === 'object' && globalThis) globalThis.__agPrismStorageWbTh = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function () {
  'use strict';
const STORAGE_WB_TH = Object.freeze({
      summary: 'รายละเอียดพื้นที่จัดเก็บและเครื่องมือจัดเก็บบทสนทนาแบบไม่สูญหาย',
      oldMainBtn: 'รวมบทสนทนาหลักที่เก่ากว่า 14 วัน',
      oldMainConfirmDesc: 'จะสร้างสคริปต์จัดเก็บแบบออฟไลน์แยกต่างหาก โดยย้ายเฉพาะบทสนทนาย่อยที่จบแล้วและบทสนทนาหลักที่เก่ากว่า 14 วันซึ่งอยู่นอก 20 รายการล่าสุด ไม่ลบไฟล์และสามารถกู้คืนแยกตามชุดได้ โปรดปิด Antigravity ก่อนเรียกใช้สคริปต์',
      oldMainConfirmBtn: 'ยืนยันสร้างสคริปต์จัดเก็บบทสนทนาเก่า',
      oldMainReadyTpl: 'สคริปต์จัดเก็บบทสนทนาเก่าพร้อมแล้ว ({0} รายการ / {1}) โปรดปิด Antigravity แล้วเรียกใช้: {2}',
      refreshBtn: 'รีเฟรช',
      loading: 'กำลังสแกนรายละเอียดพื้นที่จัดเก็บ…',
      batchSelectLabel: 'เลือกชุดข้อมูลที่จะกู้คืน:',
      restoreSelectedDescTpl: 'จะปิด Antigravity อย่างปลอดภัย กู้คืนไฟล์ทั้งหมดจากชุดที่เลือก ({0}) โดยไม่สูญหาย แล้วเปิดโปรแกรมอีกครั้ง',
      restoreScriptBtn: 'สร้างสคริปต์กู้คืนแบบออฟไลน์',
      restoreScriptReadyTpl: 'สคริปต์กู้คืนพร้อมแล้ว ({0}) โปรดปิด Antigravity แล้วเรียกใช้: {1}',
    })
  return STORAGE_WB_TH;
});
