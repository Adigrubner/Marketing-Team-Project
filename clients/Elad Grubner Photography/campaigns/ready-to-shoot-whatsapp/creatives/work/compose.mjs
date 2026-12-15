// מרכיב את הקולאז'ים של "פרויקט מוכן לצילום" מתוך sets.json: רק חיתוך והקטנה, בלי שום שינוי בתמונה.
// לכל סט שני בלוקים: feed (הקובץ לפיד, נקי ובלי טקסט) ו-story (בלוק התמונות של הסטורי, 1080x1390,
// שנכנס כמו שהוא לסקיל ad-creative-design, שמוסיף את הטקסט מעליו).
// בכל תא: src (הצילום המקורי), x,y,w,h (מיקום וגודל התא בקנבס), fx/fy (איפה החיתוך יושב: 0 = שמאל/למעלה, 1 = ימין/למטה).
// הרצה: node compose.mjs sets.json [set-id]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';

const specPath = resolve(process.argv[2]);
const SPEC = JSON.parse(readFileSync(specPath, 'utf8'));
const BASE = dirname(specPath);
const only = process.argv[3];
const ROOT = SPEC.photosRoot;

const dims = (f) => execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=s=x:p=0', f]).toString().trim().split('x').map(Number);

const log = {};
for (const set of SPEC.sets) {
  if (only && set.id !== only) continue;
  const dir = join(BASE, '..', set.id); mkdirSync(join(dir, 'source'), { recursive: true });
  log[set.id] = {};
  for (const [blockName, block] of Object.entries(set.blocks)) {
    const inputs = [], filters = [], rec = [];
    block.cells.forEach((c, i) => {
      const src = join(ROOT, c.src);
      const [sw, sh] = dims(src);
      const r = c.w / c.h;
      let cw, ch, cx, cy;
      if (sw / sh > r) { ch = sh; cw = Math.round(sh * r); cx = Math.round((sw - cw) * (c.fx ?? 0.5)); cy = 0; }
      else { cw = sw; ch = Math.round(sw / r); cx = 0; cy = Math.round((sh - ch) * (c.fy ?? 0.5)); }
      inputs.push('-i', src);
      filters.push(`[${i}]crop=${cw}:${ch}:${cx}:${cy},scale=${c.w}:${c.h}:flags=lanczos[c${i}]`);
      rec.push({ src: c.src, source: `${sw}x${sh}`, crop: { x: cx, y: cy, w: cw, h: ch }, keptWidth: +(cw / sw * 100).toFixed(1), keptHeight: +(ch / sh * 100).toFixed(1), cell: { x: c.x, y: c.y, w: c.w, h: c.h }, upscaled: c.w > cw || c.h > ch });
    });
    let chain = `color=white:s=${block.W}x${block.H}[bg0]`;
    block.cells.forEach((c, i) => { chain += `;[bg${i}][c${i}]overlay=${c.x}:${c.y}${i === block.cells.length - 1 ? '' : `[bg${i + 1}]`}`; });
    const out = join(dir, block.out);
    execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', filters.join(';') + ';' + chain, '-frames:v', '1', '-q:v', '2', out]);
    log[set.id][blockName] = { file: block.out, size: `${block.W}x${block.H}`, cells: rec };
    console.log(set.id, blockName, '->', out);
  }
  writeFileSync(join(dir, 'source', 'crops.json'), JSON.stringify(log[set.id], null, 2));
}
