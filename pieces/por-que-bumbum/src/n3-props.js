// =====================================================================
//  CAST and PROPS of «Nomes 3» — new faces for every name (none from Nomes 1/2) and the objects of the new places:
//  the desert camp, the Roman senate, the French kings, Lucânia, the paddock, the pirate ship, the temple, the
//  dragon, the Greek agora, Swift's study, Florence, the «-el» sky.
// =====================================================================
const N3 = {
  maria: { skin: SK.tan, hair: { style: 'bun', color: HR.black }, cloth: { type: 'dress', color: '#c4553a', trim: '#e8c14a', belt: '#7a3a1e' }, hat: 'kerchief', hatC: '#e8a040', key: 'mar' },
  aarao: { skin: SK.tan, hair: { style: 'short', color: HR.grey }, beard: HR.grey, cloth: { type: 'robe', color: '#5a7a9a', trim: '#e8dcc0', sash: '#e8c14a' }, hat: 'kerchief', hatC: '#e8dcc0', key: 'aar' },
  moises: { skin: SK.tan, hair: { style: 'messy', color: HR.grey }, beard: HR.grey, cloth: { type: 'robe', color: '#8a6a4a', trim: '#e8dcc0', sash: '#c4302a' }, key: 'moi' },
  hebrew: (i) => [{ skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#c8a46a', trim: '#7a5a3a', sash: '#3f7f5a' }, hat: 'kerchief', hatC: '#f2ead8', key: 'hb0' },
    { skin: SK.tan, hair: { style: 'bun', color: HR.brown }, cloth: { type: 'dress', color: '#7a8a5a', trim: '#e8dcc0', apron: '#e8dcc0' }, hat: 'kerchief', hatC: '#c4553a', key: 'hb1' }][i % 2],
  juliana: { skin: SK.light, hair: { style: 'long', color: HR.brown }, cloth: { type: 'tunic', color: '#ff9fb5', trim: '#ffffff', belt: false }, pants: '#3b5f9e', boots: '#ffffff', key: 'jul' },
  cesar: { skin: SK.light, hair: { style: 'bald', color: HR.brown }, cloth: { type: 'robe', color: '#f6f0e0', trim: '#7a1f4a', sash: '#7a1f4a' }, key: 'ces' },
  clovis: { skin: SK.light, hair: { style: 'long', color: HR.blond }, beard: HR.blond, cloth: { type: 'tunic', color: '#7a4a2a', trim: '#e8c14a', belt: '#3a2a1e', cape: '#b8323a' }, hat: 'helmet', pants: '#5a4a3a', boots: '#3a2a1e', key: 'clo' },
  luis: { skin: SK.light, hair: { style: 'curly', color: '#f2ece0' }, cloth: { type: 'robe', color: '#1f3a8a', trim: '#e8c14a', belt: '#e8c14a', cape: '#1f3a8a' }, hat: 'crown', key: 'lui' },
  king: (i) => ({ skin: [SK.light, SK.tan][i % 2], hair: { style: ['curly', 'long', 'short', 'curly'][i % 4], color: ['#f2ece0', HR.brown, HR.blond, HR.black][i % 4] }, beard: i % 3 === 1 ? HR.brown : undefined,
    cloth: { type: 'robe', color: ['#1f3a8a', '#7a1f4a', '#2f6f5a', '#5a2a8a'][i % 4], trim: '#e8c14a', belt: '#e8c14a' }, hat: 'crown', key: 'k' + i }),
  lucas: { skin: SK.tan, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#2b2b30', trim: '#ffd23f', belt: false }, hat: 'cap', hatC: '#e0403a', pants: '#3b5f9e', boots: '#ffffff', key: 'luc' },
  lucasRoca: { skin: SK.tan, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#e8dcc0', trim: '#5a3a26', belt: '#5a3a26' }, hat: 'straw', pants: '#3b5f9e', boots: '#5a3a26', key: 'luc' },
  felipe: { skin: SK.brown, hair: { style: 'curly', color: HR.black }, cloth: { type: 'tunic', color: '#3f8f5a', trim: '#ffffff', belt: '#5a3a26' }, pants: '#e8dcc0', boots: '#5a3a26', key: 'fel' },
  friend: (i) => [{ skin: SK.light, hair: { style: 'bun', color: HR.blond }, cloth: { type: 'tunic', color: '#5bc0ff', trim: '#ffffff', belt: false }, pants: '#2b2b30', boots: '#ffffff', key: 'fr0' },
    { skin: SK.dark, hair: { style: 'tuft', color: HR.black }, cloth: { type: 'tunic', color: '#ffd23f', trim: '#2b2b30', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'fr1' }][i % 2],
  patricia: { skin: SK.light, hair: { style: 'bun', color: HR.auburn }, cloth: { type: 'dress', color: '#7a1f4a', trim: '#e8c14a', belt: '#e8c14a', lace: true }, key: 'pat' },
  servant: (i) => [{ skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#e8dcc0', trim: '#a8743f', belt: '#a8743f' }, pants: '#e8dcc0', boots: '#a8743f', key: 'sv0' },
    { skin: SK.tan, hair: { style: 'bun', color: HR.black }, cloth: { type: 'dress', color: '#e8dcc0', trim: '#a8743f' }, key: 'sv1' }][i % 2],
  patricio: { skin: SK.light, hair: { style: 'messy', color: HR.auburn }, cloth: { type: 'tunic', color: '#9a8a6a', trim: '#6a5a3a', belt: '#5a3a26' }, pants: '#6a5a4a', boots: '#5a3a26', key: 'ptr' },
  pirate: (i) => [{ skin: SK.tan, hair: { style: 'messy', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#e8dcc0', trim: '#c4302a', belt: '#2b2b30' }, hat: 'kerchief', hatC: '#c4302a', pants: '#2b2b40', boots: '#2b2b30', key: 'pi0' },
    { skin: SK.light, hair: { style: 'long', color: HR.auburn }, beard: HR.auburn, cloth: { type: 'tunic', color: '#2b2b40', trim: '#e8c14a', belt: '#5a3a26' }, hat: 'bicorne', hatC: '#2b2b30', pants: '#5a4a3a', boots: '#2b2b30', key: 'pi1' }][i % 2],
  camila: { skin: SK.tan, hair: { style: 'bun', color: HR.black }, cloth: { type: 'dress', color: '#f6f0e0', trim: '#3f8fb8', belt: '#3f8fb8' }, key: 'cam' },
  priest: { skin: SK.light, hair: { style: 'bald', color: HR.grey }, beard: HR.grey, cloth: { type: 'robe', color: '#f6f0e2', trim: '#c4302a', sash: '#c4302a' }, key: 'pri' },
  jorge: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#a8743f', trim: '#5a3a26', belt: '#5a3a26' }, hat: 'straw', pants: '#5a6a8a', boots: '#5a3a26', key: 'jor' },
  jorgeK: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'armor', under: '#f2ead8', cape: '#c4302a' }, hat: 'straw', pants: '#c9cdd3', boots: '#5a3a26', key: 'jor' },
  barbara: { skin: SK.light, hair: { style: 'bun', color: HR.blond }, cloth: { type: 'dress', color: '#2f6f8f', trim: '#e0403a', belt: '#e8c14a', apron: '#e0a42a' }, hat: 'kerchief', hatC: '#e0403a', key: 'bar' },
  greek: (i) => [{ skin: SK.tan, hair: { style: 'curly', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#f6f0e0', trim: '#2f6f8f', sash: '#2f6f8f' }, key: 'gk0' },
    { skin: SK.light, hair: { style: 'curly', color: HR.grey }, beard: HR.grey, cloth: { type: 'robe', color: '#e8e0d0', trim: '#c4553a', sash: '#c4553a' }, key: 'gk1' },
    { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'robe', color: '#f2ead8', trim: '#3f8f5a', sash: '#3f8f5a' }, key: 'gk2' }][i % 3],
  swift: { skin: SK.light, hair: { style: 'curly', color: '#f2ece0' }, cloth: { type: 'robe', color: '#2b2b30', trim: '#ffffff', belt: false }, key: 'swi' },
  vanessa: { skin: SK.light, hair: { style: 'curly', color: HR.auburn }, cloth: { type: 'dress', color: '#b89cff', trim: '#ffffff', lace: true }, key: 'van' },
  beatriz: { skin: SK.light, hair: { style: 'long', color: HR.blond }, cloth: { type: 'dress', color: '#ffb02e', trim: '#ffffff', belt: '#c4302a' }, key: 'bea' },
  dante: { skin: SK.light, hair: { style: 'short', color: HR.brown }, cloth: { type: 'robe', color: '#c4302a', trim: '#7a1f2a', belt: '#7a1f2a' }, hat: 'hood', hatC: '#c4302a', key: 'dan' },
  banker: { skin: SK.light, hair: { style: 'short', color: HR.grey }, beard: HR.grey, glasses: true, cloth: { type: 'robe', color: '#2f5a3a', trim: '#e8c14a', belt: '#e8c14a', sash: '#e8c14a' }, hat: 'cap', hatC: '#1f2a1f', key: 'bnk' },
  el: (i) => [{ skin: SK.tan, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#5bc0ff', trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'ga' },
    { skin: SK.light, hair: { style: 'messy', color: HR.brown }, beard: HR.brown, cloth: { type: 'tunic', color: '#e0403a', trim: '#ffffff', belt: false }, pants: '#2b2b30', boots: '#ffffff', key: 'ra' },
    { skin: SK.dark, hair: { style: 'tuft', color: HR.black }, cloth: { type: 'tunic', color: '#9be37a', trim: '#2b2b30', belt: false }, pants: '#3b5f9e', boots: '#ffffff', key: 'da' },
    { skin: SK.brown, hair: { style: 'short', color: HR.grey }, beard: HR.grey, cloth: { type: 'tunic', color: '#ffd23f', trim: '#2b2b30', belt: false }, pants: '#5a4a3a', boots: '#2b2b30', key: 'ma' }][i % 4],
  miguel: { skin: SK.tan, hair: { style: 'curly', color: HR.brown }, cloth: { type: 'tunic', color: '#b89cff', trim: '#ffffff', belt: false }, pants: '#2b2b30', boots: '#ffffff', key: 'mig' },
};

// ---------------------------------------------------------------- props
// a desert tent (striped cloth)
function n3Tent(x, y, s, c = '#c8a46a', c2 = '#e8dcc0') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 260, 30, 0.25);
  cbShape(cbP.poly([[-260, 0], [0, -300], [260, 0]]), c, { bb: [-300, 0], shade: 10, lw: 6 });
  ctx.save(); ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(0, -300); ctx.lineTo(260, 0); ctx.closePath(); ctx.clip(); for (let k = -5; k < 6; k += 2) { ctx.fillStyle = c2; ctx.fillRect(k * 50, -300, 50, 300); } ctx.restore();
  cbShape(cbP.poly([[-50, 0], [0, -150], [50, 0]]), '#3a2414', { flat: true, shade: 0, lw: 5 }); cbLine([[0, -300], [0, -350]], { w: 8, c: '#5a3a26' }); ctx.restore(); }
// sand dunes in layers
function n3Dunes(y, lt) { for (const [dy, c, a] of [[-120, '#f2c27a', 0], [0, '#e8a85a', 1], [120, '#d89448', 2]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-900, y + dy + 900); for (let x = -900; x <= W + 900; x += 60) ctx.lineTo(x, y + dy + Math.sin(x * 0.004 + a * 2) * 50); ctx.lineTo(W + 900, y + dy + 900); ctx.closePath(); ctx.fill(); } }
// the stone tablets
function n3Tablets(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (const sd of [-1, 1]) { cbShape(cbP.rr(sd * 46 - 44, -120, 88, 140, [44, 44, 6, 6]), '#b8b8c0', { bb: [-120, 20], shade: 6, lw: 5 }); for (let r = 0; r < 4; r++) cbLine([[sd * 46 - 26, -80 + r * 24], [sd * 46 + 26, -80 + r * 24]], { w: 4, c: '#7a7a84' }); } ctx.restore(); }
// a shepherd's staff (crook)
function n3Staff(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, -520]], { w: 16, c: '#6a4a2a' }); ctx.lineWidth = 16; ctx.strokeStyle = '#6a4a2a'; ctx.beginPath(); ctx.arc(-40, -520, 40, 0, Math.PI, true); ctx.stroke(); ctx.restore(); }
// a laurel wreath (crown of leaves)
function n3Laurel(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + sd * (0.35 + i * 0.36), lx = Math.cos(a) * 92, ly = Math.sin(a) * 46 - 10;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(a + sd * 0.9); cbShape(cbP.ell(0, 0, 30, 13), i % 2 ? '#5a9a3a' : '#3f7f2c', { flat: true, shade: 0, lw: 3.5 }); ctx.restore(); }
  ctx.restore(); }
// a Roman / Greek column
function n3Column(x, y, h, s = 1, c = '#f2ead8') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-60, -h, 120, h, 4), c, { bb: [-h, 0], shade: 10, lw: 5 });
  for (const k of [-30, 0, 30]) cbLine([[k, -h + 40], [k, -30]], { w: 3, c: cbTone(c, -0.2) }); cbShape(cbP.rr(-80, -h - 30, 160, 34, 6), c, { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-76, -30, 152, 30, 4), c, { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
// a horse (brown, with mane and tail); o.walk, o.flip, o.nuzzle (head down 0..1)
function n3Horse(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); cbFloorShadow(0, 0, 230, 30, 0.3); const ph = o.walk ? lt * o.walk * TAU : 0, c = o.c || '#9a5a2a', mane = o.mane || '#3a2414';
  [-130, -70, 90, 150].forEach((lx, i) => { const a = o.walk ? Math.sin(ph + (i % 2) * Math.PI) * 0.35 : 0; ctx.save(); ctx.translate(lx, -190); ctx.rotate(a); cbShape(cbP.rr(-17, 0, 34, 190, 12), c, { bb: [0, 190], shade: 5, lw: 4 }); cbShape(cbP.rr(-19, 168, 38, 24, 6), '#2b2b30', { flat: true, shade: 0, lw: 3 }); ctx.restore(); });
  const tw = Math.sin(lt * 3) * 0.25; cbLine([[-200, -300], [-270, -240 + tw * 60], [-280, -150]], { w: 30, c: mane, curve: true });
  cbShape(cbP.smooth([[-210, -330], [0, -350], [180, -330], [210, -250], [170, -180], [-190, -180], [-230, -250]]), c, { bb: [-350, -180], shade: 10, lw: 5 });
  const nz = o.nuzzle || 0; ctx.save(); ctx.translate(190, -320 + Math.sin(ph * 2) * 4); ctx.rotate(-0.55 + nz * 0.7);
  cbShape(cbP.rr(-40, -170, 90, 200, 36), c, { bb: [-170, 30], shade: 6, lw: 5 }); cbShape(cbP.rr(-30, -190, 24, 200, 10), mane, { flat: true, shade: 0, lw: 4 });
  ctx.translate(0, -170); ctx.rotate(1.2); cbShape(cbP.rr(-40, -50, 190, 96, 44), c, { bb: [-50, 46], shade: 6, lw: 5 }); cbShape(cbP.rr(100, -36, 60, 72, 26), cbTone(c, 0.2), { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(20, -10, 10, 12), '#1b0f0b', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(-30, -62, 14, 30, -0.3), c, { flat: true, shade: 0, lw: 4 }); ctx.restore(); ctx.restore(); }
// a pirate ship (black flag with a skull), rocking
function n3Ship(x, y, s, lt) { ctx.save(); ctx.translate(x, y + Math.sin(lt * 1.8) * 10); ctx.rotate(Math.sin(lt * 1.4) * 0.025); ctx.scale(s, s);
  cbLine([[0, -120], [0, -820]], { w: 22, c: '#5a3a26' }); cbLine([[-40, -760], [-40, -760]], { w: 1 });
  cbShape(cbP.smooth([[-20, -780], [260, -740], [280, -450], [-20, -420]]), '#f2ead8', { bb: [-780, -420], shade: 8, lw: 5 });
  cbShape(cbP.rr(-150, -900, 150, 90, 4), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-75, -862, 24, 22), '#ffffff', { flat: true, shade: 0, lw: 3 }); for (const sd of [-1, 1]) cbShape(cbP.ell(-75 + sd * 9, -864, 6, 6), '#2b2b30', { flat: true, shade: 0, line: false });
  cbShape(cbP.smooth([[-460, -200], [-400, 0], [380, 0], [480, -220], [500, -260], [-500, -250]]), '#6a3a1e', { bb: [-260, 0], shade: 10, lw: 6 });
  cbLine([[-470, -150], [470, -160]], { w: 6, c: '#e8c14a' }); for (let k = 0; k < 4; k++) cbShape(cbP.ell(-270 + k * 170, -95, 26, 26), '#2b2b30', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
// a green dragon; o.fire 0..1 (flame from the mouth), o.hurt (eyes closed, recoil)
function n3Dragon(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); const c = '#3f9a5a', belly = '#e8d48a', fl = Math.sin(lt * 5) * 0.25;
  cbFloorShadow(0, 0, 300, 36, 0.3);
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(-40, -420); ctx.rotate(-0.4 * sd + fl * sd); cbShape(cbP.poly([[0, 0], [sd * 120, -280], [sd * 200, -180], [sd * 260, -230], [sd * 240, -40]]), '#2f7f4a', { bb: [-280, 0], shade: 8, lw: 5 }); ctx.restore(); }
  cbLine([[-200, -120], [-340, -60], [-420, -140], [-460, -100]], { w: 46, c, curve: true }); cbShape(cbP.poly([[-470, -140], [-520, -100], [-460, -70]]), c, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(-40, -230, 230, 190), c, { bb: [-420, -40], shade: 10, lw: 6 }); cbShape(cbP.ell(10, -200, 120, 140), belly, { flat: true, shade: 0, lw: 4 });
  for (const lx of [-160, 80]) cbShape(cbP.rr(lx - 40, -110, 80, 110, 30), c, { bb: [-110, 0], shade: 5, lw: 5 });
  const rec = o.hurt ? -0.35 : 0; ctx.save(); ctx.translate(120, -400); ctx.rotate(rec);
  cbShape(cbP.rr(-40, -160, 90, 200, 40), c, { bb: [-160, 40], shade: 6, lw: 5 });
  ctx.translate(30, -180); cbShape(cbP.rr(-60, -70, 210, 120, 50), c, { bb: [-70, 50], shade: 6, lw: 5 }); for (const hx of [-30, 20]) cbShape(cbP.poly([[hx, -64], [hx + 20, -130], [hx + 36, -60]]), '#e8d48a', { flat: true, shade: 0, lw: 4 });
  if (o.hurt) { cbLine([[10, -28], [44, -12]], { w: 6 }); cbLine([[10, -10], [44, -28]], { w: 6 }); } else { cbShape(cbP.ell(28, -20, 16, 18), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(32, -18, 8, 10), '#2b2b30', { flat: true, shade: 0, line: false }); }
  cbShape(cbP.ell(130, -10, 8, 6), '#2b2b30', { flat: true, shade: 0, line: false });
  if (o.fire > 0) { ctx.save(); ctx.translate(160, 20); for (let i = 0; i < 6; i++) { const u = mod(lt * 4 + i / 6, 1); ctx.save(); ctx.globalAlpha = (1 - u) * o.fire; ctx.translate(u * 420 * o.fire, Math.sin(u * 7 + i) * 26); ctx.scale(0.7 + u * 1.3, 0.7 + u * 1.3); ctx.rotate(Math.PI / 2); cbFlame(0, 0, 0.9, 1, 0, i); ctx.restore(); } ctx.restore(); }
  ctx.restore(); ctx.restore(); }
// a cartoon guillotine (wooden frame, the blade up 0 … down 1)
function n3Guillotine(x, y, s, drop = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-230, -40, 460, 40, 6), '#6a4a2a', { flat: true, shade: 0, lw: 5 });
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 120 - 22, -760, 44, 730, 6), '#8a5a34', { bb: [-760, -30], shade: 8, lw: 5 });
  cbShape(cbP.rr(-150, -800, 300, 50, 8), '#8a5a34', { flat: true, shade: 0, lw: 5 });
  const by = lerp(-740, -330, EZ.i3(clamp(drop))); cbShape(cbP.poly([[-98, by], [98, by], [98, by + 90], [-98, by + 150]]), '#c9cdd3', { bb: [by, by + 150], shade: 6, lw: 5 });
  cbShape(cbP.rr(-98, -220, 196, 60, 10), '#7a4a2a', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
// a wicker basket
function n3Basket(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.poly([[-110, -120], [110, -120], [80, 0], [-80, 0]]), '#c8a46a', { bb: [-120, 0], shade: 6, lw: 5 }); for (let k = 0; k < 4; k++) cbLine([[-100 + k * 6, -95 + k * 28], [100 - k * 6, -95 + k * 28]], { w: 3, c: '#8a6a3a' }); ctx.restore(); }
// the map of Italy on parchment, a pin on Lucânia (pin 0..1 drops in)
function n3Italy(x, y, s, pin = 0, lt = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-360, -470, 720, 940, 20), '#f2e2b8', { bb: [-470, 470], shade: 8, lw: 7 });
  cbShape(cbP.smooth([[-180, -380], [-40, -400], [60, -330], [40, -230], [80, -120], [160, -20], [250, 60], [300, 120], [250, 140], [200, 100], [170, 170], [210, 260], [160, 320], [120, 250], [90, 150], [10, 80], [-60, -20], [-140, -120], [-200, -220], [-260, -300]]), '#9be37a', { bb: [-400, 320], shade: 6, lw: 5 });
  cbShape(cbP.smooth([[60, 380], [180, 360], [230, 400], [150, 440], [50, 420]]), '#9be37a', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.smooth([[-300, 60], [-230, 40], [-220, 170], [-290, 200]]), '#9be37a', { flat: true, shade: 0, lw: 4 });
  cbText('ITÁLIA', -150, -150, 40, { color: '#5a3a26', stroke: 0 });
  if (pin > 0) { const py = 150 - (1 - EZ.back(clamp(pin))) * 300; ctx.save(); ctx.globalAlpha = clamp(pin * 3); cbLine([[160, py], [160, py - 70]], { w: 6, c: '#2b2b30' }); cbShape(cbP.ell(160, py - 80, 26, 26), '#e0403a', { flat: true, shade: 0, lw: 4 }); ctx.restore();
    if (pin >= 1) { cbGlow(160, 150, 120, '#ffd23f', 0.4 + 0.1 * Math.sin(lt * 8)); s4Tag('LUCÂNIA', 160, 70, 1, '#ffd23f'); } }
  ctx.restore(); }
// a speech balloon with text (k scale-in)
function n3Bubble(x, y, str, k, o = {}) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); const size = o.size || 60, w = cbTextW(str, size) + 70, h = size * 1.6;
  cbShape(cbP.multi(cbP.rr(-w / 2, -h, w, h, h / 2), cbP.poly([[(o.tail ?? -1) * w * 0.2 - 20, -10], [(o.tail ?? -1) * w * 0.2 + 20, -10], [(o.tail ?? -1) * w * 0.32, 50]])), o.c || '#ffffff', { flat: true, shade: 0, lw: 6 });
  cbText(str, 0, -h / 2 + size * 0.36, size, { color: o.color || '#2b2b30', stroke: 0 }); ctx.restore(); }
// a book (thick 0..1 grows)
function n3Book(x, y, s, thick = 0.2, rot = 0, c = '#7a1f2a') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const t = 40 + 260 * thick;
  cbShape(cbP.rr(-140, -t, 280, t, 10), '#f6ecd0', { bb: [-t, 0], shade: 6, lw: 5 }); for (let k = 1; k < 6; k++) cbLine([[-130, -t * k / 6], [130, -t * k / 6]], { w: 2, c: '#c8b890' });
  cbShape(cbP.rr(-150, -t - 18, 300, 22, 6), c, { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-150, -4, 300, 22, 6), c, { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
// a potato
function n3Potato(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.smooth([[-46, -6], [-30, -34], [14, -38], [46, -16], [40, 20], [-10, 30], [-44, 18]]), '#c89a5a', { bb: [-38, 30], shade: 6, lw: 4 }); for (const [a, b] of [[-14, -10], [16, 4], [-4, 14]]) cbShape(cbP.ell(a, b, 4, 3), '#8a6a3a', { flat: true, shade: 0, line: false }); ctx.restore(); }
// a hen (flaps 0..1)
function n3Hen(x, y, s, lt, flap = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 60, 12, 0.3);
  for (const sd of [-1, 1]) cbLine([[sd * 12, -40], [sd * 14, 0]], { w: 7, c: '#e8a020' });
  cbShape(cbP.ell(-6, -80, 66, 50), '#ffffff', { bb: [-130, -30], shade: 8, lw: 5 }); cbShape(cbP.poly([[-60, -90], [-110, -140], [-90, -80]]), '#ffffff', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.translate(-10, -80); ctx.rotate(-flap * Math.abs(Math.sin(lt * 30)) * 0.9); cbShape(cbP.ell(0, 0, 40, 26), '#f2ece0', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  cbShape(cbP.ell(44, -136, 30, 32), '#ffffff', { bb: [-168, -104], shade: 5, lw: 4 }); cbShape(cbP.smooth([[30, -166], [40, -186], [54, -168]]), '#e0302a', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.poly([[70, -140], [96, -132], [70, -124]]), '#ffd23f', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(52, -142, 5, 6), '#2b2b30', { flat: true, shade: 0, line: false }); ctx.restore(); }
// rolling hills of the Italian countryside with cypresses
function n3Hills(y, lt) { for (const [dy, c] of [[-160, '#a8c86a'], [-60, '#8ab84a'], [40, '#6fa83a']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-900, y + dy + 900); for (let x = -900; x <= W + 900; x += 50) ctx.lineTo(x, y + dy + Math.sin(x * 0.005 + dy) * 60); ctx.lineTo(W + 900, y + dy + 900); ctx.closePath(); ctx.fill(); cbLine([[-900, y + dy + 900], [-900, y + dy + 900]], { w: 1 }); }
  for (const [x, yy, h] of [[120, y - 150, 200], [180, y - 140, 160], [880, y - 190, 220], [960, y - 170, 170]]) cbShape(cbP.ell(x, yy - h / 2, 32, h / 2), '#2f5a2a', { flat: true, shade: 0, lw: 4 }); }
// a tumbleweed rolling
function n3Tumble(x, y, s, lt) { ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(lt * 5)) * 30 * s); ctx.rotate(lt * 6); ctx.scale(s, s); ctx.lineWidth = 6; ctx.strokeStyle = '#8a6a3a'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 60, 30 + i * 4, i * 0.45, 0, TAU); ctx.stroke(); } ctx.restore(); }
// the Florence skyline: the Duomo and the tower
function n3Florence(y) { for (const [x, w, h, c] of [[-200, 260, 300, '#e8c48a'], [60, 200, 380, '#d88a6a'], [760, 240, 340, '#e0a46a'], [980, 260, 280, '#c4553a']]) cbShape(cbP.rr(x, y - h, w, h, 4), c, { bb: [y - h, y], shade: 8, lw: 5 });
  cbShape(cbP.rr(330, y - 360, 360, 360, 4), '#f2ead8', { bb: [y - 360, y], shade: 8, lw: 5 }); cbShape(cbP.smooth([[350, y - 360], [380, y - 560], [510, y - 640], [640, y - 560], [670, y - 360]]), '#c4553a', { bb: [y - 640, y - 360], shade: 10, lw: 6 });
  cbShape(cbP.rr(480, y - 700, 60, 70, 6), '#f2ead8', { flat: true, shade: 0, lw: 5 }); for (let k = 0; k < 4; k++) cbLine([[390 + k * 80, y - 380], [420 + k * 60, y - 600]], { w: 3, c: '#f2ead8' });
  cbShape(cbP.rr(140, y - 620, 110, 620, 4), '#e8dcc0', { bb: [y - 620, y], shade: 8, lw: 5 }); cbShape(cbP.rr(130, y - 660, 130, 50, 4), '#c4553a', { flat: true, shade: 0, lw: 5 }); }
// a heart that cracks (k 0..1)
function n3BrokenHeart(x, y, s, k) { if (k <= 0.01) return n1Heart(x, y, s); for (const sd of [-1, 1]) { ctx.save(); ctx.translate(x + sd * 30 * k, y + 20 * k); ctx.rotate(sd * 0.25 * k); ctx.beginPath(); ctx.rect(sd < 0 ? -400 : 0, -400, 400, 800); ctx.clip(); n1Heart(0, 0, s); ctx.restore(); } }
