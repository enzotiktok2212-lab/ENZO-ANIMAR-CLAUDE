// THE SOUNDTRACK — voice (ElevenLabs, edited) + soft original marimba/pad bed + every SFX from score.js.
//   node song.js   (STEMS=1 writes stems; LUFS=-14 default)
const { SR, Bus, reverb, rng, Pink, SVF, OnePole } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { DURATION, m } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const music = bus(), sfx = bus(), amb = bus(), verb = bus();
const R = (seed) => { let s = seed * 9301 + 49297; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); };

// ---------- helpers ----------
const sine = (len, f0, f1, decay = 6, phase = 0) => { const n = Math.round(len * SR), b = new Float32Array(n); let ph = phase; for (let i = 0; i < n; i++) { const u = i / n, f = f0 * Math.pow(f1 / f0, u); ph += (2 * Math.PI * f) / SR; b[i] = Math.sin(ph) * Math.exp(-decay * u) * Math.min(1, i / (0.004 * SR)); } return b; };
const noise = (len, lo, hi, env, seed = 1, pink = true) => { const n = Math.round(len * SR), b = new Float32Array(n); const pk = new Pink(seed), r = rng(seed), f = new SVF(); for (let i = 0; i < n; i++) { const u = i / n, x = pink ? pk.next() : r(); const fc = lo + (hi - lo) * u; b[i] = f.bp(x, Math.max(40, fc), 0.9) * env(u) * 2.2; } return b; };
const mix2 = (...bs) => { const n = Math.max(...bs.map((x) => x.length)), o = new Float32Array(n); bs.forEach((x) => { for (let i = 0; i < x.length; i++) o[i] += x[i]; }); return o; };
const scaleBuf = (b, g) => { const o = new Float32Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b[i] * g; return o; };

// ---------- SFX library (several versions of each, chosen by seed) ----------
function make(kind, seed, e) {
  const r = R(seed + 7)(), r2 = R(seed + 13)();
  switch (kind) {
    case 'whoosh': return I.noiseSweep(0.32 + 0.12 * r, 300 + 400 * r, 3200 + 2000 * r2, { q: 1.4, seed, pink: true });
    case 'swoosh': return I.noiseSweep(0.36 + 0.1 * r, 2600 + 800 * r, 500, { q: 1.6, seed, pink: true });
    case 'swishUp': return mix2(I.noiseSweep(0.4, 400, 5200, { q: 2, seed }), scaleBuf(sine(0.4, 300, 1200, 4), 0.25));
    case 'zoomIn': return mix2(I.noiseSweep(0.3 + 0.1 * r, 500, 4200, { q: 2.2, shape: (x) => Math.pow(x, 1.5) * (1 - Math.pow(x, 8)), seed }), scaleBuf(sine(0.3, 180 + 60 * r, 900, 2), 0.3));
    case 'zoomOut': return mix2(I.noiseSweep(0.34, 4000, 400, { q: 2, shape: (x) => Math.pow(1 - x, 1.2) * Math.min(1, x * 20), seed }), scaleBuf(sine(0.34, 900, 160, 3), 0.3));
    case 'iris': return mix2(scaleBuf(sine(0.35, 900 + 200 * r, 180, 3), 0.6), I.noiseSweep(0.3, 2000, 600, { q: 3, seed }));
    case 'spin': { const b = I.noiseSweep(0.45, 600, 2600, { q: 2.5, seed, pink: true }); for (let i = 0; i < b.length; i++) b[i] *= 0.5 + 0.5 * Math.sin((i / SR) * 2 * Math.PI * 18); return b; }
    case 'shimmer': { const parts = []; for (let k = 0; k < 5; k++) { const b = I.bell(1400 + k * 300 + 200 * r, 0.5, 2, 1.414); const o = new Float32Array(b.length + Math.round(k * 0.04 * SR)); o.set(b, Math.round(k * 0.04 * SR)); parts.push(scaleBuf(o, 0.25)); } return mix2(...parts); }
    case 'boing': return I.boing();
    case 'wind': return noise(e.len || 1.3, 300, 900 + 600 * r, (u) => Math.sin(Math.PI * u) ** 1.3, seed);
    case 'tick': return mix2(I.woodTick(1.3 + 0.25 * ((e.i || 0) % 3)), scaleBuf(sine(0.03, 2400, 1800, 10), 0.2));
    case 'thud': return mix2(I.thud(70, 0.16, seed), I.subBoom(0.6, 70, 30));
    case 'impact': return mix2(scaleBuf(I.subBoom(1.1, 75, 28), 0.9), scaleBuf(I.thud(110, 0.12, seed), 0.8), scaleBuf(I.noiseSweep(0.5, 3000, 200, { q: 0.8, seed, pink: true, shape: (x) => Math.exp(-6 * x) }), 0.5));
    case 'flag': return mix2(I.paperFwip(1, seed), (() => { const b = I.paperFwip(0.8, seed + 1); const o = new Float32Array(b.length + 4000); o.set(b, 4000); return o; })());
    case 'riser': { const len = e.len || 1; return mix2(scaleBuf(I.noiseSweep(len, 300, 6000, { q: 1.3, shape: (x) => Math.pow(x, 2.2), seed, pink: true }), 0.8), scaleBuf((() => { const n = Math.round(len * SR), b = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += (2 * Math.PI * (220 * Math.pow(4, u))) / SR; b[i] = Math.sin(ph) * u * u * 0.6; } return b; })(), 0.5)); }
    case 'pop': return I.pop(1400 + 900 * r, seed);
    case 'ding': return scaleBuf(I.bell(1568 + (r > 0.5 ? 523 : 0), 0.7, 1.6, 2), 0.7);
    case 'count': return scaleBuf(I.woodTick(2 + 0.1 * ((e.i || 0) % 4)), 0.8);
    case 'chime': { const notes = [76, 79, 84, 88]; const parts = notes.map((n, k) => { const b = I.bell(440 * Math.pow(2, (n - 69) / 12), 0.9, 1.4, 2); const o = new Float32Array(b.length + Math.round(k * 0.07 * SR)); o.set(b, Math.round(k * 0.07 * SR)); return scaleBuf(o, 0.35); }); return mix2(...parts); }
    case 'tada': { const notes = [72, 76, 79, 84]; return mix2(...notes.map((n, k) => { const b = I.marimba(n, { decay: 0.6, seed: seed + k }); const o = new Float32Array(b.length + Math.round(k * 0.08 * SR)); o.set(b, Math.round(k * 0.08 * SR)); return scaleBuf(o, 0.6); })); }
    case 'stamp': return mix2(scaleBuf(I.thwack(), 0.9), I.thud(90, 0.1, seed), scaleBuf(I.subBoom(0.4, 80, 40), 0.6));
    case 'buzz': { const n = Math.round(0.32 * SR), b = new Float32Array(n); for (let i = 0; i < n; i++) { const tt = i / SR; b[i] = (Math.sign(Math.sin(2 * Math.PI * 140 * tt)) * 0.5 + Math.sign(Math.sin(2 * Math.PI * 147 * tt)) * 0.5) * 0.35 * Math.min(1, (n - i) / 800); } const f = new OnePole(); for (let i = 0; i < n; i++) b[i] = f.lp(b[i], 1800); return b; }
    case 'knock': return mix2(I.thud(160 + 30 * r, 0.06, seed), scaleBuf(I.woodTick(0.7), 0.9));
    case 'bell': { const parts = []; for (let k = 0; k < 10; k++) { const b = I.bell(2100, 0.12, 3, 1.2); const o = new Float32Array(b.length + Math.round(k * 0.06 * SR)); o.set(b, Math.round(k * 0.06 * SR)); parts.push(scaleBuf(o, 0.3)); } return mix2(...parts); }
    case 'popper': return mix2(I.pop(900, seed), scaleBuf(I.noiseSweep(0.5, 6000, 2000, { q: 0.7, seed, shape: (x) => Math.exp(-5 * x) }), 0.5));
    case 'shutter': return mix2(I.tvClick(), scaleBuf(I.noiseSweep(0.08, 5000, 3000, { q: 1, seed }), 0.5));
    case 'soft': return scaleBuf(I.noiseSweep(0.22 + 0.08 * r, 800 + 400 * r, 2400, { q: 1.2, seed, pink: true }), 0.7);
    default: return new Float32Array(10);
  }
}
const KIND_GAIN = { whoosh: 0.32, swoosh: 0.32, swishUp: 0.3, zoomIn: 0.3, zoomOut: 0.3, iris: 0.3, spin: 0.3, shimmer: 0.22, boing: 0.22, wind: 0.32, tick: 0.5, thud: 0.6, impact: 0.55, flag: 0.35, riser: 0.22, pop: 0.32, ding: 0.22, count: 0.18, chime: 0.3, tada: 0.32, stamp: 0.5, buzz: 0.16, knock: 0.6, bell: 0.2, popper: 0.4, shutter: 0.35, soft: 0.16 };
let lastKind = '', alt = 0;
for (const e of sc.sfx) {
  const buf = make(e.kind, e.seed, e);
  const pan = ((e.seed * 37) % 7 - 3) * 0.08;
  sfx.addMono(buf, Math.max(0, e.t), (KIND_GAIN[e.kind] || 0.3) * e.v, pan);
  if (e.kind === 'impact' || e.kind === 'chime' || e.kind === 'tada') verb.addMono(buf, Math.max(0, e.t), 0.08);
}

// ---------- ambiences ----------
function ambience(a) {
  const len = a.t1 - a.t0 + 0.4, n = Math.round(len * SR);
  const env = (i) => Math.min(1, i / (0.25 * SR), (n - i) / (0.35 * SR));
  const b = new Float32Array(n), pk = new Pink(Math.round(a.t0 * 100)), f = new SVF(), f2 = new SVF();
  if (a.kind === 'crowd') { for (let i = 0; i < n; i++) { const tt = i / SR, mod = 0.6 + 0.4 * Math.sin(tt * 3.1) * Math.sin(tt * 1.7 + 1); b[i] = f.bp(pk.next(), 900 + 300 * Math.sin(tt * 2.3), 0.7) * mod * env(i) * 1.6; } }
  else if (a.kind === 'water') { for (let i = 0; i < n; i++) { const tt = i / SR; b[i] = f.lp(pk.next(), 700 + 400 * Math.sin(tt * 0.9)) * (0.6 + 0.4 * Math.sin(tt * 2.2)) * env(i) * 1.4; } }
  else if (a.kind === 'wind' || a.kind === 'pad') { for (let i = 0; i < n; i++) { const tt = i / SR; b[i] = f.bp(pk.next(), 380 + 220 * Math.sin(tt * 0.7), 1.6) * (0.5 + 0.5 * Math.sin(tt * 0.45)) * env(i) * 1.4; } }
  else if (a.kind === 'rumble') { for (let i = 0; i < n; i++) b[i] = f.lp(pk.next(), 160) * env(i) * 3; }
  else if (a.kind === 'engine') { let ph = 0; for (let i = 0; i < n; i++) { ph += (2 * Math.PI * (58 + 4 * Math.sin(i / SR * 3))) / SR; b[i] = (f.lp((ph % (2 * Math.PI)) / Math.PI - 1, 260) * 0.8 + f2.lp(pk.next(), 300) * 0.6) * env(i); } }
  else if (a.kind === 'march') { for (let tt = 0.05; tt < len - 0.2; tt += 0.4) { const s = mix2(I.thud(85, 0.07, Math.round(tt * 10)), scaleBuf(I.noiseSweep(0.08, 1800, 900, { q: 1, seed: Math.round(tt * 10) }), 0.4)); for (let i = 0; i < s.length && Math.round(tt * SR) + i < n; i++) b[Math.round(tt * SR) + i] += s[i] * 0.9; } }
  else if (a.kind === 'clock') { for (let tt = 0.1; tt < len - 0.2; tt += 0.5) { const s = I.woodTick(tt % 1 < 0.5 ? 1.8 : 1.5); for (let i = 0; i < s.length && Math.round(tt * SR) + i < n; i++) b[Math.round(tt * SR) + i] += s[i] * 0.7; } }
  else if (a.kind === 'birds') { const r = R(Math.round(a.t0 * 10)); for (let tt = 0.2; tt < len - 0.3; tt += 0.5 + r() * 0.9) { const f0 = 2600 + r() * 1400; for (let k = 0; k < 2; k++) { const s = scaleBuf(sine(0.07, f0, f0 * 1.35, 5), 0.25); const st = Math.round((tt + k * 0.1) * SR); for (let i = 0; i < s.length && st + i < n; i++) b[st + i] += s[i]; } } }
  return b;
}
const AMB_GAIN = { crowd: 0.14, water: 0.16, wind: 0.13, pad: 0.06, rumble: 0.16, engine: 0.16, march: 0.22, clock: 0.22, birds: 0.18 };
for (const a of sc.amb) amb.addMono(ambience(a), a.t0, AMB_GAIN[a.kind] || 0.1);

// ---------- music bed: soft marimba + pad (original), 96 BPM ----------
const BEAT = 60 / 96, BAR = BEAT * 4;
const prog = [['C3', ['E4', 'G4', 'C5']], ['A2', ['E4', 'A4', 'C5']], ['F2', ['F4', 'A4', 'C5']], ['G2', ['D4', 'G4', 'B4']]];
const darkProg = [['A2', ['E4', 'A4', 'C5']], ['F2', ['F4', 'A4', 'C5']], ['D3', ['D4', 'F4', 'A4']], ['E2', ['E4', 'G#4', 'B4']]];
// mood per time: dark sections (camp, famine, graves, law, army night...) use the minor loop
const darkAt = (t) => { const sh = sc.shots.find((s) => t >= s.t0 && t < s.t1); return sh && ['night'].includes(sh.scene); };
for (let bar = 0; bar * BAR < DURATION; bar++) {
  const t0 = bar * BAR, dark = darkAt(t0 + 0.1);
  const [bassN, chord] = (dark ? darkProg : prog)[bar % 4];
  const pd = chord.map((n) => I.padNote(m(n), BAR * 1.05, { cutoff: 1100, attack: 0.5, release: 1.0, seed: bar }));
  pd.forEach((p) => music.addStereo(p.L, p.R, t0, 0.06));
  music.addMono(I.marimba(m(bassN) + 12, { decay: 0.5, seed: bar }), t0, 0.12);
  // gentle marimba arpeggio (8ths)
  const arp = [0, 1, 2, 1, 0, 2, 1, 2];
  for (let k = 0; k < 8; k++) { if (dark && k % 2) continue; const n = m(chord[arp[k]]) + (k === 6 ? 12 : 0); music.addMono(I.marimba(n, { decay: 0.35, seed: bar * 8 + k }), t0 + k * BEAT / 2, 0.075, (k % 2 ? 0.2 : -0.2)); }
}
// Brazil moment: a soft, original samba groove (surdo on 2, tamborim 16ths, a plucked cavaquinho-like line)
const SAMBA = ['G4', 'B4', 'D5', 'B4', 'C5', 'E5', 'D5', 'B4', 'A4', 'C5', 'E5', 'C5', 'D5', 'B4', 'G4', 'A4'];
for (const ms of sc.musicScenes) {
  const step = BEAT / 4; // 16ths
  for (let tt = ms.t0 + 0.03, k = 0; tt < ms.t1; tt += step, k++) {
    const pos = k % 16;
    if (pos === 4 || pos === 12) music.addMono(I.thud(pos === 12 ? 62 : 75, 0.16, k), tt, pos === 12 ? 0.28 : 0.2); // surdo
    if ([0, 3, 6, 8, 11, 14].includes(pos)) music.addMono(scaleBuf(I.woodTick(2.6 + 0.2 * (pos % 3)), 0.7), tt, 0.09, 0.25); // tamborim
    if (pos % 2 === 0) music.addMono(I.noiseSweep(0.05, 7000, 5000, { q: 1, seed: k }), tt, 0.03, -0.3); // shaker
    if (pos % 2 === 0) { const n = m(SAMBA[(k / 2) % SAMBA.length]); music.addMono(I.marimba(n, { decay: 0.22, seed: k }), tt, 0.06, 0.15); }
  }
}
const wet = reverb(verb, { room: 0.8, damp: 0.4, predelay: 0.02, hp: 300, lp: 6000 });

// ---------- voice (on top) ----------
const voice = MIX.loadAudio('assets/voz_edit.wav', { at: 0, gain: 1.0, length: DURATION });
// duck everything under the voice: music a lot, sfx/ambience a little
MIX.duck([music], voice, { depth: 0.55, attack: 0.03, release: 0.4, threshold: 0.03 });
MIX.duck([amb], voice, { depth: 0.45, attack: 0.03, release: 0.35, threshold: 0.03 });
MIX.duck([sfx, wet], voice, { depth: 0.3, attack: 0.01, release: 0.25, threshold: 0.05 });

const out = MIX.mixdown({ voice, music, sfx, amb, wet }, { voice: 1.0, music: 0.8, sfx: 0.42, amb: 0.9, wet: 0.4 }, { stemDir: process.env.STEMS ? 'out' : null });
MIX.highpass(out, 30);
MIX.fadeOut(out, DURATION - 0.25, DURATION);
const res = MIX.master(out, 0.8, 0.84, { lufs: +(process.env.LUFS || -14) });
require('fs').mkdirSync('out', { recursive: true });
MIX.writeWav('out/music.wav', out);
console.log('music.wav written', DURATION.toFixed(2) + 's', res && res.lufs != null ? `LUFS ${res.lufs.toFixed(1)}` : '');
