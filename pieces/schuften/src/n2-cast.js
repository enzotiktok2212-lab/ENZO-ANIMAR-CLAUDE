// =====================================================================
//  CAST of «Nomes 2» — the s5 body (continuous arms, real hands), dressed with care. A new face for every name;
//  Jéssica (hook) is a Venetian girl in a dark cape, her father a rich merchant in a velvet robe.
// =====================================================================
const C2 = {
  jess: { skin: SK.light, hair: { style: 'long', color: HR.black }, cloth: { type: 'dress', color: '#7a1f4a', trim: '#e8c14a', belt: '#2b2b30', cape: '#2a2238', lace: true }, key: 'jes' },
  jessHood: { skin: SK.light, hair: { style: 'long', color: HR.black }, cloth: { type: 'dress', color: '#7a1f4a', trim: '#e8c14a', belt: '#2b2b30', cape: '#2a2238', hood: '#2a2238' }, hat: 'hood', hatC: '#2a2238', key: 'jes' },
  lorenzo: { skin: SK.tan, hair: { style: 'curly', color: HR.brown }, cloth: { type: 'tunic', color: '#2f6f8f', trim: '#e8c14a', belt: '#5a3a26', cape: '#7a1f2a' }, hat: 'cap', hatC: '#7a1f2a', pants: '#e8dcc0', boots: '#3a2a1e', key: 'lor' },
  merchant: { skin: SK.light, hair: { style: 'short', color: HR.grey }, beard: HR.grey, glasses: true, cloth: { type: 'robe', color: '#3a2a5a', trim: '#e8c14a', belt: '#e8c14a', sash: '#c4302a' }, hat: 'cap', hatC: '#2b2b40', key: 'mer' },
  trader: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#e0a42a', trim: '#c4302a', belt: '#5a3a26', pouch: true }, hat: 'straw', pants: '#5a4a3a', boots: '#3a2a1e', key: 'trd' },
  maria: { skin: SK.tan, hair: { style: 'bun', color: HR.brown }, cloth: { type: 'tunic', color: '#e0403a', trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'mar' },
  barista: { skin: SK.dark, hair: { style: 'puffs', color: HR.black }, cloth: { type: 'tunic', color: '#3a2a1e', trim: '#ffd23f', belt: false, apron: '#6a4a2a', apronBib: true }, pants: '#2b2b30', boots: '#2b2b30', key: 'bar' },
  nurse: { skin: SK.tan, hair: { style: 'bun', color: HR.black }, cloth: { type: 'tunic', color: '#7fd0c8', trim: '#ffffff', belt: false }, pants: '#7fd0c8', boots: '#ffffff', key: 'nur' },
  dadJose: { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#ffd23f', trim: '#2f4f8f', belt: false }, pants: '#2f4f8f', boots: '#ffffff', key: 'dj' },
  ana: { skin: SK.light, hair: { style: 'long', color: HR.auburn }, cloth: { type: 'tunic', color: '#9be37a', trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#ff9fb5', key: 'ana' },
  ana2: { skin: SK.brown, hair: { style: 'curly', color: HR.black }, cloth: { type: 'tunic', color: '#ff9fb5', trim: '#ffffff', belt: false }, pants: '#3b5f9e', boots: '#ffffff', key: 'an2' },
  ana3: { skin: SK.tan, hair: { style: 'bun', color: HR.blond }, cloth: { type: 'tunic', color: '#b89cff', trim: '#ffffff', belt: false }, pants: '#2b2b30', boots: '#ffffff', key: 'an3' },
  cashier: { skin: SK.tan, hair: { style: 'short', color: HR.brown }, cloth: { type: 'tunic', color: '#e0403a', trim: '#ffffff', belt: false }, hat: 'cap', hatC: '#e0403a', pants: '#2b2b30', boots: '#2b2b30', key: 'cas' },
  clerk: { skin: SK.light, hair: { style: 'short', color: HR.grey }, glasses: true, cloth: { type: 'tunic', color: '#3a4a6a', trim: '#ffffff', belt: '#2b2b30' }, pants: '#2b2b40', boots: '#2b2b30', key: 'clk' },
  joao: { skin: SK.dark, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#ff9f43', trim: '#2b2b30', belt: false }, pants: '#3b5f9e', boots: '#ffffff', key: 'joa' },
  judge: { skin: SK.light, hair: { style: 'short', color: HR.grey }, glasses: true, cloth: { type: 'robe', color: '#2b2b30', trim: '#ffffff', belt: '#2b2b30' }, key: 'jdg' },
  granny: { skin: SK.tan, hair: { style: 'bun', color: HR.grey }, glasses: true, cloth: { type: 'dress', color: '#8a5aa8', trim: '#ffffff', apron: '#f6ecd8' }, key: 'gra' },
  uncle: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#3f8f5a', trim: '#ffffff', belt: '#2b2b30' }, pants: '#3b4a6a', boots: '#2b2b30', key: 'unc' },
  aunt: { skin: SK.light, hair: { style: 'curly', color: HR.auburn }, cloth: { type: 'dress', color: '#ffb02e', trim: '#ffffff' }, key: 'aun' },
  antonio: { skin: SK.tan, hair: { style: 'messy', color: HR.brown }, cloth: { type: 'tunic', color: '#5bc0ff', trim: '#2b2b30', belt: false }, pants: '#2b3a5a', boots: '#2b2b30', key: 'ant' },
  roman: (i) => [{ skin: SK.tan, hair: { style: 'short', color: HR.black }, cloth: { type: 'robe', color: '#f2ead8', trim: '#c4302a', sash: '#c4302a' }, key: 'r0' },
    { skin: SK.light, hair: { style: 'curly', color: HR.grey }, beard: HR.grey, cloth: { type: 'robe', color: '#e8e0d0', trim: '#2f4f8f', sash: '#2f4f8f' }, key: 'r1' },
    { skin: SK.brown, hair: { style: 'short', color: HR.grey }, beard: HR.grey, glasses: true, cloth: { type: 'robe', color: '#f6f0e0', trim: '#7a1f4a', sash: '#7a1f4a' }, key: 'r2' }][i % 3],
  marcoAnt: { skin: SK.tan, hair: { style: 'curly', color: HR.black }, cloth: { type: 'armor', color: '#c9cdd3', under: '#c4302a', cape: '#c4302a' }, pants: '#c4302a', boots: '#5a3a26', key: 'mka' },
  hercules: { skin: '#d8d4cc', hair: { style: 'curly', color: '#bcb6aa' }, beard: '#bcb6aa', cloth: { type: 'tunic', color: '#d0cabe', trim: '#bcb6aa', belt: '#bcb6aa' }, pants: '#d0cabe', boots: '#bcb6aa', key: 'her' },
  simao: { skin: SK.tan, hair: { style: 'messy', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#c8a46a', trim: '#7a5a3a', belt: '#5a3a26' }, pants: '#7a6a5a', boots: '#5a3a26', key: 'sim' },
  guard: (i) => [{ skin: SK.light, hair: { style: 'short', color: HR.brown }, cloth: { type: 'armor', under: '#7a1f2a' }, hat: 'helmet', pants: '#3a3a48', boots: '#3a2a1e', key: 'g0' },
    { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'armor', under: '#2f4f8f' }, hat: 'helmet', pants: '#3a3a48', boots: '#3a2a1e', key: 'g1' }][i % 2],
  maid: { skin: SK.brown, hair: { style: 'long', color: HR.black }, cloth: { type: 'dress', color: '#5a7a9a', trim: '#e8dcc0', apron: '#f2e6c8' }, hat: 'kerchief', hatC: '#e8dcc0', key: 'mai' },
  marcos: { skin: SK.light, hair: { style: 'short', color: HR.brown }, glasses: true, cloth: { type: 'tunic', color: '#ffffff', trim: '#2f4f8f', belt: false }, pants: '#3a3a48', boots: '#2b2b30', key: 'mrc' },
  mars: { skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'armor', under: '#b8323a', cape: '#b8323a' }, hat: 'helmet', pants: '#7a1f2a', boots: '#3a2a1e', key: 'mrs' },
  office: (i) => [{ skin: SK.tan, hair: { style: 'curly', color: HR.black }, cloth: { type: 'tunic', color: '#ffd23f', trim: '#2b2b30', belt: false }, pants: '#2b3a5a', boots: '#2b2b30', key: 'of0' },
    { skin: SK.dark, hair: { style: 'puffs', color: HR.black }, cloth: { type: 'tunic', color: '#7fb8e8', trim: '#2b2b30', belt: false }, pants: '#3a3a48', boots: '#2b2b30', key: 'of1' }][i % 2],
  andre: { skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: SK.tan, sleeve: SK.tan, trim: '#e0403a', belt: false }, pants: '#2b2b30', boots: '#ffffff', key: 'and' },
  andreT: { skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#e0403a', sleeve: SK.tan, trim: '#ffffff', belt: false }, pants: '#2b2b30', boots: '#ffffff', key: 'and' },
  anderson: { skin: SK.tan, hair: { style: 'tuft', color: HR.black }, cloth: { type: 'tunic', color: '#e0403a', sleeve: SK.tan, trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'ads' },
  andersonBig: { skin: SK.tan, hair: { style: 'messy', color: HR.black }, cloth: { type: 'tunic', color: '#5bc0ff', sleeve: SK.tan, trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#ff5f3f', key: 'adb' },
  rodrigo: { skin: SK.light, hair: { style: 'long', color: HR.auburn }, beard: HR.auburn, cloth: { type: 'armor', under: '#2f4f8f', cape: '#6a2aa8' }, hat: 'crown', pants: '#3a3a48', boots: '#3a2a1e', key: 'rod' },
  goth: (i) => [{ skin: SK.light, hair: { style: 'messy', color: HR.blond }, beard: HR.blond, cloth: { type: 'tunic', color: '#7a4a2a', trim: '#e8c14a', belt: '#3a2a1e', cape: '#3a5a2a' }, hat: 'helmet', pants: '#5a4a3a', boots: '#3a2a1e', key: 'gt0' },
    { skin: SK.tan, hair: { style: 'long', color: HR.brown }, beard: HR.brown, cloth: { type: 'tunic', color: '#3a5a7a', trim: '#e8c14a', belt: '#3a2a1e', cape: '#7a1f2a' }, hat: 'helmet', pants: '#4a4a3a', boots: '#3a2a1e', key: 'gt1' }][i % 2],
  moor: (i) => [{ skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#f2ead8', trim: '#2f8f5a', sash: '#2f8f5a' }, hat: 'kerchief', hatC: '#ffffff', key: 'mo0' },
    { skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#2f6f5a', trim: '#e8c14a', sash: '#e8c14a' }, hat: 'kerchief', hatC: '#e8c14a', key: 'mo1' }][i % 2],
  ricardo: { skin: SK.light, hair: { style: 'curly', color: HR.blond }, beard: HR.blond, cloth: { type: 'robe', color: '#c4302a', trim: '#e8c14a', belt: '#e8c14a', cape: '#1f3a8a' }, hat: 'crown', key: 'ric' },
  peasant: (i) => [{ skin: SK.light, hair: { style: 'messy', color: HR.blond }, beard: HR.blond, cloth: { type: 'tunic', color: '#9a8a6a', trim: '#6a5a3a', belt: '#5a3a26' }, pants: '#6a5a4a', boots: '#5a3a26', key: 'p0' },
    { skin: SK.tan, hair: { style: 'bun', color: HR.brown }, cloth: { type: 'dress', color: '#7a8a5a', trim: '#e8dcc0', apron: '#e8dcc0' }, hat: 'kerchief', hatC: '#e8dcc0', key: 'p1' },
    { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#8a5a3a', trim: '#e8c14a', belt: '#3a2a1e' }, hat: 'straw', pants: '#5a4a3a', boots: '#3a2a1e', key: 'p2' },
    { skin: SK.light, hair: { style: 'long', color: HR.auburn }, cloth: { type: 'dress', color: '#5a6a8a', trim: '#e8dcc0' }, key: 'p3' }][i % 4],
  viewer: (i) => [{ skin: SK.tan, hair: { style: 'messy', color: HR.black }, cloth: { type: 'tunic', color: '#ffd23f', trim: '#2b2b30', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'vw0' },
    { skin: SK.light, hair: { style: 'long', color: HR.auburn }, cloth: { type: 'tunic', color: '#5bc0ff', trim: '#ffffff', belt: false }, pants: '#2b2b30', boots: '#ffffff', key: 'vw1' },
    { skin: SK.dark, hair: { style: 'puffs', color: HR.black }, cloth: { type: 'tunic', color: '#ff9fb5', trim: '#ffffff', belt: false }, pants: '#3b5f9e', boots: '#ffffff', key: 'vw2' }][i % 3],
};
Object.assign(C2, { crowd: (i) => C1.villager(i), teen: (i) => C1.teen(i) });

// ---------------------------------------------------------------- props
// a little monkey (sits on a shoulder or a crate, tail curling, hands up)
function n2Monkey(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.translate(0, o.jump || 0);
  const fur = '#8a5a34', face = '#e8c49a', tw = Math.sin(lt * 4) * 0.3;
  cbLine([[30, 10], [90, 0 + tw * 30], [110, -50], [90, -80], [70, -60]], { w: 12, c: fur, curve: true });
  cbShape(cbP.ell(0, 0, 52, 58), fur, { bb: [-58, 58], shade: 6, lw: 5 });
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 30 - 12, 30, 24, 50, 12), fur, { flat: true, shade: 0, lw: 4 });
  const arm = o.arms === 'up' ? -1 : 0.4;
  for (const sd of [-1, 1]) cbLine([[sd * 40, -20], [sd * 70, -20 + arm * 60]], { w: 18, c: fur });
  for (const sd of [-1, 1]) cbShape(cbP.ell(sd * 46, -96, 20, 20), face, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, -90, 50, 46), fur, { bb: [-136, -44], shade: 6, lw: 5 });
  cbShape(cbP.smooth([[-34, -100], [0, -118], [34, -100], [36, -70], [0, -56], [-36, -70]]), face, { flat: true, shade: 0, lw: 4 });
  for (const sd of [-1, 1]) cbShape(cbP.ell(sd * 15, -96, 7, 9), '#2b2b30', { flat: true, shade: 0, line: false });
  if (o.grin) cbShape(cbP.smooth([[-18, -76], [18, -76], [0, -62]]), '#7a1f2a', { flat: true, shade: 0, lw: 3 }); else cbLine([[-10, -72], [10, -72]], { w: 3.5 });
  ctx.restore(); }
// a gold ring with a turquoise stone
function n2Ring(x, y, s = 1, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow) cbGlow(0, -10, 90, '#9ff0ff', 0.5 * glow);
  ctx.lineWidth = 16; ctx.strokeStyle = '#2b2b30'; ctx.beginPath(); ctx.ellipse(0, 0, 34, 26, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#ffcf3a'; ctx.stroke();
  cbShape(cbP.ell(0, -30, 18, 16), '#3fd0c8', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-5, -35, 6, 4), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); }
// a treasure chest (lid opens 0..1), gold heaped inside
function n2Chest(x, y, s, open = 0, lt = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 170, 26, 0.3);
  cbShape(cbP.rr(-150, -150, 300, 150, 14), '#8a4a22', { bb: [-150, 0], shade: 10, lw: 6 }); for (const xx of [-110, 110]) cbShape(cbP.rr(xx - 14, -150, 28, 150, 4), '#d9a43a', { flat: true, shade: 0, lw: 4 });
  if (open > 0) { const R = RNG('ch'); for (let i = 0; i < 9; i++) n1Coin(R.r(-120, 120), -150 - R.r(0, 40) * open, 0.9, i + lt * 0.5); if (open > 0.6) n1Spark(0, -200, lt, 5, 120); }
  ctx.save(); ctx.translate(-150, -150); ctx.rotate(-open * 1.9); cbShape(cbP.rr(0, -70, 300, 74, [40, 40, 6, 6]), '#9a5428', { bb: [-70, 4], shade: 8, lw: 6 }); for (const xx of [40, 260]) cbShape(cbP.rr(xx - 14, -70, 28, 74, 4), '#d9a43a', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  cbShape(cbP.rr(-24, -120, 48, 56, 8), '#e8c14a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
// a Venetian gondola on the canal
function n2Gondola(x, y, s, lt) { ctx.save(); ctx.translate(x, y + Math.sin(lt * 2) * 6); ctx.scale(s, s); ctx.rotate(Math.sin(lt * 1.6) * 0.02);
  cbShape(cbP.smooth([[-330, -70], [-200, 0], [200, 0], [330, -90], [350, -140], [300, -60], [-260, -40], [-340, -110]]), '#1f1f2a', { bb: [-140, 0], shade: 8, lw: 6 });
  cbShape(cbP.poly([[340, -150], [370, -170], [360, -130]]), '#d0d0d8', { flat: true, shade: 0, lw: 4 }); cbLine([[-200, -44], [200, -44]], { w: 6, c: '#e8c14a' }); ctx.restore(); }
// canal water with moving glints
function n2Water(y, lt, c1 = '#2a5a7a', c2 = '#173a54') { const g = ctx.createLinearGradient(0, y, 0, y + 900); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-1200, y, 3480, 1600);
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 26; i++) { const yy = y + 30 + (i % 7) * 70, xx = mod(i * 173 + lt * 40 * (i % 2 ? 1 : -1), 1800) - 360; cbLine([[xx, yy], [xx + 90, yy]], { w: 5, c: '#9fd4ff' }); } ctx.restore(); }
// a rooster that crows on t0 (head up, beak open, notes)
function n2Rooster(x, y, s, lt, t0 = 99) { const cr = lt > t0 && lt < t0 + 1.2; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbFloorShadow(0, 0, 70, 14, 0.3); for (const sd of [-1, 1]) cbLine([[sd * 14, -60], [sd * 16, 0]], { w: 8, c: '#e8a020' });
  cbShape(cbP.smooth([[-90, -140], [-150, -230], [-120, -150], [-170, -200], [-100, -110]]), '#2a5a3a', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.ell(-10, -110, 80, 60), '#c4553a', { bb: [-170, -50], shade: 8, lw: 5 });
  ctx.save(); ctx.translate(50, -170); ctx.rotate(cr ? -0.5 : 0);
  cbShape(cbP.ell(0, 0, 40, 44), '#e8a040', { bb: [-44, 44], shade: 5, lw: 5 }); cbShape(cbP.smooth([[-20, -40], [-10, -70], [5, -46], [18, -72], [26, -38]]), '#e0302a', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.poly(cr ? [[34, -6], [80, -22], [40, 4], [78, 22], [34, 12]] : [[34, -4], [72, 4], [34, 12]]), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(26, 22, 10, 16), '#e0302a', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.ell(12, -8, 6, 7), '#2b2b30', { flat: true, shade: 0, line: false }); ctx.restore();
  if (cr) for (let i = 0; i < 3; i++) { const u = mod(lt * 1.4 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('♪', 150 + u * 120, -260 - u * 120 + i * 20, 60, { color: '#ffffff' }); ctx.restore(); }
  ctx.restore(); }
// a stone that turns into a wobbling jelly (k = 0 stone … 1 jelly)
function n2Stone(x, y, s, k, lt) { ctx.save(); ctx.translate(x, y); const wob = k * Math.sin(lt * 18) * 0.12; ctx.scale(s * (1 + wob), s * (1 - wob)); cbFloorShadow(0, 0, 160, 26, 0.3);
  const c = cbMix('#9a9aa4', '#ff5f7f', k); ctx.save(); if (k > 0.3) ctx.globalAlpha = 1 - 0.25 * k;
  cbShape(cbP.smooth([[-150, 0], [-160, -90], [-90, -190], [30, -210], [140, -140], [160, -40], [150, 0]]), c, { bb: [-210, 0], shade: 12, lw: 6 }); ctx.restore();
  if (k < 0.5) for (const [a, b] of [[[-80, -120], [-40, -80]], [[40, -160], [70, -110]]]) cbLine([a, b], { w: 4, c: '#6a6a74' });
  else { cbShape(cbP.ell(-60, -140, 30, 16, -0.4), '#ffffff', { flat: true, shade: 0, line: false }); }
  ctx.restore(); }
// a dumbbell
function n2Dumbbell(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbLine([[-70, 0], [70, 0]], { w: 12, c: '#8a8a98' }); for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 70 - 20, -40, 40, 80, 8), '#2b2b30', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
// a coffee cup with steam
function n2Cup(x, y, s = 1, lt = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.smooth([[-34, -40], [34, -40], [26, 10], [-26, 10]]), '#ffffff', { bb: [-40, 10], shade: 4, lw: 4.5 }); cbShape(cbP.ell(0, -40, 34, 9), '#4a2a14', { flat: true, shade: 0, lw: 3 });
  ctx.lineWidth = 7; ctx.strokeStyle = '#2b2b30'; ctx.beginPath(); ctx.arc(40, -18, 16, -1.2, 1.2); ctx.stroke(); s5Smoke(0, -60, lt, 3, 0.35, '#ffffff', 0.5); ctx.restore(); }
// a cart of silver coins (fills 0..1)
function n2Cart(x, y, s, fill, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 200, 26, 0.3);
  for (const sd of [-1, 1]) { cbShape(cbP.ell(sd * 120, -50, 52, 52), '#6a4a2a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(sd * 120, -50, 16, 16), '#3a2a1e', { flat: true, shade: 0, lw: 3 }); }
  if (fill > 0) { const R = RNG('cart'); const n = Math.round(22 * fill); for (let i = 0; i < n; i++) { const cx = R.r(-150, 150), cy = -190 - R.r(0, 90 * fill); ctx.save(); ctx.translate(cx, cy); cbShape(cbP.ell(0, 0, 24, 24), '#d8dce4', { bb: [-24, 24], shade: 4, lw: 3.5 }); ctx.restore(); } }
  cbShape(cbP.poly([[-190, -230], [190, -230], [160, -80], [-160, -80]]), '#9a6a3a', { bb: [-230, -80], shade: 8, lw: 6 }); for (let k = 0; k < 3; k++) cbLine([[-180 + k * 4, -190 + k * 40], [180 - k * 4, -190 + k * 40]], { w: 3, c: '#6a4a2a' });
  ctx.restore(); }
// a crown on its own (rolling, falling)
function n2Crown(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.poly([[-60, 30], [-70, -30], [-35, 0], [0, -45], [35, 0], [70, -30], [60, 30]]), '#ffcf3a', { bb: [-45, 30], shade: 6, lw: 5 }); for (const xx of [-35, 0, 35]) cbShape(cbP.ell(xx, 12, 9, 9), '#e0403a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
// a comment icon / speech balloon with dots (for the final question)
function n2Comment(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.smooth([[-120, -90], [120, -90], [140, 40], [40, 60], [-10, 120], [0, 60], [-130, 40]]), '#ffffff', { bb: [-90, 60], shade: 6, lw: 7 });
  for (let i = 0; i < 3; i++) cbShape(cbP.ell(-60 + i * 60, -10 + Math.sin(lt * 8 + i) * 8, 18, 18), '#2b2b30', { flat: true, shade: 0, line: false }); ctx.restore(); }
function n1Crate(x, y, w, h, c = '#b07a44', fruit) { cbShape(cbP.rr(x - w / 2, y - h, w, h, 6), c, { bb: [y - h, y], shade: 6, lw: 4.5 }); for (let k = 1; k < 3; k++) cbLine([[x - w / 2 + 8, y - h * k / 3], [x + w / 2 - 8, y - h * k / 3]], { w: 3, c: cbTone(c, -0.3) });
  if (fruit) { const R = RNG('fr' + x); for (let i = 0; i < 9; i++) { const fx = x + R.r(-w / 2 + 26, w / 2 - 26), fy = y - h - R.r(0, 34); cbShape(cbP.ell(fx, fy, 24, 21), fruit, { bb: [fy - 21, fy + 21], shade: 4, lw: 3.5 }); } } }
