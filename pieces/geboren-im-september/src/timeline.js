// =====================================================================
//  TIMELINE — every action starts on a word of the voice (found in order in WORDS, so the cut lands exactly on it);
//  each action is split into shots of ~1.25 s (cuts on the nearest word), each shot has its own camera move,
//  each cut its own transition (src/render.js) and sound (src/score.js).
// =====================================================================
// [first word of the action (searched after the previous action), scene, params]
const AGE = (n, c1, o = {}) => ({ title: n + ' JAHRE', age: n, c1, ...o });
const BEAT_WORDS = [
  ['Warum', 'hook'], ['Und', 'promise'], ['Du', 'born9'], ['Und', 'dadRush'], ['hebt', 'dadLift'], ['Mama', 'momBlush'], ['Warum', 'whyLater'],
  ['Mit', 'ageCard', AGE(5, '#1f8fcf')], ['Aber', 'poolClosed'], ['denn', 'summerOver'],
  ['Und', 'ageCard', AGE(7, '#e0403a', { sub: 'NOCH SCHLIMMER', subAt: 'schlimmer', mood: { eyes: 'wide', mouth: 'o', arms: ['cheek', 'cheek'] } })], ['Drei', 'weekCal'], ['Drei', 'threeParties'], ['Und', 'aloneParty'], ['Zu', 'pony'],
  ['Und', 'statistic'], ['In', 'babiesDE'],
  ['Mit', 'ageCard', AGE(9, '#c0703a')], ['Doch', 'xmasStore'], ['also', 'lebkuchenCake'],
  ['Mit', 'ageCard', AGE(12, '#8e5bd9')], ['Jungfrau', 'virgo'], ['Und', 'classLaugh'],
  ['Mit', 'ageCard', AGE(16, '#2f8a4a', { sub: 'DER MOMENT…', subAt: 'Moment', mood: { eyes: 'open', mouth: 'flat', arms: ['chin', 'down'] } })], ['Du', 'countBack'], ['Dezember', 'xmasNight'], ['Oh', 'ohNo'],
  ['Aber', 'ageCard', AGE(18, '#2f6fd8', { sub: 'AUF DER WIESN!', subAt: 'Wiesn' })], ['Die', 'oktoberfest'], ['und', 'lebkuchenName'],
  ['Mit', 'ageCard', AGE(20, '#5a6fb8', { sub: 'ALLEIN', subAt: 'allein', subBg: '#ffffff', mood: { eyes: 'teary', mouth: 'frown', arms: ['down', 'down'] } })], ['Bis', 'parcelArrive'], ['Darin', 'parcelOpen'], ['Immer', 'note'], ['Und', 'loveSept'],
  ['Und', 'goodNews'], ['In', 'stichtag'], ['also', 'oldest'], ['und', 'gymnasium'],
  ['Mit', 'ageCard', AGE(30, '#d8322c')], ['an', 'cal9b'], ['Und', 'sweaterOn'], ['Du', 'liftDaughter'], ['Und', 'wifeBlush'], ['Und', 'question'],
];
const _n = (s) => s.replace(/[^\p{L}\p{N}]/gu, '');   // case-sensitive: 'Sua' (a new sentence) is not 'sua'
const BEAT_SRC = [];
{ let k = 0; for (const [w, sc, p] of BEAT_WORDS) { while (k < WORDS.length && _n(WORDS[k].w) !== _n(w)) k++; if (k >= WORDS.length) throw new Error('beat word not found: ' + w + ' (' + sc + ')'); BEAT_SRC.push([k === 0 ? 0 : WORDS[k].t0 - 0.04, sc, p || {}]); k++; } }
const SHOT_LEN = 1.25, SHOT_MAX = 1.4;
const SHOT_LIST = [];
BEAT_SRC.forEach(([t0, sc, p], i) => {
  const t1 = i + 1 < BEAT_SRC.length ? BEAT_SRC[i + 1][0] : DURATION;
  const d = t1 - t0, n = d > SHOT_MAX && sc !== 'hook' && sc !== 'question' ? Math.ceil(d / SHOT_LEN - 0.15) : 1, cuts = [t0];
  for (let k = 1; k < n; k++) {
    const ideal = t0 + d * k / n;
    const w = WORDS.filter((x) => x.t0 > cuts[cuts.length - 1] + 0.75 && x.t0 < t1 - 0.6 && Math.abs(x.t0 - ideal) < 0.3).sort((a, b) => Math.abs(a.t0 - ideal) - Math.abs(b.t0 - ideal))[0];
    cuts.push(w ? w.t0 - 0.04 : ideal);
  }
  cuts.forEach((c, k) => SHOT_LIST.push([c, sc, { ...p, base: t0, end: t1, setup: k + 1, n }]));
});
const ERA_LIST = SHOT_LIST.map(([t0, sc, p], i) => [t0, i + 1 < SHOT_LIST.length ? SHOT_LIST[i + 1][0] : DURATION, () => SCENES[sc](p)]);
const ERA_BG = SHOT_LIST.map(() => '#fff7ea');
const BRIDGES = [];
const TRANS_TYPES = ['zoom', 'whipL', 'flash', 'spin', 'slideUp', 'iris', 'glitch', 'whipR', 'star', 'wipe', 'bounce', 'zoomOut', 'slideDown', 'heart', 'radial', 'flip', 'drop', 'blinds'];
// a seeded shuffle: never the same transition as any of the last 5 cuts
const CUTS = [];
{ const R = RNG('cuts-sep'), last = []; SHOT_LIST.slice(1).forEach(([t0, sc], i) => {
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
    { name: '1 Hook + birth', role: 'setup', t0: 0, t1: BEAT_SRC.find((b) => b[2].age === 5)[0] },
    { name: '2 Childhood (pool, pony, Lebkuchen, Virgo)', role: 'journey', t0: BEAT_SRC.find((b) => b[2].age === 5)[0], t1: BEAT_SRC.find((b) => b[2].age === 16)[0] },
    { name: '3 The promise kept, the Wiesn, the parcel', role: 'turn', t0: BEAT_SRC.find((b) => b[2].age === 16)[0], t1: BEAT_SRC.find((b) => b[1] === 'goodNews')[0] },
    { name: '4 The advantage + the circle', role: 'gift', t0: BEAT_SRC.find((b) => b[1] === 'goodNews')[0], t1: DURATION },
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
const TOP_Y = 640, BOT_Y = 1330, MOVE_K = 1.13;
function shotCam(i, t) {
  const [t0, sc, p] = SHOT_LIST[i], t1 = ERA_LIST[i][1], c = SCENE_CAM[sc] || {}, u = EZ.io(clamp((t - t0) / Math.max(0.1, t1 - t0)));
  const close = p.setup % 2 === 0 && c.z2;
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
  const mv = i === 0 ? 'push' : MOVES[(i * 5 + p.setup) % MOVES.length];   // the hook: after the fast zoom-out, one slow push-in
  if (mv === 'push') z *= 1 + 0.12 * u;
  else if (mv === 'pull') z *= 1.13 - 0.12 * u;
  else if (mv === 'panR') { z *= 1.05; dx = 18 - 36 * u; }
  else if (mv === 'panL') { z *= 1.05; dx = -18 + 36 * u; }
  else if (mv === 'tilt') { z *= 1.06; dy = 40 - 60 * u; }
  else if (mv === 'dutch') { z *= 1.05 + 0.06 * u; rot = -0.025 + 0.035 * u; }
  if (i === 0) z *= 1 + 1.2 * (1 - EZ.o3(clamp(t / 0.25)));
  if (c.punch) { const tp = p.base + cue(p, c.punch); if (t > tp - 0.02) z *= 1 + 0.16 * EZ.o3(clamp((t - tp + 0.02) / 0.14)); }   // a quick punch-in on the key word (few, on purpose)   // the very first frame: a fast zoom out of a close-up
  return { z, p: f, to: [to[0] + dx, to[1] + dy], rot };
}
