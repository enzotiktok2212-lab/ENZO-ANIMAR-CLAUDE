// =====================================================================
//  CAST and PROPS of «Nomes 4» — the most used male names of Brazil (José, João, Antônio, Francisco, Carlos, Paulo,
//  Pedro, Daniel, Marcelo, Raimundo, Guilherme) and the «-ardo» rule, each with a new face and a new place.
// =====================================================================
const N4 = {
  jose: { skin: SK.tan, hair: { style: 'curly', color: HR.black }, cloth: { type: 'robe', color: '#e0403a', trim: '#ffd23f', sash: '#3f8fb8' }, key: 'jos' },
  bro: (i) => [{ skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#8a6a4a', trim: '#e8dcc0', sash: '#5a3a26' }, hat: 'kerchief', hatC: '#e8dcc0', key: 'b0' },
    { skin: SK.brown, hair: { style: 'messy', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#5a7a5a', trim: '#e8dcc0', sash: '#c4553a' }, key: 'b1' },
    { skin: SK.tan, hair: { style: 'short', color: HR.brown }, beard: HR.brown, cloth: { type: 'robe', color: '#7a5a8a', trim: '#e8dcc0', sash: '#e8c14a' }, hat: 'kerchief', hatC: '#c4553a', key: 'b2' }][i % 3],
  joao: { skin: SK.brown, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#3f8fb8', trim: '#ffffff', belt: false }, pants: '#2b2b30', boots: '#ffffff', key: 'joa' },
  batista: { skin: SK.tan, hair: { style: 'messy', color: HR.brown }, beard: HR.brown, cloth: { type: 'tunic', color: '#a8743f', trim: '#6a4a2a', belt: '#5a3a26' }, pants: '#a8743f', boots: '#6a4a2a', key: 'bat' },
  antonio: { skin: SK.light, hair: { style: 'messy', color: HR.brown }, cloth: { type: 'tunic', color: '#ffd23f', trim: '#2b2b30', belt: false }, pants: '#2b3a5a', boots: '#2b2b30', key: 'ant' },
  moca: { skin: SK.brown, hair: { style: 'long', color: HR.black }, cloth: { type: 'dress', color: '#ff9fb5', trim: '#ffffff' }, key: 'moc' },
  noivo: { skin: SK.tan, hair: { style: 'short', color: HR.brown }, cloth: { type: 'tunic', color: '#2b2b40', trim: '#ffffff', belt: false }, pants: '#2b2b40', boots: '#2b2b30', key: 'noi' },
  francisco: { skin: SK.light, hair: { style: 'short', color: HR.brown }, cloth: { type: 'tunic', color: '#ffffff', trim: '#1f3a8a', belt: false }, pants: '#1f3a8a', boots: '#2b2b30', key: 'fra' },
  papa: { skin: SK.light, hair: { style: 'short', color: HR.grey }, glasses: true, cloth: { type: 'robe', color: '#ffffff', trim: '#e8c14a', sash: '#ffffff' }, key: 'pap' },
  carlos: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#e0403a', trim: '#ffffff', belt: false }, pants: '#2b3a5a', boots: '#2b2b30', key: 'car' },
  paulo: { skin: SK.light, hair: { style: 'curly', color: HR.blond }, cloth: { type: 'tunic', color: '#9be37a', trim: '#2b2b30', belt: false }, pants: '#5a4a3a', boots: '#ffffff', key: 'pau' },
  pedro: { skin: SK.tan, hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#7a8a9a', trim: '#ffffff', belt: false }, pants: '#3a3a48', boots: '#5a3a26', key: 'ped' },
  dpedro: { skin: SK.light, hair: { style: 'short', color: HR.brown }, beard: HR.brown, cloth: { type: 'tunic', color: '#1f3a6a', trim: '#e8c14a', belt: '#e8c14a', cape: '#2f7a3a' }, hat: 'bicorne', hatC: '#2b2b30', pants: '#f2ead8', boots: '#2b2b30', key: 'dpe' },
  guard: (i) => ({ skin: [SK.tan, SK.brown][i % 2], hair: { style: 'short', color: HR.black }, cloth: { type: 'tunic', color: '#1f3a6a', trim: '#e8c14a', belt: '#ffffff' }, hat: 'bicorne', hatC: '#2b2b30', pants: '#f2ead8', boots: '#2b2b30', key: 'gd' + i }),
  daniel: { skin: SK.brown, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'robe', color: '#3f6fb8', trim: '#e8c14a', sash: '#e8c14a' }, key: 'dan' },
  marcelo: { skin: SK.tan, hair: { style: 'tuft', color: HR.brown }, cloth: { type: 'tunic', color: '#ff9f43', trim: '#2b2b30', belt: false }, pants: '#3b5f9e', boots: '#ffffff', key: 'mce' },
  raimundo: { skin: SK.brown, hair: { style: 'short', color: HR.grey }, beard: HR.grey, cloth: { type: 'robe', color: '#5a3a8a', trim: '#e8c14a', sash: '#e8c14a' }, key: 'rai' },
  drummond: { skin: SK.light, hair: { style: 'short', color: HR.grey }, glasses: true, cloth: { type: 'tunic', color: '#3a3a48', trim: '#ffffff', belt: false }, pants: '#3a3a48', boots: '#2b2b30', key: 'dru' },
  guilherme: { skin: SK.light, hair: { style: 'short', color: HR.auburn }, beard: HR.auburn, cloth: { type: 'armor', under: '#c4302a', cape: '#c4302a' }, hat: 'helmet', pants: '#7a7a84', boots: '#3a2a1e', key: 'gui' },
  monk: (i) => ({ skin: [SK.light, SK.tan, SK.brown][i % 3], hair: { style: 'bald', color: HR.grey }, cloth: { type: 'robe', color: '#6a4a2a', trim: '#3a2418', sash: '#e8dcc0' }, key: 'mk' + i }),
  ricardo: { skin: SK.tan, hair: { style: 'short', color: HR.black }, beard: HR.black, cloth: { type: 'tunic', color: '#7a1f4a', trim: '#e8c14a', belt: '#e8c14a', cape: '#7a1f4a' }, hat: 'crown', pants: '#2b2b30', boots: '#2b2b30', key: 'ric' },
};

// ---------------------------------------------------------------- props
// a stone well with a wooden roof
function n4Well(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 200, 30, 0.3);
  cbShape(cbP.rr(-170, -170, 340, 170, 16), '#a89c8a', { bb: [-170, 0], shade: 10, lw: 6 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) cbLine([[-170 + c * 90 + (r % 2) * 45, -170 + r * 56], [-170 + c * 90 + (r % 2) * 45, -114 + r * 56]], { w: 4, c: '#7a6e5c' });
  cbShape(cbP.ell(0, -170, 170, 34), '#2b2418', { flat: true, shade: 0, lw: 6 });
  for (const sd of [-1, 1]) cbLine([[sd * 150, -170], [sd * 150, -420]], { w: 16, c: '#6a4a2a' });
  cbShape(cbP.poly([[-210, -400], [0, -500], [210, -400]]), '#c4553a', { bb: [-500, -400], shade: 8, lw: 6 });
  cbLine([[-150, -360], [150, -360]], { w: 10, c: '#6a4a2a' }); cbLine([[0, -360], [0, -250]], { w: 4, c: '#c8a46a' });
  cbShape(cbP.rr(-30, -260, 60, 50, 8), '#8a6a4a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
// a jar of honey with a dipper
function n4Honey(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.smooth([[-50, -100], [50, -100], [70, -40], [60, 0], [-60, 0], [-70, -40]]), '#ffb02e', { bb: [-100, 0], shade: 8, lw: 5 });
  cbShape(cbP.rr(-56, -120, 112, 26, 8), '#c4703a', { flat: true, shade: 0, lw: 4 }); cbText('MEL', 0, -30, 30, { color: '#7a3a1e', stroke: 0 });
  cbLine([[20, -110], [60, -190]], { w: 8, c: '#a8743f' }); ctx.restore(); }
// a skewer of roast locusts
function n4LocustStick(x, y, s = 1, rot = -0.5, bite = 0, lt = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbLine([[0, 0], [0, -320]], { w: 7, c: '#a8743f' });
  for (let k = 0; k < 3 - bite; k++) s4Locust(0, -120 - k * 80, 0.9, Math.PI / 2, lt); ctx.restore(); }
// the little Saint Anthony figurine (brown habit, halo, the baby in his arms); rot turns it (upside down = Math.PI)
function n4Saint(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.smooth([[-70, 0], [-60, -150], [-45, -230], [45, -230], [60, -150], [70, 0]]), '#7a4a2a', { bb: [-230, 0], shade: 8, lw: 5 });
  cbLine([[-45, -120], [45, -120]], { w: 8, c: '#e8dcc0' }); cbShape(cbP.ell(10, -170, 34, 30), '#f2c8a0', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, -280, 50, 52), '#f2c8a0', { bb: [-330, -230], shade: 6, lw: 5 }); cbShape(cbP.ell(0, -318, 40, 18), '#5a3a26', { flat: true, shade: 0, lw: 4 });
  for (const sd of [-1, 1]) cbShape(cbP.ell(sd * 17, -280, 6, 7), '#2b2b30', { flat: true, shade: 0, line: false });
  ctx.lineWidth = 8; ctx.strokeStyle = '#ffd23f'; ctx.beginPath(); ctx.ellipse(0, -345, 60, 18, 0, 0, TAU); ctx.stroke();
  cbShape(cbP.rr(-80, 0, 160, 26, 6), '#c8a46a', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
// a tall glass of water (draw the saint inside first, then this)
function n4Glass(x, y, w, h, lt) { ctx.save(); ctx.translate(x, y); ctx.globalAlpha = 0.35; cbShape(cbP.rr(-w / 2, -h * 0.82, w, h * 0.82, 12), '#7fc8f8', { flat: true, shade: 0, line: false }); ctx.globalAlpha = 1;
  ctx.lineWidth = 8; ctx.strokeStyle = '#2b2b30'; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2 + 6, 0); ctx.lineTo(w / 2 - 6, 0); ctx.lineTo(w / 2, -h); ctx.stroke();
  cbLine([[-w / 2 + 4, -h * 0.82 + Math.sin(lt * 4) * 4], [w / 2 - 4, -h * 0.82 - Math.sin(lt * 4) * 4]], { w: 5, c: '#3f8fb8' });
  cbLine([[-w / 2 + 24, -h + 30], [-w / 2 + 30, -30]], { w: 8, c: 'rgba(255,255,255,0.8)' }); ctx.restore(); }
// a baguette
function n4Baguette(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-24, -170, 48, 340, 24), '#e0a050', { bb: [-170, 170], shade: 8, lw: 5 });
  for (let k = -2; k <= 2; k++) cbLine([[-12, k * 60 - 14], [12, k * 60 + 14]], { w: 5, c: '#a8642a' }); ctx.restore(); }
// the Eiffel tower (background)
function n4Eiffel(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = '#7a6a5a';
  cbShape(cbP.poly([[-200, 0], [-60, -420], [-24, -900], [0, -1000], [24, -900], [60, -420], [200, 0], [120, 0], [0, -200], [-120, 0]]), c, { flat: true, shade: 0, lw: 6 });
  cbShape(cbP.rr(-110, -440, 220, 34, 4), c, { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-60, -720, 120, 26, 4), c, { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
// a waving flag on a short stick: kind 'AR' (Argentina) or 'FR' (France)
function n4Flag(x, y, s, lt, kind = 'AR') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, -320]], { w: 10, c: '#5a3a26' });
  const wv = (u) => Math.sin(lt * 6 + u * 4) * 12 * u; const fw = 260, fh = 170;
  const strip = (k, n, c, vert) => { ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const u = i / 10; const yy = vert ? -320 + u * fh : -320 + k * fh / n; ctx.lineTo(vert ? fw * k / n : u * fw, (vert ? yy : yy) + wv(vert ? k / n : u)); }
    for (let i = 10; i >= 0; i--) { const u = i / 10; const yy = vert ? -320 + u * fh : -320 + (k + 1) * fh / n; ctx.lineTo(vert ? fw * (k + 1) / n : u * fw, yy + wv(vert ? (k + 1) / n : u)); } ctx.closePath(); ctx.fill(); };
  if (kind === 'AR') { strip(0, 3, '#74acdf'); strip(1, 3, '#ffffff'); strip(2, 3, '#74acdf'); cbShape(cbP.ell(fw / 2, -320 + fh / 2 + wv(0.5), 22, 22), '#f6b40e', { flat: true, shade: 0, lw: 3 }); }
  else { strip(0, 3, '#1f3a8a', true); strip(1, 3, '#ffffff', true); strip(2, 3, '#e0403a', true); }
  ctx.lineWidth = 5; ctx.strokeStyle = '#2b2b30'; ctx.strokeRect(0, -320, fw, fh); ctx.restore(); }
// a judge's gavel and its block
function n4Gavel(x, y, s, ang = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); cbLine([[0, 0], [0, -200]], { w: 16, c: '#8a5a2a' });
  cbShape(cbP.rr(-70, -250, 140, 70, 18), '#6a3a1e', { bb: [-250, -180], shade: 8, lw: 5 }); ctx.restore(); }
// a lion sitting (o.napkin: a bib, o.mouth: 'o' | 'flat', o.flip)
function n4Lion(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); cbFloorShadow(0, 0, 170, 26, 0.3);
  cbShape(cbP.smooth([[-140, 0], [-150, -150], [-80, -260], [60, -250], [120, -150], [130, 0]]), '#e0a04a', { bb: [-260, 0], shade: 10, lw: 5 });
  const tw = Math.sin(lt * 3) * 0.3; cbLine([[-140, -40], [-230, -90 + tw * 40], [-250, -170]], { w: 14, c: '#e0a04a', curve: true }); cbShape(cbP.ell(-250, -180, 22, 26), '#8a4a1e', { flat: true, shade: 0, lw: 3 });
  for (const lx of [-70, 50]) cbShape(cbP.rr(lx - 30, -60, 60, 70, 24), '#e8b05a', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.translate(30, -300 + Math.sin(lt * 2.4) * 4);
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; cbShape(cbP.ell(Math.cos(a) * 105, Math.sin(a) * 100, 58, 50), i % 2 ? '#a8501e' : '#c8642a', { flat: true, shade: 0, lw: 4 }); }
  cbShape(cbP.ell(0, 0, 100, 92), '#f0b85a', { bb: [-92, 92], shade: 6, lw: 5 });
  for (const sd of [-1, 1]) { cbShape(cbP.ell(sd * 36, -18, 11, o.sad ? 6 : 13), '#2b2b30', { flat: true, shade: 0, line: false }); if (o.sad) cbLine([[sd * 54, -42], [sd * 20, -34]], { w: 5 }); }
  cbShape(cbP.poly([[-18, 14], [18, 14], [0, 32]]), '#5a2a1e', { flat: true, shade: 0, lw: 3 });
  if (o.mouth === 'o') cbShape(cbP.ell(0, 58, 26, 22), '#5a1a1a', { flat: true, shade: 0, lw: 4 }); else cbLine([[-26, 52], [0, 46], [26, 52]], { w: 5, curve: true });
  if (o.napkin) { cbShape(cbP.poly([[-70, 78], [70, 78], [0, 190]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); for (let k = 0; k < 3; k++) cbLine([[-40 + k * 40, 90], [-40 + k * 40, 120]], { w: 3, c: '#e0403a' }); }
  ctx.restore(); ctx.restore(); }
// a brown bear standing (o.lift 0..1 raises a barbell over his head)
function n4Bear(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 160, 26, 0.3); const c = '#8a5a3a';
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 60 - 40, -200, 80, 200, 34), c, { bb: [-200, 0], shade: 6, lw: 5 });
  cbShape(cbP.smooth([[-140, -180], [-150, -420], [-90, -560], [90, -560], [150, -420], [140, -180]]), c, { bb: [-560, -180], shade: 10, lw: 5 });
  cbShape(cbP.ell(0, -340, 80, 110), '#c8946a', { flat: true, shade: 0, line: false });
  const lift = o.lift ?? 0, ay = lerp(-420, -720, lift);
  for (const sd of [-1, 1]) cbLine([[sd * 120, -480], [sd * 160, ay + 60], [sd * 170, ay]], { w: 56, c, curve: true });
  if (o.bar !== false) { cbLine([[-260, ay], [260, ay]], { w: 14, c: '#5a5a64' }); for (const sd of [-1, 1]) { cbShape(cbP.rr(sd * 230 - 24, ay - 80, 48, 160, 12), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(sd * 280 - 20, ay - 60, 40, 120, 10), '#2b2b30', { flat: true, shade: 0, lw: 4 }); } }
  ctx.save(); ctx.translate(0, -640 + Math.sin(lt * 3) * 3); for (const sd of [-1, 1]) { cbShape(cbP.ell(sd * 70, -70, 34, 34), c, { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(sd * 70, -70, 16, 16), '#c8946a', { flat: true, shade: 0, line: false }); }
  cbShape(cbP.ell(0, 0, 105, 95), c, { bb: [-95, 95], shade: 6, lw: 5 }); cbShape(cbP.ell(0, 30, 50, 40), '#c8946a', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, 12, 18, 13), '#2b2b30', { flat: true, shade: 0, line: false }); for (const sd of [-1, 1]) cbShape(cbP.ell(sd * 38, -22, 10, o.strain ? 3 : 11), '#2b2b30', { flat: true, shade: 0, line: false });
  if (o.strain) cbLine([[-24, 52], [24, 52]], { w: 6 }); else cbLine([[-20, 48], [0, 58], [20, 48]], { w: 5, curve: true }); ctx.restore(); ctx.restore(); }
// a coffin (lid: 0 shut … 1 sprung open, o.small)
function n4Coffin(x, y, s, lid = 0, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbFloorShadow(0, 0, 260, 30, 0.3);
  cbShape(cbP.poly([[-260, 0], [-280, -60], [-200, -130], [240, -110], [270, -50], [250, 0]]), '#6a3a1e', { bb: [-130, 0], shade: 10, lw: 6 });
  ctx.save(); ctx.translate(-240, -125); ctx.rotate(-lid * 0.5); cbShape(cbP.poly([[0, 0], [470, 18], [500, -10], [10, -40]]), '#8a4a26', { flat: true, shade: 0, lw: 6 });
  cbLine([[200, -6], [260, -4]], { w: 8, c: '#e8c14a' }); cbLine([[230, -30], [230, 20]], { w: 8, c: '#e8c14a' }); ctx.restore(); ctx.restore(); }
// a big knight's helmet (closed, with a visor slit and a plume)
function n4Helm(x, y, r, lt, c = '#c9cdd3') { ctx.save(); ctx.translate(x, y);
  cbShape(cbP.rr(-r * 1.15, -r * 1.25, r * 2.3, r * 2.4, [r, r, r * 0.4, r * 0.4]), c, { bb: [-r * 1.25, r * 1.15], shade: 12, lw: 6 });
  cbShape(cbP.rr(-r * 0.85, -r * 0.2, r * 1.7, r * 0.2, 6), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbLine([[0, -r * 1.2], [0, r * 1.1]], { w: 6, c: cbTone(c, -0.25) });
  for (let k = 0; k < 4; k++) cbShape(cbP.ell(-r * 0.4 + k * 0.27 * r, r * 0.4, 7, 7), '#2b2b30', { flat: true, shade: 0, line: false });
  ctx.save(); ctx.translate(0, -r * 1.25); ctx.rotate(Math.sin(lt * 4) * 0.15); cbShape(cbP.smooth([[0, 0], [-r * 0.3, -r * 0.6], [r * 0.4, -r * 1.1], [r * 0.9, -r * 0.6], [r * 0.3, -r * 0.1]]), '#e0403a', { flat: true, shade: 0, lw: 5 }); ctx.restore(); ctx.restore(); }
// a red planet (Mars)
function n4Mars(x, y, r, lt) { cbGlow(x, y, r * 1.6, '#ff7a4a', 0.4); cbShape(cbP.ell(x, y, r, r), '#d8603a', { bb: [y - r, y + r], shade: 14, lw: 6 });
  const R = RNG('mars'); for (let i = 0; i < 7; i++) { const a = R.r(0, TAU), d = R.r(0, r * 0.7); cbShape(cbP.ell(x + Math.cos(a + lt * 0.1) * d, y + Math.sin(a) * d, R.r(12, 34), R.r(10, 24)), '#b8442a', { flat: true, shade: 0, line: false }); } }
// a name tag with a part of the name highlighted: tagHi(x, y, 'BERN', 'ARDO', k, glow)
function n4TagHi(x, y, a, b, k, glow, size = 44) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const wa = cbTextW(a, size), wb = cbTextW(b, size), w = wa + wb + 44;
  cbShape(cbP.rr(-w / 2, -40, w, 80, 16), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText(a, -w / 2 + 22 + wa / 2, 16, size, { color: '#2b2b30', stroke: 0 });
  if (glow) cbGlow(-w / 2 + 22 + wa + wb / 2, 0, 80, '#ffd23f', 0.6 * glow); cbText(b, -w / 2 + 22 + wa + wb / 2, 16, size, { color: glow ? '#e0a000' : '#2b2b30', stroke: 0 }); ctx.restore(); }
// a paper price tag on a string: VENDIDO
function n4SoldTag(x, y, s, k, txt = 'VENDIDO', rot = 0.12) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(TT * 4 + x) * 0.05); ctx.scale(s * k, s * k);
  cbLine([[0, -60], [0, -10]], { w: 4, c: '#8a6a4a' }); cbShape(cbP.poly([[-90, -10], [90, -10], [110, 30], [90, 70], [-90, 70], [-110, 30]]), '#ffe07a', { flat: true, shade: 0, lw: 5 });
  cbText(txt, 0, 44, 34, { color: '#c4302a', stroke: 0 }); ctx.restore(); }
