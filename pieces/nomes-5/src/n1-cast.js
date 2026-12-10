// =====================================================================
//  CAST of «Nomes 1» — the s5 body (continuous arms and legs, real hands), dressed with more care:
//  layered clothes (trims, belts, capes, aprons), modern people in hoodies, jackets and sneakers.
//  Every name has its own face that comes back when the name comes back (Maria at the start and the end, Tiago).
// =====================================================================
const C1 = {
  maria: { skin: SK.light, hair: { style: 'long', color: HR.brown }, cloth: { type: 'dress', color: '#d9534f', trim: '#ffffff', apron: '#fff3dc', belt: '#7a2a2a', lace: true }, hat: 'kerchief', hatC: '#ffd23f', key: 'maria' },
  vendor: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#3f8f5a', trim: '#ffd23f', belt: '#5a3a26', apron: '#efe2c4', pouch: true }, hat: 'straw', pants: '#4a3a30', boots: '#5a3a26', key: 'vend' },
  scholar: { skin: SK.tan, hair: { style: 'short', color: HR.grey }, beard: HR.grey, glasses: true, cloth: { type: 'robe', color: '#3a4a8a', trim: '#e8c14a', belt: '#2b2b30', sash: '#7a1f2a' }, key: 'sch' },
  villager: (i) => [
    { skin: SK.light, hair: { style: 'bun', color: HR.auburn }, cloth: { type: 'dress', color: '#5a7ac8', apron: '#f2e6c8', trim: '#ffffff' }, hat: 'kerchief', hatC: '#ffffff', key: 'v0' },
    { skin: SK.dark, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#c8743a', trim: '#2b2b30', belt: '#3a2a1e', pouch: true }, pants: '#4a4a5a', boots: '#3a2a1e', key: 'v1' },
    { skin: SK.tan, hair: { style: 'curly', color: HR.black }, cloth: { type: 'dress', color: '#8a5aa8', trim: '#ffd23f', belt: '#5a3a26' }, key: 'v2' },
    { skin: SK.light, hair: { style: 'messy', color: HR.blond }, cloth: { type: 'tunic', color: '#6a8a3a', trim: '#ffffff', belt: '#5a3a26' }, hat: 'straw', pants: '#5a4a3a', boots: '#5a3a26', key: 'v3' },
    { skin: SK.brown, hair: { style: 'puffs', color: HR.black }, cloth: { type: 'dress', color: '#e0a42a', trim: '#7a3a1e', apron: '#fff3dc' }, key: 'v4' },
    { skin: SK.tan, hair: { style: 'short', color: HR.brown }, beard: HR.brown, cloth: { type: 'tunic', color: '#2f6f8f', trim: '#e8c14a', belt: '#3a2a1e', hood: '#5a6a7a' }, pants: '#3a3a48', boots: '#3a2a1e', key: 'v5' }][i % 6],
  tiagoHood: { skin: SK.tan, hair: { style: 'messy', color: HR.black }, cloth: { type: 'tunic', color: '#3a3048', trim: '#9b7bd0', belt: '#2b2b30', hood: '#2a2238', cape: '#2a2238' }, hat: 'hood', hatC: '#2a2238', pants: '#2b2b38', boots: '#2b2b30', key: 'tgh' },
  tiago: { skin: SK.tan, hair: { style: 'messy', color: HR.black }, cloth: { type: 'tunic', color: '#3a3048', trim: '#9b7bd0', belt: '#2b2b30', hood: '#2a2238', cape: '#2a2238' }, pants: '#2b2b38', boots: '#2b2b30', key: 'tgo' },
  teen: (i) => [
    { skin: SK.dark, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#9be37a', trim: '#2b2b30', belt: false }, pants: '#3b5f9e', boots: '#ffffff', key: 't0' },
    { skin: SK.light, hair: { style: 'long', color: HR.auburn }, cloth: { type: 'tunic', color: '#ff9fb5', trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 't1' },
    { skin: SK.brown, hair: { style: 'puffs', color: HR.black }, cloth: { type: 'tunic', color: '#b89cff', trim: '#ffffff', belt: false }, pants: '#3b5f9e', boots: '#ff5f3f', key: 't2' },
    { skin: SK.light, hair: { style: 'messy', color: HR.blond }, cloth: { type: 'tunic', color: '#ff9f43', trim: '#2b2b30', belt: false }, pants: '#2b2b30', boots: '#ffffff', key: 't3' }][i % 4],
  ze: { skin: SK.tan, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#5bc0ff', trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'ze' },
  carpenter: { skin: SK.tan, hair: { style: 'short', color: HR.brown }, beard: HR.brown, cloth: { type: 'tunic', color: '#b0703a', trim: '#5a3a26', belt: '#3a2a1e', apron: '#8a6a4a', pouch: true }, pants: '#5a4a3a', boots: '#3a2a1e', key: 'car' },
  mom: { skin: SK.tan, hair: { style: 'long', color: HR.black }, cloth: { type: 'dress', color: '#3a7ac8', trim: '#ffffff', belt: '#2b2b30' }, hat: 'kerchief', hatC: '#ffffff', key: 'mom' },
  priest: { skin: SK.light, hair: { style: 'short', color: HR.grey }, glasses: true, cloth: { type: 'robe', color: '#2b2b30', trim: '#ffffff', belt: '#2b2b30' }, key: 'pri' },
  joao: { skin: SK.brown, hair: { style: 'curly', color: HR.black }, cloth: { type: 'tunic', color: '#e0403a', trim: '#ffd23f', belt: '#5a3a26' }, pants: '#3a3a48', boots: '#5a3a26', key: 'joa' },
  grandma: { skin: SK.tan, hair: { style: 'bun', color: HR.grey }, glasses: true, cloth: { type: 'dress', color: '#8a5aa8', trim: '#ffffff', apron: '#f6ecd8' }, key: 'vo' },
  uncle: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#3f8f5a', trim: '#ffffff', belt: '#2b2b30' }, pants: '#3b4a6a', key: 'tio' },
  aunt: { skin: SK.light, hair: { style: 'curly', color: HR.auburn }, cloth: { type: 'dress', color: '#ffb02e', trim: '#ffffff' }, key: 'tia' },
  pietro: { skin: SK.light, hair: { style: 'short', color: HR.brown }, beard: HR.brown, cloth: { type: 'robe', color: '#7a1f4a', trim: '#e8c14a', belt: '#e8c14a', cape: '#2f4f8f' }, hat: 'cap', hatC: '#2b2b40', key: 'pie' },
  francisco: { skin: SK.light, hair: { style: 'messy', color: HR.brown }, cloth: { type: 'tunic', color: '#2f8f8a', trim: '#e8c14a', belt: '#e8c14a', cape: '#c4302a' }, pants: '#e8e0d0', boots: '#2b2b30', key: 'fra' },
  frade: { skin: SK.light, hair: { style: 'short', color: HR.brown }, beard: HR.brown, cloth: { type: 'robe', color: '#8a6a4a', trim: '#6a4a2a', belt: '#e8dcc0' }, key: 'frd' },
  king: { skin: SK.light, hair: { style: 'short', color: HR.blond }, beard: HR.blond, cloth: { type: 'robe', color: '#6a2aa8', trim: '#e8c14a', belt: '#e8c14a', cape: '#c4302a' }, hat: 'crown', key: 'kng' },
  peasant: { skin: SK.light, hair: { style: 'messy', color: HR.blond }, beard: HR.blond, cloth: { type: 'tunic', color: '#9a8a6a', trim: '#6a5a3a', belt: '#5a3a26' }, pants: '#6a5a4a', boots: '#5a3a26', key: 'kng' },
  herald: { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#e8c14a', trim: '#c4302a', belt: '#c4302a' }, hat: 'cap', hatC: '#c4302a', pants: '#c4302a', boots: '#2b2b30', key: 'her' },
  tailor: { skin: SK.tan, hair: { style: 'bun', color: HR.black }, glasses: true, cloth: { type: 'dress', color: '#3f6b8a', trim: '#ffffff', apron: '#d8c8a8' }, key: 'tlr' },
  pauloKid: { skin: SK.tan, hair: { style: 'tuft', color: HR.brown }, cloth: { type: 'tunic', color: '#5bc0ff', trim: '#ffffff', belt: '#5a3a26' }, pants: '#4a5a7a', boots: '#5a3a26', key: 'pk' },
  saulo: { skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#c4553a', trim: '#e8c14a', belt: '#5a3a26', cape: '#7a1f2a' }, pants: '#e8dcc0', boots: '#5a3a26', key: 'sau' },
  apostle: { skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#d8c8a8', trim: '#8a6a4a', belt: '#8a6a4a' }, key: 'apo' },
  tall: { skin: SK.dark, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#ffd23f', trim: '#2f4f8f', belt: false }, pants: '#2f4f8f', boots: '#ffffff', key: 'tal' },
  hunter: (i) => [{ skin: SK.light, hair: { style: 'short', color: HR.auburn }, beard: HR.auburn, cloth: { type: 'tunic', color: '#4f7a2f', trim: '#8a6a3a', belt: '#3a2a1e', hood: '#3a5a2a', pouch: true }, pants: '#5a4a3a', boots: '#3a2a1e', key: 'h0' },
    { skin: SK.brown, hair: { style: 'long', color: HR.black }, cloth: { type: 'dress', color: '#7a4a2a', trim: '#e8c14a', belt: '#3a2a1e', cape: '#3a5a2a' }, key: 'h1' },
    { skin: SK.tan, hair: { style: 'messy', color: HR.brown }, cloth: { type: 'tunic', color: '#8a3a2a', trim: '#e8c14a', belt: '#3a2a1e' }, pants: '#4a4a3a', boots: '#3a2a1e', key: 'h2' }][i % 3],
  guardEd: { skin: SK.light, hair: { style: 'short', color: HR.brown }, beard: HR.brown, cloth: { type: 'armor', color: '#a8b0bc', trim: '#e8c14a', belt: '#5a3a26', cape: '#1f3a8a' }, hat: 'helmet', pants: '#3a3a48', boots: '#3a2a1e', key: 'edg' },
  eduNow: { skin: SK.light, hair: { style: 'messy', color: HR.brown }, cloth: { type: 'tunic', color: '#3a4a5a', trim: '#ff5f3f', belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'edn' },
  mateus: { skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#2f6f5a', trim: '#e8c14a', belt: '#e8c14a', sash: '#e8c14a' }, hat: 'kerchief', hatC: '#e8c14a', key: 'mat' },
  official: { skin: SK.light, hair: { style: 'short', color: HR.grey }, cloth: { type: 'tunic', color: '#2b2b40', trim: '#ffffff', belt: '#2b2b30' }, pants: '#2b2b40', boots: '#2b2b30', glasses: true, key: 'gov' },
  roman: (i) => [{ skin: SK.tan, hair: { style: 'short', color: HR.black }, cloth: { type: 'robe', color: '#f2ead8', trim: '#c4302a', sash: '#c4302a' }, key: 'r0' },
    { skin: SK.light, hair: { style: 'curly', color: HR.brown }, cloth: { type: 'robe', color: '#e8e0d0', trim: '#2f4f8f', sash: '#2f4f8f' }, key: 'r1' },
    { skin: SK.brown, hair: { style: 'short', color: HR.grey }, beard: HR.grey, cloth: { type: 'robe', color: '#f6f0e0', trim: '#7a1f4a', sash: '#7a1f4a' }, key: 'r2' }][i % 3],
  claudio: { skin: SK.light, hair: { style: 'short', color: HR.brown }, cloth: { type: 'tunic', color: '#c8a46a', trim: '#7a3a1e', belt: '#5a3a26' }, pants: '#5a4a3a', boots: '#5a3a26', key: 'cla' },
  emperor: { skin: SK.light, hair: { style: 'short', color: HR.grey }, cloth: { type: 'robe', color: '#f6f0e0', trim: '#7a1f6a', sash: '#7a1f6a', cape: '#7a1f6a' }, key: 'emp' },
  pilgrim: (i) => [{ skin: SK.tan, hair: { style: 'short', color: HR.brown }, beard: HR.brown, cloth: { type: 'robe', color: '#7a5a3a', trim: '#e8dcc0', belt: '#3a2a1e', cape: '#5a4a3a' }, hat: 'straw', key: 'pg0' },
    { skin: SK.light, hair: { style: 'long', color: HR.blond }, cloth: { type: 'dress', color: '#5a7a9a', trim: '#e8dcc0', belt: '#3a2a1e', cape: '#4a5a6a' }, hat: 'straw', key: 'pg1' }][i % 2],
  jaco: { skin: SK.tan, hair: { style: 'curly', color: HR.black }, cloth: { type: 'robe', color: '#3a6a8a', trim: '#e8c14a', belt: '#e8c14a' }, hat: 'kerchief', hatC: '#e8dcc0', key: 'jac' },
  esau: { skin: SK.tan, hair: { style: 'messy', color: HR.auburn }, beard: HR.auburn, cloth: { type: 'tunic', color: '#a8542a', trim: '#5a3a26', belt: '#3a2a1e' }, pants: '#5a4a3a', boots: '#5a3a26', key: 'esa' },
  office: (i) => [{ skin: SK.tan, hair: { style: 'messy', color: HR.black }, cloth: { type: 'tunic', color: '#ffffff', trim: '#2f4f8f', belt: false }, pants: '#2b3a5a', boots: '#2b2b30', key: 'of0' },
    { skin: SK.light, hair: { style: 'short', color: HR.auburn }, cloth: { type: 'tunic', color: '#7fb8e8', trim: '#2b2b30', belt: false }, pants: '#3a3a48', boots: '#2b2b30', key: 'of1' }][i % 2],
};
// little things drawn on top of a character (screen space of the hand / head)
function n1Lemon(x, y, s = 1, bitten = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.ell(0, 0, 46, 34), '#ffe14a', { bb: [-34, 34], shade: 6, lw: 5 });
  cbShape(cbP.ell(-48, 0, 8, 6), '#ffd23f', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(48, 0, 8, 6), '#ffd23f', { flat: true, shade: 0, lw: 3 });
  if (bitten > 0) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; for (const [dx, dy] of [[24, -22], [36, -6], [30, 12]]) { ctx.beginPath(); ctx.arc(dx, dy, 14 * bitten, 0, TAU); ctx.fill(); } ctx.restore(); }
  ctx.restore(); }
function n1Coin(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * Math.max(0.15, Math.abs(Math.cos(rot * 3))), s); cbShape(cbP.ell(0, 0, 30, 30), '#ffcf3a', { bb: [-30, 30], shade: 5, lw: 4 }); cbShape(cbP.ell(0, 0, 18, 18), '#ffe27a', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); }
function n1CoinRain(lt, t0, n = 18, x0 = 100, x1 = 980, seed = 'cr') { if (lt < t0) return; const R = RNG(seed); for (let i = 0; i < n; i++) { const d = R.r(0, 0.8), u = lt - t0 - d; if (u < 0) continue; const y = -100 + u * 900 + 400 * u * u; if (y > 1500) continue; n1Coin(R.r(x0, x1), y, R.r(0.7, 1.1), u * R.r(2, 5) + i); } }
function n1Phone(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  cbShape(cbP.rr(-80, -150, 160, 300, 26), '#2b2b30', { flat: true, shade: 0, lw: 6 });
  cbShape(cbP.rr(-68, -132, 136, 264, 16), o.screen || '#f6f8ff', { flat: true, shade: 0, lw: 2 });
  if (o.draw) o.draw(); ctx.restore(); }
function n1Gift(x, y, s, open = 0, c = '#e0403a', rib = '#ffd23f') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbFloorShadow(0, 0, 130, 22, 0.3);
  cbShape(cbP.rr(-110, -180, 220, 180, 12), c, { bb: [-180, 0], shade: 10, lw: 6 });
  cbShape(cbP.rr(-22, -180, 44, 180, 4), rib, { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.translate(-125, -180); ctx.rotate(-open * 1.2); ctx.translate(125, 0);
  cbShape(cbP.rr(-125, -50, 250, 54, 12), cbTone(c, 0.08), { bb: [-50, 4], shade: 6, lw: 6 }); cbShape(cbP.rr(-24, -50, 48, 54, 4), rib, { flat: true, shade: 0, lw: 4 });
  for (const sd of [-1, 1]) cbShape(cbP.smooth([[0, -50], [sd * 70, -110], [sd * 90, -70], [sd * 30, -50]]), rib, { flat: true, shade: 0, lw: 5 });
  ctx.restore(); ctx.restore(); }
function n1Spark(x, y, lt, n = 6, r = 90) { for (let i = 0; i < n; i++) { const a = i / n * TAU + lt * 2; ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(lt * 9 + i); cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.7, 18 + 6 * Math.sin(lt * 7 + i)); ctx.restore(); } }
function n1Cloud(x, y, s, c = '#4a4a5a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, dy, r] of [[-70, 10, 60], [0, -20, 80], [80, 10, 62], [10, 30, 70]]) cbShape(cbP.ell(dx, dy, r, r * 0.8), c, { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
function n1Rain(lt, x0, x1, y0, y1, n = 26) { const R = RNG('rn' + x0); ctx.save(); ctx.globalAlpha = 0.7; for (let i = 0; i < n; i++) { const u = mod(lt * 2.2 + i / n, 1), x = R.r(x0, x1), y = lerp(y0, y1, u); cbLine([[x, y], [x - 6, y + 34]], { w: 4, c: '#9fd4ff' }); } ctx.restore(); }
function n1Bolt(x, y, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); cbGlow(0, 60, 220, '#fff6a0', 0.6); cbShape(cbP.poly([[-20, -120], [40, -120], [10, -20], [50, -20], [-30, 140], [-5, 20], [-45, 20]]), '#ffe14a', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
function n1Heart(x, y, s, c = '#ff5f7f') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(() => heartPath(0, 0, 40), c, { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(-14, -12, 8, 6), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); }
