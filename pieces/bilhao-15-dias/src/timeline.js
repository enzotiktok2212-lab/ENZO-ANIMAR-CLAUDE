// =====================================================================
//  TIMELINE — every action starts on a word of the voice (found in order in WORDS, so the cut lands exactly on it);
//  each action is split into shots of ~1.25 s (cuts on the nearest word), each shot has its own camera move,
//  each cut its own transition (src/render.js) and sound (src/score.js).
// =====================================================================
// [first word of the action (searched after the previous action), scene, params]
const BEAT_WORDS = [
  ['Caiu', 'hook', { at: ['na'] }], ['mas', 'clock15', { at: ['só', 'pra'] }], ['Conseguiu', 'win', { at: ['pra'] }], ['Falhou', 'lose', { at: ['o', 'seu', 'até'] }],
  ['Moleza', 'easy', { at: ['Calma'] }], ['Nada', 'rulesNo', { at: ['doar', 'sem', 'serviço'] }], ['Queimar', 'rulesFire', { at: ['Compra'] }], ['Tudo', 'rulesDeadline', { at: ['dentro', 'e'] }],
  ['Você', 'accept', { at: ['o'] }], ['PIX', 'pix', { at: ['Um'] }], ['Você', 'quit', { at: ['pedindo', 'veste', 'chama'] }], ['Gastar', 'easyMoney', { at: ['qual'] }],
  ['Primeira', 'dealer', { at: ['uma'] }], ['Ferrari', 'ferrari', { n: 1 }], ['Lamborghini', 'lamborghini', { n: 1 }], ['Bugatti', 'bugatti', { n: 1 }],
  ['Doze', 'twelve', { at: ['sessenta'] }], ['Depois', 'mansion', { at: ['por'] }], ['com', 'tour', { at: ['piscina', 'quadra', 'garagem'] }], ['Rolex', 'shopping', { at: ['roupa', 'iPhone', 'tudo'] }],
  ['No', 'day2', { at: ['cento'] }], ['Você', 'bed', { at: ['todo', 'e'] }], ['Ainda', 'still850', { at: ['milhões'] }], ['Você', 'not20', { at: ['e', 'vinte'] }],
  ['O', 'serious', { n: 2 }], ['Chega', 'thinkBig', { at: ['Carro'] }], ['Você', 'absurd', { n: 2 }], ['Um', 'jet', { at: ['trezentos'] }],
  ['Um', 'yacht', { at: ['oitenta', 'duzentos'] }], ['Pilotos', 'crew', { at: ['tripulação', 'combustível', 'mais'] }], ['Agora', 'agoraSim', { at: ['Em'] }], ['Você', 'dream', { at: ['voando', 'passando'] }],
  ['Mas', 'call', { at: ['o', 'É'] }], ['E', 'cliff', { at: ['muda', 'Parte'] }],
];
const _n = (s) => s.replace(/[^\p{L}\p{N}]/gu, '');   // case-sensitive: 'Sua' (a new sentence) is not 'sua'
const BEAT_SRC = [];
{ let k = 0; for (const [w, sc, p] of BEAT_WORDS) { while (k < WORDS.length && _n(WORDS[k].w) !== _n(w)) k++; if (k >= WORDS.length) throw new Error('beat word not found: ' + w + ' (' + sc + ')'); BEAT_SRC.push([k === 0 ? 0 : WORDS[k].t0 - 0.04, sc, p || {}]); k++; } }
const SHOT_LEN = 1.5, SHOT_MAX = 1.75;
const SHOT_LIST = [];
BEAT_SRC.forEach(([t0, sc, p], i) => {
  const t1 = i + 1 < BEAT_SRC.length ? BEAT_SRC[i + 1][0] : DURATION;
  const d = t1 - t0, cuts = [t0];
  if (p.at) {   // the shots of this action start on given words (each searched after the previous cut)
    let k = WORDS.findIndex((x) => x.t0 >= t0 - 0.01) + 1;
    for (const w of p.at) { while (k < WORDS.length && _n(WORDS[k].w) !== _n(w)) k++; if (k >= WORDS.length || WORDS[k].t0 >= t1) throw new Error('cut word not found: ' + w + ' (' + sc + ')'); cuts.push(WORDS[k].t0 - 0.04); k++; }
    cuts.forEach((c, j) => {
      const e = j + 1 < cuts.length ? cuts[j + 1] : t1;
      SHOT_LIST.push([c, sc, { ...p, base: t0, st: c, end: t1, setup: j + 1, n: cuts.length }]);
      if (e - c > 2.1) {   // a long set-up gets a second angle (closer) on the word nearest its middle
        const mid = (c + e) / 2, w = WORDS.filter((x) => x.t0 > c + 0.8 && x.t0 < e - 0.8).sort((a, b) => Math.abs(a.t0 - mid) - Math.abs(b.t0 - mid))[0];
        if (w) SHOT_LIST.push([w.t0 - 0.04, sc, { ...p, base: t0, st: w.t0 - 0.04, end: t1, setup: j + 1, alt: true, n: cuts.length }]);
      }
    });
    return;
  }
  const n = p.n || (d > SHOT_MAX ? Math.ceil(d / SHOT_LEN - 0.15) : 1);
  for (let k = 1; k < n; k++) {
    const ideal = t0 + d * k / n;
    const w = WORDS.filter((x) => x.t0 > cuts[cuts.length - 1] + 0.7 && x.t0 < t1 - 0.6 && Math.abs(x.t0 - ideal) < 0.35).sort((a, b) => Math.abs(a.t0 - ideal) - Math.abs(b.t0 - ideal))[0];
    cuts.push(w ? w.t0 - 0.04 : ideal);
  }
  cuts.forEach((c, k) => SHOT_LIST.push([c, sc, { ...p, base: t0, st: c, end: t1, setup: k + 1, n }]));
});
const ERA_LIST = SHOT_LIST.map(([t0, sc, p], i) => [t0, i + 1 < SHOT_LIST.length ? SHOT_LIST[i + 1][0] : DURATION, () => SCENES[sc](p)]);
const ERA_BG = SHOT_LIST.map(() => '#fff7ea');
const BRIDGES = [];
const TRANS_TYPES = ['zoom', 'whipL', 'flash', 'spin', 'slideUp', 'iris', 'glitch', 'whipR', 'wipe', 'zoomOut', 'slideDown', 'radial', 'flip', 'drop', 'blinds'];
// a seeded shuffle: never the same transition as any of the last 5 cuts
const CUTS = [];
{ const R = RNG('cuts-bilhao'), last = []; SHOT_LIST.slice(1).forEach(([t0, sc], i) => {
  let ty, guard = 0; do { ty = TRANS_TYPES[Math.floor(R.r(0, TRANS_TYPES.length))]; } while (last.includes(ty) && guard++ < 50);
  last.push(ty); if (last.length > 5) last.shift(); CUTS.push({ tc: t0, type: ty, to: sc }); }); }
const TIMELINE = {
  width: W, height: H, fps: FPS, duration: DURATION, frames: NFRAMES, loop: LOOP_T, safe: SAFE,
  format: 'beat-cut',
  shots: SHOT_LIST.map(([t0, sc, p], i) => ({ id: i + 1, key: sc + '-' + p.setup, era: i, t0, t1: ERA_LIST[i][1], title: sc })),
  cuts: CUTS.map((c) => c.tc),
  morphs: [],
  cues: { payoff: BEAT_SRC[BEAT_SRC.length - 1][0] + 1.5 },
  acts: [
    { name: '1 The deal', role: 'setup', t0: 0, t1: BEAT_SRC.find((b) => b[1] === 'accept')[0] },
    { name: '2 Days 1-2: spend', role: 'journey', t0: BEAT_SRC.find((b) => b[1] === 'accept')[0], t1: BEAT_SRC.find((b) => b[1] === 'still850')[0] },
    { name: '3 Think bigger', role: 'journey', t0: BEAT_SRC.find((b) => b[1] === 'still850')[0], t1: BEAT_SRC.find((b) => b[1] === 'call')[0] },
    { name: '4 The call', role: 'gift', t0: BEAT_SRC.find((b) => b[1] === 'call')[0], t1: DURATION },
  ],
  board: [],
  narration: WORDS.map((w) => ({ t: w.t0, t0: w.t0, t1: w.t1, text: w.w })),
};
window.TIMELINE = TIMELINE;

// ---- cameras: every shot moves (push, pull, pans, tilt, a dutch roll); the even set-ups go closer.
// AUTO-FRAMING: a dry run of the shot (identity camera) finds the subject heads (focus:'…'); the camera puts their
// centre at x = 540 and the head at a height that clears the series tag / cards on top and the captions below.
const MOVES = ['push', 'panR', 'pull', 'dutch', 'panL', 'tilt'];
const AIM = [];
let aimCv = null;
function aimShot(i) {
  if (AIM[i] !== undefined) return AIM[i];
  const [t0, sc, p] = SHOT_LIST[i], t1 = ERA_LIST[i][1];
  if (!aimCv) { aimCv = document.createElement('canvas'); aimCv.width = 64; aimCv.height = 64; }
  const saved = ctx, keepT = TT, keepE = E0, keepD = DEFER, keepF = globalThis.FOCUS;
  ctx = aimCv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = (t0 + t1) / 2; E0 = t0; DEFER = []; globalThis.FOCUS = [];
  try { SCENES[sc](p); } catch (e) { /* real frame shows errors */ }
  let F = globalThis.FOCUS; globalThis.FOCUS = keepF; ctx = saved; TT = keepT; E0 = keepE; DEFER = keepD;
  const ck = (SCENE_CAM[sc] || {}).closeKey; if (ck && p.setup % 2 === 0 && F.some((f) => f.key === ck)) F = F.filter((f) => f.key === ck);   // close-ups of a two-shot: the speaker
  AIM[i] = F.length ? { x: F.reduce((a, f) => a + f.x, 0) / F.length, y: F.reduce((a, f) => a + f.y, 0) / F.length, r: Math.max(...F.map((f) => f.r)) } : null;
  return AIM[i];
}
// limits on screen: subject head between TOP_Y (below tag/cards) and BOT_Y (above the captions at CAP_Y)
const TOP_Y = 660, BOT_Y = 1340, MOVE_K = 1.13;
function shotCam(i, t) {
  const [t0, sc, p] = SHOT_LIST[i], t1 = ERA_LIST[i][1], c = SCENE_CAM[sc] || {};
  if (c.fixed) return { z: 1, p: [540, 960], to: [540, 960], rot: 0 };   // the series globe scenes frame themselves
  const u = EZ.io(clamp((t - t0) / Math.max(0.1, t1 - t0)));
  const close = ((p.setup % 2 === 0) !== !!p.alt) && c.z2;
  let z = close ? c.z2 : (c.z1 ?? 1.04), rot = 0, dx = 0, dy = 0;
  const A = aimShot(i);
  let f = [540, 960], to = [540, 960];
  if (A) {
    const lim = (BOT_Y - TOP_Y) / (2.6 * A.r * MOVE_K); if (z > lim) z = Math.max(0.6, lim);
    const R = A.r * z * MOVE_K;
    let ty = Math.max(close ? (c.ty2 ?? 860) : (c.ty ?? 900), TOP_Y + 1.35 * R);
    if (ty + 1.25 * R > BOT_Y) ty = BOT_Y - 1.25 * R;
    f = [A.x, A.y]; to = [540, ty];
  }
  const mv = MOVES[(i * 5 + p.setup) % MOVES.length];
  if (mv === 'push') z *= 1 + 0.12 * u;
  else if (mv === 'pull') z *= 1.13 - 0.12 * u;
  else if (mv === 'panR') { z *= 1.06; dx = 50 - 100 * u; }
  else if (mv === 'panL') { z *= 1.06; dx = -50 + 100 * u; }
  else if (mv === 'tilt') { z *= 1.06; dy = 40 - 60 * u; }
  else if (mv === 'dutch') { z *= 1.05 + 0.06 * u; rot = -0.05 + 0.07 * u; }
  if (i === 0) z *= 1 + 1.2 * (1 - EZ.o3(clamp(t / 0.25)));   // the very first frame: a fast zoom out of a close-up
  return { z, p: f, to: [to[0] + dx, to[1] + dy], rot };
}
