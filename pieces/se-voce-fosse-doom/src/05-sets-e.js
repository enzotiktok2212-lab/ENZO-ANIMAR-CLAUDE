// ===================== richer dressing for every set (props stay at the sides; the centre is for the action) =====================
function enrich(name, fn) { const base = SETS[name]; SETS[name] = (o = {}) => { const y = base(o); fn(o, y); return y; }; }
enrich('throne', (o, y) => {
  grime(-500, -200, W + 1000, 1400, 3, 0.22);
  // chandelier
  ctx.strokeStyle = '#1a1612'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(540, -300); ctx.lineTo(540, 120); ctx.stroke();
  mat(() => ell(540, 140, 230, 30), '#6a5228', 'gold', { bb: [310, 110, 770, 170], lw: 2 });
  for (let i = 0; i < 9; i++) { const x = 330 + i * 52.5; candle(x, 130 + Math.abs(i - 4) * -2, 40, 30 + i, 0.8); }
  // armour stands & candelabras at the sides
  armourStand(60, 1200, 1.1); armourStand(1020, 1200, 1.1);
  candelabra(360, 1210, 0.9, 5); candelabra(720, 1210, 0.9, 6);
  // torch reflections on the polished floor
  for (const x of [300, 780, 360, 720]) reflection(x, 1190, 420, '#ffb347', 0.18);
  reflection(120, 1190, 600, '#9fb8ff', 0.1); reflection(960, 1190, 600, '#9fb8ff', 0.1);
  lightPool(540, 1560, 520, '#ffd9a0', 0.22);
  particles('dust', 70, 11);
});
FG.throne = () => { FG.pillars(); chain(70, -100, 700); chain(1010, -100, 560); };
enrich('camp', (o, y) => {
  // more wagons, tents, laundry, barrels, smoke
  vardo(-260, 1330, 0.55, '#3a6a3a', '#e0b040', 1, 0.5); vardo(1290, 1320, 0.55, '#7a3a7a', '#e0b040', -1, 0.5);
  for (const [x, c] of [[300, '#c86a2a'], [800, '#6a3a8a']]) { ctx.fillStyle = lg(x - 90, 0, x + 90, 0, [[0, shade(c, -0.3)], [0.5, c], [1, shade(c, -0.45)]]); P([[x - 110, 1330], [x, 1150], [x + 110, 1330]]); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.5)'; P([[x - 18, 1330], [x, 1250], [x + 18, 1330]]); ctx.fill(); }
  smokeColumn(950 + 146 * 0.8 * -1, 1000, 500, '70,60,70', 0.2, 3); smokeColumn(240, 1050, 500, '70,60,70', 0.2, 4);
  ctx.strokeStyle = '#2a2018'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(420, 1180); ctx.quadraticCurveTo(540, 1230, 660, 1180); ctx.stroke();
  for (let i = 0; i < 5; i++) { const x = 440 + i * 50, c = ['#e8dcc6', '#b03a3a', '#3a6aa8', '#e0b040', '#6a8a3a'][i]; ctx.fillStyle = c; P([[x - 16, 1195 + Math.sin(i) * 8], [x + 16, 1195 + Math.sin(i) * 8], [x + 14 + Math.sin(T * 2 + i) * 4, 1250], [x - 14 + Math.sin(T * 2 + i) * 4, 1250]]); ctx.fill(); }
  barrel(170, 1560, 0.9); barrel(250, 1580, 0.75, '#5a3a20'); crate(900, 1570, 0.9); crate(960, 1480, 0.7);
  // villagers in the background around the fire
  silhouette(380, 1420, 300, '#1a1218', 1); silhouette(700, 1400, 280, '#1a1218', 2); silhouette(780, 1430, 220, '#1a1218', 3);
  grassTufts(1320, 1900, 90, '#2a2418', 5); fireflies(18, 4);
  lightPool(540, 1720, 600, '#ff9a3a', 0.3);
});
FG.camp = () => FG.grass('#0e0a08');
enrich('castleNight', (o, y) => {
  deadTree(120, 1500, 900, '#06060a', 3); deadTree(980, 1450, 700, '#06060a', 5);
  // winding path with lanterns to the gate
  ctx.fillStyle = 'rgba(60,60,80,0.5)'; P([[460, 1300], [620, 1300], [900, 1920], [200, 1920]]); ctx.fill();
  for (const [x, yy] of [[430, 1380], [660, 1380]]) { ctx.fillStyle = '#1a1a1a'; ctx.fillRect(x - 6, yy - 160, 12, 160); flame(x, yy - 160, 0.5, x); }
  // crows
  const r = RNG(5); for (let i = 0; i < 8; i++) { const x = (r() * W + T * 60) % (W + 200) - 100, yy = 300 + r() * 400, fl = Math.sin(T * 10 + i) * 0.5; ctx.fillStyle = '#05050a'; P([[x, yy], [x - 22, yy - 14 * fl], [x - 34, yy + 4], [x, yy + 6], [x + 34, yy + 4], [x + 22, yy - 14 * fl]]); ctx.fill(); }
  // rain streaks
  ctx.strokeStyle = 'rgba(180,200,255,0.18)'; ctx.lineWidth = 2; const rr = RNG(Math.floor(T * 30)); for (let i = 0; i < 120; i++) { const x = rr() * (W + 400) - 200, yy = rr() * H; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x - 14, yy + 60); ctx.stroke(); }
});
FG.castleNight = () => FG.branches('#030305');
enrich('wagon', (o, y) => {
  // hanging herbs & charms from the ceiling
  for (let i = 0; i < 8; i++) { const x = 60 + i * 135, l = 120 + (i % 3) * 50, sw = Math.sin(T * 1.2 + i) * 6; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, 200); ctx.lineTo(x + sw, 200 + l); ctx.stroke(); ctx.fillStyle = ['#4a6a2a', '#6a4a2a', '#8a6a3a'][i % 3]; P([[x + sw - 22, 200 + l], [x + sw + 22, 200 + l], [x + sw, 200 + l + 70]]); ctx.fill(); }
  // crystal ball, book stacks, cauldron, bottles on the table
  bookStack(980, 1360, 5, 3); bookStack(90, 1360, 3, 4);
  for (let i = 0; i < 5; i++) bottle(230 + i * 34, 1360, 60 + (i % 2) * 24, ['#7a2a8a', '#2a8a5a', '#c84a2a', '#2a5ac8', '#c8a02a'][i]);
  const bx = 850, by = 1290; glow(bx, by, 140, '#b080ff', 0.5 + 0.2 * Math.sin(T * 3)); ctx.fillStyle = rg(bx - 20, by - 20, 4, 70, [[0, '#f0e0ff'], [0.5, '#9a6aff'], [1, '#3a1a6a']]); ell(bx, by, 64, 64); ctx.fill(); ctx.fillStyle = '#3a2416'; ctx.fillRect(bx - 50, by + 56, 100, 20);
  candle(300, 1360, 80, 8); candle(760, 1360, 60, 9);
  rug(540, 1560, 760, 260, '#4a1a3a', '#c9a13a');
  grime(-500, -200, W + 1000, 1600, 7, 0.2);
  lightPool(540, 1640, 520, '#ffc070', 0.25);
  particles('dust', 50, 13);
});
FG.wagon = () => FG.curtains('#3a0a1a');
enrich('hell', (o, y) => {
  // hanging cages with trapped glowing souls
  for (const [x, l] of [[200, 520], [880, 420]]) { chain(x, -200, l - 140); const cy = l; ctx.strokeStyle = '#1a0a08'; ctx.lineWidth = 8; ctx.strokeRect(x - 70, cy - 130, 140, 200); for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(x - 70 + k * 28, cy - 130); ctx.lineTo(x - 70 + k * 28, cy + 70); ctx.stroke(); } glow(x, cy - 30, 120, '#9affd0', 0.4); ctx.fillStyle = 'rgba(200,255,230,0.6)'; ell(x, cy - 50, 22, 26); ctx.fill(); ell(x, cy + 10, 30, 50); ctx.fill(); }
  // lava falls in the distance
  for (const x of [380, 700]) { ctx.fillStyle = lg(0, 700, 0, 1360, [[0, 'rgba(255,200,80,0.0)'], [0.2, 'rgba(255,140,40,0.9)'], [1, 'rgba(255,80,20,0.9)']]); ctx.fillRect(x - 26, 760, 52, 600); glow(x, 1300, 240, '#ff7a1a', 0.4); }
  smokeColumn(200, 1300, 900, '30,10,8', 0.35, 2); smokeColumn(900, 1300, 900, '30,10,8', 0.35, 5);
  rock(120, 1620, 160, 110, '#2a0a06', 3); rock(980, 1640, 180, 120, '#2a0a06', 4);
  lightPool(540, 1700, 700, '#ff6a1a', 0.3);
});
FG.hell = () => FG.rocks('#0a0302', '#ff6a1a');
enrich('bedroom', (o, y) => {
  grime(-500, -300, W + 1000, 1700, 9, 0.2);
  portrait(480, 420, 190, 250, '#3a2a3a');
  rug(400, 1500, 640, 200, '#3a1a2a', '#c9a13a');
  // bedside table with medicine bottles & bowl
  mat([[860, 1470], [1060, 1470], [1060, 1300], [860, 1300]], '#3a2416', 'leather', { lw: 2.4, spec: false });
  for (let i = 0; i < 3; i++) bottle(890 + i * 50, 1300, 50, ['#3a6a4a', '#6a3a2a', '#3a4a8a'][i]);
  chain(780, 1100, 1180); lightPool(820, 1480, 300, '#ffbf70', 0.3);
  particles('dust', 40, 17);
});
FG.bedroom = () => FG.curtains('#2a0608');
enrich('snowNight', (o, y) => {
  for (const [x, yy, h] of [[60, 1560, 520], [1010, 1600, 600], [180, 1450, 340], [900, 1460, 360]]) pine(x, yy, h, '#0e1620', '#e8f0ff');
  rock(240, 1650, 130, 80, '#5a6680', 6); rock(860, 1680, 150, 90, '#5a6680', 7);
  // wind streaks
  ctx.strokeStyle = 'rgba(230,240,255,0.15)'; ctx.lineWidth = 3; const r = RNG(Math.floor(T * 20)); for (let i = 0; i < 40; i++) { const x = r() * W, yy = r() * H; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 140, yy + 30); ctx.stroke(); }
  lightPool(540, 1720, 500, '#b8d0ff', 0.2);
});
FG.snowNight = () => FG.branches('#04060a', '#e0ecff');
enrich('snowDawn', (o, y) => {
  for (const [x, yy, h] of [[40, 1580, 520], [1040, 1600, 560]]) pine(x, yy, h, '#1a2030', '#fff4ea');
  rock(220, 1660, 140, 80, '#8a8aa8', 8); rock(880, 1680, 140, 80, '#8a8aa8', 9);
  shaft(800, 1000, 120, 540, 1900, 900, '#ffd0a0', 0.12);
  lightPool(540, 1720, 500, '#ffd0a0', 0.25);
});
FG.snowDawn = () => FG.branches('#0a0a14', '#fff0e0');
enrich('campNight', (o, y) => {
  silhouette(820, 1330, 260, '#0a0a12', 7, { torch: true }); silhouette(940, 1340, 250, '#0a0a12', 8, { spear: true }); silhouette(1040, 1320, 240, '#0a0a12', 9, { torch: true });
  barrel(160, 1560, 0.8); crate(980, 1600, 0.8);
  for (let i = 0; i < 5; i++) gear(120 + i * 30, 1640 - i * 6, 14 + (i % 3) * 6, '#8a7a5a', T * (i % 2 ? 1 : -1));
  fireflies(10, 9, '#ffd27a'); grassTufts(1320, 1900, 70, '#1a1812', 9);
});
FG.campNight = () => FG.grass('#06060a');
enrich('dorm', (o, y) => {
  // bed, poster, globe, radiator
  mat([[-60, 1420], [420, 1420], [420, 1240], [-60, 1240]], '#3a4a6a', 'cloth', { lw: 2.4, tex: () => { crease([[0, 1300], [200, 1320], [400, 1290]], 0.3, 4); } });
  mat([[-60, 1240], [80, 1240], [80, 1170], [-60, 1170]], '#e8e4dc', 'cloth', { lw: 2.4, smooth: 0.4 });
  ctx.fillStyle = '#1a1a1a'; ctx.fillRect(150, 400, 180, 240); ctx.fillStyle = '#c84a2a'; ell(240, 500, 60, 60); ctx.fill(); ctx.fillStyle = '#e8e4dc'; ctx.font = '900 30px Arch'; ctx.textAlign = 'center'; ctx.fillText('ATOM', 240, 610);
  ctx.fillStyle = '#5a5a62'; ctx.fillRect(620, 1010, 300, 140); for (let i = 0; i < 10; i++) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(630 + i * 29, 1010, 6, 140); }
  ell(820, 1130, 46, 46); ctx.fillStyle = '#3a7aa8'; ctx.fill(); ctx.fillStyle = '#5a9a5a'; ell(806, 1120, 20, 26); ctx.fill(); ctx.strokeStyle = '#c9a13a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(820, 1130, 56, -2.2, 1); ctx.stroke();
  bookStack(760, 1180, 3, 5);
  rug(540, 1500, 600, 200, '#2a3a5a', '#d8c8a0');
  lightPool(900, 1500, 380, '#ffd59a', 0.3);
});
enrich('lab', (o, y) => {
  // floor cables, barrels, sparks
  ctx.strokeStyle = '#111416'; ctx.lineWidth = 16; for (const [a, b] of [[[380, 1320], [100, 1900]], [[1020, 1320], [1200, 1800]], [[700, 1200], [500, 1900]]]) { ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(a[0] + 100, (a[1] + b[1]) / 2 + 80, ...b); ctx.stroke(); }
  barrel(980, 1560, 0.9, '#2a4a3a'); barrel(1060, 1590, 0.8, '#3a3a2a');
  crate(110, 1600, 0.9, '#5a5a4a');
  grime(-500, -300, W + 1000, 1700, 12, 0.25);
  particles('sparks', 30, 21, { c: '#bff0ff', speed: 1.6 });
  lightPool(700, 1500, 700, '#3aff8a', 0.25);
});
FG.lab = () => FG.pillars('#040808');
enrich('classroom', (o, y) => {
  // rows of desks with student silhouettes
  for (let row = 0; row < 2; row++) for (let i = 0; i < 5; i++) { const x = 60 + i * 240 + row * 120, yy = 1180 + row * 120; silhouette(x, yy, 240 + row * 30, '#1a1410', i + row * 5); mat([[x - 90, yy], [x + 90, yy], [x + 90, yy - 70], [x - 90, yy - 70]], '#5a3a22', 'leather', { lw: 2, spec: false }); }
  for (const x of [200, 880]) { ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, 160); ctx.stroke(); ctx.fillStyle = '#2a2a2a'; P([[x - 60, 160], [x + 60, 160], [x + 30, 120], [x - 30, 120]]); ctx.fill(); glow(x, 170, 220, '#fff0d0', 0.4); }
});
enrich('campus', (o, y) => {
  for (const x of [-40, 1120]) { ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - 16, 900, 32, 540); for (let k = 0; k < 6; k++) { ctx.fillStyle = shade('#3a6a2a', (k % 3) * 0.08 - 0.1); ell(x + (k - 2.5) * 50, 860 + (k % 2) * 60, 150, 110); ctx.fill(); } }
  lamppost(200, 1500, 420, '#ffe8c0', 0.5); lamppost(880, 1500, 420, '#ffe8c0', 0.5);
  silhouette(330, 1440, 200, '#2a2a34', 4); silhouette(760, 1450, 190, '#2a2a34', 5);
});
enrich('corridor', (o, y) => {
  portrait(120, 420, 160, 220, '#2a3a4a'); portrait(960, 420, 160, 220, '#4a2a2a');
  rug(540, 1420, 360, 500, '#6a1a22', '#c9a13a');
  grime(-500, -300, W + 1000, 1700, 21, 0.18);
  lightPool(140, 1420, 260, '#ffe0b0', 0.3); lightPool(940, 1420, 260, '#ffe0b0', 0.3);
});
enrich('tibet', (o, y) => {
  // stupa & prayer wheels & monks
  ctx.save(); ctx.translate(900, 1330); mat([[-120, 0], [120, 0], [100, -80], [-100, -80]], '#e8e0d4', 'cloth', { lw: 2.4 }); mat(() => ell(0, -150, 90, 80), '#f0e8dc', 'cloth', { bb: [-90, -230, 90, -70], lw: 2.4 }); mat([[-14, -230], [14, -230], [6, -360], [-6, -360]], '#d4a83a', 'gold', { lw: 2 }); ctx.restore();
  for (let i = 0; i < 4; i++) { const x = 90 + i * 60; mat([[x - 22, 1500], [x + 22, 1500], [x + 22, 1410], [x - 22, 1410]], '#c9a13a', 'gold', { lw: 2 }); }
  silhouette(330, 1340, 220, '#5a2010', 11); silhouette(760, 1350, 200, '#5a2010', 12);
  rock(160, 1680, 170, 90, '#8a8aa0', 14); rock(960, 1700, 170, 90, '#8a8aa0', 15);
  lightPool(540, 1720, 500, '#ffd0a0', 0.2);
});
FG.tibet = () => FG.branches('#0a0a14', '#fff4ea');
enrich('forge', (o, y) => {
  // armour pieces on a rack, bellows, quench barrel with steam, chains
  mat([[40, 1000], [240, 1000], [240, 1020], [40, 1020]], '#3a2416', 'leather', { lw: 2, spec: false });
  for (let i = 0; i < 3; i++) mat(() => ell(80 + i * 64, 960, 28, 36), '#7a8088', 'metal', { bb: [52 + i * 64, 924, 108 + i * 64, 996], lw: 2 });
  barrel(1000, 1600, 1, '#4a3a2a'); smokeColumn(1000, 1460, 380, '200,200,210', 0.18, 9);
  mat([[620, 1330], [760, 1330], [800, 1280], [600, 1280]], '#5a3a22', 'leather', { lw: 2.4 });
  chain(560, -100, 700); chain(1040, -100, 520);
  lightPool(700, 1500, 700, '#ff7a1a', 0.35);
});
FG.forge = () => FG.pillars('#060302');
enrich('town', (o, y) => {
  // market stalls with awnings, crowd, fountain, pigeons
  for (const [x, c] of [[120, '#b03a2a'], [960, '#2a6a8a']]) { ctx.fillStyle = '#4a2e1a'; ctx.fillRect(x - 110, 1260, 14, 200); ctx.fillRect(x + 96, 1260, 14, 200); for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? c : '#f0e8d8'; P([[x - 120 + k * 40, 1250], [x - 80 + k * 40, 1250], [x - 80 + k * 40, 1300], [x - 120 + k * 40, 1300]]); ctx.fill(); } mat([[x - 110, 1400], [x + 110, 1400], [x + 110, 1460], [x - 110, 1460]], '#6a4428', 'leather', { lw: 2, spec: false }); for (let k = 0; k < 5; k++) { ell(x - 80 + k * 40, 1392, 18, 14); ctx.fillStyle = ['#c83a2a', '#e8b02a', '#6a9a3a'][k % 3]; ctx.fill(); } }
  for (let i = 0; i < 7; i++) silhouette(260 + i * 90, 1320 + (i % 2) * 20, 210 + (i % 3) * 20, '#3a3440', 30 + i);
  const r = RNG(Math.floor(T * 4)); for (let i = 0; i < 6; i++) { ctx.fillStyle = '#5a5a62'; ell(300 + i * 90 + r() * 6, 1720 + (i % 2) * 30, 14, 10); ctx.fill(); }
  lightPool(540, 1720, 600, '#ffe8c0', 0.2);
});
enrich('nyc', (o, y) => {
  lamppost(120, 1700, 560, '#ffd59a'); lamppost(960, 1700, 560, '#ffd59a');
  // traffic glow & steam
  for (let i = 0; i < 10; i++) { const x = (i * 140 + T * 200) % (W + 300) - 150; glow(x, 1400, 50, i % 2 ? '#ff3a2a' : '#fff0c0', 0.5); }
  smokeColumn(300, 1500, 400, '200,200,220', 0.15, 3);
  for (let i = 0; i < 6; i++) silhouette(180 + i * 150, 1460, 180, '#14141c', 40 + i);
});
enrich('hospital', (o, y) => {
  // curtains, cabinet, IV stand
  for (let i = 0; i < 4; i++) { ctx.fillStyle = lg(i * 60, 0, i * 60 + 60, 0, [[0, '#8ab0b8'], [0.5, '#c8e0e4'], [1, '#8ab0b8']]); ctx.fillRect(i * 60 - 60, 200, 64, 1180); }
  mat([[880, 1380], [1080, 1380], [1080, 1000], [880, 1000]], '#e8eef0', 'metal', { lw: 2.4, spec: false });
  ctx.fillStyle = '#c0c8cc'; ctx.fillRect(120, 500, 8, 900); mat([[90, 520], [160, 520], [150, 640], [100, 640]], '#e0f0ff', 'cloth', { lw: 2 });
  lightPool(380, 1500, 500, '#ffffff', 0.3);
});
enrich('vampire', (o, y) => {
  // rooftop edge with a gargoyle, glowing windows
  mat([[-100, 1500], [1180, 1500], [1180, 1560], [-100, 1560]], '#2a1a20', 'metal', { lw: 2.4, spec: false });
  ctx.fillStyle = '#100810'; P([[880, 1500], [900, 1380], [960, 1330], [1010, 1360], [1000, 1420], [1040, 1500]]); ctx.fill(); glow(965, 1360, 30, '#ff2a2a', 0.8);
  for (let i = 0; i < 6; i++) silhouette(120 + i * 170, 1300, 170, '#0a0408', 60 + i);
  fog(1500, 300, '#5a1a2a', 0.3, 31);
});
enrich('ruins', (o, y) => {
  // burning wreck, rebar, tattered flag
  ctx.save(); ctx.translate(900, 1560); mat([[-140, 0], [140, 0], [120, -80], [40, -130], [-80, -120], [-140, -60]], '#2a2224', 'metal', { lw: 2.4 }); ctx.restore(); flame(880, 1450, 1.6, 3); flame(930, 1440, 1.2, 4); smokeColumn(900, 1400, 900, '30,24,24', 0.4, 8);
  ctx.strokeStyle = '#3a2a24'; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(140 + i * 20, 1560); ctx.lineTo(120 + i * 30, 1360 - i * 20); ctx.stroke(); }
  ctx.fillStyle = DOOM.green; P([[80, 1100], [200, 1120 + Math.sin(T * 3) * 10], [190, 1190], [80, 1180]]); ctx.fill(); ctx.fillStyle = '#2a2a2a'; ctx.fillRect(70, 1100, 10, 460);
});
FG.ruins = () => FG.rocks('#0a0606', '#ff8a3a');
enrich('cosmic', (o, y) => {
  const r = RNG(9); for (let i = 0; i < 14; i++) { const x = r() * W, yy = r() * H, a = T * 0.2 + i; rock(x + Math.cos(a) * 10, yy + Math.sin(a) * 10, 20 + r() * 40, 14 + r() * 30, '#2a2440', i); }
});
enrich('battleworld', (o, y) => { const r = RNG(5); for (let i = 0; i < 9; i++) { const x = r() * W, yy = 200 + r() * 700 + Math.sin(T + i) * 14; rock(x, yy, 40 + r() * 60, 30 + r() * 40, '#4a3a5a', i); } ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 3; i++) { ctx.strokeStyle = rgba(['#7affb0', '#b08aff', '#5ac8ff'][i], 0.12); ctx.lineWidth = 80; ctx.beginPath(); ctx.moveTo(-200, 300 + i * 90); ctx.bezierCurveTo(300, 100 + Math.sin(T + i) * 60, 700, 500, 1300, 250 + i * 80); ctx.stroke(); } ctx.restore(); });
