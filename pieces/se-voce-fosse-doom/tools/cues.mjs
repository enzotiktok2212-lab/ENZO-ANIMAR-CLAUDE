// node tools/cues.mjs → voice/cues.json : shots, sticker/stamp times, on-screen FX events (sampled), footsteps and gesture swishes
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs'; import path from 'path';
const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const br = await chromium.launch(); const p = await br.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('file://' + root + '/index.html'); await p.evaluate(() => window.ready);
const cues = await p.evaluate(() => {
  drawFrame(0); CUEREC = []; const seen = new Set();
  for (const sh of SHOTS) { if (sh.variant) continue; SHOT = sh; if (sh.ui) try { sh.ui([]); } catch (e) {} }
  const ui = CUEREC.filter((c) => { const k = c.k + c.text + c.t.toFixed(2); if (seen.has(k)) return false; seen.add(k); return true; }); CUEREC = null;
  // gestures & footsteps
  const moves = [];
  for (const sh of SHOTS) { if (sh.variant) continue; const end = sh.t + (SHOTS[sh.i + 1] ? SHOTS[sh.i + 1].t - sh.t : sh.dur);
    let shEnd = sh.t; for (let j = sh.i + 1; j < SHOTS.length && SHOTS[j].baseT === sh.t; j++) shEnd = SHOTS[j].t + SHOTS[j].dur; shEnd = Math.max(shEnd, sh.t + sh.dur);
    for (const ch of sh.cast || []) { if (ch.poseFn) continue; const L = planLife(ch);
      if (L.walkEnd > 0) { const rate = L.run ? 13 : 8.5, stepDt = Math.PI / rate; for (let t = 0.05; t < Math.min(L.walkEnd, shEnd - sh.t); t += stepDt) moves.push({ t: sh.t + t, k: L.run ? 'run' : 'step', doom: ch.sp === 'doom' }); }
      for (const kk of L.keys) if (kk[0] > 0.05 && sh.t + kk[0] < shEnd - 0.1 && !WALKS[kk[1]]) moves.push({ t: sh.t + kk[0], k: 'swish', doom: ch.sp === 'doom' });
    } }
  // sampled FX events
  FXLOG = []; const fx = [];
  for (let t = 0; t < DURATION; t += 0.08) { FXLOG = []; let i = 0; for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k].t - 1e-6) i = k; drawShotInto(i, LCTX, t); for (const [tt, k] of FXLOG) fx.push([t, k, i]); }
  FXLOG = null;
  return { shots: SHOTS.map((s) => ({ t: s.t, dur: s.dur, set: s.set, tr: s.tr || 'cut', shake: s.shake && !s.variant ? s.t + (s.shakeAt || 0) : null, punch: s.punch != null && !s.variant ? s.t + s.punch : null, tag: s.tag || null, variant: s.variant || 0 })), ui, moves, fx };
});
fs.writeFileSync(root + '/voice/cues.json', JSON.stringify(cues)); await br.close();
console.log(cues.shots.length, 'shots', cues.ui.length, 'ui', cues.moves.length, 'moves', cues.fx.length, 'fx samples');
