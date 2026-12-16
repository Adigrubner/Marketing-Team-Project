// דף מגע: 4 הסטים של "פרויקט מוכן לצילום" (קהל רחב). שורה 1 - שני הסטים שעולים בהדלקה, שורה 2 - שני הסטים במילואים.
// בכל סט: הפיד (4:5, נקי) והסטורי (9:16, עם טקסט), הצילומים המקוריים שלמים כמו בדרייב, והפיד ברוחב 400 פיקסלים - כמו בטלפון.
// הרצה (מכל מקום): node "<הנתיב לקובץ הזה>"  ·  צריך כרום/אדג', ffmpeg, את כונן G (דרייב), ואינטרנט בשביל הגופן Heebo.
import { writeFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const CR = resolve(HERE, '..');                       // creatives/
const PHOTOS = 'G:/האחסון שלי/תמונות לקוחות - קלוד קוד';
const url = (p) => pathToFileURL(p).href;
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => existsSync(p));
if (!CHROME) throw new Error('לא נמצא כרום או אדג׳');

const ALIA = 'Alia Gafari - פרויקט אום אל פאחם', SHIRAN = 'שירן פורת - פרויקט פתח תקווה', BELLA = 'בלה חננייב - פרויקט שדרות';
const KEREN = 'קרן טויטו - פרויקט שלוחות', TALI = 'טלי נחמיאס - פרויקט בית עוזיאל', IRIT = 'אירית פרייהייטר - פרויקט גבעת שמואל';
const SETS = [
  // סט 1 - גרסה 2 (15.12): גרסה 1 (תיק עבודות - עליא 138, שירן 05, בלה 01) נפסלה ע"י אלעד ב-14.12. contact-sheet.jpg מ-14.12 עוד מראה את גרסה 1.
  { n: 1, badge: 'עולה בהדלקה', title: 'סט 1 · הפרגולה של עליא גפארי', sub: 'מרפסת הגג: עליא על הספה, ואותו חלל מהכיוון השני',
    orig: [[`${ALIA}/Outside/140.jpg`, 'הפרגולה, עליא על הספה (חוץ 140) · למעלה'], [`${ALIA}/Outside/145.jpg`, 'מהכיוון השני, השמש מתחת לקורה (חוץ 145) · למטה']] },
  { n: 2, badge: 'עולה בהדלקה', title: 'סט 2 · קרן טויטו, שלוחות', sub: 'הסלון עם קיר הספרייה, והחלל הפתוח לכל אורכו',
    orig: [[`${KEREN}/Interior/07.jpg`, 'הסלון וקיר הספרייה (07) · למעלה'], [`${KEREN}/Interior/20.jpg`, 'מהאוכל והמטבח עד הספרייה (20) · למטה']] },
  { n: 3, badge: 'במילואים', title: 'סט 3 · טלי נחמיאס, בית עוזיאל', sub: 'הסלון עם הקורות, והפרגולה עם הנוף',
    orig: [[`${TALI}/Interior/02.jpg`, 'הסלון (02) · למעלה'], [`${TALI}/Outside/150.jpg`, 'הפרגולה (חוץ 150) · למטה']] },
  { n: 4, badge: 'במילואים', title: 'סט 4 · אירית פרייהייטר, גבעת שמואל', sub: 'פינת האוכל מול הגינה, והמטבח',
    orig: [[`${IRIT}/Interior/20.jpg`, 'פינת האוכל והגינה (20) · למעלה'], [`${IRIT}/Interior/43.jpg`, 'המטבח והאוכל (43) · למטה']] },
];

const FONT = `'Heebo', 'Segoe UI', sans-serif`;
const FH = 640, FW = 512, SW = 360, COLW = FW + 24 + SW;
const W = 60 + 2 * COLW + 70 + 60;
const H = 3900;
const shot = 'box-shadow:0 2px 10px rgba(0,0,0,.15);display:block';
const col = (s) => {
  const launch = s.badge === 'עולה בהדלקה';
  const ow = s.orig.length === 3 ? 288 : 436;
  return `
  <div style="width:${COLW}px">
    <div style="display:inline-block;font:700 18px ${FONT};padding:4px 14px;border-radius:20px;background:${launch ? '#1F1F1F' : '#D6D1C8'};color:${launch ? '#fff' : '#1F1F1F'}">${s.badge}</div>
    <div style="font:800 30px/1.2 ${FONT};margin-top:10px">${s.title}</div>
    <div style="font:400 20px/1.4 ${FONT};color:#7B5A2E;margin:4px 0 16px">${s.sub}</div>
    <div style="display:flex;gap:24px;align-items:flex-start">
      <div><img src="${url(join(CR, `broad-${s.n}-4x5.jpg`))}" style="width:${FW}px;height:${FH}px;${shot}">
        <div style="font:500 16px ${FONT};color:#555;margin-top:8px;direction:ltr;text-align:right">broad-${s.n}-4x5.jpg</div>
        <div style="font:400 16px ${FONT};color:#888">פיד 4:5, נקי</div></div>
      <div><img src="${url(join(CR, `broad-${s.n}-9x16.jpg`))}" style="width:${SW}px;height:${FH}px;${shot}">
        <div style="font:500 16px ${FONT};color:#555;margin-top:8px;direction:ltr;text-align:right">broad-${s.n}-9x16.jpg</div>
        <div style="font:400 16px ${FONT};color:#888">סטורי וריל 9:16, הטקסט זמני</div></div>
    </div>
    <div style="font:700 20px ${FONT};margin:30px 0 10px">הצילומים המקוריים, שלמים</div>
    <div style="display:flex;gap:12px;align-items:flex-end">${s.orig.map(([p, label]) => `
      <div style="width:${ow}px"><img src="${url(join(PHOTOS, p))}" style="max-width:${ow}px;max-height:300px;${shot}">
        <div style="font:400 15px/1.35 ${FONT};color:#555;margin-top:6px">${label}</div></div>`).join('')}
    </div>
    <div style="font:700 20px ${FONT};margin:30px 0 10px">הפיד בגודל של טלפון (400 פיקסלים)</div>
    <img src="${url(join(CR, `broad-${s.n}-4x5.jpg`))}" style="width:400px;height:500px;${shot}">
  </div>`;
};

const html = `<!doctype html><html dir="rtl" lang="he"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800&display=block">
<style>*{margin:0;padding:0;box-sizing:border-box} body{background:#EDEBE7;width:${W}px;height:${H}px;font-family:${FONT};color:#1F1F1F}</style></head>
<body><div style="padding:40px 60px">
  <div style="font:800 38px ${FONT}">"פרויקט מוכן לצילום" · 4 סטים לקהל הרחב</div>
  <div style="font:400 22px/1.5 ${FONT};color:#666;margin:6px 0 34px">בכל תא חלל שלם, בחיתוך מינימלי. הפיד נקי, בלי טקסט. בסטורי - הנוסח שרץ בדצמבר, עד שהקופירייטר יכתוב נוסח חדש. ממתין לאישור של עדי, ורק אחר כך לסבב של אלעד.</div>
  <div style="display:flex;gap:70px">${SETS.slice(0, 2).map(col).join('')}</div>
  <div style="height:3px;background:#C9C2B6;margin:50px 0 40px"></div>
  <div style="display:flex;gap:70px">${SETS.slice(2).map(col).join('')}</div>
</div></body></html>`;

const tmp = mkdtempSync(join(tmpdir(), 'sheet-'));
try {
  const page = join(tmp, 'sheet.html'), png = join(tmp, 'sheet.png');
  writeFileSync(page, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files',
    '--virtual-time-budget=20000', `--window-size=${W},${H}`, `--screenshot=${png}`, url(page)], { stdio: 'ignore' });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-q:v', '3', join(CR, 'contact-sheet.jpg')]);
} finally { rmSync(tmp, { recursive: true, force: true }); }
console.log('נוצר:', join(CR, 'contact-sheet.jpg'));
