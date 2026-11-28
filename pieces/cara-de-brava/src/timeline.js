// =====================================================================
//  TIMELINE — every action starts on a word of the voice (found in order in WORDS, so the cut lands exactly on it);
//  each action is split into shots of ~1.25 s (cuts on the nearest word), each shot has its own camera move,
//  each cut its own transition (src/render.js) and sound (src/score.js).
// =====================================================================
// [first word of the action (searched after the previous action), scene, params]
const BEAT_WORDS = [
  ['Por', 'hookA'],
  ['ter', 'hookB'],
  ['sem', 'hookC'],
  ['Aos', 'ageCard', { title: '5 ANOS', age: 5, c1: '#ffd23f', c2: '#ffe27a' }],
  ['você', 'puppy'],
  ['Melhor', 'bestDay'],
  ['Sua', 'momFreeze'],
  ['Tá', 'momAsk'],
  ['Essa', 'happyFace'],
  ['Aos', 'ageCard', { title: '8 ANOS', age: 8, c1: '#5bc0ff', c2: '#7fd0ff' }],
  ['você', 'fraction'],
  ['A', 'teacher'],
  ['Algum', 'teacherAsk'],
  ['Bilhete', 'note'],
  ['Aos', 'ageCard', { title: '11 ANOS', age: 11, c1: '#ff9fb5', c2: '#ffb9ca' }],
  ['foto', 'photoDay'],
  ['Você', 'capricha'],
  ['O', 'photogLower'],
  ['Vamos', 'neutra'],
  ['Aos', 'ageCard', { title: '14 ANOS', age: 14, c1: '#9be37a', c2: '#b5ec9a' }],
  ['escola', 'newSchool'],
  ['Ninguém', 'alone'],
  ['Aí', 'friend'],
  ['Eu', 'friendSays'],
  ['Até', 'friendAsk'],
  ['Toda', 'squad'],
  ['comenta', 'comment'],
  ['Aos', 'ageCard', { title: '17 ANOS', age: 17, c1: '#ff9f43', c2: '#ffb86b' }],
  ['primeiro', 'shop'],
  ['Você', 'quiet'],
  ['e', 'customer'],
  ['O', 'manager'],
  ['Você', 'smileMore'],
  ['Uma', 'kidCry'],
  ['Aos', 'ageCard', { title: '26 ANOS', age: 26, c1: '#b89cff', c2: '#cbb6ff' }],
  ['sua', 'wedding'],
  ['O', 'priest'],
  ['A', 'turn'],
  ['Até', 'bride'],
  ['Naquela', 'night'],
  ['A', 'fact01'],
  ['E', 'brows'],
  ['Até', 'computer'],
  ['No', 'brazil'],
  ['cara', 'poucos'],
  ['Mas', 'many'],
  ['E', 'share'],
  ['Ela', 'swear'],
  ['Aos', 'ageCard', { title: '35 ANOS', age: 35, c1: '#ffd23f', c2: '#ffe27a' }],
  ['Ela', 'eyesOpen'],
  ['Furiosa', 'furious'],
  ['É', 'sameFace'],
  ['Sua', 'grandma'],
  ['Você', 'final'],
];
// 'nasce' (35) is part of the age card's line: the age card is followed by the newborn at "nasce"
BEAT_WORDS.splice(BEAT_WORDS.findIndex((b) => b[2] && b[2].age === 35) + 1, 0, ['nasce', 'born']);
const _n = (s) => s.replace(/[^\p{L}\p{N}]/gu, '');   // case-sensitive: 'Sua' (a new sentence) is not 'sua'
const BEAT_SRC = [];
{ let k = 0; for (const [w, sc, p] of BEAT_WORDS) { while (k < WORDS.length && _n(WORDS[k].w) !== _n(w)) k++; if (k >= WORDS.length) throw new Error('beat word not found: ' + w + ' (' + sc + ')'); BEAT_SRC.push([k === 0 ? 0 : WORDS[k].t0 - 0.04, sc, p || {}]); k++; } }
const SHOT_LEN = 1.25, SHOT_MAX = 1.4;
const SHOT_LIST = [];
BEAT_SRC.forEach(([t0, sc, p], i) => {
  const t1 = i + 1 < BEAT_SRC.length ? BEAT_SRC[i + 1][0] : DURATION;
  const d = t1 - t0, n = d > SHOT_MAX ? Math.ceil(d / SHOT_LEN - 0.15) : 1, cuts = [t0];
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
const TRANS_ORDER = ['zoom', 'whipL', 'flash', 'spin', 'slideUp', 'iris', 'glitch', 'whipR', 'star', 'wipe', 'bounce', 'zoomOut', 'slideDown', 'heart'];
const CUTS = SHOT_LIST.slice(1).map(([t0, sc], i) => ({ tc: t0, type: TRANS_ORDER[i % TRANS_ORDER.length], to: sc }));
const TIMELINE = {
  width: W, height: H, fps: FPS, duration: DURATION, frames: NFRAMES, loop: LOOP_T, safe: SAFE,
  format: 'beat-cut',
  shots: SHOT_LIST.map(([t0, sc, p], i) => ({ id: i + 1, key: sc + '-' + p.setup, era: i, t0, t1: ERA_LIST[i][1], title: sc })),
  cuts: CUTS.map((c) => c.tc),
  morphs: [],
  cues: { payoff: BEAT_SRC[BEAT_SRC.length - 1][0] + 1.5 },
  acts: [
    { name: '1 Hook + 5', role: 'setup', t0: 0, t1: BEAT_SRC.find((b) => b[2].age === 8)[0] },
    { name: '2 School', role: 'journey', t0: BEAT_SRC.find((b) => b[2].age === 8)[0], t1: BEAT_SRC.find((b) => b[2].age === 17)[0] },
    { name: '3 Work + wedding', role: 'journey', t0: BEAT_SRC.find((b) => b[2].age === 17)[0], t1: BEAT_SRC.find((b) => b[1] === 'night')[0] },
    { name: '4 Science + Brazil', role: 'turn', t0: BEAT_SRC.find((b) => b[1] === 'night')[0], t1: BEAT_SRC.find((b) => b[2].age === 35)[0] },
    { name: '5 Daughter', role: 'gift', t0: BEAT_SRC.find((b) => b[2].age === 35)[0], t1: DURATION },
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
