// node tools/cues.mjs → voice/cues.json : shots (t, dur, set, tr, shake, punch, tag) + sticker/stamp times
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs'; import path from 'path';
const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const br = await chromium.launch(); const p = await br.newPage(); await p.goto('file://' + root + '/index.html'); await p.evaluate(() => window.ready);
const cues = await p.evaluate(() => { drawFrame(0); CUEREC = []; for (const sh of SHOTS) { SHOT = sh; if (sh.ui) try { sh.ui([]); } catch (e) {} } const st = CUEREC; CUEREC = null;
  return { shots: SHOTS.map((s) => ({ t: s.t, dur: s.dur, set: s.set, tr: s.tr || 'cut', shake: s.shake ? s.t + (s.shakeAt || 0) : null, punch: s.punch != null ? s.t + s.punch : null, tag: s.tag || null })), ui: st }; });
fs.writeFileSync(root + '/voice/cues.json', JSON.stringify(cues, null, 1)); await br.close(); console.log(cues.shots.length, 'shots', cues.ui.length, 'ui cues');
