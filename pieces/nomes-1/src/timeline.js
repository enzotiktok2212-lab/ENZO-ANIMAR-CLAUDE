// =====================================================================
//  TIMELINE — every action starts on a word of the voice (found in order in WORDS, so the cut lands exactly on it);
//  each action is split into shots of ~1.25 s (cuts on the nearest word), each shot has its own camera move,
//  each cut its own transition (src/render.js) and sound (src/score.js).
// =====================================================================
// [first word of the action (searched after the previous action), scene, params]
const BEAT_WORDS = [
  ['Se', 'farias1'], ['Mas', 'farias2'], ['Faria', 'castelo'], ['e', 'guardas', { after: 'Brasil' }], ['E', 'esseS'], ['Só', 'turma'],
  ['Coutinho', 'coutinho'], ['Mota', 'motaMoto'], ['Era', 'motaMorro'], ['E', 'motaRua', { after: 'castelo' }],
  ['Pimenta', 'pimentaArde'], ['mas', 'especiaria', { after: 'picante' }], ['Que', 'ouro'], ['Por', 'pimentaHoje'],
  ['Toledo', 'toledoTolo'], ['Era', 'toledoFuga', { after: 'tolo' }], ['e', 'segredo', { after: 'fugiu' }],
  ['Amorim', 'amorimNamoro'], ['Vem', 'amora'], ['Leite', 'ordenha'], ['E', 'leiteHoje', { after: 'vaca' }],
  ['Cerqueira', 'carvalho'], ['ou', 'engordaVoce', { after: 'porcos' }], ['Salgado', 'salgado'], ['O', 'colesterol'],
  ['Bispo', 'bispo'], ['Mas', 'bispoComido', { after: 'isso' }], ['Cunha', 'cunhado'], ['Nem', 'espetinho'], ['Cunha', 'cunhaFerro', { after: 'espetinho' }],
  ['Amaral', 'amaralAmor'], ['mas', 'amargo', { after: 'amor' }], ['Xavier', 'tiradentes'], ['Vem', 'casaNova', { after: 'Brasil' }],
  ['E', 'franco', { after: 'nova' }], ['Moura', 'moura'], ['Era', 'arabes', { after: 'escura' }], ['Macedo', 'pomar'], ['Então', 'anitta'],
  ['Pires', 'cincoNomes'], ['Filho', 'filhos'], ['Sua', 'semNome'], ['Se', 'outrasPartes', { after: 'nome' }], ['Ainda', 'pergunta'],
];
const _n = (s) => s.replace(/[^\p{L}\p{N}]/gu, '');   // case-sensitive: 'Sua' (a new sentence) is not 'sua'
const BEAT_SRC = [];
{ let k = 0; for (const [w, sc, p] of BEAT_WORDS) { if (p && p.after) { while (k < WORDS.length && _n(WORDS[k].w) !== _n(p.after)) k++; } while (k < WORDS.length && _n(WORDS[k].w) !== _n(w)) k++; if (k >= WORDS.length) throw new Error('beat word not found: ' + w + ' (' + sc + ')'); BEAT_SRC.push([k === 0 ? 0 : WORDS[k].t0 - 0.04, sc, p || {}]); k++; } }
const SHOT_LEN = 1.65, SHOT_MAX = 1.95;   // a new scene every 1.5–1.8 s
const SHOT_LIST = [];
BEAT_SRC.forEach(([t0, sc, p], i) => {
  const t1 = i + 1 < BEAT_SRC.length ? BEAT_SRC[i + 1][0] : DURATION;
  const d = t1 - t0, n = d > SHOT_MAX ? Math.max(1, Math.round(d / SHOT_LEN)) : 1, cuts = [t0];
  for (let k = 1; k < n; k++) {
    const ideal = t0 + d * k / n;
    const w = WORDS.filter((x) => x.t0 > cuts[cuts.length - 1] + 1.3 && x.t0 < t1 - 1.2 && Math.abs(x.t0 - ideal) < 0.35).sort((a, b) => Math.abs(a.t0 - ideal) - Math.abs(b.t0 - ideal))[0];
    cuts.push(w ? w.t0 - 0.04 : ideal);
  }
  cuts.forEach((c, k) => SHOT_LIST.push([c, sc, { ...p, base: t0, st: c, end: t1, setup: k + 1, n }]));
});
const ERA_LIST = SHOT_LIST.map(([t0, sc, p], i) => [t0, i + 1 < SHOT_LIST.length ? SHOT_LIST[i + 1][0] : DURATION, () => SCENES[sc](p)]);
const ERA_BG = SHOT_LIST.map(() => '#fff7ea');
const BRIDGES = [];
const TRANS_TYPES = ['ribbon', 'lens', 'scroll5', 'brush', 'smoke', 'clapper', 'spiral', 'bars', 'shutter5', 'tiles5', 'rain5', 'peel'];   // src/trans-5.js
// a seeded shuffle: never the same transition as any of the last 5 cuts
const CUTS = [];
{ const R = RNG('cuts-s5'), last = []; SHOT_LIST.slice(1).forEach(([t0, sc], i) => {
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
    { name: '1 Gancho Farias', role: 'setup', t0: 0, t1: BEAT_SRC[6][0] },
    { name: '2 Sobrenomes', role: 'journey', t0: BEAT_SRC[6][0], t1: BEAT_SRC[42][0] },
    { name: '3 E o seu?', role: 'gift', t0: BEAT_SRC[42][0], t1: DURATION },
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
  const [t0, sc, p] = SHOT_LIST[i], t1 = ERA_LIST[i][1], c = SCENE_CAM[sc] || {};
  if (c.fixed) return { z: 1, p: [540, 960], to: [540, 960], rot: 0 };   // the series globe scenes frame themselves
  const u = EZ.io(clamp((t - t0) / Math.max(0.1, t1 - t0)));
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
  if (i === 0) { const k = EZ.o3(clamp(t / 0.26)); z *= 0.42 + 0.58 * k; rot += 0.14 * (1 - k); }   // the very first frame: a fast punch-in zoom (with a whoosh + hit)
  return { z, p: f, to: [to[0] + dx, to[1] + dy], rot };
}
