// =====================================================================
//  CAST and PROPS of «Nomes 5» — half men, half women: Ana (hook, «nome de vó»), Lucas, Márcia, Luís, Fernanda,
//  Marcos, Gabriel + Rafael, Bruno + Bruna, Eduardo, Larissa, Felipe and the «-ana» rule (Juliana, Luciana, Mariana).
// =====================================================================
const N5 = {
  ana: { skin: SK.brown, hair: { style: 'long', color: HR.black }, cloth: { type: 'dress', color: '#ff7fa8', trim: '#ffffff' }, key: 'ana' },
  anaVo: { skin: SK.brown, hair: { style: 'grey-bun', color: HR.grey }, glasses: true, cloth: { type: 'dress', color: '#9a7ac8', trim: '#ffffff', apron: '#f6ecd8' }, key: 'ana' },
  santaAna: { skin: SK.tan, hair: { style: 'bun', color: HR.grey }, cloth: { type: 'robe', color: '#3f6fb8', trim: '#e8c14a', sash: '#e8dcc0' }, hat: 'kerchief', hatC: '#f2ead8', key: 'sta' },
  maria: { skin: SK.tan, hair: { style: 'long', color: HR.brown }, cloth: { type: 'robe', color: '#7fb8e8', trim: '#ffffff', sash: '#ffffff' }, hat: 'kerchief', hatC: '#ffffff', key: 'mav' },
  jesus: { skin: SK.tan, hair: { style: 'curly', color: HR.brown }, cloth: { type: 'tunic', color: '#ffffff', trim: '#e8c14a', belt: false }, pants: '#f2ead8', boots: '#a8743f', hat: 'halo', key: 'jes' },
  lucas: { skin: SK.light, hair: { style: 'tuft', color: HR.brown }, cloth: { type: 'tunic', color: '#2fb3a8', trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'luc' },
  legion: (i) => ({ skin: [SK.tan, SK.light, SK.brown][i % 3], hair: { style: 'short', color: HR.black }, cloth: { type: 'armor', under: '#c4302a', cape: '#c4302a' }, hat: 'helmet', pants: '#c4302a', boots: '#6a4a2a', key: 'lg' + i }),
  marcia: { skin: SK.tan, hair: { style: 'curly', color: HR.black }, cloth: { type: 'dress', color: '#e0403a', trim: '#ffd23f' }, key: 'mca' },
  marido: { skin: SK.light, hair: { style: 'short', color: HR.brown }, cloth: { type: 'tunic', color: '#5bc0ff', trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#2b2b30', key: 'mrd' },
  luis: { skin: SK.light, hair: { style: 'long', color: HR.brown }, cloth: { type: 'armor', under: '#1f3a8a', cape: '#1f3a8a' }, pants: '#7a7a84', boots: '#3a2a1e', key: 'lui' },
  luisKid: { skin: SK.light, hair: { style: 'curly', color: '#5a3a1e' }, cloth: { type: 'robe', color: '#1f3a8a', trim: '#ffd23f', sash: '#ffffff' }, hat: 'crown', key: 'lk' },
  courtier: (i) => [{ skin: SK.light, hair: { style: 'curly', color: '#f2ead8' }, cloth: { type: 'tunic', color: '#c46a9a', trim: '#ffffff', belt: '#e8c14a' }, pants: '#f2ead8', boots: '#2b2b30', key: 'ct0' },
    { skin: SK.tan, hair: { style: 'bun', color: HR.auburn }, cloth: { type: 'gown', color: '#ffd23f', trim: '#ffffff' }, key: 'ct1' },
    { skin: SK.light, hair: { style: 'curly', color: '#f2ead8' }, cloth: { type: 'tunic', color: '#3f8f6a', trim: '#ffffff', belt: '#e8c14a' }, pants: '#f2ead8', boots: '#2b2b30', key: 'ct2' }][i % 3],
  fernanda: { skin: SK.tan, hair: { style: 'long', color: HR.brown }, cloth: { type: 'dress', color: '#18b8c8', trim: '#ffffff' }, key: 'fer' },
  fernando: { skin: SK.light, hair: { style: 'short', color: HR.grey }, beard: HR.grey, cloth: { type: 'robe', color: '#7a4a2a', trim: '#e8c14a', sash: '#e8c14a' }, key: 'fdo' },
  manuel: { skin: SK.light, hair: { style: 'short', color: HR.brown }, beard: HR.brown, cloth: { type: 'robe', color: '#c4302a', trim: '#e8c14a', sash: '#ffffff' }, hat: 'crown', key: 'man' },
  marcos: { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#c4302a', trim: '#ffd23f', belt: '#5a3a26' }, pants: '#3a3a48', boots: '#5a3a26', key: 'mco' },
  venez: (i) => [{ skin: SK.light, hair: { style: 'short', color: HR.auburn }, beard: HR.auburn, cloth: { type: 'tunic', color: '#7a1f4a', trim: '#e8c14a', belt: '#2b2b30' }, pants: '#2b2b30', boots: '#5a3a26', hat: 'cap', hatC: '#2b2b30', key: 'vz0' },
    { skin: SK.tan, hair: { style: 'curly', color: HR.black }, cloth: { type: 'tunic', color: '#3f6f4a', trim: '#e8c14a', belt: '#2b2b30' }, pants: '#5a3a26', boots: '#2b2b30', hat: 'cap', hatC: '#c4302a', key: 'vz1' }][i % 2],
  fiscal: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#f2ead8', trim: '#3f6fb8', sash: '#3f6fb8' }, hat: 'kerchief', hatC: '#ffffff', key: 'fis' },
  gabriel: { skin: SK.tan, hair: { style: 'curly', color: HR.blond }, cloth: { type: 'robe', color: '#ffffff', trim: '#ffd23f', sash: '#ffd23f' }, hat: 'halo', key: 'gab' },
  rafael: { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'robe', color: '#bfe3ff', trim: '#ffffff', sash: '#e0403a' }, hat: 'halo', key: 'raf' },
  bruno: { skin: SK.tan, hair: { style: 'short', color: '#4a2a1a' }, cloth: { type: 'tunic', color: '#ff9f43', trim: '#2b2b30', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'bru' },
  bruna: { skin: SK.tan, hair: { style: 'long', color: '#4a2a1a' }, cloth: { type: 'dress', color: '#b89cff', trim: '#ffffff' }, key: 'brn' },
  brunaLoira: { skin: SK.tan, hair: { style: 'long', color: '#ffd86a' }, cloth: { type: 'dress', color: '#b89cff', trim: '#ffffff' }, key: 'brn' },
  guardiao: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'armor', under: '#7a1f4a', cape: '#7a1f4a' }, hat: 'helmet', pants: '#7a7a84', boots: '#3a2a1e', key: 'edu' },
  eduardo8: { skin: SK.light, hair: { style: 'short', color: HR.blond }, cloth: { type: 'tunic', color: '#1f2f5a', trim: '#e8c14a', belt: '#e8c14a', cape: '#c4302a' }, pants: '#1f2f5a', boots: '#2b2b30', key: 'ed8' },
  wallis: { skin: SK.light, hair: { style: 'bun', color: '#2b2018' }, cloth: { type: 'gown', color: '#5b8fd8', trim: '#ffffff' }, key: 'wal' },
  mordomo: { skin: SK.light, hair: { style: 'short', color: HR.grey }, cloth: { type: 'tunic', color: '#2b2b30', trim: '#ffffff', belt: false }, pants: '#2b2b30', boots: '#2b2b30', key: 'mor' },
  larissa: { skin: SK.light, hair: { style: 'long', color: HR.black }, cloth: { type: 'dress', color: '#ffffff', trim: '#3f6fb8', sash: '#3f6fb8' }, key: 'lar' },
  carteiro: { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#ffd23f', trim: '#1f3a8a', belt: '#1f3a8a' }, pants: '#1f3a8a', boots: '#2b2b30', hat: 'cap', hatC: '#1f3a8a', key: 'cat' },
  felipe: { skin: SK.light, hair: { style: 'messy', color: HR.brown }, cloth: { type: 'tunic', color: '#4aa84a', trim: '#ffffff', belt: false }, pants: '#5a4a3a', boots: '#ffffff', key: 'fel' },
  felipe2: { skin: SK.light, hair: { style: 'short', color: HR.blond }, beard: HR.blond, cloth: { type: 'tunic', color: '#2b2b30', trim: '#e8c14a', belt: '#e8c14a', cape: '#2b2b30' }, pants: '#2b2b30', boots: '#2b2b30', hat: 'crown', key: 'fe2' },
  juliana: { skin: SK.tan, hair: { style: 'long', color: HR.auburn }, cloth: { type: 'dress', color: '#ffb02e', trim: '#ffffff' }, key: 'jul' },
  julio: { skin: SK.light, hair: { style: 'short', color: HR.brown }, cloth: { type: 'robe', color: '#ffffff', trim: '#7a1f4a', sash: '#7a1f4a' }, key: 'jlo' },
  luciana: { skin: SK.brown, hair: { style: 'puffs', color: HR.black }, cloth: { type: 'dress', color: '#ff6a5a', trim: '#ffffff' }, key: 'lcn' },
  lucio: { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'robe', color: '#f2ead8', trim: '#3f6fb8', sash: '#3f6fb8' }, key: 'lco' },
  mariana: { skin: SK.light, hair: { style: 'bun', color: HR.brown }, cloth: { type: 'dress', color: '#9be37a', trim: '#ffffff' }, key: 'mri' },
  mario: { skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#3f6fb8', trim: '#ffffff', belt: '#5a3a26' }, pants: '#5a4a3a', boots: '#2b2b30', key: 'mro' },
  moca: (i) => [{ skin: SK.light, hair: { style: 'long', color: HR.blond }, cloth: { type: 'dress', color: '#ff9fb5', trim: '#ffffff' }, key: 'mc0' },
    { skin: SK.brown, hair: { style: 'puffs', color: HR.black }, cloth: { type: 'dress', color: '#ffd23f', trim: '#ffffff' }, key: 'mc1' },
    { skin: SK.tan, hair: { style: 'bun', color: HR.brown }, cloth: { type: 'dress', color: '#5bc0ff', trim: '#ffffff' }, key: 'mc2' },
    { skin: SK.dark, hair: { style: 'long', color: HR.black }, cloth: { type: 'dress', color: '#9be37a', trim: '#ffffff' }, key: 'mc3' },
    { skin: SK.light, hair: { style: 'curly', color: HR.auburn }, cloth: { type: 'dress', color: '#b89cff', trim: '#ffffff' }, key: 'mc4' }][i % 5],
  vo: (i) => ({ skin: [SK.tan, SK.light, SK.brown, SK.dark][i % 4], hair: { style: 'grey-bun', color: HR.grey }, glasses: i % 2 === 0, cloth: { type: 'dress', color: ['#9a7ac8', '#e07a8a', '#5aa8a8', '#c8a040'][i % 4], trim: '#ffffff', apron: '#f6ecd8' }, key: 'vo' + i }),
};

// ---------------------------------------------------------------- props
// an elephant seen from the side (faces left; o.flip faces right), o.tower: a war tower on its back, o.trunk 0..1 raises it
function n5Elephant(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); cbFloorShadow(0, 0, 330, 40, 0.3); const c = '#9aa0ae', d = cbTone(c, -0.18);
  const st = Math.sin(lt * 5) * (o.walk ? 18 : 3);
  for (const [lx, ph] of [[-170, 0], [-60, 1], [80, 1], [190, 0]]) cbShape(cbP.rr(lx - 46 + (ph ? st : -st) * 0.4, -230, 92, 230, 30), ph ? d : c, { bb: [-230, 0], shade: 6, lw: 6 });
  cbShape(cbP.smooth([[-260, -160], [-270, -330], [-170, -460], [80, -480], [250, -400], [290, -240], [240, -150], [-200, -130]]), c, { bb: [-480, -130], shade: 12, lw: 6 });
  cbLine([[280, -300], [330, -230], [320, -170]], { w: 12, c, curve: true });
  if (o.tower) { cbShape(cbP.rr(-150, -720, 300, 250, 10), '#a8743f', { bb: [-720, -470], shade: 8, lw: 6 }); for (let k = 0; k < 4; k++) cbShape(cbP.rr(-150 + k * 80, -770, 50, 60, 4), '#a8743f', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(-120, -680, 240, 70, 8), '#c4302a', { flat: true, shade: 0, lw: 4 }); for (let k = 0; k < 3; k++) cbShape(cbP.ell(-80 + k * 80, -645, 18, 18), '#ffd23f', { flat: true, shade: 0, lw: 3 }); }
  // head, ear, trunk, tusk
  ctx.save(); ctx.translate(-290, -360 + Math.sin(lt * 3) * 6);
  cbShape(cbP.ell(0, 0, 150, 140), c, { bb: [-140, 140], shade: 10, lw: 6 });
  cbShape(cbP.smooth([[40, -120], [190, -150], [230, 0], [170, 130], [60, 90]]), d, { bb: [-150, 130], shade: 8, lw: 6 });
  const tr = o.trunk ?? 0.2, ta = lt * 2.2;
  const tp = [[-110, 40], [-170, 140 - tr * 120], [-200 + Math.sin(ta) * 20, 260 - tr * 420], [-160 + Math.sin(ta + 1) * 30, 330 - tr * 560]];
  cbLine(tp, { w: 70 - tr * 10, c, curve: true }); cbLine(tp, { w: 54 - tr * 10, c: cbTone(c, 0.05), curve: true });
  cbShape(cbP.smooth([[-90, 70], [-150, 120], [-200, 110], [-140, 90]]), '#f6f0e0', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(-40, -40, 16, o.wide ? 20 : 16), '#2b2b30', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(-45, -47, 5, 6), '#ffffff', { flat: true, shade: 0, line: false });
  ctx.restore(); focusAt(0, -300, 300, 'ele'); ctx.restore(); }
// a small ox (for «boi»), faces left
function n5Ox(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 170, 22, 0.3); const c = '#c89060';
  for (const lx of [-100, -40, 60, 110]) cbShape(cbP.rr(lx - 18, -120, 36, 120, 12), c, { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(-150, -230, 300, 130, 60), c, { bb: [-230, -100], shade: 8, lw: 5 }); cbShape(cbP.ell(40, -180, 50, 30), '#f2ead8', { flat: true, shade: 0, line: false });
  ctx.save(); ctx.translate(-160, -210 + Math.sin(lt * 4) * 4); cbShape(cbP.ell(0, 0, 70, 60), c, { bb: [-60, 60], shade: 6, lw: 5 }); cbShape(cbP.ell(-30, 30, 40, 26), '#f2c8a0', { flat: true, shade: 0, lw: 4 });
  for (const sd of [-1, 1]) cbLine([[sd * 30 + 10, -50], [sd * 70 + 10, -90]], { w: 12, c: '#f6f0e0' }); cbShape(cbP.ell(-10, -14, 9, 10), '#2b2b30', { flat: true, shade: 0, line: false }); ctx.restore(); ctx.restore(); }
// a flip-flop (chinelo) — the Brazilian weapon
function n5Chinelo(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.smooth([[0, -170], [50, -150], [56, -40], [50, 120], [0, 160], [-50, 120], [-56, -40], [-50, -150]]), '#ffd23f', { bb: [-170, 160], shade: 8, lw: 6 });
  cbShape(cbP.smooth([[0, -150], [38, -130], [42, 110], [0, 140], [-42, 110], [-38, -130]]), '#3fa84a', { flat: true, shade: 0, line: false });
  cbLine([[0, -110], [-50, 10]], { w: 12, c: '#3f6fb8' }); cbLine([[0, -110], [50, 10]], { w: 12, c: '#3f6fb8' }); ctx.restore(); }
// a ball of yarn with two needles
function n5Yarn(x, y, r, c = '#ff7fa8') { cbShape(cbP.ell(x, y, r, r), c, { bb: [y - r, y + r], shade: 10, lw: 5 }); for (let k = -2; k <= 2; k++) cbLine([[x - r * 0.8, y + k * r * 0.3 - r * 0.2], [x + r * 0.8, y + k * r * 0.3 + r * 0.2]], { w: 3, c: cbTone(c, -0.25), curve: true });
  cbLine([[x - r * 0.4, y - r * 1.4], [x + r * 0.2, y + r * 0.2]], { w: 6, c: '#c8a46a' }); cbLine([[x + r * 0.5, y - r * 1.4], [x - r * 0.1, y + r * 0.2]], { w: 6, c: '#c8a46a' }); }
// a rocking chair (faces right), rk = rock angle
function n5Rocker(x, y, s, rk = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rk); ctx.scale(s, s); const c = '#a8643a';
  cbLine([[-200, -10], [0, 20], [200, -10]], { w: 16, c, curve: true }); for (const lx of [-120, 120]) cbLine([[lx, 0], [lx, -200]], { w: 16, c });
  cbShape(cbP.rr(-150, -220, 300, 36, 10), c, { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-160, -560, 40, 360, 12), c, { flat: true, shade: 0, lw: 5 });
  for (let k = 0; k < 4; k++) cbLine([[-140, -260 - k * 70], [-80, -280 - k * 70]], { w: 8, c: cbTone(c, 0.1) }); cbShape(cbP.rr(-130, -260, 240, 40, 16), '#ff9fb5', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
// angel wings (behind a character: draw before it), flap 0..1
function n5Wings(x, y, s, lt, flap = 1) { const f = Math.sin(lt * 7) * 0.25 * flap; for (const sd of [-1, 1]) { ctx.save(); ctx.translate(x + sd * 50 * s, y); ctx.rotate(sd * (0.25 + f)); ctx.scale(sd * s, s);
  cbShape(cbP.smooth([[0, 0], [160, -170], [330, -200], [300, -80], [250, 20], [160, 90], [40, 60]]), '#ffffff', { bb: [-200, 90], shade: 6, lw: 5 });
  for (let k = 0; k < 3; k++) cbLine([[60 + k * 60, 30 - k * 10], [180 + k * 50, -110 - k * 20]], { w: 4, c: '#d8e2f0' }); ctx.restore(); } }
// the health-insurance card with a winged logo
function n5HealthCard(x, y, s, k, lt) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06 + Math.sin(lt * 2) * 0.03); ctx.scale(s * k, s * k);
  cbShape(cbP.rr(-330, -200, 660, 400, 40), '#2fb3a8', { bb: [-200, 200], shade: 10, lw: 7 }); cbShape(cbP.rr(-330, 60, 660, 80, 0), '#1f8a80', { flat: true, shade: 0, line: false });
  n5Wings(-200, -60, 0.3, lt, 0.6); cbShape(cbP.rr(-232, -110, 64, 64, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbLine([[-200, -100], [-200, -56]], { w: 14, c: '#e0403a' }); cbLine([[-222, -78], [-178, -78]], { w: 14, c: '#e0403a' });
  cbText('PLANO', 80, -80, 64, { color: '#ffffff', stroke: 0 }); cbText('DE SAÚDE', 80, 0, 64, { color: '#ffffff', stroke: 0 }); cbText('GABRIEL & RAFAEL', 0, 118, 34, { color: '#e8fff8', stroke: 0 });
  cbShape(cbP.rr(-290, 150, 120, 30, 6), '#ffd23f', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
// a bottle of hair dye
function n5Dye(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-60, -240, 120, 240, 22), '#ffffff', { bb: [-240, 0], shade: 8, lw: 5 }); cbShape(cbP.rr(-30, -300, 60, 70, 10), '#ff7fa8', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(-50, -190, 100, 120, 10), '#ffd86a', { flat: true, shade: 0, lw: 4 }); cbText('LOIRO', 0, -120, 26, { color: '#a8743f', stroke: 0 }); cbText('10', 0, -84, 30, { color: '#a8743f', stroke: 0 }); ctx.restore(); }
// a tropical island with the twin-peak hill (Fernando de Noronha) and a palm; k grows it
function n5Island(x, y, s, lt, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  cbShape(cbP.ell(0, 0, 330, 60), '#f2d89a', { bb: [-60, 60], shade: 6, lw: 6 });
  cbShape(cbP.smooth([[-200, -10], [-150, -200], [-90, -360], [-40, -240], [20, -170], [110, -200], [200, -10]]), '#5a9a4a', { bb: [-360, 0], shade: 10, lw: 6 });
  cbShape(cbP.poly([[-120, -250], [-90, -360], [-60, -260]]), '#8a7a6a', { flat: true, shade: 0, lw: 5 });
  cbPalm(240, 10, 0.55, lt); ctx.restore(); }
// a map card (sea with land shapes): kind 'gr' (Greece with a LARISSA pin) or 'ph' (the Philippine islands lighting up)
function n5Map(x, y, s, k, lt, kind = 'gr', glow = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.scale(s * k, s * k);
  cbShape(cbP.rr(-360, -300, 720, 600, 26), '#f2e6c8', { bb: [-300, 300], shade: 8, lw: 7 }); cbShape(cbP.rr(-330, -270, 660, 540, 16), '#8fd0f0', { flat: true, shade: 0, lw: 4 });
  const land = glow ? '#ffd23f' : '#9be37a';
  if (kind === 'gr') { cbShape(cbP.smooth([[-330, -270], [200, -270], [180, -150], [40, -120], [80, -20], [-40, 40], [20, 150], [-80, 230], [-160, 120], [-200, -20], [-330, -60]]), '#9be37a', { bb: [-270, 230], shade: 4, lw: 5 });
    for (const [ix, iy] of [[170, 60], [230, 150], [120, 210]]) cbShape(cbP.ell(ix, iy, 26, 16), '#9be37a', { flat: true, shade: 0, lw: 3 });
    cbText('GRÉCIA', -120, -170, 40, { color: '#3f6f4a', stroke: 0 }); }
  else { const R = RNG('ph'); for (let i = 0; i < 11; i++) { const ix = R.r(-120, 140), iy = -230 + i * 44, rx = R.r(30, 80); cbShape(cbP.ell(ix, iy, rx, 20), land, { flat: true, shade: 0, lw: 3 }); }
    if (glow) cbGlow(0, 0, 300, '#ffd23f', 0.35 * glow); }
  ctx.restore(); }
// an envelope with an address
function n5Letter(x, y, s, rot, line1, line2) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-190, -120, 380, 240, 14), '#ffffff', { bb: [-120, 120], shade: 6, lw: 6 }); cbLine([[-190, -120], [0, 10], [190, -120]], { w: 5, c: '#c8c0b0' });
  cbShape(cbP.rr(110, -100, 60, 70, 4), '#e0403a', { flat: true, shade: 0, lw: 3 }); cbText(line1, -10, 60, 38, { color: '#2b2b30', stroke: 0 }); if (line2) cbText(line2, -10, 100, 28, { color: '#5a5a64', stroke: 0 }); ctx.restore(); }
// a ham leg
function n5Ham(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.smooth([[-110, -40], [-60, -110], [60, -80], [120, 0], [60, 80], [-60, 70], [-120, 20]]), '#e07a6a', { bb: [-110, 80], shade: 10, lw: 5 }); cbShape(cbP.ell(-20, -10, 50, 36), '#f6b8a8', { flat: true, shade: 0, line: false });
  cbShape(cbP.rr(110, -14, 90, 28, 12), '#f6f0e0', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
// a big wicker basket (front), fill drawn by the caller before
function n5Basket(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 220, 26, 0.3);
  cbShape(cbP.poly([[-220, -260], [220, -260], [180, 0], [-180, 0]]), '#c8964a', { bb: [-260, 0], shade: 10, lw: 6 });
  for (let k = 0; k < 5; k++) cbLine([[-210 + k * 4, -220 + k * 50], [210 - k * 4, -220 + k * 50]], { w: 5, c: '#a8743f' }); for (let k = -3; k <= 3; k++) cbLine([[k * 60, -260], [k * 50, 0]], { w: 4, c: '#a8743f' });
  cbShape(cbP.rr(-240, -280, 480, 40, 18), '#a8743f', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
// a name badge «OLÁ … DO JÚLIO» pinned on a character (k pops it)
function n5Badge(x, y, top, txt, k, c = '#e0403a', rot = 0.06) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); const w = Math.max(220, cbTextW(txt, 40) + 50);
  cbShape(cbP.rr(-w / 2, -70, w, 140, 18), '#ffffff', { bb: [-70, 70], shade: 6, lw: 5 }); cbShape(cbP.rr(-w / 2, -70, w, 50, [18, 18, 0, 0]), c, { flat: true, shade: 0, lw: 5 });
  cbText(top, 0, -34, 26, { color: '#ffffff', stroke: 0 }); cbText(txt, 0, 46, 40, { color: '#2b2b30', stroke: 0 }); ctx.restore(); }
// a fleur-de-lis banner (France)
function n5Fleur(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, -600]], { w: 12, c: '#6a4a2a' });
  const wv = Math.sin(lt * 3) * 14; cbShape(cbP.smooth([[0, -580], [260, -570 + wv], [270, -200 + wv], [130, -150], [0, -200]]), '#1f3a8a', { bb: [-580, -150], shade: 6, lw: 5 });
  ctx.save(); ctx.translate(130, -380 + wv * 0.5); cbShape(cbP.smooth([[0, -90], [26, -40], [10, 20], [-10, 20], [-26, -40]]), '#ffd23f', { flat: true, shade: 0, lw: 3 });
  for (const sd of [-1, 1]) cbShape(cbP.smooth([[sd * 14, 0], [sd * 70, -50], [sd * 60, 10], [sd * 20, 30]]), '#ffd23f', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(-40, 20, 80, 18, 6), '#ffd23f', { flat: true, shade: 0, lw: 3 }); ctx.restore(); ctx.restore(); }
// a birthday cake with n candles
function n5Cake(x, y, s, n, lt, lit = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-170, -150, 340, 150, 20), '#ff9fb5', { bb: [-150, 0], shade: 8, lw: 6 }); cbShape(cbP.smooth([[-170, -150], [170, -150], [170, -110], [110, -90], [50, -120], [-20, -90], [-90, -120], [-170, -100]]), '#ffffff', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(-200, -10, 400, 24, 10), '#e8dcc0', { flat: true, shade: 0, lw: 5 });
  for (let k = 0; k < n; k++) { const cx = -105 + k * 70; cbShape(cbP.rr(cx - 10, -240, 20, 90, 6), ['#5bc0ff', '#ffd23f', '#9be37a', '#b89cff'][k % 4], { flat: true, shade: 0, lw: 3 }); if (lit) cbFlame(cx, -248, 0.5, 1, Math.sin(lt * 9 + k) * 0.2, k); } ctx.restore(); }
// a Greek temple front (columns, pediment)
function n5Temple(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-360, -40, 720, 40, 6), '#e8e0d0', { flat: true, shade: 0, lw: 5 });
  for (let k = 0; k < 5; k++) { const cx = -280 + k * 140; cbShape(cbP.rr(cx - 34, -500, 68, 460, 8), '#f6f0e0', { bb: [-500, -40], shade: 8, lw: 5 }); for (const d of [-14, 0, 14]) cbLine([[cx + d, -480], [cx + d, -60]], { w: 3, c: '#d8d0c0' }); }
  cbShape(cbP.rr(-380, -560, 760, 60, 6), '#e8e0d0', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[-380, -560], [0, -720], [380, -560]]), '#f6f0e0', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
// the big «nem é» red X
function n5Cross(x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); for (const a of [0.8, -0.8]) { ctx.save(); ctx.rotate(a); cbShape(cbP.rr(-r, -26, r * 2, 52, 22), '#e0403a', { flat: true, shade: 0, lw: 6 }); ctx.restore(); } ctx.restore(); }
// an Egyptian pyramid (smooth, sand-coloured, lit side and shaded side)
function n5Pyr(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.poly([[-330, 0], [0, -360], [330, 0]]), '#e8c88a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.poly([[0, -360], [330, 0], [60, 0]]), '#c8a46a', { flat: true, shade: 0, line: false });
  for (let k = 1; k < 6; k++) cbLine([[-330 + k * 55, -k * 60], [330 - k * 55, -k * 60]], { w: 3, c: '#b8945a' }); ctx.restore(); }
