const SHEET = 'คำตอบ';
const DEPTS = ["แผนกอาบ", "แผนกพิมพ์สี", "แผนก QC.อาบพิมพ์สี", "แผนก QC. ตัดเหล็ก", "แผนกก่อนพิมพ์", "แผนกฝา BE", "แผนกฝาหูดึง EOE", "แผนกสเปรย์", "แผนกกป.3ชิ้น", "แผนกฝา NE", "แผนกปี๊บ", "แผนกฝาปี๊บ", "แผนกกป.2ชิ้น", "แผนกตัดเหล็ก", "แผนก QC EOE&SP", "แผนก QC DRD&BE", "แผนกQC ฝาธรรมดา", "แผนกQC กป.3ชิ้น", "แผนกQC ปี๊บ", "แผนกซ่อมบำรุงทั่วไป", "แผนกซ่อมบำรุงเครื่องจักร", "แผนกไฟฟ้า/กล้อง PSC", "แผนกไฟฟ้า PS", "แผนกวิจัยและพัฒนา", "แผนกรับประกันคุณภาพวัตถุดิบ", "แผนกตรวจสอบระบบคุณภาพภายใน", "แผนกสอบเทียบ", "แผนกความปลอดภัย", "แผนกบริการลูกค้า", "แผนกวางแผนฯ", "แผนกขายและการตลาด", "แผนกประสานงานขาย", "แผนกคลังพัสดุ", "แผนกคลังสินค้า", "แผนกจัดซื้อวัตถุดิบ", "แผนกจัดซื้อทั่วไป", "แผนกงานบุคคล", "แผนกธุรการ", "แผนกสรรหาฝึกอบรม", "แผนกบัญชีทั่วไป", "แผนกบัญชีต้นทุน", "แผนกการเงินทั่วไป", "แผนกการเงินลูกหนี้ AR/AP", "แผนกพัฒนาระบบ", "แผนกสนับสนุน IT", "VP ฝ่ายปฏิบัติการ", "ผู้จัดการโรงงาน", "ฝ่ายผลิต 1", "ฝ่ายQC อาบพิมพ์", "ฝ่ายผลิต 2", "ฝ่ายผลิต 3", "ฝ่ายผลิต 4", "ฝ่ายควบคุมคุณภาพ PSC", "ฝ่ายควบคุมคุณภาพ PS", "ฝ่ายวิศวกรรมเครื่องกล", "ฝ่ายวิศวกรรมไฟฟ้า", "ฝ่ายวิจัยและพัฒนา", "ฝ่ายระบบคุณภาพ", "ฝ่ายบริการลูกค้า", "ฝ่ายวางแผนฯ", "ฝ่ายขายและการตลาด", "ฝ่ายคลัง", "ฝ่ายจัดซื้อ", "ฝ่ายทรัพยากรบุคคล", "ฝ่ายบัญชี", "ฝ่ายการเงิน", "ฝ่าย IT"];
// ★ ใส่เฉลยตรงนี้ เรียงข้อ 1 ถึง 5 โดยพิมพ์ 'ก' 'ข' หรือ 'ค' แทน '?'
const ANSWERS = ['ก', 'ก', 'ค', 'ก', 'ค'];

const QUIZ = [
  ["ประธาน คณะทำงานการจัดการพลังงาน คือใคร", ["ก. นาย ธนพงศ์ นพประพันธ์", "ข. น.ส. โสภา จงพร้า", "ค. นาย จตุพร ถินทิพย์"]],
  ["ฉลากประหยัดไฟแบบใดบอกว่าเครื่องใช้ไฟฟ้ามีประสิทธิภาพสูง", ["ก. ฉลากเบอร์ 5", "ข. ฉลากเบอร์ 1", "ค. ฉลากรับประกันสินค้า"]],
  ["สถานที่ติดประกาศ สำหรับเผยแพร่ข้อมูล อนุรักษ์พลังงาน มีจำนวนกี่ที่", ["ก. 1 ที่", "ข. 2 ที่", "ค. 3 ที่"]],
  ["สถานที่ติดประกาศ อนุรักษ์พลังงาน มีที่ไหนบ้าง", ["ก. หน้าทางเข้า อาคาร B0 , หน้าทางเข้า อาคาร B3 , โรงอาหาร", "ข. ทางเข้า อาคาร B12 , คลังสินค้า , สโตร์", "ค. อาคาร B4 , หน้าโรงงาน , หลังโรงงาน"]],
  ["นโยบาย อนุรักษ์พลังงาน มีทั้งหมดกี่ข้อ", ["ก. 5 ข้อ", "ข. 6 ข้อ", "ค. 7 ข้อ"]]
].map((q, i) => [q[0], q[1], ['ก', 'ข', 'ค'].indexOf(ANSWERS[i])]);

// หยุดเกมถ้ายังใส่เฉลยไม่ครบ เพื่อไม่ให้คิดคะแนนผิด
function ready_() {
  if (QUIZ.some(q => q[2] < 0)) throw new Error('ยังไม่ได้ใส่เฉลยใน Code.gs');
}

// รูปเล็กในตัวอย่างลิงก์: อัปโหลด cat-icon.png ไปที่ Google Drive ตั้งแชร์เป็น "ทุกคนที่มีลิงก์"
// แล้วนำรหัสไฟล์ (ข้อความยาว ๆ ระหว่าง /d/ กับ /view ในลิงก์ไฟล์) มาใส่ในเครื่องหมายคำพูดด้านล่าง
const ICON_FILE_ID = '';

function doGet() {
  const out = HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('ตอบคำถามลุ้นรางวัล')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  if (ICON_FILE_ID) {
    const img = 'https://drive.google.com/thumbnail?id=' + ICON_FILE_ID + '&sz=w400';
    try {
      out.setFaviconUrl(img)
        .addMetaTag('description', 'เล่นเกม 5 ข้อ ลุ้นรางวัลพิเศษ')
        .addMetaTag('og:title', 'ตอบคำถาม อนุรักษ์พลังงาน')
        .addMetaTag('og:description', 'เล่นเกม 5 ข้อ ลุ้นรางวัลพิเศษ')
        .addMetaTag('og:image', img);
    } catch (e) {}
  }
  return out;
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(['เวลา', 'ชื่อ-นามสกุล', 'แผนก', 'คะแนน', 'ข้อเสนอแนะ']);
    sh.setFrozenRows(1);
  }
  return sh;
}

// ชื่อ: ไม่สนตัวเลข สัญลักษณ์ คำนำหน้า
function person_(name, dept) {
  const w = String(name || '').normalize('NFC').toLowerCase().split(/\s+/)
    .map(t => t.replace(/[^\p{L}\p{M}]/gu, '')).filter(Boolean);
  if (w.length) {
    w[0] = w[0].replace(/^(นางสาว|นาย|นาง|นส|คุณ|mrs|mr|ms)(?=.{2,}|$)/u, '');
    if (!w[0]) w.shift();
  }
  return { f: w[0] || '', l: w.slice(1).join(''), d: String(dept || '').trim() };
}

// ความเหมือนของข้อความ 0 ถึง 1
function sim_(a, b) {
  const x = Array.from(a), y = Array.from(b);
  let r = y.map((_, j) => j + 1);
  x.forEach((c, i) => {
    let diag = i, left = i + 1;
    r = r.map((up, j) => {
      const v = Math.min(up + 1, left + 1, diag + (c === y[j] ? 0 : 1));
      diag = up; left = v; return v;
    });
  });
  const n = Math.max(x.length, y.length);
  return n ? 1 - (y.length ? r[y.length - 1] : x.length) / n : 1;
}

// แผนกต้องตรงตามตัวเลือก ส่วนชื่อและนามสกุลต้องเหมือนกัน 80% ขึ้นไป
function same_(a, b) {
  if (a.d !== b.d) return false;
  if (a.l && b.l) return sim_(a.f, b.f) >= 0.8 && sim_(a.l, b.l) >= 0.8;
  return sim_(a.f + a.l, b.f + b.l) >= 0.9;
}

function played_(name, dept) {
  const me = person_(name, dept);
  return sheet_().getDataRange().getValues().slice(1)
    .some(r => same_(me, person_(r[1], r[2])));
}

function clean_(v, max) {
  return String(v || '').trim().slice(0, max);
}

function check(name, dept) {
  ready_();
  return played_(clean_(name, 100), clean_(dept, 80));
}

function getQuestions() {
  return QUIZ.map(q => [q[0], q[1]]);
}

function submit(data) {
  ready_();
  const name = clean_(data.name, 100), dept = clean_(data.dept, 80);
  if (name.split(/\s+/).length < 2 || DEPTS.indexOf(dept) < 0) throw new Error('ข้อมูลไม่ครบ');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (played_(name, dept)) return { duplicate: true };
    const score = QUIZ.filter((q, i) => data.answers[i] === q[2]).length;
    // ป้องกันข้อความถูกอ่านเป็นสูตร
    const safe = v => /^[=+\-@]/.test(v) ? "'" + v : v;
    sheet_().appendRow([new Date(), safe(name), safe(dept), score, safe(clean_(data.idea, 1000))]);
    SpreadsheetApp.flush();
    return { score: score, key: QUIZ.map(q => q[1][q[2]]), correct: QUIZ.map((q, i) => data.answers[i] === q[2]) };
  } finally {
    lock.releaseLock();
  }
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('กิจกรรม').addItem('จับรางวัล', 'drawWinner').addToUi();
}

function drawWinner() {
  const p = sheet_().getDataRange().getValues().slice(1).filter(r => r[3] === 5);
  const w = p[Math.floor(Math.random() * p.length)];
  SpreadsheetApp.getUi().alert(w ? 'ผู้โชคดี: ' + w[1] + ' (แผนก ' + w[2] + ')' : 'ยังไม่มีผู้ที่ตอบถูกครบ 5 ข้อ');
}
