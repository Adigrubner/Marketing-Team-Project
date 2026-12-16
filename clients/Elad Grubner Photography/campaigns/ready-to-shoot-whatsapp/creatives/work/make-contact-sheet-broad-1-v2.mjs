// דף מגע לסט 1 בלבד, גרסה 2 (15.12): הפרגולה של עליא גפארי, אחרי שאלעד פסל את "תיק העבודות" מ-14.12.
// מה רואים: הפיד (4:5, נקי) והסטורי (9:16, עם הטקסט הזמני), שני הצילומים המקוריים שלמים כמו בדרייב, והפיד ברוחב 400 פיקסלים - כמו בטלפון.
// הרצה (מכל מקום): node "<הנתיב לקובץ הזה>"  ·  צריך כרום/אדג', ffmpeg, את כונן G (דרייב), ואינטרנט בשביל הגופן Heebo.
import { writeFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const CR = resolve(HERE, '..');                       // creatives/
const PHOTOS = 'G:/האחסון שלי/תמונות לקוחות - קלוד קוד';
const ALIA = 'Alia Gafari - פרויקט אום אל פאחם';
const OUT = join(CR, 'broad-1-v2-contact.jpg');
const url = (p) => pathToFileURL(p).href;
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => existsSync(p));
if (!CHROME) throw new Error('לא נמצא כרום או אדג׳');

const ORIG = [
  [`${ALIA}/Outside/140.jpg`, 'הצילום המקורי · הפרגולה, עליא יושבת על הספה (חוץ 140) · למעלה, בפיד ובסטורי'],
  [`${ALIA}/Outside/145.jpg`, 'הצילום המקורי · מהכיוון השני, השמש מתחת לקורה (חוץ 145) · למטה'],
];

const FONT = `'Heebo', 'Segoe UI', sans-serif`;
const FH = 640, FW = 512, SW = 360, OW = 436;
const W = 60 + FW + 24 + SW + 60;
const H = 2010;
const shot = 'box-shadow:0 2px 10px rgba(0,0,0,.15);display:block';

const html = `<!doctype html><html dir="rtl" lang="he"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800&display=block">
<style>*{margin:0;padding:0;box-sizing:border-box} body{background:#EDEBE7;width:${W}px;height:${H}px;font-family:${FONT};color:#1F1F1F}</style></head>
<body><div style="padding:40px 60px">
  <div style="display:inline-block;font:700 18px ${FONT};padding:4px 14px;border-radius:20px;background:#1F1F1F;color:#fff">עולה בהדלקה · גרסה 2</div>
  <div style="font:800 34px/1.2 ${FONT};margin-top:10px">סט 1 · הפרגולה של עליא גפארי</div>
  <div style="font:400 20px/1.5 ${FONT};color:#7B5A2E;margin:4px 0 6px">מרפסת הגג, פרויקט אחד ומעצבת אחת: הפרגולה עם עליא על הספה, ומתחת אותו חלל מהכיוון השני, עם השמש והעיר</div>
  <div style="font:400 18px/1.5 ${FONT};color:#666;margin-bottom:24px">במקום "תיק העבודות" שאלעד פסל ב-14.12. הפיד נקי, בלי טקסט. בסטורי - הנוסח הזמני של דצמבר, עד שהקופירייטר יכתוב נוסח חדש. ממתין לאישור של עדי.</div>
  <div style="display:flex;gap:24px;align-items:flex-start">
    <div><img src="${url(join(CR, 'broad-1-4x5.jpg'))}" style="width:${FW}px;height:${FH}px;${shot}">
      <div style="font:500 16px ${FONT};color:#555;margin-top:8px;direction:ltr;text-align:right">broad-1-4x5.jpg</div>
      <div style="font:400 16px ${FONT};color:#888">פיד 4:5, נקי</div></div>
    <div><img src="${url(join(CR, 'broad-1-9x16.jpg'))}" style="width:${SW}px;height:${FH}px;${shot}">
      <div style="font:500 16px ${FONT};color:#555;margin-top:8px;direction:ltr;text-align:right">broad-1-9x16.jpg</div>
      <div style="font:400 16px ${FONT};color:#888">סטורי וריל 9:16, הטקסט זמני</div></div>
  </div>
  <div style="font:700 20px ${FONT};margin:30px 0 10px">הצילומים המקוריים, שלמים</div>
  <div style="display:flex;gap:24px;align-items:flex-start">${ORIG.map(([p, label]) => `
    <div style="width:${OW}px"><img src="${url(join(PHOTOS, p))}" style="width:${OW}px;${shot}">
      <div style="font:400 15px/1.35 ${FONT};color:#555;margin-top:6px">${label}</div></div>`).join('')}
  </div>
  <div style="font:700 20px ${FONT};margin:30px 0 10px">הפיד בגודל של טלפון (400 פיקסלים)</div>
  <img src="${url(join(CR, 'broad-1-4x5.jpg'))}" style="width:400px;height:500px;${shot}">
</div></body></html>`;

const tmp = mkdtempSync(join(tmpdir(), 'sheet-'));
try {
  const page = join(tmp, 'sheet.html'), png = join(tmp, 'sheet.png');
  writeFileSync(page, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files',
    '--virtual-time-budget=20000', `--window-size=${W},${H}`, `--screenshot=${png}`, url(page)], { stdio: 'ignore' });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-q:v', '3', OUT]);
} finally { rmSync(tmp, { recursive: true, force: true }); }
console.log('נוצר:', OUT);
