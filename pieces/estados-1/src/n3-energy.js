// =====================================================================
//  ENERGY of «Times 1» (engine from «Nomes 3») (after the first cut was judged SLOW): on top of every scene, deterministic for any frame —
//   • ENTRANCES: on the first shot of every action, the characters in focus ARRIVE — they fall from the sky and land
//     in a puff of dust, slide in from the side with speed lines, or spring up from below (by turns);
//   • N3HITS: the key words of every action (N3_HIT_WORDS) punch the camera in and SHAKE it, flash comic impact lines,
//     and make everybody on screen jump with fright;
//   • nobody stands still: a constant little sway; even shots frame the main character close up;
//   • the same lists go to tools/sfx.py (renders/cuts.json) so every entrance and every hit has its sound.
// =====================================================================
const N3_HIT_WORDS = {
  palm1: [['Palmeiras', 3], ['você', 2], ['árvore', 3]], palm2: [['lugar', 2], ['Mundial', 3]],
  spfc1: [['Paulo', 1, 1], ['pequeno', 3]], spfc2: [['Pequeno', 1], ['Soberano', 3]],
  cor1: [['inglês', 2], ['riquinho', 2], ['graça', 3]], cor2: [['caro', 2], ['deve', 3]],
  san1: [['santos', 3]], san2: [['um', 2], ['Pelé', 3]],
  fla1: [['pássaro', 2], ['holandês', 3]], fla2: [['maior', 1], ['gringo', 3]],
  vas1: [['basco', 3]], vas2: [['jura', 1], ['vice', 3]],
  bot1: [['fogo', 3]], bot2: [['fogo', 2], ['liderança', 3]],
  gre1: [['latim', 1], ['colo', 3]], gre2: [['colinho', 3]],
  int1: [['todas', 2], ['nações', 2]], int2: [['nova', 1], ['Série', 3]],
  min1: [['Galo', 2], ['Raposa', 3]], min2: [['clássico', 1], ['almoço', 3]],
  cfc1: [['tupi', 1], ['pinheiro', 3]], cfc2: [['xingamento', 2], ['adorou', 3]],
  cea1: [['papagaio', 3]], cea2: [['Vovô', 3]],
  flu1: [['Fluminense', 2], ['Rio', 3]], flu2: [['único', 3]],
  fim1: [['árvore', 2], ['holandês', 2], ['papagaio', 2]], fim2: [['pequeno', 2], ['soberano', 3]], pergunta: [['Comenta', 2], ['time', 2]],
};
const N3_NO_ENTRY = { palm1: 1, fim1: 1, fim2: 1, pergunta: 1, int1: 1, fla1: 1, min1: 1, gre2: 1, spfc2: 1, cfc1: 1, bot1: 1 };   // these stage their own arrivals
const _nk = (s) => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
const N3HITS = [];
BEAT_SRC.forEach(([t0, sc], b) => {
  const t1 = b + 1 < BEAT_SRC.length ? BEAT_SRC[b + 1][0] : DURATION;
  for (const [w, k, nth] of N3_HIT_WORDS[sc] || []) {
    const m = WORDS.filter((x) => x.t0 >= t0 - 0.06 && x.t0 < t1 && _nk(x.w) === _nk(w));
    const x = m[nth || 0]; if (x) N3HITS.push({ t: x.t0, k, sc });
  }
});
N3HITS.sort((a, b) => a.t - b.t);
// the entrance of every action: its kind, by turns
const N3_KINDS = ['drop', 'slide', 'spring', 'slide', 'drop', 'spring'];
const N3ENTRIES = BEAT_SRC.map(([t, sc], b) => ({ t, sc, kind: N3_NO_ENTRY[sc] ? null : N3_KINDS[b % N3_KINDS.length] })).filter((e) => e.kind);
TIMELINE.cues.hits = N3HITS; TIMELINE.cues.entries = N3ENTRIES;

// envelope of the hits at time t: a sharp attack and a fast decay (only the hits of the shot being drawn)
function n3HitEnv(t, tau = 0.16, from = -1) {
  let e = 0; for (const h of N3HITS) { if (h.t < from - 1e-3) continue; const d = t - h.t + 0.02; if (d >= 0 && d < 0.8) e += (h.k / 3) * Math.exp(-d / tau); }
  return Math.min(1.4, e);
}
const n3nz = (t, s) => Math.sin(t * 61.3 + s) * 0.6 + Math.sin(t * 37.1 + s * 2.3) * 0.4;

// ---- characters: entrance, fright hop at the hits, a constant little sway
const _svHumanPhys = svHuman;
svHuman = function (x, y, s, P) {
  if (E0 < 0 || !SHOT_LIST.length) return _svHumanPhys(x, y, s, P);
  const si = shotIdx(E0 + 1e-4), [, sc, p] = SHOT_LIST[si], lt = TT - E0;
  let dx = 0, dy = 0, lean = 0, kind = null, u = 1, d = 0.34, del = 0;
  if (p.setup === 1 && P.focus && !N3_NO_ENTRY[sc] && lt < 0.9) {
    const b = BEAT_SRC.findIndex((q) => Math.abs(q[0] - E0) < 1e-3);
    kind = N3_KINDS[(b < 0 ? 0 : b) % N3_KINDS.length];
    del = (Math.abs(Math.round(x)) % 3) * 0.06; u = clamp((lt - del) / d);
    const side = x < 540 ? -1 : 1;
    if (kind === 'drop') { dy = -1500 * (1 - u) * (1 - u); if (u >= 1) dy = -Math.max(0, Math.sin(clamp((lt - del - d) / 0.22) * Math.PI)) * 45; }
    else if (kind === 'slide') { dx = side * 1100 * (1 - EZ.o3(u)); lean = side * 0.3 * (1 - u); }
    else { dy = 900 * (1 - EZ.back(u)); }
  }
  // fright: a hop on the strong hits of this shot
  for (const h of N3HITS) { if (h.k < 2 || h.t < E0 - 1e-3) continue; const q = TT - h.t - 0.02; if (q >= 0 && q < 0.32) dy -= Math.sin(q / 0.32 * Math.PI) * (h.k === 3 ? 70 : 40); }
  const sway = Math.sin(TT * 3.1 + x * 0.013) * 0.035;
  const Q = { ...P, lean: (P.lean || 0) + lean + sway };
  const g = _svHumanPhys(x + dx, y + dy * s, s, Q);
  if (PH_MODE === 1 || !kind) return g;
  // the visible extras of the entrance
  if (kind === 'drop' && u < 1) { ctx.save(); ctx.globalAlpha = 0.7; for (const k of [-1, 0, 1]) cbLine([[x + k * 70 * s, y + dy * s - 900 * s], [x + k * 70 * s, y + dy * s - 1300 * s]], { w: 9, c: '#ffffff' }); ctx.restore(); }
  if (kind === 'drop') { const q = (lt - del - d) / 0.45; if (q >= 0 && q < 1) n3Puff(x, y, s, q); }
  if (kind === 'slide' && u < 1) { const side = x < 540 ? -1 : 1; ctx.save(); ctx.globalAlpha = 0.8 * (1 - u); for (let k = 0; k < 4; k++) { const yy = y - (200 + k * 170) * s, xx = x + dx + side * 220 * s; cbLine([[xx, yy], [xx + side * (260 + k * 60) * s, yy]], { w: 10, c: '#ffffff' }); } ctx.restore(); }
  if (kind === 'slide') { const q = (lt - del - d * 0.8) / 0.4; if (q >= 0 && q < 1) n3Puff(x, y, s, q, 0.6); }
  if (kind === 'spring') { const q = (lt - del - 0.05) / 0.4; if (q >= 0 && q < 1) n3Stars(x, y - 700 * s, s, q); }
  return g;
};
function n3Puff(x, y, s, q, k = 1) {
  ctx.save(); ctx.globalAlpha = 0.85 * (1 - q);
  for (let i = 0; i < 7; i++) { const a = Math.PI + (i / 6) * Math.PI, r = (90 + 220 * EZ.o3(q)) * s * k;
    cbShape(cbP.ell(x + Math.cos(a) * r * 1.4, y - 20 * s + Math.sin(a) * r * 0.35, (44 - 20 * q) * s * k, (34 - 14 * q) * s * k), '#f4ecdc', { flat: true, shade: 0, lw: 4 }); }
  ctx.restore();
}
function n3Stars(x, y, s, q) {
  ctx.save(); ctx.globalAlpha = 1 - q;
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.3, r = (120 + 260 * EZ.o3(q)) * s; cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 26 * s * (1 - q * 0.5)); }
  ctx.restore();
}

// ---- the shot: the camera of src/timeline.js + the punch and shake of the hits; comic impact lines on top
function drawShot(i, target, t) {
  const T0 = SHOT_LIST[i][0], tc = Math.max(t, T0);
  const hist = PH_D.map((d) => phRecord(i, Math.max(T0, tc - d)));
  const saved = ctx, keepT = TT, keepE = E0; ctx = target.getContext('2d');
  TT = tc; E0 = T0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#fff7ea'; ctx.fillRect(0, 0, W, H);
  const c = shotCam(i, TT), fixed = (SCENE_CAM[SHOT_LIST[i][1]] || {}).fixed;
  const e = n3HitEnv(TT, 0.16, T0), sh = n3HitEnv(TT, 0.22, T0);
  const z = c.z * (1 + 0.09 * e), sx = sh * 30 * n3nz(TT, 1), sy = sh * 24 * n3nz(TT, 4), rot = c.rot + sh * 0.018 * n3nz(TT, 7);
  ctx.translate(c.to[0] + sx, c.to[1] + sy); ctx.rotate(rot); ctx.scale(z, z); ctx.translate(-c.p[0], -c.p[1]);
  DEFER = []; PH_HIST = hist; PH_ORD = 0; ERA_LIST[i][2](); PH_HIST = null; const q = DEFER; DEFER = null;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!fixed) n3ImpactLines(TT, T0);
  q.forEach((f) => f());
  ctx.restore(); ctx = saved; TT = keepT; E0 = keepE;
}
// manga speed lines from the edges toward the centre for ~0.25 s after a big hit
function n3ImpactLines(t, from) {
  for (const h of N3HITS) {
    if (h.k < 3 || h.t < from - 1e-3) continue; const q = (t - h.t + 0.02) / 0.28; if (q < 0 || q >= 1) continue;
    const R = RNG('il' + Math.round(h.t * 100)); ctx.save(); ctx.globalAlpha = 0.85 * (1 - q); ctx.fillStyle = '#ffffff';
    for (let k = 0; k < 34; k++) { const a = R.r(0, TAU), w = R.r(0.012, 0.03), r0 = R.r(560, 780) + q * 120, r1 = 1500;
      ctx.beginPath(); ctx.moveTo(540 + Math.cos(a) * r0, 900 + Math.sin(a) * r0); ctx.lineTo(540 + Math.cos(a - w) * r1, 900 + Math.sin(a - w) * r1); ctx.lineTo(540 + Math.cos(a + w) * r1, 900 + Math.sin(a + w) * r1); ctx.fill(); }
    ctx.restore();
  }
}
