// =====================================================================
//  TIMELINE of «Nomes 4» — the sobrenomes style: every action (scene) starts on a word of the voice; an action is split
//  into shots of 1.5 s or more (never less), cut on the nearest word; each shot has its own framing (wide / closer)
//  and its own camera move; every cut has a transition (src/render.js) and a sound (tools/sfx.py).
// =====================================================================
// [first word of the action (searched after the previous action), scene, params]
const BEAT_WORDS = [
  ['A', 'hook', { at: ['vida', 'fosse', 'Lana'] }], ['Você', 'nasce'], ['perto', 'chicago'], ['e', 'amara', { after: 'Unidos' }],
  ['Sua', 'mae'], ['E', 'irma', { after: 'sozinha' }], ['Você', 'invisivel', { after: 'irmã' }], ['Pra', 'ginastica'], ['e', 'torcida', { after: 'ginástica' }],
  ['Mas', 'gangue', { after: 'torcida', age: 16 }], ['E', 'presa', { after: 'gangue', age: 16 }], ['Dezesseis', 'grades', { after: 'juvenil', age: 16 }],
  ['Quando', 'garconete', { age: 18 }], ['Mas', 'mais', { after: 'contas', age: 18 }],
  ['Aos', 'losangeles', { after: 'Muito', age: 19 }], ['e', 'industria', { after: 'Angeles', age: 19 }], ['Agora', 'novonome', { age: 19 }], ['E', 'rapido', { after: 'Rhoades', age: 19 }],
  ['Você', 'estudio', { after: 'demais', age: 19 }], ['e', 'johnny', { after: 'mundo', age: 19 }], ['Em', 'penthouse', { after: 'Sins', age: 19 }], ['E', 'premio', { after: 'mês', age: 20 }],
  ['Mas', 'bastidores', { after: 'ano', age: 20 }], ['O', 'agente', { after: 'história', age: 20 }], ['Nem', 'medico', { age: 20 }], ['E', 'pesadas', { after: 'folgar', age: 20 }],
  ['Você', 'desmorona', { after: 'pesadas', age: 20 }], ['No', 'oitomeses', { after: 'desmoronando', age: 20 }], ['Mas', 'filmes', { after: 'meses', age: 20 }],
  ['Aos', 'sai', { after: 'filmes', age: 20 }], ['E', 'cruel', { after: 'vez', age: 20 }],
  ['Dois', 'buscada', { age: 22 }], ['Na', 'miak', { after: 'mundo', age: 22 }], ['No', 'denovo', { after: 'Khalifa', age: 23 }], ['E', 'quanto', { after: 'outro', age: 23 }],
  ['Nada', 'nada', { age: 23 }], ['Na', 'dozemil', { age: 23 }], ['E', 'centavo', { after: 'dólares', age: 23 }], ['Porque', 'direitos', { age: 23 }],
  ['Aos', 'logan', { after: 'apagar', age: 23 }], ['Vocês', 'apaixonam', { age: 23 }], ['E', 'podcast', { after: 'pessoas', age: 23 }],
  ['Mas', 'termino', { after: 'podcast', age: 24 }], ['Com', 'catorze', { age: 24 }], ['Mais', 'balanca', { after: 'dólares', age: 24 }],
  ['Aos', 'milo', { after: 'inteira', age: 25 }], ['O', 'pai', { after: 'Milo', age: 25 }], ['E', 'sozinha', { after: 'aparecer', age: 25 }], ['Igualzinho', 'igual', { age: 25 }],
  ['Um', 'escandalo', { age: 25 }], ['Você', 'nft', { after: 'escândalo', age: 25 }], ['Pouco', 'abandonado', { age: 25 }], ['Os', 'compradores', { after: 'abandonado', age: 25 }],
  ['Você', 'twitter', { after: 'dinheiro', age: 25 }], ['Aos', 'proibida', { after: 'Twitter', age: 26 }], ['Logo', 'logovoce', { age: 26 }],
  ['Aos', 'celibato', { after: 'você', age: 28 }], ['Aos', 'implora', { after: 'celibato', age: 29 }], ['Mas', 'diretora', { after: 'internet', age: 29 }],
  ['E', 'estranha', { after: 'OnlyFans', age: 30 }], ['Você', 'ia', { after: 'todas', age: 30 }], ['Uma', 'virtual', { after: 'artificial', age: 30 }],
  ['Ela', 'conversa', { after: 'anos', age: 30 }], ['Em', 'milhao', { after: 'dia', age: 30 }], ['A', 'menina', { after: 'ela' }], ['Hoje', 'fim'],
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
{ const R = RNG('cuts-lana'), last = []; SHOT_LIST.slice(1).forEach(([t0, sc, p], k) => {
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
