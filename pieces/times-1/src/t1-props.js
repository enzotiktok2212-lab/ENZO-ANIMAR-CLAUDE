// =====================================================================
//  CAST and PROPS of «Times 1» — o que o nome do seu time queria dizer: a fan (and a player) in each team's kit,
//  the stadium set, and the objects of each joke (palm tree, Mundial cup, galleon, league table, fox and rooster,
//  araucária, parrot, windmill, flamingo, the Série B sign…).
// =====================================================================
// kits: tunic with stripes (src/s5-body.js: cl.stripes / cl.num) — colours only, no crests
const KIT = {
  pal: { color: '#1f8a4a', trim: '#ffffff' },
  spf: { color: '#ffffff', stripes: { dir: 'h', cs: ['#e0302a', '#ffffff', '#1a1a1a'], w: 20 } },
  cor: { color: '#ffffff', trim: '#1a1a1a' },
  san: { color: '#ffffff', trim: '#1a1a1a' },
  fla: { color: '#d0202a', stripes: { dir: 'h', cs: ['#1a1a1a'], w: 30, rep: true } },
  vas: { color: '#ffffff', sash: '#1a1a1a' },
  bot: { color: '#ffffff', stripes: { dir: 'v', cs: ['#1a1a1a'], w: 30 } },
  gre: { color: '#ffffff', stripes: { dir: 'v', cs: ['#2a8ad8', '#1a1a1a'], w: 26 } },
  int: { color: '#d0202a', trim: '#ffffff' },
  cam: { color: '#ffffff', stripes: { dir: 'v', cs: ['#1a1a1a'], w: 30 } },
  cru: { color: '#1f4ab8', trim: '#ffffff' },
  cfc: { color: '#ffffff', stripes: { dir: 'h', cs: ['#0a7a3a', '#0a7a3a'], w: 22 } },
  cea: { color: '#ffffff', stripes: { dir: 'v', cs: ['#1a1a1a'], w: 22 } },
  flu: { color: '#ffffff', stripes: { dir: 'v', cs: ['#0a7a4a', '#8a1f3a'], w: 26 } },
};
const PANTS = { pal: '#ffffff', spf: '#ffffff', cor: '#1a1a1a', san: '#ffffff', fla: '#ffffff', vas: '#1a1a1a', bot: '#1a1a1a', gre: '#1a1a1a', int: '#ffffff', cam: '#1a1a1a', cru: '#ffffff', cfc: '#1a1a1a', cea: '#1a1a1a', flu: '#ffffff' };
const TEAMC = { pal: ['#1f8a4a', '#ffffff'], spf: ['#e0302a', '#1a1a1a'], cor: ['#ffffff', '#1a1a1a'], san: ['#ffffff', '#1a1a1a'], fla: ['#d0202a', '#1a1a1a'], vas: ['#1a1a1a', '#ffffff'], bot: ['#1a1a1a', '#ffffff'], gre: ['#2a8ad8', '#1a1a1a'], int: ['#d0202a', '#ffffff'], cam: ['#1a1a1a', '#ffffff'], cru: ['#1f4ab8', '#ffffff'], cfc: ['#0a7a3a', '#ffffff'], cea: ['#1a1a1a', '#ffffff'], flu: ['#0a7a4a', '#8a1f3a'] };
const SKINS = [SK.tan, SK.light, SK.brown, SK.tan, SK.brown];
const HAIRS = [{ style: 'short', color: HR.black }, { style: 'curly', color: HR.brown }, { style: 'long', color: HR.black }, { style: 'curly', color: HR.black }, { style: 'bun', color: HR.auburn }, { style: 'messy', color: HR.black }];
const fan = (t, i = 0, o = {}) => ({ skin: SKINS[(i + t.length) % SKINS.length], hair: HAIRS[(i * 2 + t.charCodeAt(0) + t.charCodeAt(1)) % HAIRS.length], cloth: { type: 'tunic', belt: false, ...KIT[t], ...(o.num ? { num: o.num, numC: o.numC } : {}) }, pants: PANTS[t], boots: '#ffffff', key: t + i, ...o.p });
const T1 = {
  pele: { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', belt: false, color: '#ffffff', num: 10, numC: '#1a1a1a' }, pants: '#ffffff', boots: '#1a1a1a', hat: 'crown', key: 'pel' },
  rico: { skin: SK.light, hair: { style: 'short', color: HR.blond }, beard: HR.blond, cloth: { type: 'tunic', color: '#f2ead8', trim: '#7a1f3a', belt: '#7a4a2a' }, pants: '#f2ead8', boots: '#5a3a26', hat: 'cap', hatC: '#7a1f3a', key: 'ric' },
  holandes: { skin: SK.light, hair: { style: 'messy', color: HR.blond }, cloth: { type: 'tunic', belt: false, ...KIT.fla }, pants: '#ffffff', boots: '#ffd23f', key: 'hol' },
  basco: { skin: SK.light, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', belt: false, ...KIT.vas }, pants: '#1a1a1a', boots: '#ffffff', key: 'bas' },
  saci: { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', belt: false, color: '#d0202a', trim: '#ffffff' }, pants: '#d0202a', boots: '#2b2b30', hat: 'cap', hatC: '#d0202a', key: 'sac' },
  vovo: { skin: SK.tan, hair: { style: 'short', color: HR.grey }, beard: HR.grey, glasses: true, cloth: { type: 'tunic', belt: false, ...KIT.cea }, pants: '#1a1a1a', boots: '#ffffff', key: 'vov' },
  mae: { skin: SK.light, hair: { style: 'grey-bun', color: HR.grey }, glasses: true, cloth: { type: 'dress', color: '#2a8ad8', trim: '#ffffff', apron: '#f6ecd8' }, key: 'mae' },
  juiz: { skin: SK.tan, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', belt: false, color: '#1a1a1a', trim: '#ffd23f' }, pants: '#1a1a1a', boots: '#1a1a1a', key: 'jui' },
};
// ---- the stadium: sky, three tiers of crowd in the team's colours, floodlights, ad boards, striped grass
function t1Stadium(lt, cs = ['#1f8a4a', '#ffffff'], o = {}) {
  s5Grad(o.night ? ['#0e1a3a', '#24386a', '#4a5a8a'] : ['#5bb0f0', '#9cd4ff', '#e8f6ff']);
  if (o.night) s5Stars(50, 0.7);
  for (const x of [120, 960]) { cbLine([[x, 520], [x, 140]], { w: 16, c: '#7a8494' }); cbShape(cbP.rr(x - 70, 90, 140, 70, 8), '#c8d0dc', { flat: true, shade: 0, lw: 5 }); for (let k = 0; k < 3; k++) cbGlow(x - 40 + k * 40, 125, 70, '#fff8d0', o.night ? 0.5 : 0.2); }
  for (let r = 0; r < 3; r++) {
    const y0 = 480 + r * 200; cbShape(cbP.rr(-40, y0, 1160, 200, 0), ['#5a6070', '#4a505e', '#3c4250'][r], { flat: true, shade: 0, lw: 5 });
    for (let k = 0; k < 18; k++) for (let j = 0; j < 2; j++) {
      const x = 20 + k * 60 + j * 30, y = y0 + 60 + j * 70 + Math.sin(lt * 9 + k * 1.7 + r) * 8 * (o.jump ?? 1);
      const c = cs[(k + j + r) % cs.length]; cbShape(cbP.rr(x - 16, y, 32, 40, 10), c, { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(x, y - 10, 14, 14), SKINS[(k + r) % 5], { flat: true, shade: 0, lw: 3 });
    }
  }
  for (let k = 0; k < 6; k++) cbShape(cbP.rr(k * 190 - 20, 1100, 180, 70, 4), [cs[0], '#ffd23f', cs[1] || '#ffffff', '#ff7a3a', cs[0], '#7fd6ff'][k], { flat: true, shade: 0, lw: 4 });
  s5Ground(1170, '#4cae4c', '#3c9a3c', {});
  ctx.save(); ctx.globalAlpha = 0.25; for (let k = 0; k < 6; k++) { ctx.fillStyle = '#2c8a2c'; ctx.fillRect(k * 200, 1170, 100, 900); } ctx.restore();
  cbLine([[-50, 1420], [1130, 1420]], { w: 8, c: '#ffffff' });
}
// a city/day background for the street scenes
function t1Street(lt, c = ['#ffd27a', '#ffeccc', '#fff8e8']) { s5Grad(c); s5Sun(860, 300, 80, lt); for (let k = 0; k < 5; k++) s5Blocks(-160 + k * 280, 560 + (k % 2) * 80, 240, 900, ['#ffd23f', '#ff9f8a', '#9be37a', '#5bc0ff', '#b89cff'][k], { bh: 80, bw: 70 }); }
function t1Fox(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); cbFloorShadow(0, 0, 150, 22, 0.3); const c = '#ff8a2a';
  const tw = Math.sin(lt * 4) * 0.2; ctx.save(); ctx.translate(90, -60); ctx.rotate(-0.6 + tw); cbShape(cbP.ell(60, 0, 80, 34), c, { bb: [-34, 34], shade: 8, lw: 5 }); cbShape(cbP.ell(118, 0, 26, 22), '#ffffff', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  cbShape(cbP.ell(0, -90, 80, 96), c, { bb: [-186, 6], shade: 10, lw: 6 }); cbShape(cbP.ell(0, -60, 44, 60), '#ffffff', { flat: true, shade: 0, lw: 4 });
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 36 - 14, -40, 28, 44, 10), '#3a2a20', { flat: true, shade: 0, lw: 4 });
  const hy = -210; for (const sd of [-1, 1]) cbShape(cbP.poly([[sd * 30, hy - 40], [sd * 70, hy - 110], [sd * 80, hy - 20]]), c, { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.ell(0, hy, 78, 64), c, { bb: [hy - 64, hy + 64], shade: 8, lw: 6 }); cbShape(cbP.poly([[-40, hy + 10], [0, hy + 64], [40, hy + 10]]), '#ffffff', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, hy + 52, 12, 9), '#2b2b30', { flat: true, shade: 0, line: false });
  for (const sd of [-1, 1]) { if (o.eyes === 'happy') cbLine([[sd * 30 - 10, hy - 8], [sd * 30, hy - 16], [sd * 30 + 10, hy - 8]], { w: 5 }); else cbShape(cbP.ell(sd * 28, hy - 10, 8, 10), '#2b2b30', { flat: true, shade: 0, line: false }); }
  if (o.bib) { cbShape(cbP.poly([[-50, hy + 70], [50, hy + 70], [30, hy + 140], [-30, hy + 140]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); for (let k = 0; k < 3; k++) cbShape(cbP.ell(-20 + k * 20, hy + 100, 5, 5), '#e0403a', { flat: true, shade: 0, line: false }); }
  if (o.fork) { cbLine([[-90, -40], [-90, -170]], { w: 8, c: '#c8ccd4' }); for (let k = -1; k <= 1; k++) cbLine([[-90 + k * 10, -170], [-90 + k * 10, -200]], { w: 5, c: '#c8ccd4' }); cbLine([[90, -40], [90, -190]], { w: 10, c: '#c8ccd4' }); }
  ctx.restore(); }
function t1Parrot(x, y, s, lt, sing = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const b = Math.sin(lt * 8) * 4 * sing;
  cbShape(cbP.poly([[-20, -30], [20, -30], [10, 120], [-10, 120]]), '#2a8ad8', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.ell(0, -90 + b, 60, 80), '#3cc43c', { bb: [-170, -10], shade: 10, lw: 6 }); cbShape(cbP.ell(30, -90 + b, 30, 56, 0.3), '#2a9a2a', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, -180 + b, 50, 46), '#ffd23f', { bb: [-226, -134], shade: 6, lw: 6 }); cbShape(cbP.ell(-12, -186 + b, 8, 10), '#2b2b30', { flat: true, shade: 0, line: false });
  const op = sing ? 0.3 + 0.3 * Math.abs(Math.sin(lt * 10)) : 0; ctx.save(); ctx.translate(-44, -176 + b); cbShape(cbP.poly([[0, -14], [-34, 0 - op * 10], [0, 4]]), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[0, 8], [-26, 14 + op * 30], [0, 20]]), '#3a3a3a', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  if (sing) for (let k = 0; k < 3; k++) { const q = mod(lt * 0.8 + k / 3, 1); ctx.save(); ctx.globalAlpha = 1 - q; cbText('♪', -100 - q * 120, -200 - q * 160 + k * 10, 60, { color: '#ffd23f', stroke: 5 }); ctx.restore(); }
  ctx.restore(); }
function t1Araucaria(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-16, -620, 32, 620, 8), '#7a4a2a', { bb: [-620, 0], shade: 6, lw: 5 });
  for (let k = 0; k < 4; k++) { const yy = -620 + k * 60, w = 120 + k * 40; for (const sd of [-1, 1]) cbLine([[0, yy + 30], [sd * w, yy]], { w: 10, c: '#5a3a20' }); cbShape(cbP.ell(0, yy - 10, w + 40, 34), '#2f7a3a', { bb: [yy - 44, yy + 24], shade: 6, lw: 5 }); }
  ctx.restore(); }
function t1Windmill(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.poly([[-90, 0], [90, 0], [60, -360], [-60, -360]]), '#c46a3a', { bb: [-360, 0], shade: 8, lw: 6 }); cbShape(cbP.poly([[-70, -360], [70, -360], [0, -440]]), '#5a3a2a', { flat: true, shade: 0, lw: 6 });
  cbShape(cbP.rr(-26, -90, 52, 90, [26, 26, 0, 0]), '#5a3a2a', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.translate(0, -340); ctx.rotate(lt * 1.6); for (let k = 0; k < 4; k++) { ctx.rotate(TAU / 4); cbShape(cbP.rr(-18, 0, 36, 260, 4), '#f2ead8', { flat: true, shade: 0, lw: 5 }); } cbShape(cbP.ell(0, 0, 20, 20), '#5a3a2a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); ctx.restore(); }
function t1Tulips(x, y, n = 6) { for (let k = 0; k < n; k++) { const xx = x + k * 50, c = ['#ff4f7a', '#ffd23f', '#ff8a2a'][k % 3]; cbLine([[xx, y], [xx, y - 70]], { w: 6, c: '#3c9a3c' }); cbShape(cbP.poly([[xx - 18, y - 70], [xx - 18, y - 100], [xx - 6, y - 86], [xx, y - 104], [xx + 6, y - 86], [xx + 18, y - 100], [xx + 18, y - 70]]), c, { flat: true, shade: 0, lw: 4 }); } }
function t1Flamingo(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = '#ff8fb5'; cbLine([[0, 0], [0, -200]], { w: 8, c: '#ff6a9a' }); cbLine([[0, -120], [30, -140], [0, -160]], { w: 7, c: '#ff6a9a' });
  cbShape(cbP.ell(0, -240, 90, 56), c, { bb: [-296, -184], shade: 8, lw: 6 }); const nk = Math.sin(lt * 2) * 10; cbLine([[-60, -260], [-80 + nk, -360], [-40 + nk, -430]], { w: 18, c }); cbShape(cbP.ell(-30 + nk, -440, 30, 26), c, { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.poly([[-10 + nk, -446], [20 + nk, -440], [12 + nk, -410]]), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-36 + nk, -448, 5, 6), '#2b2b30', { flat: true, shade: 0, line: false }); ctx.restore(); }
// a galleon broadside: cannon ports fire (f 0..1 = how hard)
function t1Galleon(x, y, s, lt, f = 0) { svCaravel(x, y, s, lt); if (f <= 0) return; for (let k = 0; k < 4; k++) { const fx_ = x - 180 * s + k * 120 * s, q = mod(lt * 2.2 + k * 0.27, 1); cbFlame(fx_ - 80 * s, y - 90 * s, (2.2 + 1.5 * q) * s * f, 1, -1.3, k); if (q < 0.3) cbGlow(fx_ - 60 * s, y - 90 * s, 200 * s, '#ffd23f', 0.6 * (1 - q / 0.3)); s5Smoke(fx_ - 140 * s, y - 120 * s, lt + k, 3, s * f, '#bfbfbf', 0.5); } }
// the league table: rows of teams, the first one can burn and slide
function t1Table(x, y, s, rows, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-300, -40, 600, 80 + rows.length * 90, 18), '#1f2f5a', { flat: true, shade: 0, lw: 7 }); cbText('CLASSIFICAÇÃO', 0, 22, 44, { color: '#ffd23f', stroke: 0 });
  rows.forEach((r, k) => { const yy = 60 + k * 90 + (r.dy || 0); cbShape(cbP.rr(-270, yy, 540, 74, 12), r.c || '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText((r.pos ?? k + 1) + 'º', -220, yy + 52, 44, { color: '#2b2b30', stroke: 0 }); cbText(r.name, 20, yy + 52, 44, { color: r.tc || '#2b2b30', stroke: 0 });
    if (r.fire) for (let j = 0; j < 4; j++) cbFlame(-200 + j * 130, yy + 10, 0.9 * r.fire, 1, 0, j); });
  ctx.restore(); }
// a big «SÉRIE B» road sign / the arrow down
function t1SerieB(x, y, s, k, lt) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(Math.sin(lt * 3) * 0.04); cbLine([[0, 0], [0, 360]], { w: 18, c: '#7a8494' });
  cbShape(cbP.rr(-230, -150, 460, 170, 20), '#e0403a', { flat: true, shade: 0, lw: 8 }); cbText('SÉRIE B', 0, -40, 92, { color: '#ffffff', stroke: 0 }); cbShape(cbP.poly([[-40, -14], [40, -14], [40, 0], [70, 0], [0, 10], [-70, 0], [-40, 0]]), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); }
// the Mundial cup (a golden globe on a stand), floating out of reach
function t1Mundial(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbGlow(0, -120, 200, '#ffd23f', 0.35); cbShape(cbP.poly([[-70, 0], [70, 0], [40, -80], [-40, -80]]), '#e8b83a', { bb: [-80, 0], shade: 8, lw: 6 }); cbGlobe(0, -170, 90, lt * 0.8, 0.3, { gold: true }); cbShape(cbP.rr(-80, -10, 160, 30, 6), '#7a4a2a', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
function t1Pacifier(x, y, s) { cbShape(cbP.ell(x, y, 30 * s, 22 * s), '#7fd6ff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(x, y, 12 * s, 12 * s), '#ffffff', { flat: true, shade: 0, lw: 3 }); }
function t1Swirl(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.globalAlpha = 0.6; for (let k = 0; k < 6; k++) { const r = (40 + k * 26) * s, a = lt * 6 + k; ctx.strokeStyle = '#d8c8a8'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, -k * 50 * s, r, r * 0.3, 0, a, a + 4); ctx.stroke(); } ctx.restore(); }
// a chapter scene helper: the team's shirt name slams in
const teamSlam = (str, lt, t0, c = '#ffd23f', y = 1150) => fx(() => bigText(str, 540, y, str.length > 9 ? 120 : 160, EZ.back(clamp((lt - t0 + 0.05) / 0.25)), { rot: -0.05, color: c }));
