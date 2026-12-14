// =====================================================================
//  TIMELINE of «Nomes 4» — the sobrenomes style: every action (scene) starts on a word of the voice; an action is split
//  into shots of 1.5 s or more (never less), cut on the nearest word; each shot has its own framing (wide / closer)
//  and its own camera move; every cut has a transition (src/render.js) and a sound (tools/sfx.py).
// =====================================================================
// [first word of the action (searched after the previous action), scene, params]
const BEAT_WORDS = [
  ['A', 'hook', { at: ['se', 'Jeffrey'] }], ['Você', 'promessa'], ['E', 'cela', { after: 'presidentes' }],
  ['Mas', 'brooklyn', { after: 'gravam', age: 5 }], ['Dinheiro', 'pobre', { age: 5 }], ['Aos', 'piano', { after: 'nenhum', age: 5 }],
  ['Pula', 'pula', { age: 14 }], ['mas', 'faculdades', { after: 'escola', age: 19 }],
  ['Mesmo', 'professor', { age: 21 }], ['Uma', 'barr', { after: 'York', age: 21 }], ['Guarda', 'guarda', { age: 21 }],
  ['E', 'bearstearns', { after: 'nome', age: 23 }], ['Quatro', 'socio', { age: 27 }], ['Só', 'demitido', { after: 'sócio', age: 28 }],
  ['Então', 'cacador', { age: 28 }], ['e', 'agente', { after: 'perdidas', age: 28 }],
  ['É', 'wexner', { age: 33 }], ['Ele', 'cheques', { after: 'Secret', age: 38 }], ['Até', 'mansao', { age: 38 }], ['E', 'ninguem', { after: 'você', age: 38 }],
  ['Mas', 'ilha', { after: 'dinheiro', age: 45 }], ['Em', 'compra', { age: 45 }], ['No', 'templo', { age: 45 }], ['Ninguém', 'misterio', { age: 45 }],
  ['Anos', 'furacao', { after: 'servia', age: 45 }], ['Os', 'boeing', { age: 45 }], ['E', 'apelido', { after: 'sete', age: 45 }],
  ['Porque', 'amigos', { age: 47 }], ['O', 'clinton', { after: 'famosos', age: 47 }], ['O', 'trump', { after: 'ilha', age: 47 }],
  ['E', 'andrew', { after: 'dele', age: 48 }], ['O', 'virginia', { after: 'anos', age: 48 }],
  ['Até', 'denuncia', { age: 52 }], ['Ela', 'verdade', { after: 'Flórida', age: 52 }], ['O', 'fbi36', { after: 'mansão', age: 52 }], ['Você', 'perpetua', { after: 'meninas', age: 52 }],
  ['Só', 'acordo', { after: 'perpétua', age: 55 }], ['e', 'dozehoras', { after: 'crimes', age: 55 }], ['Em', 'livre', { after: 'dia', age: 56 }], ['Treze', 'onzedias', { after: 'livre', age: 56 }],
  ['E', 'gates', { after: 'uma', age: 58 }],
  ['Mas', 'pista', { after: 'erro', age: 66 }], ['Na', 'fotos', { after: 'pista', age: 66 }], ['E', 'cofre', { after: 'idade', age: 66 }],
  ['Um', 'morto', { after: 'pessoa', age: 66 }], ['Oficialmente', 'oficial', { age: 66 }], ['Mas', 'cameras', { after: 'suicídio', age: 66 }],
  ['Os', 'guardas', { after: 'gravou', age: 66 }], ['E', 'minuto', { after: 'registros', age: 66 }], ['E', 'ministro', { after: 'minuto', age: 66 }], ['William', 'williambarr', { age: 66 }],
  ['Você', 'julgamento', { after: 'começou' }], ['A', 'maxwell', { after: 'segredos' }], ['O', 'jpmorgan', { after: 'recrutar' }], ['O', 'andrewtitulo', { after: 'vítimas' }],
  ['Mas', 'naove', { after: 'título' }], ['Ela', 'luta', { after: 'isso' }], ['Antes', 'pedido', { after: 'anos' }], ['Seis', 'livro', { after: 'assim' }],
  ['E', 'congresso', { after: 'ninguém' }], ['Saem', 'paginas'], ['O', 'menino', { after: 'alguém' }], ['Mas', 'meninas', { after: 'perguntas' }],
];
const _n = (s) => s.replace(/[^\p{L}\p{N}]/gu, '');   // case-sensitive: 'Sua' (a new sentence) is not 'sua'
const BEAT_SRC = [];
{ let k = 0; for (const [w, sc, p] of BEAT_WORDS) { if (p && p.after) { while (k < WORDS.length && _n(WORDS[k].w) !== _n(p.after)) k++; } while (k < WORDS.length && _n(WORDS[k].w) !== _n(w)) k++; if (k >= WORDS.length) throw new Error('beat word not found: ' + w + ' (' + sc + ')'); BEAT_SRC.push([k === 0 ? 0 : WORDS[k].t0 - 0.05, sc, p || {}]); k++; } }
// split every action into n = floor(d / 1.5) shots (each ≥ 1.5 s), cuts on the words nearest the ideal points
const SHOT_MIN = 1.2;   // the Silva pace: a new framing every ~1.2–2 s
const SHOT_LIST = [];
BEAT_SRC.forEach(([t0, sc, p], i) => {
  const t1 = i + 1 < BEAT_SRC.length ? BEAT_SRC[i + 1][0] : DURATION;
  const d = t1 - t0, n = p.at ? 1 : Math.max(1, Math.floor(d / SHOT_MIN)), cuts = [t0];
  // the hook: explicit cuts ON the given words (a faster pace than SHOT_MIN)
  if (p.at) for (const aw of p.at) { const x = WORDS.find((q) => q.t0 - 0.05 > cuts[cuts.length - 1] + 0.3 && q.t0 < t1 && _n(q.w) === _n(aw)); if (x) cuts.push(x.t0 - 0.05); }
  for (let k = 1; k < n; k++) {
    const ideal = t0 + d * k / n;
    const w = WORDS.filter((x) => x.t0 - 0.05 >= cuts[cuts.length - 1] + SHOT_MIN - 0.02 && x.t0 - 0.05 <= t1 - SHOT_MIN + 0.02 && Math.abs(x.t0 - ideal) < 0.35).sort((a, b) => Math.abs(a.t0 - ideal) - Math.abs(b.t0 - ideal))[0];
    cuts.push(w ? w.t0 - 0.05 : ideal);
  }
  cuts.forEach((c, k) => SHOT_LIST.push([c, sc, { ...p, base: t0, st: c, end: t1, setup: k + 1, n }]));
});
const ERA_LIST = SHOT_LIST.map(([t0, sc, p], i) => [t0, i + 1 < SHOT_LIST.length ? SHOT_LIST[i + 1][0] : DURATION, () => SCENES[sc](p)]);
const ERA_BG = SHOT_LIST.map(() => '#fff7ea');
const BRIDGES = [];
// TRANSITIONS ONLY WHEN THE NAME CHANGES (or a scene is flagged tr: true); every other cut is a hard cut (type 'cut'),
// so the transitions read as chapter marks and never pile up. Every transition gets its sound (tools/sfx.py).
const TRANS_TYPES = ['zoom', 'whipL', 'slideUp', 'iris', 'wipe', 'whipR', 'zoomOut', 'slideDown', 'radial', 'flip', 'blinds', 'bounce', 'drop'];
const CHAP = (sc) => { const b = BEAT_WORDS.find((x) => x[1] === sc); return 'age' + ((b && b[2] && b[2].age) ?? '-'); };   // a transition when the age changes
const CUTS = [];
{ const R = RNG('cuts-epstein'), last = []; SHOT_LIST.slice(1).forEach(([t0, sc, p], k) => {
  const prev = SHOT_LIST[k][1], chap = p.setup === 1 && (CHAP(sc) !== CHAP(prev) || p.tr);
  if (!chap) { CUTS.push({ tc: t0, type: 'cut', to: sc }); return; }
  let ty, guard = 0; do { ty = TRANS_TYPES[Math.floor(R.r(0, TRANS_TYPES.length))]; } while (last.includes(ty) && guard++ < 50);
  last.push(ty); if (last.length > 5) last.shift(); CUTS.push({ tc: t0, type: ty, to: sc }); }); }
const TIMELINE = {
  width: W, height: H, fps: FPS, duration: DURATION, frames: NFRAMES, loop: LOOP_T, safe: SAFE,
  format: 'beat-cut',
  shots: SHOT_LIST.map(([t0, sc, p], i) => ({ id: i + 1, key: sc + '-' + p.setup, era: i, t0, t1: ERA_LIST[i][1], title: sc })),
  cuts: CUTS.map((c) => c.tc),
  morphs: [],
  cues: { payoff: BEAT_SRC[BEAT_SRC.length - 1][0] + 1.0 },
  acts: [
    { name: '1 Gancho José', role: 'setup', t0: 0, t1: BEAT_SRC[3][0] },
    { name: '2 Nomes', role: 'journey', t0: BEAT_SRC[3][0], t1: BEAT_SRC[BEAT_SRC.length - 1][0] },
    { name: '3 E qual é o teu nome?', role: 'gift', t0: BEAT_SRC[BEAT_SRC.length - 1][0], t1: DURATION },
  ],
  board: [],
  narration: WORDS.map((w) => ({ t: w.t0, t0: w.t0, t1: w.t1, text: w.w })),
};
window.TIMELINE = TIMELINE;

// ---- cameras: every shot moves (a gentle push, pull, pan, tilt or dutch roll); the second set-up of an action goes
// closer (z2) so the two shots of one place never look the same. AUTO-FRAMING on the focus heads (dry run).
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
  const ck = (SCENE_CAM[sc] || {}).closeKey; if (ck && p.setup % 2 === 0 && F.some((f) => f.key === ck)) F = F.filter((f) => f.key === ck);
  else if (p.setup % 2 === 0 && F.length > 1 && !(SCENE_CAM[sc] || {}).wide) { const big = F.reduce((a, f) => (f.r > a.r ? f : a)); F = [big]; }   // even shots: close on the main character
  AIM[i] = F.length ? { x: F.reduce((a, f) => a + f.x, 0) / F.length, y: F.reduce((a, f) => a + f.y, 0) / F.length, r: Math.max(...F.map((f) => f.r)) } : null;
  return AIM[i];
}
const TOP_Y = 640, BOT_Y = 1330, MOVE_K = 1.13;
function shotCam(i, t) {
  const [t0, sc, p] = SHOT_LIST[i], t1 = ERA_LIST[i][1], c = SCENE_CAM[sc] || {};
  if (c.fixed) return { z: 1, p: [540, 960], to: [540, 960], rot: 0 };
  const u = EZ.io(clamp((t - t0) / Math.max(0.1, t1 - t0)));
  const close = p.setup % 2 === 0;
  const z1 = (c.z1 ?? 0.9) * 1.2;   // characters read big, as in sobrenomes
  let z = close ? (c.z2 ?? z1 * 1.3) : z1, rot = 0, dx = 0, dy = 0;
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
  if (mv === 'push') z *= 1 + 0.16 * u;
  else if (mv === 'pull') z *= 1.16 - 0.16 * u;
  else if (mv === 'panR') { z *= 1.06; dx = 45 - 90 * u; }
  else if (mv === 'panL') { z *= 1.06; dx = -45 + 90 * u; }
  else if (mv === 'tilt') { z *= 1.06; dy = 35 - 55 * u; }
  else if (mv === 'dutch') { z *= 1.05 + 0.05 * u; rot = -0.04 + 0.06 * u; }
  return { z, p: f, to: [to[0] + dx, to[1] + dy], rot };
}
