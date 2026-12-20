// writes renders/cuts.json: the beats (scene, start) and the cuts (time, transition type) of the built piece
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = (() => { try { return require('playwright'); } catch { return require(require('node:child_process').execSync('npm root -g').toString().trim() + '/playwright'); } })();
const b = await pw.chromium.launch(); const pg = await b.newPage();
await pg.goto('file://' + path.resolve('index.html') + '?t=0'); await pg.waitForFunction('typeof window.renderFrame === "function"');
const r = await pg.evaluate(() => ({ beats: BEAT_SRC.map(([t, sc, p]) => ({ t, sc, age: p.age || null })), cuts: CUTS.map((c) => ({ t: c.tc, type: c.type, to: c.to })), hits: N3HITS, entries: N3ENTRIES }));
fs.mkdirSync('renders', { recursive: true }); fs.writeFileSync('renders/cuts.json', JSON.stringify(r, null, 1)); console.log(r.beats.length, 'beats', r.cuts.length, 'cuts'); await b.close();
