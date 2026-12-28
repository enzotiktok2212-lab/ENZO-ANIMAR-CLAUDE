// renders the music and the sfx stem fast: the score is cut into time segments (by where each sound STARTS), every segment is rendered on its
// own with a tail, and the segments are added up. Linear, so the sum equals one long pass. usage: node tools/stems.mjs [seg seconds=4] [from s] [to s]
import { createRequire } from 'node:module'; import { execSync, spawnSync } from 'node:child_process'; import path from 'node:path'; import fs from 'node:fs';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const SEG = +(process.argv[2] || 4), DUR = 89.2, F = +(process.argv[3] || 0), T = +(process.argv[4] || DUR), PRE = 0.5, TAIL = 7.5, SR = 48000, T0 = Date.now();
const init = `(() => { const Real = OfflineAudioContext, A = AudioNode.prototype, P = AudioParam.prototype, S = AudioScheduledSourceNode.prototype; const conn = A.connect, B = AudioBufferSourceNode.prototype;
  const W = window.__W = { a: 0, b: 1e9, off: 0, edges: [], live: new Set(), gains: [], late: 0, n: 0 };
  window.OfflineAudioContext = function (ch, len, sr) { W.edges = []; W.live = new Set(); W.gains = []; W.ac = new Real(4, Math.ceil(${SR} * (W.b - W.a + ${PRE + TAIL})), sr); const cg = W.ac.createGain.bind(W.ac); W.ac.createGain = () => { const g = cg(); if (W.gains.length < 3) W.gains.push(g); return g; }; W.ac.startRendering = () => finish(); return W.ac; };
  const sh = (t) => t - W.off;
  for (const k of ['setValueAtTime', 'linearRampToValueAtTime', 'exponentialRampToValueAtTime']) { const f = P[k]; P[k] = function (v, t) { const x = sh(t); return x > 0 ? f.call(this, v, x) : P.__set.call(this, v, 0); }; if (k === 'setValueAtTime') P.__set = f; }
  const st = P.setTargetAtTime; P.setTargetAtTime = function (v, t, c) { return st.call(this, v, Math.max(0, sh(t)), c); };
  const start = S.start, stop = S.stop, bs = B.start;
  const go = (node, t, call) => { if (t >= W.a && t < W.b) { W.live.add(node); W.n++; call(Math.max(0, sh(t))); } };
  S.start = function (t = 0) { go(this, t, (x) => start.call(this, x)); }; B.start = function (t = 0, ...r) { go(this, t, (x) => bs.call(this, x, ...r)); };
  S.stop = function (t = 0) { if (!W.live.has(this)) return; const x = sh(t); if (x > W.b - W.a + ${PRE + TAIL}) W.late++; stop.call(this, Math.max(0, x)); };
  A.connect = function (d, ...r) { W.edges.push([this, d, r]); return d; };
  async function finish() { const ac = W.ac, out = new Map(); for (const e of W.edges) { let l = out.get(e[0]); if (!l) out.set(e[0], l = []); l.push(e); }
    const [, mus, sfx] = W.gains; mus.gain.value = 1; sfx.gain.value = 1; const merger = ac.createChannelMerger(4); conn.call(merger, ac.destination);
    const seen = new Set(), q = [...W.live]; while (q.length) { const n = q.pop(); if (seen.has(n)) continue; seen.add(n); if (n === mus || n === sfx) { const sp = ac.createChannelSplitter(2); conn.call(n, sp); const o = n === sfx ? 2 : 0; conn.call(sp, merger, 0, o); conn.call(sp, merger, 1, o + 1); continue; }
      for (const [, d, r] of out.get(n) || []) { conn.call(n, d, ...r); if (d instanceof AudioNode) q.push(d); } }
    W.buf = await Real.prototype.startRendering.call(ac); throw new Error('SEGMENT'); }
  window.__seg = async (a, b) => { Object.assign(W, { a, b, off: a - ${PRE}, late: 0, n: 0 }); const t0 = performance.now(); try { await buildScore(${SR}, 'mix'); } catch (e) { if (e.message !== 'SEGMENT') throw e; }
    const c = [0, 1, 2, 3].map((i) => W.buf.getChannelData(i)), n = c[0].length, x = new Float32Array(n * 4); for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) x[i * 4 + k] = c[k][i]; W.edges = []; W.live = new Set(); W.buf = null;
    const u = new Uint8Array(x.buffer); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return { d: btoa(s), n: W.n, late: W.late, ms: performance.now() - t0 }; };
})();`;
const N = Math.round(DUR * SR), sum = new Float32Array((N + SR * 20) * 4), Q = []; for (let a = F; a < T; a += SEG) Q.push([a, a + SEG >= DUR ? DUR + 1 : Math.min(T, a + SEG)]);
await Promise.all([0, 1, 2, 3].map(async () => { const b = await pw.chromium.launch(), p = await b.newPage(); p.setDefaultTimeout(0); await p.addInitScript(init); await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
  while (Q.length) { const [s, e] = Q.shift(), r = await p.evaluate(([x, y]) => __seg(x, y), [s, e]); const buf = Buffer.from(r.d, 'base64'), f = new Float32Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length)); let o = Math.round((s - PRE) * SR) * 4; for (let i = 0; i < f.length; i++) if (o + i >= 0 && o + i < sum.length) sum[o + i] += f[i]; console.log(`${s.toFixed(1)}-${e.toFixed(1)}s  ${r.n} sources  ${(r.ms / 1000).toFixed(1)}s${r.late ? '  LATE STOPS ' + r.late : ''}`); }
  await b.close(); }));
// the kit's master: 0.8 gain, a compressor per stem, 16-bit wav
fs.mkdirSync('renders', { recursive: true });
for (const [i, name] of [[0, 'music'], [2, 'sfx']]) { const o = new Float32Array(N * 2); for (let k = 0; k < N; k++) { o[k * 2] = 0.8 * sum[k * 4 + i]; o[k * 2 + 1] = 0.8 * sum[k * 4 + i + 1]; }
  const r = spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'f32le', '-ar', '48000', '-ac', '2', '-i', '-', '-af', 'acompressor=threshold=0.16:ratio=3.5:attack=4:release=200:knee=3', '-c:a', 'pcm_s16le', `renders/stem-${name}.wav`], { input: Buffer.from(o.buffer), stdio: ['pipe', 'inherit', 'inherit'], maxBuffer: 1e9 }); if (r.status) process.exit(1); }
console.log('stems written in', ((Date.now() - T0) / 1000).toFixed(0), 's');
