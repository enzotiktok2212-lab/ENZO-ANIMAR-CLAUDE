// =====================================================================
//  CAMERAS AND (NO) BRIDGES — every boundary is a hard cut on a word (BRIDGES = []).
//  Each shot has a slow push (the frame is never still) and the eruption shakes on the boom.
// =====================================================================
const ERA_BG = ['#04060b', '#05070c', '#050c18', '#03050a', '#03050a'];
const BRIDGES = [];
function pieceCam(era, t) {
  const [t0, t1] = ERA_LIST[era], u = seg(t, t0, t1);
  const sc = SHOT_LIST[era][1];
  if (sc === 'isla') return camOf({ z: 1 + 0.07 * u, p: [560, 1000], to: [560, 1000] });
  if (sc === 'erupcion') {
    const a = t - CUE.boom, sh = a > 0 ? 26 * Math.exp(-a * 4) : 4 * seg(t, t0, CUE.boom);
    const R = RNG('shake', Math.floor(t * FPS));
    return camOf({ z: 1.04 - 0.04 * u + (a > 0 ? 0.05 * Math.exp(-a * 6) : 0), p: [540, 900], to: [540 + R.n(sh), 900 + R.n(sh)] });
  }
  if (sc === 'mapa') return camOf({ z: 1.0 + 0.06 * u, p: [520, 870], to: [540, 900] });
  if (sc === 'globo') return camOf({ z: 0.96 + 0.06 * u, p: [540, 900], to: [540, 900] });
  return camOf({ z: 1.0 + 0.03 * u, p: [540, 900], to: [540, 900] });
}
