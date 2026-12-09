// Thai greeting pools are isolated from the Sidebar Studio state-machine bundle.
export const TH_GREETING_POOL = Object.freeze({
  withUser: Object.freeze([
    'สวัสดี {user} ยินดีต้อนรับกลับมา',
    'พร้อมเริ่มงานแล้วหรือยัง {user}',
    'วันนี้อยากให้ช่วยเรื่องอะไร {user}',
    'มีไอเดียอะไรที่อยากลองทำไหม {user}',
  ]),
  anonymous: Object.freeze([
    'สวัสดี ยินดีต้อนรับกลับมา',
    'วันนี้อยากเริ่มทำอะไรดี',
    'พร้อมช่วยเปลี่ยนไอเดียให้เป็นผลงาน',
  ]),
});

export const TH_HERO_GREETING_POOL = Object.freeze({
  eyebrowWithUser: Object.freeze([
    'ยินดีต้อนรับกลับมา {user}',
    'พร้อมเริ่มต้นแล้วหรือยัง {user}',
    'สวัสดี {user}',
  ]),
  eyebrowAnonymous: Object.freeze([
    'ยินดีต้อนรับกลับมา',
    'พร้อมเริ่มต้นแล้ว',
    'สวัสดี',
  ]),
  headlines: Object.freeze([
    'วันนี้อยากเริ่มจากตรงไหนดี',
    'มีอะไรให้ช่วยลงมือทำบ้าง',
    'อยากสำรวจไอเดียไหนต่อ',
  ]),
});
