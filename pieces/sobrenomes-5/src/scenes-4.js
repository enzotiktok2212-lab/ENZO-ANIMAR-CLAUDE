// =====================================================================
//  SCENES — «Sobrenomes 4» (remake of the @mud.and.crowns format: Young → Thomas → Perez → Taylor → Wright → Ward,
//  then five more names in the same spirit and the final question). One scene per phrase (timeline.js), each with
//  a clear action cued on the words, a new place, and the carved sign + «= meaning» band.
// =====================================================================
const BADGE4 = { junior: 1, doisJoao: 1, maisNovo: 1, espelho: 2, batismo: 2, ruaJesus: 2, soeiro: 3, porqueiro: 3, barbaro: 3,
  chapelaria: 4, cabecas: 4, bone: 4, estrada: 5, rodas: 5, dirige: 5, muralha: 6, celular: 6, araujo: 7, barbosa: 8,
  batista: 9, marques: 10, campos: 11, serra: 11 };
Object.assign(BADGE, BADGE4);
const ground = (y = G) => y;
// a pointer tag in WORLD space: a label box with a little triangle pointing down at (x, y) — never leaves the frame
function s4Tag(str, x, y, k, c = '#ffd23f') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const w = cbTextW(str, 46) + 56;
  cbShape(cbP.poly([[-24, -64], [24, -64], [0, -10]]), c, { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-w / 2, -150, w, 90, 22), c, { flat: true, shade: 0, lw: 6 }); cbText(str, 0, -90, 46, { color: CB.line, stroke: 0 }); ctx.restore(); }
// ---------------------------------------------------------------- sets
function setKitchen4(lt) {   // a colonial kitchen: blue azulejo wall, wood stove with a pot, a window with a lemon tree
  s4Wall('#f6ead2', '#efd9b0');
  ctx.save(); ctx.globalAlpha = 0.9; for (let r = 0; r < 4; r++) for (let c = -4; c < 14; c++) { const x = c * 110, y = 980 + r * 110; cbShape(cbP.rr(x, y, 106, 106, 4), '#f8f6ff', { flat: true, shade: 0, lw: 2.5 }); ctx.lineWidth = 5; ctx.strokeStyle = '#2f6fb3'; ctx.beginPath(); ctx.arc(x + 53, y + 53, 30, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 53, y + 10); ctx.lineTo(x + 53, y + 96); ctx.moveTo(x + 10, y + 53); ctx.lineTo(x + 96, y + 53); ctx.stroke(); } ctx.restore();
  cbShape(cbP.rr(-900, 960, W + 1800, 26, 0), '#a8643a', { flat: true, shade: 0, lw: 5 });
  // window
  cbShape(cbP.rr(620, 330, 340, 420, [170, 170, 6, 6]), '#8fd0ff', { flat: true, shade: 0, lw: 7 }); cbShape(cbP.ell(790, 560, 140, 110), '#5f9a3a', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 6; i++) cbShape(cbP.ell(720 + (i * 47) % 150, 510 + (i * 31) % 110, 16, 16), '#ffd23f', { flat: true, shade: 0, lw: 3 });
  cbLine([[790, 330], [790, 750]], { w: 7 }); cbLine([[620, 560], [960, 560]], { w: 7 }); cbShape(cbP.rr(600, 740, 380, 30, 8), '#a8643a', { flat: true, shade: 0, lw: 5 });
  // stove
  cbShape(cbP.rr(-200, 860, 440, 540, 10), '#c8b8a0', { bb: [860, 1400], shade: 12, lw: 6 }); cbShape(cbP.rr(-60, 1150, 160, 120, [60, 60, 0, 0]), '#3a2a20', { flat: true, shade: 0, lw: 5 }); cbFlame(20, 1260, 0.7, 1, Math.sin(lt * 6) * 0.2);
  cbShape(cbP.smooth([[-40, 790], [120, 790], [100, 860], [-20, 860]]), '#5d5f66', { bb: [790, 860], shade: 6, lw: 5 }); for (let i = 0; i < 3; i++) { const u = mod(lt * 0.7 + i / 3, 1); ctx.save(); ctx.globalAlpha = 0.5 * (1 - u); cbShape(cbP.ell(40 + Math.sin(u * 5 + i) * 30, 760 - u * 300, 30 + u * 30, 20 + u * 20), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); }
  // hanging pans
  for (const [px, r] of [[330, 60], [440, 46]]) { cbLine([[px, 700], [px, 760]], { w: 5 }); cbShape(cbP.ell(px, 800, r, r), '#c87a3a', { flat: true, shade: 0, lw: 5 }); }
  s4Floor(G - 20, '#c8743a', '#9a5428', { tiles: '#5a2a10' });
}
function setAlley(lt) {   // a narrow alley with coloured facades and laundry lines (varal)
  svSky('warm');
  const cols = ['#ff9f6a', '#ffd86a', '#7fd0c0', '#ff8fa0', '#b8a8ff'];
  for (let i = 0; i < 5; i++) { const x = -260 + i * 330; cbShape(cbP.rr(x, 120 + (i % 2) * 80, 330, 1400, 4), cols[i], { bb: [120, 1400], shade: 12, lw: 6 }); for (let r = 0; r < 3; r++) { cbShape(cbP.rr(x + 90, 300 + (i % 2) * 80 + r * 280, 150, 180, [75, 75, 4, 4]), '#4a6a8a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(x + 70, 470 + (i % 2) * 80 + r * 280, 190, 22, 6), '#ffffff', { flat: true, shade: 0, lw: 4 }); } }
  for (const [y, k] of [[420, 0], [700, 1]]) { ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = '#3a3030'; ctx.beginPath(); ctx.moveTo(-300, y); ctx.quadraticCurveTo(540, y + 90, 1400, y); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 7; i++) { const x = -100 + i * 190, yy = y + 90 * (1 - Math.pow((x - 540) / 900, 2)) * 0.55 + 6, sw = Math.sin(lt * 3 + i + k) * 0.08; ctx.save(); ctx.translate(x, yy); ctx.rotate(sw); cbShape(i % 2 ? cbP.poly([[-50, 0], [50, 0], [64, 40], [40, 40], [40, 130], [-40, 130], [-40, 40], [-64, 40]]) : cbP.rr(-50, 0, 100, 140, 6), ['#ffffff', '#5bc0ff', '#ffd23f', '#e0403a', '#9be37a', '#ff9fb5', '#ffffff'][(i + k * 3) % 7], { flat: true, shade: 0, lw: 4 }); ctx.restore(); } }
  s4Floor(G - 10, '#d8c8b0', '#b8a488'); ctx.save(); ctx.globalAlpha = 0.3; for (let r = 0; r < 6; r++) for (let c = -6; c < 14; c++) cbShape(cbP.rr(c * 120 + (r % 2) * 60, G + r * 70, 110, 60, 12), '#a89478', { flat: true, shade: 0, lw: 2 }); ctx.restore();
}
function setBaptistery(lt) {   // a round chapel: stained glass, candles on a stand, the stone font in the middle
  s4Wall('#3a3a6a', '#7a6aa8'); cbGlow(540, 500, 700, '#ffe8b0', 0.35);
  for (const x of [-60, 540, 1140]) s4StainedGlass(x, 900, 300, 640, lt);
  for (const x of [180, 900]) { cbShape(cbP.rr(x - 40, 300, 80, 1100, 6), '#c8bca8', { bb: [300, 1400], shade: 10, lw: 5 }); }
  s4Floor(G - 40, '#c8b89a', '#8a7a62', { tiles: '#5a4a38' });
  for (let i = 0; i < 5; i++) s3Candle(80 + i * 36, G - 60 - (i % 2) * 20, 0.7, lt, i);
}
function setPigsty(lt) {   // the pigsty at sunset: orange sky, a barn, a wooden fence, mud
  svSky('dusk'); cbGlow(300, 760, 500, '#ffb06a', 0.5); cbShape(cbP.ell(300, 860, 120, 120), '#ffd88a', { flat: true, shade: 0, line: false });
  svHills(1020, { c1: '#c88a5a', c2: '#a8704a' });
  cbShape(cbP.rr(620, 640, 520, 520, 6), '#b8323a', { bb: [640, 1160], shade: 12, lw: 6 }); cbShape(cbP.poly([[580, 660], [880, 440], [1180, 660]]), '#5a3a2a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(760, 880, 220, 280, 4), '#7a2028', { flat: true, shade: 0, lw: 5 }); cbLine([[760, 880], [980, 1160]], { w: 6, c: '#f2e6c8' }); cbLine([[980, 880], [760, 1160]], { w: 6, c: '#f2e6c8' });
  s4Floor(1160, '#a8743f', '#7a4a26');
  cbShape(cbP.ell(540, G + 60, 520, 90), '#6a3a1e', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.globalAlpha = 0.4; for (let i = 0; i < 5; i++) cbShape(cbP.ell(300 + i * 120, G + 50 + (i % 2) * 20, 40, 10), '#9a6a3a', { flat: true, shade: 0, line: false }); ctx.restore();
  for (let i = -1; i < 9; i++) cbShape(cbP.rr(i * 150 - 20, 1080, 40, 260, 8), '#8a5a36', { bb: [1080, 1340], shade: 6, lw: 4.5 }); for (const y of [1130, 1240]) cbShape(cbP.rr(-300, y, W + 600, 30, 8), '#a8743f', { flat: true, shade: 0, lw: 4.5 });
}
function setLibrary(lt) {   // a scholar's library: shelves, a ladder, a big window with dust in the light
  s4Wall('#5a3a2a', '#3a2418');
  for (const x of [130, 950]) s4Shelf(x, 1250, 360, 5, (x0, y0, w, k) => { const R = RNG('bk' + x + k); let bx = x0 + 10; while (bx < x0 + w - 40) { const h = R.r(110, 160); s4Book(bx, y0, h, ['#c4302a', '#2f6fb3', '#3f8f5a', '#e0a42a', '#6a3aa8'][Math.floor(R.r(0, 5))]); bx += 38; } });
  cbShape(cbP.rr(380, 280, 320, 520, [160, 160, 6, 6]), '#ffe8b0', { flat: true, shade: 0, lw: 7 }); cbRays(540, 300, 600, 1200, 0.3, 0.18);
  ctx.save(); ctx.globalAlpha = 0.6; const R = RNG('dust'); for (let i = 0; i < 20; i++) cbSparkle(R.r(380, 760) + Math.sin(lt + i) * 20, R.r(400, 1200) - mod(lt * 30 + i * 50, 300), 6); ctx.restore();
  s4Floor(G - 20, '#8a5a36', '#5a3a26', { boards: true }); cbShape(cbP.ell(540, G + 80, 420, 70), '#a8323a', { flat: true, shade: 0, lw: 5 });
}
function setSnowCamp(lt) {   // the barbarian dream: snowy mountains, a camp fire, a horned banner
  s4Wall('#6a8ac8', '#d8e6f6'); for (const [x, h, c] of [[100, 700, '#8aa0c8'], [700, 820, '#7a90b8'], [1100, 600, '#8aa0c8']]) { cbShape(cbP.poly([[x - 500, 1200], [x, 1200 - h], [x + 500, 1200]]), c, { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[x - 130, 1200 - h + 180], [x, 1200 - h], [x + 130, 1200 - h + 180], [x + 60, 1200 - h + 150], [x, 1200 - h + 200], [x - 60, 1200 - h + 150]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); }
  s4Floor(1200, '#f6faff', '#d0e0f0'); cbSnow(lt, 40, 'bb');
}
function setHatShop(lt) {   // the hat shop: a wall of caps on shelves, a counter, a mirror, bunting
  s4Wall('#2f5a4a', '#1f3a30'); ctx.save(); ctx.globalAlpha = 0.15; for (let i = -10; i < 20; i++) cbShape(cbP.rr(i * 80, -700, 36, 2600, 0), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore();
  s4Shelf(540, 1000, 1300, 4, (x0, y0, w, k) => { for (let i = 0; i < 9; i++) s4Cap(x0 + 90 + i * 140, y0, 0.62, ['#c4302a', '#2f6fb3', '#e0a42a', '#6a3aa8', '#3f8f5a', '#ff9fb5', '#2b2b30', '#5bc0ff', '#e8c14a'][(i + k * 2) % 9], 0); });
  cbBunting(540, 140, 1300, 'party');
  s4Floor(G - 40, '#a8743f', '#7a4a26', { boards: true });
}
function setShopWindow(lt) {   // from inside the shop: the big window onto the street; a sign «BARRETES»
  s4Wall('#2f5a4a', '#1f3a30');
  ctx.save(); ctx.beginPath(); ctx.rect(60, 380, 960, 820); ctx.clip(); svSky('day'); svHouse(200, 1120, 300, 600, { c: '#ffd8a0' }); svHouse(620, 1120, 360, 680, { c: '#bfe3ff' }); cbShape(cbP.rr(0, 1120, W, 200, 0), '#d8c8b0', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  cbShape(cbP.rr(40, 360, 1000, 860, 10), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 26, line: '#5a3a26' }); ctx.save(); ctx.lineWidth = 22; ctx.strokeStyle = '#7a4a2a'; ctx.strokeRect(50, 370, 980, 840); ctx.beginPath(); ctx.moveTo(540, 370); ctx.lineTo(540, 1210); ctx.stroke(); ctx.restore();
  cbShape(cbP.rr(40, 1180, 1000, 300, 8), '#7a4a2a', { bb: [1180, 1480], shade: 10, lw: 6 });
  ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(120, 380); ctx.lineTo(300, 380); ctx.lineTo(120, 700); ctx.fill(); ctx.restore();
}
function setBedroomDay(lt) { s4Wall('#bfe8ff', '#a8d8f6'); for (let i = 0; i < 8; i++) cbStar(80 + i * 140, 200 + (i % 3) * 90, 20, '#ffffff');
  cbShape(cbP.rr(640, 300, 340, 420, 10), '#ffffff', { flat: true, shade: 0, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.rect(650, 310, 320, 400); ctx.clip(); svSky('day'); ctx.restore(); cbLine([[810, 300], [810, 720]], { w: 6 });
  cbShape(cbP.rr(80, 380, 300, 380, 8), '#ff5f3f', { flat: true, shade: 0, lw: 6 }); cbText('GOL!', 230, 600, 80, { color: '#ffffff', stroke: 0 });
  s4Floor(G - 30, '#e8c890', '#c8a870', { boards: true }); cbShape(cbP.ell(540, G + 60, 400, 70), '#5bc0ff', { flat: true, shade: 0, lw: 5 }); }
function setCaneRoad(lt) {   // a red-earth road through the sugar-cane fields, hills, a far sugar mill
  svSky('warm'); svHills(980, { c1: '#8fcf6a', c2: '#6faa4a' });
  for (let i = 0; i < 26; i++) { const x = -300 + i * 70; cbLine([[x, 1180], [x + Math.sin(lt * 2 + i) * 10, 820 + (i % 3) * 30]], { w: 12, c: i % 2 ? '#7fbf4a' : '#5f9a3a' }); cbShape(cbP.ell(x + 20, 840 + (i % 3) * 30, 50, 14, -0.5), '#8fd05a', { flat: true, shade: 0, lw: 3 }); }
  const g = ctx.createLinearGradient(0, 1150, 0, H); g.addColorStop(0, '#c8643a'); g.addColorStop(1, '#a8482a'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-900, 1180); ctx.lineTo(W + 900, 1180); ctx.lineTo(W + 900, H + 900); ctx.lineTo(-900, H + 900); ctx.fill(); cbLine([[-900, 1180], [W + 900, 1180]], { w: 5 });
  ctx.save(); ctx.globalAlpha = 0.35; for (const y of [G - 40, G + 60]) cbLine([[-900, y], [W + 900, y]], { w: 14, c: '#7a2a1a' }); ctx.restore();
}
function setBarn(lt) {   // the wheelwright's barn: plank walls, wheels hanging, a workbench, sawdust
  s4Wall('#a8743f', '#7a4a26'); for (let i = -8; i < 20; i++) cbLine([[i * 100, -700], [i * 100, 1400]], { w: 4, c: 'rgba(60,30,10,0.35)' });
  for (const [x, y, r] of [[160, 520, 150], [880, 470, 130], [520, 360, 100]]) { cbLine([[x, y - r - 60], [x, y - r]], { w: 5 }); s4Wheel(x, y, r, Math.sin(lt + x) * 0.05); }
  cbShape(cbP.rr(620, 1020, 520, 60, 8), '#c8945a', { flat: true, shade: 0, lw: 5 }); for (const x of [660, 1080]) cbShape(cbP.rr(x - 20, 1080, 40, 320, 6), '#8a5a36', { flat: true, shade: 0, lw: 4 });
  s4Floor(G - 30, '#d8b070', '#a87a40'); ctx.save(); ctx.globalAlpha = 0.5; const R = RNG('saw'); for (let i = 0; i < 40; i++) cbShape(cbP.ell(R.r(-200, 1300), R.r(G, G + 300), 10, 4), '#f2d8a0', { flat: true, shade: 0, line: false }); ctx.restore();
}
function setWallNight(lt) {   // the castle wall walk at night: crenellations, moon, torches, a portcullis
  svSky('night'); cbGlow(860, 260, 300, '#fff6d0', 0.4); cbShape(cbP.ell(860, 260, 80, 80), '#fff6d0', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(890, 240, 70, 70), '#141a3a', { flat: true, shade: 0, line: false });
  cbShape(cbP.rr(-900, 700, W + 1800, 1400, 0), '#5a5a6a', { flat: true, shade: 0, lw: 6 }); for (let i = -6; i < 14; i++) cbShape(cbP.rr(i * 150, 600, 100, 110, 4), '#5a5a6a', { flat: true, shade: 0, lw: 6 });
  ctx.save(); ctx.globalAlpha = 0.35; for (let r = 0; r < 9; r++) for (let c = -6; c < 14; c++) cbShape(cbP.rr(c * 140 + (r % 2) * 70, 740 + r * 80, 130, 70, 10), '#4a4a58', { flat: true, shade: 0, lw: 3 }); ctx.restore();
  cbShape(cbP.rr(720, 860, 280, 540, [140, 140, 0, 0]), '#1e1e28', { flat: true, shade: 0, lw: 6 }); for (let i = 0; i < 5; i++) cbLine([[740 + i * 60, 880], [740 + i * 60, 1400]], { w: 8, c: '#5d5f66' }); for (let k = 0; k < 5; k++) cbLine([[730, 950 + k * 100], [990, 950 + k * 100]], { w: 8, c: '#5d5f66' });
  ctx.save(); ctx.translate(140, 900); s3Torch(0, 0, lt, 1); ctx.restore();
  s4Floor(G - 20, '#6a6a78', '#3a3a48');
}
function setBedNight(lt) {   // a modern bedroom at 3 a.m.: dark blue, the window with the moon, a digital clock
  s4Wall('#1a1f3a', '#232a50'); cbShape(cbP.rr(620, 280, 360, 400, 10), '#0e1430', { flat: true, shade: 0, lw: 7 }); cbShape(cbP.ell(860, 380, 46, 46), '#fff6d0', { flat: true, shade: 0, lw: 3 }); cbLine([[800, 280], [800, 680]], { w: 6 });
  ctx.save(); ctx.translate(230, 640); cbShape(cbP.rr(-120, -60, 240, 120, 18), '#2b2b30', { flat: true, shade: 0, lw: 5 }); cbText('03:00', 0, 24, 66, { color: '#ff3f3f', stroke: 0 }); ctx.restore();
  s4Floor(G - 20, '#2a2a44', '#1a1a30');
}
function setRiverHill(lt) { svSky('day'); svHills(900, { c1: '#9cd07a', c2: '#7fb064' }); const g = ctx.createLinearGradient(0, 1100, 0, H); g.addColorStop(0, '#7fd0e8'); g.addColorStop(1, '#3fa0c8'); ctx.fillStyle = g; ctx.fillRect(-900, 1240, W + 1800, H + 900);
  ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 8; i++) cbLine([[-200 + i * 200 + mod(lt * 50, 200), 1300 + (i % 3) * 60], [-100 + i * 200 + mod(lt * 50, 200), 1300 + (i % 3) * 60]], { w: 6, c: '#ffffff' }); ctx.restore();
  cbShape(cbP.smooth([[-900, 1250], [200, 1180], [900, 1260], [1900, 1220], [1900, 1260], [-900, 1290]]), '#6faa4a', { flat: true, shade: 0, lw: 5 }); }
function setStudio(lt) {   // a 1900s photo studio: a painted backdrop of a garden, a big box camera, a fern on a stand
  s4Wall('#4a2f2a', '#2a1a18'); cbShape(cbP.rr(40, 240, 1000, 1000, 8), '#bfe0c8', { flat: true, shade: 0, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.rect(40, 240, 1000, 1000); ctx.clip(); svHills(900, { c1: '#9cc77a', c2: '#7fb064' }); svTree(200, 1100, 0.9, 'st'); svTree(880, 1120, 0.8, 'st2'); ctx.restore();
  cbShape(cbP.rr(20, 1220, 1040, 40, 8), '#7a4a2a', { flat: true, shade: 0, lw: 5 }); s4Floor(G - 30, '#8a5a3a', '#5a3a26', { boards: true }); cbShape(cbP.ell(540, G + 70, 450, 80), '#b8323a', { flat: true, shade: 0, lw: 5 });
}
function setWorkshop4(lt) {   // Marcos's carpentry: planks, saws on the wall, shavings
  s4Wall('#e8c890', '#c8a060'); for (let i = -8; i < 20; i++) cbLine([[i * 90, -700], [i * 90, 1400]], { w: 4, c: 'rgba(90,50,20,0.25)' });
  for (const [x, y] of [[220, 520], [400, 480]]) { ctx.save(); ctx.translate(x, y); cbShape(cbP.poly([[-30, -120], [30, -120], [40, 160], [-40, 160]]), '#c9cdd3', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-40, -190, 80, 80, 20), '#8a5a36', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
  cbShape(cbP.rr(600, 1000, 560, 60, 8), '#a8743f', { flat: true, shade: 0, lw: 5 }); s4Floor(G - 30, '#d8b070', '#a87a40');
}
function setThroneRoom(lt) { s4Wall('#7a1a2a', '#4a0e18'); for (const x of [120, 960]) cbShape(cbP.rr(x - 60, 200, 120, 1200, 8), '#d4a82a', { bb: [200, 1400], shade: 12, lw: 6 }); cbShape(cbP.rr(380, -200, 320, 900, [0, 0, 160, 160]), '#c4302a', { flat: true, shade: 0, lw: 6 }); s3Throne(540, G - 40, 1.0); s4Floor(G - 30, '#e8d8b0', '#a8986a', { tiles: '#7a6a4a' }); cbShape(cbP.rr(380, G - 30, 320, 800, 0), '#c4302a', { flat: true, shade: 0, lw: 5 }); }
function setCornField(lt) { svSky('warm'); svHills(980, { c1: '#b8d87a', c2: '#98c060' }); s4Floor(1200, '#a8743f', '#7a5a2a'); for (let i = 0; i < 9; i++) s4Corn(-100 + i * 160, 1260, 0.9, lt, i); }
function setMountainTown(lt) { s4Wall('#9ab8d8', '#e8f0f6'); for (const [x, h, c] of [[0, 760, '#5f8a6a'], [600, 900, '#4f7a5a'], [1100, 700, '#5f8a6a']]) cbShape(cbP.smooth([[x - 600, 1150], [x - 200, 1150 - h * 0.7], [x, 1150 - h], [x + 200, 1150 - h * 0.7], [x + 600, 1150]]), c, { flat: true, shade: 0, lw: 5 });
  for (let i = 0; i < 12; i++) { const x = -200 + i * 130, y = 900 + (i % 3) * 60; cbShape(cbP.poly([[x - 30, y + 140], [x, y], [x + 30, y + 140]]), '#2f5a3a', { flat: true, shade: 0, lw: 3 }); }
  s4Chalet(150, 1250, 0.8, '#c4302a', 1); s4Chalet(920, 1260, 0.9, '#2f6fb3', 1); s4Floor(1250, '#c8bca8', '#a89a80');
  ctx.save(); for (let i = 0; i < 6; i++) { const u = mod(lt * 0.06 + i / 6, 1); ctx.globalAlpha = 0.45 * Math.sin(u * Math.PI); cbShape(cbP.ell(-300 + u * 1800, 800 + (i % 3) * 140, 380, 70), '#ffffff', { flat: true, shade: 0, line: false }); } ctx.restore(); }
function setStage(lt) {   // the final theatre stage: red curtains, footlights, a spotlight
  s4Wall('#2a1030', '#140818'); for (const sd of [-1, 1]) { const x0 = sd < 0 ? -300 : 860; const g = ctx.createLinearGradient(x0, 0, x0 + 520, 0); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, i % 2 ? '#c41e3a' : '#7a1020'); ctx.fillStyle = g; ctx.fillRect(x0, -700, 520, 2400); }
  cbShape(cbP.rr(-300, -700, W + 600, 820, 0), '#a8182e', { flat: true, shade: 0, lw: 6 }); for (let i = 0; i < 12; i++) cbShape(cbP.ell(-200 + i * 130, 120, 70, 40), '#e8b84a', { flat: true, shade: 0, lw: 4 });
  cbSpot(540, 1100, 0.6); s4Floor(G - 20, '#8a5a36', '#5a3a26', { boards: true }); for (let i = 0; i < 9; i++) cbGlow(60 + i * 120, G + 120, 90, '#ffd27a', 0.5);
}
// ---------------------------------------------------------------- 1 JÚNIOR (hook): «Se o seu sobrenome é Júnior…»: in the kitchen, the young João waves to us
scene('junior', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  setKitchen4(lt); const sh = tSh4(p), tJ = cue(p, 'Júnior');
  const g = hum(540, G, 0.98, P_(C4.jr, { focus: 'jr', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], jump: -Math.abs(Math.sin(lt * 7)) * 14 }));
  if (lt >= tJ) sparkRing(g.head[0], g.head[1], 160, 8, 18);
  sign('JÚNIOR', null, lt, tJ - 0.15);
});
// «tinha dois Joões na mesma casa.»: poof — the father João appears beside him; the mother shouts «JOÃO!» → «OI?» «OI?»
scene('doisJoao', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  setKitchen4(lt); const tD = cue(p, 'dois'), tJ = cue(p, 'Joões'), tC = cue(p, 'casa'), pk = popK(lt, tD - 0.05);
  const g1 = hum(330, G, 0.96, P_(C4.jr, { focus: 'jr', eyes: lt > tC ? 'wide' : 'happy', mouth: lt > tC ? 'o' : 'smile', arms: lt > tC ? ['point', 'hip'] : ['hip', 'hip'], look: lt > tC ? -1 : 0 }));
  if (pk > 0) { ctx.save(); ctx.translate(760, G); ctx.scale(pk, pk); hum(0, 0, 0.98, P_(C4.pai, { focus: 'pai', eyes: lt > tC ? 'wide' : 'happy', mouth: lt > tC ? 'o' : 'grin', arms: lt > tC ? ['hip', 'point'] : ['hip', 'wave'], flip: true })); ctx.restore(); }
  s4Poof(760, G - 400, lt, tD - 0.05, 260);
  // the mother at the door shouts
  if (lt > tJ - 0.1) { const k = popK(lt, tJ - 0.1); ctx.save(); ctx.translate(980, G + 40); ctx.scale(0.6 * k, 0.6 * k); const gm = hum(0, 0, 1, P_(C4.mae, { eyes: 'closed', mouth: 'shout', arms: ['up', 'hip'], flip: true })); ctx.restore(); say('JOÃO!', lt, tJ - 0.1, { x: 760, y: 470, tx: 980, ty: G - 420, size: 70 }); }
  if (lt > tC - 0.1) { say('OI?', lt, tC - 0.1, { x: 220, y: 600, tx: g1.head[0], ty: g1.head[1] - 80, size: 58 }); say('OI?', lt, tC + 0.05, { x: 720, y: 640, tx: 760, ty: G - 760, size: 58 }); }
  focusAt(540, G - 620, 330, 'dois');
  sign('JÚNIOR', null, lt, -1);
});
// «E você era o mais novo.»: the arrow «JOÃO JÚNIOR» on the son; the father ruffles his hair; band «= O MAIS NOVO»
scene('maisNovo', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  setKitchen4(lt); const tN = cue(p, 'novo'), ruffle = Math.sin(lt * 18) * 0.2;
  const g = hum(420, G, 0.88, P_(C4.jr, { focus: 'jr', eyes: 'closed', mouth: 'grin', blush: true, arms: ['hip', 'hip'], lean: ruffle * 0.2 }));
  hum(720, G, 0.98, P_(C4.pai, { focus: 'pai', eyes: 'happy', mouth: 'grin', arms: ['hip', [2.2 + ruffle, -1.2]], flip: true }));
  s4Tag('JOÃO JÚNIOR', g.head[0], g.top - 10, inK(lt, 0.1, 0.25));
  sign('JÚNIOR', '= O MAIS NOVO', lt, -1); if (lt > tN - 0.1) sparkRing(g.head[0], g.head[1] - 40, 150, 6, 16);
});
// ---------------------------------------------------------------- 2 JESUS: two look-alikes on either side of a golden mirror frame — «Lembra?»
scene('espelho', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  setAlley(lt); const tL = cue(p, 'Lembra'), scratch = lt > tL ? Math.sin(lt * 20) * 0.25 : 0;
  s4Mirror(540, G - 40, 300, 760, 1);
  hum(290, G, 0.92, P_(C4.jesus(1), { focus: 'jz1', eyes: lt > tL ? 'open' : 'happy', mouth: lt > tL ? 'wavy' : 'smile', arms: lt > tL ? ['hip', [2.9 + scratch, -1.9]] : ['hip', 'point'] }));
  hum(790, G, 0.92, P_(C4.jesus(2), { focus: 'jz2', eyes: lt > tL ? 'open' : 'happy', mouth: lt > tL ? 'wavy' : 'smile', arms: lt > tL ? ['hip', [2.9 + scratch, -1.9]] : ['hip', 'point'], flip: true }));
  if (lt > tL) fx(() => rpBigQ(540, 600, 150 * inK(lt, tL, 0.25), lt));
  sign('JESUS', null, lt, cue(p, 'Jesus') - 0.15);
});
// «Muitas vezes vinha do batismo, não do pai.»: the priest pours water on a baby at the font; the father's chair is empty → ✕
scene('batismo', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  setBaptistery(lt); const tB = cue(p, 'batismo'), tN = cue(p, 'não'), tP = cue(p, 'pai');
  s4Font(560, G - 20, 1.0, lt);
  const pour = lt > tB - 0.2 ? clamp((lt - tB + 0.2) / 0.3) : 0;
  const gp = hum(330, G, 0.95, P_(C4.priest, { focus: 'pr', eyes: 'happy', mouth: 'smile', arms: ['hold', [lerp(1.2, 2.1, pour), -0.9]], hold: (hx, hy) => { cbShape(cbP.ell(hx, hy - 10, 40, 24), '#d4a82a', { flat: true, shade: 0, lw: 4 }); } }));
  if (pour > 0.5) for (let i = 0; i < 5; i++) { const u = mod(lt * 2 + i / 5, 1); cbShape(cbP.ell(520 + i * 6, 1010 + u * 80, 8, 12), '#9fd4ff', { flat: true, shade: 0, lw: 2 }); }
  const gm = hum(800, G, 0.92, P_(C4.madrinha, { focus: 'mad', eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], flip: true, hold: (hx, hy) => cbBaby(hx - 60, hy - 20, 0.7, { blanket: '#ffffff' }) }));
  if (lt > tB) fx(() => s4Band('DE JESUS', inK(lt, tB + 0.2, 0.25), 560, '#ffffff', '#2f6fb3'));
  if (lt > tN - 0.1) { const k = inK(lt, tN - 0.1, 0.25); ctx.save(); ctx.translate(980, G - 120); ctx.scale(k, k); cbShape(cbP.rr(-70, -240, 140, 30, 6), '#8a5a36', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-70, -140, 140, 26, 6), '#8a5a36', { flat: true, shade: 0, lw: 4 }); for (const x of [-60, 60]) cbLine([[x, -240], [x, 0]], { w: 12, c: '#6a4a2a' }); cbText('PAI', 0, -160, 40, { color: '#ffffff' }); ctx.restore(); if (lt > tP - 0.05) svBigX(980, G - 220, 120, inK(lt, tP - 0.05, 0.2)); }
  focusAt(560, G - 520, 300, 'font');
  sign('JESUS', null, lt, -1);
});
// «Por isso tem dois "de Jesus" na mesma rua… e nenhum é parente.»: two doors with «DE JESUS» plates; both step out — high five — «PARENTES? NÃO»
scene('ruaJesus', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setAlley(lt); const tR = cue(p, 'rua'), tN = cue(p, 'nenhum'), tPa = cue(p, 'parente');
  for (const [x, c] of [[250, '#2f6fb3'], [830, '#c4302a']]) { cbShape(cbP.rr(x - 110, G - 420, 220, 420, [110, 110, 0, 0]), c, { bb: [G - 420, G], shade: 10, lw: 6 }); cbShape(cbP.rr(x - 90, G - 500, 180, 56, 10), '#f8f6ff', { flat: true, shade: 0, lw: 5 }); cbText('DE JESUS', x, G - 460, 34, { color: '#2f6fb3', stroke: 0 }); }
  const walk = clamp((lt - 0.1) / 0.8), meet = lt > tR;
  const x1 = lerp(250, 430, EZ.o3(walk)), x2 = lerp(830, 650, EZ.o3(walk));
  const clap = lt > tN - 0.3 && lt < tN + 0.3;
  hum(x1, G + 20, 0.9, P_(C4.jesus(1), { focus: 'jz1', eyes: lt > tN ? 'wide' : 'happy', mouth: lt > tN ? 'o' : 'grin', walk: walk < 1 ? 1.6 : 0, arms: [clap ? [2.6, -0.3] : 'swing', 'hip'] }));
  hum(x2, G + 20, 0.9, P_(C4.jesus(2), { focus: 'jz2', eyes: lt > tN ? 'wide' : 'happy', mouth: lt > tN ? 'o' : 'grin', walk: walk < 1 ? 1.6 : 0, arms: [clap ? [2.6, -0.3] : 'swing', 'hip'], flip: true }));
  if (clap) fx(() => bigText('CLAP!', 540, 700, 84, inK(lt, tN - 0.3, 0.15), { color: '#ffffff', rot: -0.06 }));
  if (lt > tPa - 0.1) fx(() => cbStamp('PARENTES? NÃO', 540, 600, 64, clamp((lt - tPa + 0.1) / 0.25), '#e0403a', -0.12));
  if (meet && lt < tN - 0.3) say('PRIMO?', lt, tR, { x: 540, y: 560, tx: x1 + 40, ty: G - 760, size: 56 });
  sign('JESUS', '= DO BATISMO', lt, -1);
});
// ---------------------------------------------------------------- 3 SOARES: «Filho do Soeiro…» — the son and his father Soeiro by the pigsty
scene('soeiro', { z1: 0.92, z2: 1.22, ty: 900 }, (p, lt) => {
  setPigsty(lt); const tF = cue(p, 'Filho'), tS = cue(p, 'Soeiro');
  const g1 = hum(360, G, 0.9, P_(C4.soares, { focus: 'so', eyes: 'happy', mouth: 'grin', arms: [lt > tF ? [1.4, -0.3] : 'wave', 'hip'] }));
  const g2 = hum(730, G, 0.98, P_(C4.soeiro, { focus: 'sei', eyes: 'happy', mouth: 'smile', arms: ['hip', 'hip'], flip: true }));
  if (lt > tS - 0.1) s4Tag('SOEIRO', g2.head[0], g2.top - 10, inK(lt, tS - 0.1, 0.25));
  sign('SOARES', null, lt, cue(p, 'Soares') - 0.15);
});
// «que, pra muito historiador, queria dizer porqueiro.»: a historian with a big book; poof — Soeiro among the pigs «OINC!»
scene('porqueiro', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  const tH = cue(p, 'historiador'), tP = cue(p, 'porqueiro');
  if (lt < tP - 0.15) {   // the library: the historian opens a big book and points into it
    setLibrary(lt); const open = EZ.o3(clamp((lt - tH + 0.2) / 0.4));
    hum(540, G, 1.0, P_(C4.historian, { focus: 'his', eyes: open > 0.5 ? 'wide' : 'open', mouth: open > 0.5 ? 'o' : 'flat', arms: ['hold', 'hold'], hold: (hx, hy) => { ctx.save(); ctx.translate(-hx * 0.0 - 60, hy - 60); cbShape(cbP.rr(-200 * (0.3 + 0.7 * open), -120, 400 * (0.3 + 0.7 * open), 200, 10), '#f6ecd0', { flat: true, shade: 0, lw: 5 }); if (open > 0.6) { for (let k = 0; k < 4; k++) cbLine([[-160, -80 + k * 36], [-20, -80 + k * 36]], { w: 4, c: 'rgba(40,40,60,0.4)' }); s4Pig(110, 40, 0.28, lt, {}); } ctx.restore(); } }));
    if (open > 0.6) fx(() => bigText('HMM…', 540, 620, 70, inK(lt, tH + 0.2, 0.2), { color: '#ffffff', rot: -0.05 }));
    sign('SOARES', null, lt, -1); return;
  }
  setPigsty(lt);
  hum(540, G - 10, 0.98, P_(C4.soeiro, { focus: 'sei', eyes: 'happy', mouth: 'grin', arms: ['hip', [2.5, -0.4]], hold: undefined, hold: (hx, hy) => { cbLine([[hx, hy - 260], [hx, hy + 200]], { w: 12, c: '#8a5a36' }); ctx.lineWidth = 12; ctx.strokeStyle = '#8a5a36'; ctx.beginPath(); ctx.arc(hx - 40, hy - 260, 40, -0.2, Math.PI); ctx.stroke(); } }));
  [[200, G + 60, 0.62, false], [870, G + 70, 0.66, true], [380, G + 190, 0.5, false], [720, G + 200, 0.48, true]].forEach(([x, y, s, f], i) => s4Pig(x + Math.sin(lt * 3 + i) * 20, y, s, lt + i, { flip: f, mud: i % 2 === 0, mouth: mod(lt * 2 + i, 1) < 0.3 }));
  s4Poof(540, G - 420, lt, tP - 0.15, 280);
  fx(() => { bigText('OINC!', 250, 700, 76, inK(lt, tP + 0.1, 0.2), { color: '#ff8fa0', rot: -0.1 }); bigText('OINC!', 830, 760, 70, inK(lt, tP + 0.4, 0.2), { color: '#ff8fa0', rot: 0.1 }); });
  sign('SOARES', '= PORQUEIRO', lt, tP - 0.1);
});
// «Mas tem Soares que jura que é nome de guerreiro bárbaro.»: Soares dreams he is a horned barbarian in the snow… a pig eats his helmet
scene('barbaro', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  const tG = cue(p, 'guerreiro'), tB = cue(p, 'bárbaro');
  if (lt < tG - 0.1) {   // in the pigsty, he swears with his hand on his heart
    setPigsty(lt);
    hum(540, G, 1.0, P_(C4.soares, { focus: 'so', eyes: 'closed', mouth: 'flat', brows: -0.3, arms: [[0.9, -2.4], [2.6, 0.2]] }));
    s4Pig(860, G + 70, 0.6, lt, { flip: true }); fx(() => bigText('JURO!', 540, 640, 84, inK(lt, cue(p, 'jura') - 0.05, 0.2), { color: '#ffffff', rot: -0.04 }));
    sign('SOARES', null, lt, -1); return;
  }
  if (lt < tB + 0.5) {   // the dream: snowy camp, horned helmet, axe raised, a roar
    setSnowCamp(lt); const k = popK(lt, tG - 0.1);
    ctx.save(); ctx.translate(540, G); ctx.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); hum(0, 0, 1.0, P_(C4.barb, { focus: 'bb', eyes: 'open', mouth: 'shout', brows: -0.5, arms: [[2.9, 0.1], 'hip'], hold: undefined, holdL: (hx, hy) => svAxe(hx, hy, -0.4, 1.1) })); ctx.restore();
    fx(() => bigText('UAAARGH!', 540, 640, 92, inK(lt, tB - 0.05, 0.2), { color: '#ffffff', rot: 0.05 }));
    sign('SOARES', '= GUERREIRO?', lt, -1); return;
  }
  setPigsty(lt);   // back to reality: he wears the horned helmet; a pig grabs it and runs
  const u = clamp((lt - tB - 0.5) / 1.2);
  hum(380, G, 0.98, P_(C4.soares, { focus: 'so', eyes: 'wide', mouth: 'o', arms: ['point', 'hip'] }));
  ctx.save(); ctx.translate(lerp(560, 1100, u), G + 60); s4Pig(0, 0, 0.62, lt * 2, { mouth: true }); ctx.translate(230, -300); svHat('horns', 0, 0, 60, { hatC: '#8a8e96' }); ctx.restore();
  sign('SOARES', '= PORQUEIRO', lt, -1);
});
// ---------------------------------------------------------------- 4 BARRETO: «Vem de barrete, o gorro.» — the hatter cuts the cloth (TSIC!) and crowns a client
scene('chapelaria', { z1: 0.95, z2: 1.22, ty: 900 }, (p, lt) => {
  setHatShop(lt); const tB = cue(p, 'barrete'), tG = cue(p, 'gorro'), sn = Math.abs(Math.sin(lt * 14));
  hum(330, G, 0.96, P_(C4.hatter, { focus: 'hat', eyes: 'happy', mouth: 'grin', arms: ['hold', [1.5, -0.6]], hold: (hx, hy) => s4Scissors(hx, hy, 0.9, sn, -0.3) }));
  const gc = hum(760, G, 0.92, P_(C4.client(1), { focus: 'cl1', eyes: lt > tG ? 'happy' : 'open', mouth: lt > tG ? 'grin' : 'flat', flip: true, arms: lt > tG ? ['cheer', 'hip'] : ['hip', 'hip'] }));
  const drop = clamp((lt - tG + 0.3) / 0.35); if (lt > tG - 0.3) s4Cap(gc.head[0], lerp(gc.head[1] - 500, gc.head[1] - 60, EZ.back(drop)), 0.75, '#c4302a', 0.1);
  if (lt > tB && lt < tG) fx(() => bigText('TSIC!', 420, 720, 70, sn > 0.8 ? 1 : 0, { color: '#ffffff', rot: -0.08 }));
  sign('BARRETO', '= BARRETE (GORRO)', lt, cue(p, 'Barreto') - 0.15);
});
// «Sua família vestia a cabeça da vila inteira…»: through the window, villagers walk by and a cap lands on each head — PLOP PLOP PLOP
scene('cabecas', { z1: 0.95, z2: 1.12, ty: 900 }, (p, lt) => {
  setShopWindow(lt); const sh = tSh4(p);
  ctx.save(); ctx.beginPath(); ctx.rect(60, 380, 960, 820); ctx.clip();
  for (let i = 0; i < 5; i++) { const x = mod(1200 - (lt * 260 + i * 290), 1500) - 200, g = hum(x, 1300, 0.7, P_(C4.client(i), { eyes: 'happy', mouth: 'grin', walk: 1.4, flip: true, arms: ['swing', 'swing'] })); const got = x < 700; if (got) { const k = EZ.back(clamp((700 - x) / 120)); s4Cap(g.head[0], g.head[1] - g.r * 0.7 - (1 - k) * 200, 0.56, ['#c4302a', '#2f6fb3', '#e0a42a', '#6a3aa8', '#3f8f5a'][i], 0.1); } }
  ctx.restore();
  hum(540, 1640, 0.9, P_(C4.hatter, { focus: 'hat', eyes: 'happy', mouth: 'grin', arms: [[2.7, 0.3], 'hip'], holdL: (hx, hy) => s4Cap(hx, hy - 20, 0.6, '#ffd23f', -0.3) }));
  if (mod(lt * 260, 290) < 60) fx(() => bigText('PLOP!', 300 + (Math.floor(lt * 0.9) % 3) * 220, 640, 64, 1, { color: '#ffd23f', rot: 0.08 }));
  sign('BARRETO', null, lt, -1);
});
// «e até hoje tem Barreto que não sai de casa sem boné.»: today — the teen in his room; mom tries to take the cap off, he holds it with both hands
scene('bone', { z1: 0.95, z2: 1.22, ty: 900 }, (p, lt) => {
  setBedroomDay(lt); const tN = cue(p, 'não'), tB = cue(p, 'boné'), tug = lt > tN ? Math.sin(lt * 16) : 0;
  const g = hum(420, G, 0.92, P_(C4.teen, { focus: 'teen', eyes: lt > tN ? 'closed' : 'happy', mouth: lt > tN ? 'flat' : 'grin', brows: lt > tN ? -0.4 : 0, arms: lt > tN ? [[2.9, -2.3], [2.9, -2.3]] : ['hip', 'wave'], lean: tug * 0.04 }));
  s4Cap(g.head[0] + tug * 6, g.head[1] - g.r * 0.72 - Math.max(0, tug) * 14, 0.62, '#2b2b30', 0, { modern: true });
  hum(780, G, 0.95, P_(C4.momModern, { focus: 'mm', eyes: 'open', mouth: lt > tN ? 'shout' : 'flat', arms: lt > tN ? [[2.4, -0.5], 'hip'] : ['hip', 'point'], flip: true, lean: -tug * 0.05 }));
  if (lt > tN) fx(() => bigText('NÃAAO!', 420, 640, 80, inK(lt, tN, 0.2), { color: '#ffffff', rot: -0.06 }));
  sign('BARRETO', '= SEM BONÉ? NUNCA', lt, -1);
});
// ---------------------------------------------------------------- 5 CARREIRA: the red-earth road; an ox cart creaks past
scene('estrada', { z1: 0.9, z2: 1.15, ty: 900 }, (p, lt) => {
  setCaneRoad(lt); const u = clamp(lt / 2.6), x = lerp(1250, -60, u);
  s4Ox(x - 330, G + 10, 0.62, lt, { flip: true, walk: 1.1, yoke: true }); s4Ox(x - 330 + 60, G - 30, 0.58, lt + 0.3, { flip: true, walk: 1.1 });
  s4Cart(x + 160, G + 20, 0.82, lt, { roll: -lt * 1.6, load: true, flip: true });
  hum(x + 120, G - 300, 0.62, P_(C4.carreira, { focus: 'car', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], noShadow: true }));
  sign('CARREIRA', '= CAMINHO DOS CARROS', lt, cue(p, 'Carreira') - 0.15);
});
// «sua família vivia de fazer e consertar roda.»: the wheelwright hammers the iron ring on a wheel — TÉIM! sparks
scene('rodas', { z1: 0.95, z2: 1.22, ty: 900 }, (p, lt) => {
  setBarn(lt); const ph = mod(lt * 2.2, 1), ang = ph < 0.6 ? lerp(1.4, 2.9, ph / 0.6) : lerp(2.9, 1.4, (ph - 0.6) / 0.4);
  s4Wheel(620, G - 220, 220, lt * 0.4, { iron: true });
  focusAt(620, G - 260, 260, 'wheel'); hum(300, G, 0.98, P_(C4.wheel, { focus: 'whl', eyes: 'happy', mouth: 'grin', brows: -0.2, arms: ['hip', [ang, -0.3]], hold: (hx, hy) => s3Hammer(hx, hy, Math.PI - 0.5, 1.0) }));
  if (ph > 0.95 || ph < 0.05) { svSparks(560, G - 330, lt, lt - 0.02, 12, Math.floor(lt * 2.2)); fx(() => bigText('TÉIM!', 760, 640, 70, 1, { color: '#ffd23f', rot: 0.08 })); }
  sign('CARREIRA', '= FAZIA RODA', lt, -1);
});
// «Por isso todo Carreira jura que dirige bem. Jura.»: the cart takes off crooked, knocks a fence down (CRASH), he gives a thumbs up
scene('dirige', { z1: 0.9, z2: 1.15, ty: 900 }, (p, lt) => {
  setCaneRoad(lt); const tD = cue(p, 'dirige'), tJ = cue(p, 'Jura', 0.3), go = clamp((lt - tD + 0.4) / 1.0), wob = Math.sin(lt * 14) * 0.08 * (go > 0 && go < 1 ? 1 : 0);
  const crash = go >= 1;
  for (let i = 0; i < 6; i++) { const fallen = crash && i >= 2 && i <= 4; ctx.save(); ctx.translate(200 + i * 150, G + 120); if (fallen) ctx.rotate((i - 3) * 0.7 + 0.4); cbShape(cbP.rr(-16, -200, 32, 200, 6), '#c8945a', { bb: [-200, 0], shade: 5, lw: 4 }); ctx.restore(); } if (!crash) cbShape(cbP.rr(180, G - 30, 800, 24, 6), '#c8945a', { flat: true, shade: 0, lw: 4 });
  const cx = lerp(-200, 560, EZ.i2(go)), cy = G + lerp(0, 80, go);
  s4Cart(cx, cy, 0.78, lt, { roll: lt * 4 * (crash ? 0 : 1), tilt: crash ? -0.12 : wob, load: !crash });
  const gc = hum(cx - 30, cy - 300, 0.62, P_(C4.carreira, { focus: 'car', eyes: crash ? 'happy' : 'wide', mouth: crash ? 'grin' : 'shout', arms: crash && lt > tJ - 0.2 ? [[2.5, -0.6], 'hip'] : ['up', 'up'], noShadow: true }));
  if (crash) { dustPuff(cx, cy, lt, tD + 0.6, 7); fx(() => bigText('CRASH!', 540, 680, 92, inK(lt, tD + 0.6, 0.2), { color: '#ffffff', rot: -0.05 })); }
  if (crash && lt > tJ - 0.2) { fx(() => labelW('👍', 540, 820, 70, 0, '#ffffff')); fx(() => bigText('JURA.', 540, 820, 86, inK(lt, tJ - 0.1, 0.2), { color: '#ffd23f', rot: 0.04 })); }
  hum(940, G + 40, 0.7, P_(C4.client(3), { eyes: crash ? 'wide' : 'open', mouth: crash ? 'shout' : 'flat', arms: crash ? ['up', 'up'] : ['hip', 'hip'], flip: true }));
  if (crash) say('EI!', lt, tD + 0.7, { x: 900, y: 600, tx: 940, ty: G - 560, size: 60 });
  sign('CARREIRA', '= DIRIGE BEM?', lt, -1);
});
// ---------------------------------------------------------------- 6 CASTELO: the watchman on the wall at night — «QUEM VEM LÁ?!» … «MIAU.»
scene('muralha', { z1: 0.92, z2: 1.25, ty: 900 }, (p, lt) => {
  setWallNight(lt); const tV = cue(p, 'vigia'), tA = cue(p, 'acordado'), tI = cue(p, 'inteira');
  const alert = lt > tA - 0.1, calm = lt > tI;
  const g = hum(420, G, 0.98, P_(C4.guard, { focus: 'gd', eyes: alert && !calm ? 'wide' : 'open', mouth: alert && !calm ? 'shout' : 'flat', brows: -0.3, arms: ['hold', [2.0, -0.6]], holdL: (hx, hy) => s4Lantern(hx + 30, hy + 30, 0.8, lt), hold: (hx, hy) => s4Spear(hx, hy, alert ? 0.6 : 0.05, 0.9) }));
  if (alert) say(calm ? '…' : 'QUEM VEM LÁ?!', lt, tA - 0.1, { x: 560, y: 560, tx: g.head[0] + 60, ty: g.head[1] - 80, size: 58 });
  const catK = calm ? 1 : 0; if (lt > tA) { cbBlackCat(800, G + 20, 1.0, lt, true); if (calm) say('MIAU.', lt, tI, { x: 840, y: 940, tx: 800, ty: G - 140, size: 54 }); }
  if (lt > tV - 0.1) fx(() => labelW('VIGIA', 540, 820, 60, inK(lt, tV - 0.1, 0.2) * (alert ? 0 : 1), '#ffd23f'));
  sign('CASTELO', '= O VIGIA', lt, cue(p, 'Castelo') - 0.15);
});
// «E tem Castelo que continua: de madrugada… vigiando a vida dos outros no celular.»: in bed at 3 a.m., face lit blue, scrolling
scene('celular', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  setBedNight(lt); const tV = cue(p, 'vigiando'), tC = cue(p, 'celular');
  // the bed: headboard, pillow; he sits up under the blanket, phone held out to the side (his face stays clear, lit blue)
  cbShape(cbP.rr(120, G - 560, 120, 600, [40, 40, 6, 6]), '#6a4a3a', { bb: [G - 560, G], shade: 10, lw: 6 }); cbShape(cbP.rr(140, G - 120, 860, 140, 16), '#5a3a2a', { flat: true, shade: 0, lw: 6 });
  cbShape(cbP.ell(330, G - 420, 130, 70, -0.2), '#e8eefc', { flat: true, shade: 0, lw: 5 });
  const g = hum(470, G - 120, 0.95, P_(C4.castelo, { focus: 'cst', eyes: lt > tV ? 'wide' : 'open', mouth: lt > tV ? 'o' : 'flat', arms: ['hip', [2.0, -1.2]], hold: (hx, hy) => s4Phone(hx + 30, hy - 40, 0.62, lt), noShadow: true }));
  cbShape(cbP.smooth([[200, G - 330], [600, G - 360], [1010, G - 300], [1000, G - 100], [170, G - 100]]), '#3a5aa8', { bb: [G - 360, G - 100], shade: 10, lw: 6 });
  ctx.save(); ctx.globalAlpha = 0.3; for (let i = 0; i < 5; i++) cbLine([[260 + i * 160, G - 320], [240 + i * 160, G - 120]], { w: 5, c: '#2a4a90' }); ctx.restore();
  if (lt > tV) fx(() => { labelW('VIGIANDO…', 540, 640, 56, inK(lt, tV, 0.2), '#7fc8ff'); });
  if (lt > tC - 0.1) svBird(900, 420, 0.7, lt);
  sign('CASTELO', '= VIGIA DE MADRUGADA', lt, -1);
});
// ---------------------------------------------------------------- 7 ARAÚJO: «Parece nome tupi…» — a feather headdress lands on the sign → ERRADO; zoom out: the border castle
scene('araujo', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  const tT = cue(p, 'tupi'), tM = cue(p, 'mas'), tE = cue(p, 'Espanha');
  if (lt < tM - 0.1) { svSky('day'); setRiverHill(lt); const gk = hum(540, G - 120, 0.95, P_(C4.araujo, { focus: 'ara', eyes: 'happy', mouth: 'grin', arms: ['hip', 'point'] }));
    if (lt > tT - 0.25) { const k = EZ.back(clamp((lt - tT + 0.25) / 0.3)); s4Headdress(gk.head[0], lerp(gk.head[1] - 600, gk.head[1] - gk.r * 0.6, k), 0.55, 0); }
    sign('ARAÚJO', null, lt, cue(p, 'Araújo') - 0.15); return; }
  setRiverHill(lt); s4BorderCastle(540, 1180, 0.9, lt);
  hum(240, G + 20, 0.8, P_(C4.araujo, { focus: 'ara', eyes: 'happy', mouth: 'grin', arms: ['point', 'hip'] }));
  fx(() => cbStamp('ERRADO', 540, 640, 78, clamp((lt - tM + 0.1) / 0.25) * (lt < tM + 0.9 ? 1 : 0), '#e0403a', -0.15));
  if (lt > tE - 0.2) fx(() => { labelW('PORTUGAL', 300, 820, 46, inK(lt, tE - 0.2, 0.2), '#3f8f5a', '#ffffff'); labelW('ESPANHA', 790, 820, 46, inK(lt, tE, 0.2), '#e0403a', '#ffffff'); });
  sign('ARAÚJO', '= CASTELO DA FRONTEIRA', lt, -1);
});
// ---------------------------------------------------------------- 8 BARBOSA: a family portrait — FLASH — everyone gets a beard (grandma and the boy too)
scene('barbosa', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  setStudio(lt); const tB = cue(p, 'barbuda'), tF = cue(p, 'família', 0.5), beard = lt > tB - 0.05, all = lt > tF - 0.1;
  const cast = [[250, 0.9, 0], [460, 0.86, 1], [680, 0.84, 2], [880, 0.62, 3]];
  cast.forEach(([x, s, i]) => { const has = i === 0 ? beard : all; hum(x, G, s, P_(C4.barbosa(i), { focus: i < 3 ? 'b' + i : undefined, beard: has ? [CB.hair.brown, CB.hair.auburn, CB.hair.grey, CB.hair.auburn][i] : undefined, eyes: has && i ? 'wide' : 'happy', mouth: has && i ? 'o' : 'smile', arms: i === 3 ? ['cheer', 'cheer'] : ['hip', 'hold'] })); });
  flashOver(lt, tB - 0.05, 0.25); flashOver(lt, tF - 0.1, 0.25);
  if (all) fx(() => bigText('TODOS!', 540, 640, 86, inK(lt, tF - 0.1, 0.2), { color: '#ffffff', rot: -0.05 }));
  sign('BARBOSA', beard ? '= BARBUDA' : null, lt, cue(p, 'Barbosa') - 0.15);
});
// ---------------------------------------------------------------- 9 BATISTA: by the Jordan, the saint picks a locust… CROC! — a pilgrim makes a face
scene('batista', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  s4Desert(lt); const tA = cue(p, 'aquele'), tG = cue(p, 'gafanhoto'), bite = lt > tG + 0.1;
  s4Camel(900, G - 140, 0.6, lt);
  const g = hum(420, G, 0.98, P_(C4.batista, { focus: 'bat', eyes: bite ? 'happy' : 'open', mouth: bite ? 'grin' : 'o', arms: ['hip', lt > tA ? [2.6, -1.9] : 'point'], hold: (hx, hy) => { if (!bite) s4Locust(hx + 10, hy - 20, 0.6, -0.4, lt); } }));
  if (!bite && lt < tA) { s4Locust(700 + Math.sin(lt * 5) * 80, 900 + Math.cos(lt * 7) * 40, 0.7, Math.sin(lt * 5) * 0.3, lt); }
  if (bite) fx(() => bigText('CROC!', 380, 660, 84, inK(lt, tG + 0.1, 0.2), { color: '#ffffff', rot: -0.08 }));
  const gp = hum(760, G + 30, 0.86, P_(C4.pilgrim, { focus: 'pil', eyes: bite ? 'closed' : 'open', mouth: bite ? 'wavy' : 'flat', arms: bite ? [[2.8, -2.4], 'hip'] : ['hip', 'hip'], flip: true }));
  if (bite) say('ECA!', lt, tG + 0.3, { x: 820, y: 600, tx: gp.head[0], ty: gp.head[1] - 80, size: 60 });
  sign('BATISTA', '= JOÃO BATISTA', lt, cue(p, 'Batista') - 0.15);
});
// ---------------------------------------------------------------- 10 MARQUES: on the throne with a crown… «Desculpa… ninguém era marquês» — the crown falls: «Era só o filho do Marcos» (the carpenter)
scene('marques', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  const tN = cue(p, 'ninguém'), tE = cue(p, 'só') - 0.3, tM = cue(p, 'Marcos');
  if (lt < tE - 0.1) { setThroneRoom(lt); const fall = clamp((lt - tN) / 0.5);
    const g = hum(540, G - 60, 0.92, P_(C4.marques, { focus: 'mq', eyes: fall > 0 ? 'wide' : 'happy', mouth: fall > 0 ? 'o' : 'grin', arms: fall > 0 ? ['up', 'up'] : ['hip', 'wave'] }));
    s4Crown(g.head[0] + fall * 260, g.head[1] - g.r * 1.05 + fall * fall * 700, 0.7, fall * 3);
    if (fall > 0.9) fx(() => bigText('PLONC!', 760, 660, 76, 1, { color: '#ffffff', rot: 0.08 }));
    sign('MARQUES', null, lt, cue(p, 'Marques') - 0.15); return; }
  setWorkshop4(lt); const sawP = Math.sin(lt * 12);
  hum(330, G, 0.9, P_(C4.marques, { focus: 'mq', cloth: { cape: undefined }, eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], hold: (hx, hy) => { cbShape(cbP.rr(hx - 20, hy - 60, 260, 40, 6), '#c8945a', { flat: true, shade: 0, lw: 4 }); } }));
  const gmc = hum(760, G, 0.98, P_(C4.marcos, { focus: 'mc', eyes: 'happy', mouth: 'grin', arms: ['hold', [1.4 + sawP * 0.2, -0.3]], flip: true }));
  if (lt > tM - 0.1) s4Tag('MARCOS', gmc.head[0], gmc.top - 10, inK(lt, tM - 0.1, 0.25));
  sign('MARQUES', '= FILHO DO MARCOS', lt, -1);
});
// ---------------------------------------------------------------- 11 CAMPOS: the roceiro hoes the corn field outside the village…
scene('campos', { z1: 0.92, z2: 1.2, ty: 900 }, (p, lt) => {
  setCornField(lt); const ph = mod(lt * 1.6, 1), ang = ph < 0.5 ? lerp(1.0, 2.6, ph / 0.5) : lerp(2.6, 1.0, (ph - 0.5) / 0.5), tV = cue(p, 'vila');
  hum(500, G, 0.98, P_(C4.campos, { focus: 'cmp', eyes: 'happy', mouth: 'grin', arms: [[ang, -0.4], [ang, 0.4]], hold: (hx, hy) => s4Hoe(hx, hy, Math.PI - 0.3 - (ang - 1.8) * 0.6, 0.9) }));
  if (ph > 0.95) dustPuff(640, G + 30, lt, lt - 0.01, 5);
  if (lt > tV - 0.1) { ctx.save(); ctx.translate(840, 1150); ctx.scale(0.35, 0.35); svHouse(0, 0, 300, 500, { c: '#ffd8a0' }); ctx.restore(); s4Tag('A VILA', 840, 960, inK(lt, tV - 0.1, 0.25)); }
  sign('CAMPOS', '= O ROCEIRO', lt, cue(p, 'Campos') - 0.15);
});
// «…e hoje é o nome da cidade mais chique da serra.»: a misty mountain town of chalets; a tourist in a scarf dips bread in fondue; the roceiro arrives amazed
scene('serra', { z1: 0.92, z2: 1.15, ty: 900 }, (p, lt) => {
  setMountainTown(lt); const tCh = cue(p, 'chique');
  s4Fondue(540, G - 260, 0.9, lt); cbShape(cbP.rr(330, G - 250, 420, 30, 8), '#a8743f', { flat: true, shade: 0, lw: 4 }); for (const x of [360, 720]) cbLine([[x, G - 220], [x, G + 20]], { w: 12, c: '#7a4a2a' });
  hum(810, G, 0.92, P_(C4.tourist, { focus: 'tur', eyes: 'happy', mouth: 'grin', arms: ['hip', [2.0, -0.9]], flip: true }));
  const gc = hum(250, G, 0.92, P_(C4.campos, { focus: 'cmp', eyes: lt > tCh ? 'wide' : 'happy', mouth: lt > tCh ? 'o' : 'smile', arms: lt > tCh ? ['up', 'hip'] : ['hip', 'hold'], hold: (hx, hy) => s4Hoe(hx, hy, 0.1, 0.8) }));
  if (lt > tCh - 0.1) { fx(() => bigText('CHIQUE!', 540, 640, 92, inK(lt, tCh - 0.1, 0.2), { color: '#ffffff', rot: -0.05 })); sparkRing(540, 760, 260, 8, 20); }
  fx(() => labelW('CAMPOS DO JORDÃO', 540, 600, 50, inK(lt, 0.3, 0.25), '#ffffff', '#2f5a3a'));
  sign('CAMPOS', '= O ROCEIRO', lt, -1);
});
// ---------------------------------------------------------------- the final question: «E o seu sobrenome… qual é?» — everyone on stage turns to us; a blank sign with «?»
scene('pergunta', { z1: 1.0, z2: 1.0, ty: 900, fixed: true }, (p, lt) => {
  setStage(lt); const tQ = cue(p, 'qual');
  const row = [[C4.jr, 90], [C4.jesus(1), 250], [C4.soares, 410], [C4.hatter, 670], [C4.guard, 830], [C4.campos, 990]];
  row.forEach(([c, x], i) => { const k = popK(lt, 0.08 * i); if (k <= 0) return; ctx.save(); ctx.translate(x, G + 20); ctx.scale(k, k); hum(0, 0, 0.6, P_(c, { eyes: lt > tQ ? 'happy' : 'open', mouth: lt > tQ ? 'grin' : 'o', arms: lt > tQ ? ['point', 'hip'] : ['hip', 'hip'], flip: x > 540, jump: lt > tQ ? -Math.abs(Math.sin(lt * 8 + i)) * 16 : 0 })); ctx.restore(); });
  // the blank sign with a «?» in the middle, swinging
  const k = popK(lt, 0.2, 0.4), sw = Math.sin(lt * 3) * 0.06;
  fx(() => { ctx.save(); ctx.translate(540, 300); ctx.rotate(sw); ctx.scale(k, k); for (const sx of [-1, 1]) cbLine([[sx * 160, -300], [sx * 160, 120]], { w: 7, c: '#2e2a2a' }); cbShape(cbP.rr(-260, 120, 520, 300, 30), '#c8945a', { bb: [120, 420], shade: 10, lw: 8 }); cbShape(cbP.rr(-230, 150, 460, 240, 20), '#e8c48a', { flat: true, shade: 0, lw: 5 }); cbText('?', 0, 340, 210, { color: '#c4302a', stroke: 16 }); ctx.restore(); });
  fx(() => { bigText('E O SEU', 540, 820, 88, inK(lt, cue(p, 'seu') - 0.05, 0.2), { color: '#ffffff', rot: -0.04 }); bigText('QUAL É?', 540 + shake(lt, tQ, 6), 940, 110, inK(lt, tQ - 0.05, 0.2), { color: '#ffd23f', rot: 0.03 }); });
});
