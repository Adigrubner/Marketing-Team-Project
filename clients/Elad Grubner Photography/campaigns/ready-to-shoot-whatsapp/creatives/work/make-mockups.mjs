// הדמיה של המודעות כמו שהן ייראו בטלפון: פיד פייסבוק, פיד אינסטגרם, סטורי וריל, ומסך הוואטסאפ אחרי הלחיצה.
// בנוי לפי התצוגות המקדימות האמיתיות של Meta מהקמפיינים הקודמים (designers-pro-audience/previews).
// זו הדמיה בלבד. התצוגה האמיתית של Meta מגיעה אחרי שהקמפיין נוצר במצב מושהה.
// הרצה: node make-mockups.mjs   (הפלט: ../mockups/)
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const CREATIVES = resolve(HERE, '..');
const OUT = join(CREATIVES, 'mockups');
const TMP = join(OUT, '_html');
mkdirSync(TMP, { recursive: true });

const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find((p) => existsSync(p));
const u = (p) => pathToFileURL(p).href;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- הטקסטים שאושרו (copy.md, גרסה 3 א) ----------
const PRIMARY = `שאלתי מעצבות שאני מצלם למה בעצם הן מצלמות כל פרויקט, ושמעתי שוב ושוב את אותה תשובה:
הלקוח הבא בודק אותן באינסטגרם, עוד לפני שהוא מרים טלפון.

אז הפרויקט שסיימת עכשיו הוא בעצם הפגישה הראשונה שלך עם הלקוח הבא.
וכדאי שהוא ייראה שם בדיוק כמו שתכננת.

בשביל זה אני מגיע. ביום הצילום אני מזיז, מסדר ומחפש את הזווית הנכונה לכל חלל. ובסוף אני לא בוחר רק כמה תמונות. אני עורך את כולן, כי כל אחת מראה עוד פינה מהפרויקט שלך.

ועכשיו, עם צילום הפרויקט, יש גם 3 רילסים ערוכים ממני במתנה. כי באינסטגרם היום, תמונות לבד כבר לא מספיקות.

אני אלעד גרובנר, צלם עיצוב פנים ואדריכלות.
יש לך פרויקט שמוכן לצילום? אשמח לשמוע עליו בוואטסאפ 👇🏻`;
const HEADLINE = 'צילום הפרויקט + 3 רילסים ערוכים במתנה';
const DESCRIPTION = 'אלעד גרובנר, צלם עיצוב פנים ואדריכלות';
const GREETING = 'היי, אשמח להבין ממך: איזה פרויקט צריך לצלם? איפה הוא נמצא בארץ? והאם הוא מוכן לצילום?'; // אלעד, 15.12 (עדי אישרה 16.12)
const PREFILL = 'היי אלעד, ראיתי את המודעה ויש לי פרויקט שמוכן לצילום';

const FB_NAME = 'אלעד גרובנר - צילום אדריכלות ועיצוב פנים'; // שם הדף בפייסבוק, כמו בתצוגה של Meta
const IG_NAME = 'elad.grubner.photography';
const AVATAR = u(join(HERE, 'avatar.png'));

const SETS = [1, 2, 3, 4];

// ---------- אייקונים ----------
const WA = (c = '#25D366', s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path fill="${c}" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/></svg>`;
const ico = {
  heart: (c = '#111') => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>`,
  comment: (c = '#111') => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9"><path d="M20.5 12a8.5 8.5 0 1 1-3.1-6.6A8.5 8.5 0 0 1 20.5 12zm0 0 .9 8.4-4.5-2.3"/></svg>`,
  share: (c = '#111') => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"><path d="M22 3 9.2 10.1M22 3l-7.4 18-5.4-10.9L2 6.9z"/></svg>`,
  save: (c = '#111') => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"><path d="M19 21l-7-5.5L5 21V3h14z"/></svg>`,
  like: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#65676b" stroke-width="1.8" stroke-linejoin="round"><path d="M7 10v11H3V10zm0 0 4-8c1.7 0 2.8 1.3 2.5 3L13 9h6.3a2 2 0 0 1 2 2.4l-1.6 8A2 2 0 0 1 17.7 21H7"/></svg>`,
  fbcomment: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#65676b" stroke-width="1.8"><path d="M4 4h16v12H8l-4 4z" stroke-linejoin="round"/></svg>`,
  fbshare: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#65676b" stroke-width="1.8" stroke-linejoin="round"><path d="M13 5l8 7-8 7v-4c-5 0-8 1.5-10 5 .5-6 3.5-10 10-11z"/></svg>`,
};

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{direction:ltr;background:#fff}
body{width:390px;overflow:hidden;background:#fff;font-family:'Segoe UI','Segoe UI Emoji',Arial,sans-serif;direction:rtl;color:#050505;position:relative}
.av{border-radius:50%;background:url('${AVATAR}') center/112% no-repeat;flex:none}
.row{display:flex;align-items:center}
`;

// חיתוך הטקסט כמו "עוד" בפייסבוק: עד N שורות, ואז "... עוד"
const clampScript = (sel, lines, more) => `<script>
(function(){const el=document.querySelector('${sel}');const full=el.dataset.full;const lh=parseFloat(getComputedStyle(el).lineHeight);
el.textContent=full;const fits=()=>el.scrollHeight<=el.clientHeight+1;if(fits())return;
const w=full.split(/(\\s+)/);let lo=0,hi=w.length;
const set=k=>{el.innerHTML='';el.append(w.slice(0,k).join('').trimEnd()+'... ');const m=document.createElement('span');m.className='more';m.textContent='${more}';el.append(m);};
while(lo<hi){const mid=Math.ceil((lo+hi)/2);set(mid);if(fits())lo=mid;else hi=mid-1;}set(lo);})();
</script>`;

function fbFeed(feedImg) {
  const H = 60 + 70 + 487.5 + 80 + 44;
  return [Math.ceil(H), `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  .hd{height:60px;padding:10px 12px;gap:8px}
  .hd .av{width:40px;height:40px}
  .nm{font-weight:700;font-size:14px;line-height:17px}
  .sub{font-size:12.5px;color:#65676b;margin-top:2px}
  .x{margin-right:auto;color:#65676b;font-size:20px;letter-spacing:1px;display:flex;gap:14px;align-items:center}
  .tx{padding:4px 12px 0;font-size:15px;line-height:20px;height:64px;margin-bottom:6px;white-space:pre-line;overflow:hidden}
  .tx .more{font-weight:600;color:#65676b}
  .im{width:390px;height:487.5px;background:url('${u(feedImg)}') center/cover}
  .bar{height:80px;background:#f0f2f5;padding:10px 12px;gap:10px}
  .bar .t{flex:1;min-width:0}
  .d{font-size:12.5px;color:#65676b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .h{font-size:15px;font-weight:700;line-height:19px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .d{margin-top:2px}
  .btn{flex:none;background:#e2e5e9;border-radius:6px;height:36px;padding:0 12px;gap:6px;font-weight:600;font-size:15px;direction:ltr}
  .act{height:44px;justify-content:space-around;color:#65676b;font-size:14px;font-weight:600;border-top:1px solid #e4e6eb;margin:0 12px}
  .act span{display:flex;align-items:center;gap:6px}
  </style></head><body>
  <div class="row hd"><div class="av"></div><div><div class="nm">${esc(FB_NAME)}</div><div class="sub">מודעה · 🌐︎</div></div><div class="x"><span>···</span><span>✕</span></div></div>
  <div class="tx" data-full="${esc(PRIMARY)}"></div>
  <div class="im"></div>
  <div class="row bar"><div class="t"><div class="h">${esc(HEADLINE)}</div><div class="d">${esc(DESCRIPTION)}</div></div><div class="row btn">${WA('#050505', 18)}WhatsApp</div></div>
  <div class="row act"><span>${ico.like}לייק</span><span>${ico.fbcomment}הוספת תגובה</span><span>${ico.fbshare}שיתוף</span></div>
  ${clampScript('.tx', 3, 'עוד')}
  </body></html>`];
}

function igFeed(feedImg) {
  const H = 56 + 487.5 + 46 + 46 + 52;
  return [Math.ceil(H), `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  .hd{height:56px;padding:0 12px;gap:10px}
  .ring{width:38px;height:38px;border-radius:50%;padding:2px;background:linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7);flex:none}
  .ring .av{width:34px;height:34px;border:2px solid #fff}
  .nm{font-weight:700;font-size:14px}
  .sub{font-size:12px;color:#262626}
  .dots{margin-right:auto;font-size:18px;letter-spacing:1px}
  .im{width:390px;height:487.5px;background:url('${u(feedImg)}') center/cover}
  .cta{height:46px;padding:0 14px;border-bottom:1px solid #efefef;font-weight:700;font-size:14.5px;gap:6px}
  .cta .ch{margin-right:auto;font-size:18px;font-weight:400}
  .ic{height:46px;padding:0 12px;gap:14px}
  .ic .sv{margin-right:auto}
  .cap{padding:0 12px;font-size:14px;line-height:18px;height:40px;overflow:hidden}
  .cap b{font-weight:700}
  .cap .more{color:#737373}
  </style></head><body>
  <div class="row hd"><div class="ring"><div class="av"></div></div><div><div class="nm">${IG_NAME}</div><div class="sub">מודעה</div></div><div class="dots">···</div></div>
  <div class="im"></div>
  <div class="row cta">${WA('#111', 18)}<span>צ'אט ב-WhatsApp</span><span class="ch">‹</span></div>
  <div class="row ic">${ico.heart()}${ico.comment()}${ico.share()}<span class="sv">${ico.save()}</span></div>
  <div class="cap"><b>${IG_NAME}</b> ${esc(HEADLINE)}<span class="more">... עוד</span></div>
  </body></html>`];
}

function igStory(storyImg) {
  return [693, `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  body{background:#000}
  .st{position:relative;width:390px;height:693px;background:url('${u(storyImg)}') center/cover}
  .top{position:absolute;inset:0 0 auto 0;height:96px;background:linear-gradient(rgba(0,0,0,.38),rgba(0,0,0,0))}
  .pg{position:absolute;top:8px;right:8px;left:8px;height:2.5px;border-radius:2px;background:rgba(255,255,255,.45)}
  .pg i{display:block;width:35%;height:100%;background:#fff;border-radius:2px;margin-right:0}
  .hd{position:absolute;top:18px;right:10px;left:10px;gap:8px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.35)}
  .hd .av{width:32px;height:32px}
  .nm{font-weight:700;font-size:13.5px}
  .sub{font-size:12px;opacity:.95}
  .x{margin-right:auto;font-size:18px;display:flex;gap:16px}
  .bot{position:absolute;inset:auto 0 0 0;height:130px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.35))}
  .pill{position:absolute;bottom:34px;left:50%;transform:translateX(-50%);background:#fff;border-radius:22px;height:44px;padding:0 20px;gap:8px;font-weight:700;font-size:15px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.25)}
  .up{position:absolute;bottom:84px;left:50%;transform:translateX(-50%);color:#fff;font-size:15px}
  </style></head><body><div class="st">
  <div class="top"></div><div class="pg"><i></i></div>
  <div class="row hd"><div class="av"></div><div><div class="nm">${IG_NAME}</div><div class="sub">מודעה</div></div><div class="x"><span>···</span><span>✕</span></div></div>
  <div class="bot"></div>
  <div class="row pill">${WA('#25D366', 20)}<span>צ'אט ב-WhatsApp</span></div>
  </div></body></html>`];
}

function igReel(storyImg) {
  const firstLine = PRIMARY.split('\n')[0];
  return [693, `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  body{background:#000}
  .st{position:relative;width:390px;height:693px;background:url('${u(storyImg)}') center/cover;color:#fff}
  .top{position:absolute;inset:0 0 auto 0;height:90px;background:linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,0))}
  .ttl{position:absolute;top:16px;right:16px;font-weight:700;font-size:21px;text-shadow:0 1px 3px rgba(0,0,0,.4)}
  .cam{position:absolute;top:18px;left:16px;width:24px;height:20px;border:2px solid #fff;border-radius:6px}
  .cam:after{content:'';position:absolute;left:6px;top:3px;width:8px;height:8px;border:2px solid #fff;border-radius:50%}
  .bot{position:absolute;inset:auto 0 0 0;height:240px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.6))}
  .side{position:absolute;left:12px;bottom:30px;display:flex;flex-direction:column;gap:20px;align-items:center}
  .side .dots{font-size:18px;letter-spacing:1px}
  .cta{position:absolute;right:12px;left:60px;bottom:112px;height:42px;border-radius:10px;background:rgba(60,60,60,.72);padding:0 12px;gap:8px;font-weight:700;font-size:14.5px}
  .cta .ch{margin-right:auto;font-weight:400;font-size:16px}
  .who{position:absolute;right:12px;bottom:72px;gap:8px;font-size:13.5px;font-weight:600}
  .who .av{width:30px;height:30px;border:1.5px solid #fff}
  .fl{border:1px solid rgba(255,255,255,.8);border-radius:7px;padding:1px 8px;font-size:12px}
  .cap{position:absolute;right:12px;left:60px;bottom:46px;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ad{position:absolute;right:12px;bottom:20px;font-size:12px;opacity:.85}
  </style></head><body><div class="st">
  <div class="top"></div><div class="ttl">סרטוני Reels</div><div class="cam"></div>
  <div class="bot"></div>
  <div class="row cta">${WA('#fff', 20)}<span>צ'אט ב-WhatsApp</span><span class="ch">‹</span></div>
  <div class="row who"><div class="av"></div><span>${IG_NAME}</span><span class="fl">לעקוב</span></div>
  <div class="cap">${esc(firstLine)}</div>
  <div class="ad">מודעה</div>
  <div class="side">${ico.heart('#fff')}${ico.comment('#fff')}${ico.share('#fff')}<span class="dots">···</span></div>
  </div></body></html>`];
}

function whatsapp() {
  return [693, `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  body{background:#efeae2;height:693px}
  .hd{height:60px;background:#fff;padding:0 12px;gap:10px;border-bottom:1px solid #e9edef}
  .hd .av{width:38px;height:38px}
  .back{font-size:24px;color:#111}
  .nm{font-weight:600;font-size:16px}
  .sub{font-size:12px;color:#667781}
  .chat{position:absolute;top:60px;bottom:64px;right:0;left:0;padding:14px 12px}
  .day{margin:0 auto 12px;width:max-content;background:#fff;border-radius:8px;padding:4px 10px;font-size:12.5px;color:#54656f;box-shadow:0 1px .5px rgba(0,0,0,.13)}
  .biz{margin:0 auto 14px;max-width:310px;background:#fff8c6;border-radius:8px;padding:6px 10px;font-size:12px;color:#54656f;text-align:center;line-height:16px}
  .in{background:#fff;border-radius:0 8px 8px 8px;max-width:300px;padding:7px 9px 18px;font-size:15px;line-height:20px;position:relative;box-shadow:0 1px .5px rgba(0,0,0,.13)}
  .in .tm{position:absolute;left:8px;bottom:3px;font-size:11px;color:#667781}
  .bar{position:absolute;bottom:0;right:0;left:0;height:64px;padding:8px;gap:8px;background:#efeae2}
  .box{flex:1;background:#fff;border-radius:24px;min-height:46px;padding:6px 16px;font-size:15px;line-height:19px;display:flex;align-items:center}
  .send{width:48px;height:48px;border-radius:50%;background:#00a884;flex:none;display:flex;align-items:center;justify-content:center}
  </style></head><body>
  <div class="row hd"><span class="back">→</span><div class="av"></div><div><div class="nm">אלעד גרובנר</div><div class="sub">חשבון עסקי</div></div></div>
  <div class="chat">
    <div class="day">היום</div>
    <div class="in">${esc(GREETING)}<span class="tm">10:24</span></div>
  </div>
  <div class="row bar"><div class="box">${esc(PREFILL)}</div><div class="send"><svg width="22" height="22" viewBox="0 0 24 24"><path fill="#fff" d="M3 20.5 21 12 3 3.5l.01 6.6L15 12 3.01 13.9z" transform="scale(-1,1) translate(-24,0)"/></svg></div></div>
  </body></html>`];
}

function shoot(name, [h, html]) {
  const f = join(TMP, `${name}.html`);
  writeFileSync(f, html);
  const png = join(TMP, `${name}.png`);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
    '--virtual-time-budget=5000', `--window-size=800,${h}`, `--screenshot=${png}`, u(f)], { stdio: 'ignore' });
  // כרום לא מצלם חלון צר מ-500: מצלמים רחב וחותכים את 390 הפיקסלים של הטלפון (מימין, כי הדף מימין לשמאל)
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-vf', `crop=780:${h * 2}:iw-780:0`, '-q:v', '2', join(OUT, `${name}.jpg`)]);
  console.log('✓', name);
}

for (const n of SETS) {
  const feed = join(CREATIVES, `broad-${n}-4x5.jpg`);
  const story = join(CREATIVES, `broad-${n}-9x16.jpg`);
  shoot(`set${n}-1-fb-feed`, fbFeed(feed));
  shoot(`set${n}-2-ig-feed`, igFeed(feed));
  shoot(`set${n}-3-ig-story`, igStory(story));
  shoot(`set${n}-4-ig-reel`, igReel(story));
}
shoot('whatsapp', whatsapp());
rmSync(TMP, { recursive: true, force: true });
