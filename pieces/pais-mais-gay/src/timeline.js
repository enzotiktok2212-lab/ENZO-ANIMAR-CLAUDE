// =====================================================================
//  TIMELINE of «Nomes 4» — the sobrenomes style: every action (scene) starts on a word of the voice; an action is split
//  into shots of 1.5 s or more (never less), cut on the nearest word; each shot has its own framing (wide / closer)
//  and its own camera move; every cut has a transition (src/render.js) and a sound (tools/sfx.py).
// =====================================================================
// [first word of the action (searched after the previous action), scene, params]
// [first word, scene, params]; scene '+' = a PANEL cut inside the previous action: a new illustration (p.panel++),
// same action (p.base stays the action's start, so cue() still finds every word of the sentence).
const BEAT_WORDS = [
  ['Qual', 'pmHook'], ['América', '+'],
  ['E', 'mArgNo', { after: 'Latina' }],
  ['Ela', 'pmPodioPerto'],
  ['Mas', 'pmSegredo', { after: 'perto' }], ['governo', '+'],
  ['Começando', 'mPeru'], ['Só', '+', { after: 'Peru' }],
  ['Ou', 'pmPeru', { after: 'LGBT' }], ['contou', '+'],
  ['Em', 'mMex', { after: 'pesquisa' }],
  ['Porque', 'pmCasa', { after: 'México' }], ['achou', '+'],
  ['Parece', 'pmMuito'],
  ['Só', 'mMexPct', { after: 'né' }],
  ['E', 'mDobro', { after: '100' }],
  ['Em', 'mChile', { after: 'dobro' }],
  ['Tanto', 'pmCasamento'], ['chileno', '+'],
  ['Com', 'pmEmpanada', { after: 'casar' }],
  ['Mas', 'pmCorrida', { after: 'tudo' }],
  ['A', 'mColombia', { after: 'pouco' }], ['Mais', '+'],
  ['E', 'mColArg', { after: 'México' }],
  ['Porque', 'mArg', { after: 'fez' }], ['primeiro', '+'], ['liberar', 'pmCongresso'], ['no', 'mArgInteiro', { after: 'igualitário' }],
  ['E', 'pmDocumento', { after: 'inteiro' }], ['mais', '+', { after: 'gênero' }],
  ['Então', 'pmPodioPorque', { after: 'mundo' }], ['por', '+'],
  ['Agora', 'pmBoludo'], ['Como', '+'],
  ['Antes', 'pmComenta'], ['Já', '+'], ['Então', '+', { after: 'escreveu' }],
  ['Porque', 'mBrasilDark', { after: 'vai' }], ['15', '+'],
  ['E', 'pmParada', { after: 'LGBT' }], ['Guinness', '+'],
  ['É', 'mBrasil', { after: 'mundo' }],
  ['Só', 'pmLembra', { after: 'Brasil' }],
  ['Quando', 'pmIBGE'], ['só', '+'],
  ['Se', 'pmVinte', { after: 'admitiram' }],
  ['Então', 'pmCade', { after: 'milhões' }],
  ['Ainda', 'pmArmario'],
  ['E', 'pmFinal', { after: 'armário' }], ['Comenta', '+'],
];
const _n = (s) => s.replace(/[^\p{L}\p{N}]/gu, '');   // case-sensitive: 'Sua' (a new sentence) is not 'sua'
const BEAT_SRC = [], PANEL_SRC = [];   // actions; panels = [t, actionIndex, panelIndex]
{ let k = 0; for (const [w, sc, p] of BEAT_WORDS) { if (p && p.after) { while (k < WORDS.length && _n(WORDS[k].w) !== _n(p.after)) k++; } while (k < WORDS.length && _n(WORDS[k].w) !== _n(w)) k++; if (k >= WORDS.length) throw new Error('beat word not found: ' + w + ' (' + sc + ')');
    const t = k === 0 ? 0 : WORDS[k].t0 - 0.05;
    if (sc === '+') { const a = BEAT_SRC.length - 1; PANEL_SRC.push([t, a, PANEL_SRC.filter((q) => q[1] === a).length]); }
    else { BEAT_SRC.push([t, sc, p || {}]); PANEL_SRC.push([t, BEAT_SRC.length - 1, 0]); }
    k++; } }
// every panel is one shot; a panel longer than 2.6 s gets a second camera set-up (same illustration, closer)
const SHOT_MIN = 1.2;
const SHOT_LIST = [];
PANEL_SRC.forEach(([t0, a, k], i) => {
  const [ta, sc, p] = BEAT_SRC[a], t1 = i + 1 < PANEL_SRC.length ? PANEL_SRC[i + 1][0] : DURATION, aEnd = a + 1 < BEAT_SRC.length ? BEAT_SRC[a + 1][0] : DURATION;
  const d = t1 - t0, cuts = [t0];
  if (d > 2.6) { const ideal = t0 + d / 2; const w = WORDS.filter((x) => x.t0 - 0.05 > t0 + SHOT_MIN && x.t0 - 0.05 < t1 - SHOT_MIN).sort((a2, b2) => Math.abs(a2.t0 - ideal) - Math.abs(b2.t0 - ideal))[0]; cuts.push(w ? w.t0 - 0.05 : ideal); }
  const before = SHOT_LIST.filter((s) => s[2].base === ta && s[1] === sc).length;
  cuts.forEach((c, j) => SHOT_LIST.push([c, sc, { ...p, base: ta, st: c, end: aEnd, pst: t0, pend: t1, panel: k, setup: before + j + 1, n: 1 }]));
});
const ERA_LIST = SHOT_LIST.map(([t0, sc, p], i) => [t0, i + 1 < SHOT_LIST.length ? SHOT_LIST[i + 1][0] : DURATION, () => SCENES[sc](p)]);
const ERA_BG = SHOT_LIST.map(() => '#fff7ea');
const BRIDGES = [];
// TRANSITIONS ONLY WHEN THE NAME CHANGES (or a scene is flagged tr: true); every other cut is a hard cut (type 'cut'),
// so the transitions read as chapter marks and never pile up. Every transition gets its sound (tools/sfx.py).
const TRANS_TYPES = ['zoom', 'whipL', 'slideUp', 'iris', 'wipe', 'whipR', 'zoomOut', 'slideDown', 'radial', 'flip', 'blinds', 'bounce', 'drop'];
const CHAP = (sc) => sc;   // a transition at every new action (subject), hard cuts inside it
const CUTS = [];
{ const R = RNG('cuts-pmg'), last = []; SHOT_LIST.slice(1).forEach(([t0, sc, p], k) => {
  const prev = SHOT_LIST[k][1], chap = p.setup === 1 && (CHAP(sc) !== CHAP(prev) || p.tr);
  if (!chap) { CUTS.push({ tc: t0, type: 'cut', to: sc }); return; }
  let ty, guard = 0; do { ty = TRANS_TYPES[Math.floor(R.r(0, TRANS_TYPES.length))]; } while (last.includes(ty) && guard++ < 50);
  last.push(ty); if (last.length > 5) last.shift(); CUTS.push({ tc: t0, type: ty, to: sc, slow: CUTS.filter((q) => q.type !== 'cut').length % 3 === 1 }); }); }
const TIMELINE = {
  width: W, height: H, fps: FPS, duration: DURATION, frames: NFRAMES, loop: LOOP_T, safe: SAFE,
  format: 'beat-cut',
  shots: SHOT_LIST.map(([t0, sc, p], i) => ({ id: i + 1, key: sc + '-' + p.setup, era: i, t0, t1: ERA_LIST[i][1], title: sc })),
  cuts: CUTS.map((c) => c.tc),
  morphs: [],
  cues: { payoff: BEAT_SRC[BEAT_SRC.length - 1][0] + 1.0 },
  acts: [
    { name: '1 Gancho', role: 'setup', t0: 0, t1: BEAT_SRC[4][0] },
    { name: '2 Ranking', role: 'journey', t0: BEAT_SRC[4][0], t1: BEAT_SRC[BEAT_SRC.length - 1][0] },
    { name: '3 Comenta', role: 'gift', t0: BEAT_SRC[BEAT_SRC.length - 1][0], t1: DURATION },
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
  if (F.some((f) => f.key === 'FIX')) { AIM[i] = { fixed: true }; return AIM[i]; }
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
  if (A && A.fixed) { const u2 = EZ.io(clamp((t - t0) / Math.max(0.1, t1 - t0))); return { z: 1 + 0.06 * u2, p: [540, 960], to: [540, 960], rot: 0 }; }
  let f = [540, 960], to = [540, 960];
  if (A) {
    const lim = (BOT_Y - TOP_Y) / (2.6 * A.r * MOVE_K); if (z > lim) z = Math.max(0.6, lim);
    const R = A.r * z * MOVE_K;
    let ty = Math.max(close ? (c.ty2 ?? 860) : (c.ty ?? 900), TOP_Y + 1.35 * R);
    if (ty + 1.25 * R > BOT_Y) ty = BOT_Y - 1.25 * R;
    f = [A.x, A.y]; to = [540, ty];
    // keep the characters clear of the captions (CAP_Y ≈ 1440): wide shots fit head-to-feet between y≈520 and y≈1330,
    // close shots keep the face in the middle of the frame
    if (!close) { const feet = A.y + A.r * 9.2, head = A.y - A.r * 1.4, zm = 880 / ((feet - head) * 1.12); if (z > zm) z = zm; to = [540, 1355 - (feet - A.y) * z * 1.12]; }
    else to = [540, Math.min(ty, 800)];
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
