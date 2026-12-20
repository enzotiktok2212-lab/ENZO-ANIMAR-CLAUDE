// nubes (que NUNCA se mueven: el cielo es hielo pintado) y luz de HDRI de invierno
const NUBEN = await cloudLayer({ n: 34, y: 220, r: 760, size: [160, 320], opacity: .9 }); scene.add(NUBEN.group); ocultarEnAO(ao, () => NUBEN.sprites); NUBEN.update(0);
NUBEN.sprites.forEach(s => s.material.color && s.material.color.setRGB(.82, .84, .88));
const ENV = await loadEnv(renderer, ['snowy_park_01', 'winter_evening', 'snowy_forest_path_01', 'qwantani_night_puresky', 'fireplace', 'comfy_cafe', 'small_empty_house', 'school_hall', 'kloppenheim_06_puresky']);
const ENVK = { day: ENV.snowy_park_01, eve: ENV.winter_evening, forest: ENV.snowy_forest_path_01, night: ENV.qwantani_night_puresky, fire: ENV.fireplace, cafe: ENV.comfy_cafe, room: ENV.small_empty_house, school: ENV.school_hall, blue: ENV.kloppenheim_06_puresky || ENV.snowy_park_01 };
const setEnv = (k, i = .42) => { if (!HQ) return; scene.environment = ENVK[k] || ENVK.day; scene.environmentIntensity = i; };
// ---------- escenarios ----------
const ROOFW = mat(0xffffff, { map: (() => { const t = snowT(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t; })(), roughness: .9 });
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })],
  plaster: [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }),
  roof: ROOFW, roofCu: mat(0x7ab0a0, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30, { color: 0xdfe6f0 }), pavers: await pbrMat('square_pavers', 12, { color: 0xe8eef6 }) };
const STX = 0, BHX = 3000, KUX = 4000, KLX = 4600, ZIX = 5500, MBX = 6500, BAX = 7000;
const UY = -36;   // suelo de la ciudad de abajo
// ===== ARRIBA: la ciudad sobre el lago helado =====
const ST = await marktplatz(scene, STX, XM); ST.GL.visible = false; ST.BU.g.visible = false; ST.ST[2].visible = false; (ST.BR.g || ST.BR).visible = false;
const ICE = iceMat({ rep: 120, opacity: .58 }), ICEP = iceMat({ rep: 9, opacity: .52, seed: 5 });
const GROUND = ST.g.children[0]; GROUND.material = ICE; GROUND.receiveShadow = true; const PLAZA = ST.plaza; PLAZA.material = ICEP; PLAZA.position.y = .03;
ST.g.children.forEach(o => { if (o.geometry?.type === 'RingGeometry') o.visible = false; });
const SUMTREES = []; ST.g.traverse(o => { if (o.userData?.leaves) SUMTREES.push(o.parent); }); SUMTREES.forEach(t => t.visible = false);
const WINT = new THREE.Group(); ST.g.add(WINT);
[[-50, 0], [50, -14], [-12, 40], [14, 42], [-56, 30], [56, 20]].forEach(([x, z], i) => tanne(WINT, x, z, 1.4, 60 + i, { deco: false, tilt: 0 }));
for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1, z = 50 - (i >> 1) * 5.6; const d = sphere(1, SNOW, WINT, s * 58.6, 0, z, 12, 8); d.scale.set(2 + (i % 3), .9 + (i % 2) * .4, 2.2); }
for (let i = 0; i < 22; i++) { const x = -55 + i * 5.2; const d = sphere(1, SNOW, WINT, x, 0, 56.5, 12, 8); d.scale.set(2.4, .8 + (i % 3) * .3, 1.6); }
const MURK = murk(ST.g, 2400, -1.4, .4);
// la grieta con forma de Herr Wamsler en mitad de la plaza
const RISS = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshBasicMaterial({ map: crackT(7), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); RISS.rotation.x = -PI / 2; RISS.position.set(6, .08, 16); RISS.userData.noAO = true; ST.g.add(RISS);
const METZ = metzgerei(ST.g, 58.2, 8, -PI / 2);
const KANONE = schneekanone(ST.g, 0, -40, 0); KANONE.g.visible = false;
const TURM = kirchturm(ST.g, -40, -116, XM, 78); const TURMTOP = V(-40, 80, -116);
const BHA = bootshaus(ST.g, 34, -122, -.3, false);
const HIM = himmelDecke(ST.g, 170, { hx: -40, hz: -116, R: 6, cx: -6, cz: -126 }); HIM.g.visible = false;
// nieve que tapa el hielo calle a calle (franjas), y el último trozo libre (donde se pone Oma Hilde)
const LAST = V(4, 0, 18);
const STREIF = Array.from({ length: 9 }, (_, i) => { const m = schneeDecke(ST.g, 150, 19); m.position.set(0, .25, 58 - i * 19); m.visible = false; return m; });
const LETZT = (() => { const g = new THREE.Group(); ST.g.add(g); const r = 7; for (let i = 0; i < 4; i++) { const m = schneeDecke(g, i % 2 ? 150 : 150, 1); m.scale.set(1, 1, 1); } g.clear();
  const a = schneeDecke(g, 150, 80); a.position.set(0, .26, LAST.z - 40 - r); const b = schneeDecke(g, 150, 80); b.position.set(0, .26, LAST.z + 40 + r); const c = schneeDecke(g, 75 - r, r * 2); c.position.set(-37.5 - r / 2 + LAST.x / 2, .26, LAST.z); const d = schneeDecke(g, 75 - r, r * 2); d.position.set(37.5 + r / 2 + LAST.x / 2, .26, LAST.z);
  g.visible = false; return g; })();
const FOGP = fogPad(ST.g, 8); FOGP.position.set(0, .09, 0); FOGP.visible = false;
// ===== ABAJO: la ciudad bajo el hielo (misma plaza, gris-azul, sin sol) =====
const XM2 = { ...XM, roof: mat(0xb8c4d0, { roughness: .9 }) };
const UT = await marktplatz(scene, STX, XM2); UT.g.position.y = UY; UT.GL.visible = false; UT.BU.g.visible = false; (UT.BR.g || UT.BR).visible = false;
UT.g.children.forEach(o => { if (o.geometry?.type === 'RingGeometry') o.visible = false; }); UT.g.traverse(o => { if (o.userData?.leaves) o.parent.visible = false; });
UT.g.children[0].material = mat(0x3a5470, { roughness: .3, map: (() => { const t = frostT(21, 'rgba(120,150,180,1)'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(120, 120); return t; })() });
const UMETZ = metzgerei(UT.g, 58.2, 8, -PI / 2, 'METZGEREI'); const USCHULE = (() => { const s = textPlane(12, 2, 960, 160, (c, w, h) => { c.fillStyle = '#3a4a5e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8d4e0'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'SCHULE', w / 2, h / 2 + 4, 100, '#e8eef4'); }); s.position.set(-58.1, 11, -20); s.rotation.y = PI / 2; UT.g.add(s); return s; })();
tintUnder(UT.g, .6, .72);
const ULAMP = new THREE.PointLight(0x9ac0ff, 0, 90, 1.2); scene.add(ULAMP);
// ===== interiores =====
const BH = (() => { const g = new THREE.Group(); scene.add(g); g.position.x = BHX; const lake = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), iceMat({ rep: 60, opacity: 1 })); lake.material.transparent = false; lake.rotation.x = -PI / 2; lake.receiveShadow = true; g.add(lake);
  const B = bootshaus(g, 0, 0, 0, true); for (let i = 0; i < 8; i++) tanne(g, -70 + i * 20, -60 - (i % 3) * 10, 1.4, 300 + i); return { g, B }; })();
const KU = omaKueche(scene, KUX); const PK = [postkarte(KU.g, true), postkarte(KU.g, true), postkarte(KU.g, false)]; PK.forEach((p, i) => { p.position.set(-5 + i * 3.6, 9, -12.7); p.rotation.z = (i - 1) * .08; });
const KL = klasse(scene, KLX); KL.nm.visible = false; const TAFEL = tafel(KL.g, (c, w, h) => { c.fillStyle = '#26382c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f4f4ec'; c.lineWidth = 6; c.beginPath(); c.moveTo(40, 120); c.lineTo(760, 120); c.stroke();
  for (let i = 0; i < 5; i++) { const x = 120 + i * 140; c.beginPath(); c.arc(x, 200, 26, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x, 226); c.lineTo(x, 290); c.moveTo(x - 30, 160); c.lineTo(x, 236); c.lineTo(x + 30, 160); c.stroke(); }
  txt(c, 'DIE GEISTER', w / 2, 66, 62, '#f4f4ec'); txt(c, 'HUNGER?', 640, 300, 44, '#ffe07a'); }); TAFEL.position.set(0, 8.6, -16.3);
const ZI = zimmer(scene, ZIX, 0, { ice: true, iceOp: .42, duvet: 0x2a8a4a, poster: (c, w, h) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, w, h); txt(c, 'EIS', w / 2, 120, 110, '#1a3a8a'); txt(c, 'HOCKEY', w / 2, 230, 80, '#1a3a8a'); c.fillStyle = '#1a3a8a'; c.fillRect(60, 280, 180, 20); } });
const ZU = zimmer(scene, ZIX, -18, { ice: true, iceOp: .5, wall: '#7e90a6', wall2: '#72849a', duvet: 0x5a6e88, ceilCol: 0x8a9aae, night: true, seed: 8 }); ZU.g.children.forEach(o => { if (o.isMesh && o.position.y > 14) o.visible = false; });
tintUnder(ZU.g, .5, .8); const ZUSCHNEE = schneeDecke(ZU.g, 29, 21); ZUSCHNEE.position.y = .3;
const ZD = zimmer(scene, ZIX, -36, { wall: '#4a586a', wall2: '#424e60', duvet: 0x3a4658, night: true }); ZD.g.children.forEach(o => { if (o.isMesh && o.position.y > 14) o.visible = false; }); tintUnder(ZD.g, .6, .55);
const FOGZ = fogPad(ZI.g, 7); FOGZ.position.set(2, .1, 4);
const MB = zimmer(scene, MBX, 0, { wall: '#f0e0c8', wall2: '#e4d0b4', duvet: 0x8a1a2a, night: true }); const ENTE = entchen(MB.g); ENTE.position.set(-14, 3.2, -9); box(3, 3.2, 3, mat(0x6a4a2a), .1, MB.g, -14, 1.6, -9);
const BA = zimmer(scene, BAX, 0, { ice: true, iceOp: .5, wall: '#dff0f0', wall2: '#cfe6ea', seed: 9 }); [BA.bed, BA.chair, BA.desk].forEach(o => o.visible = false); const WANNE = badewanne(BA.g); WANNE.position.set(-4, 0, -3);
const BASCHNEE = schneeDecke(BA.g, 14, 20); BASCHNEE.position.set(7.5, .3, 0); BASCHNEE.visible = false;
const SETS = { ST: ST.g, UT: UT.g, BH: BH.g, KU: KU.g, KL: KL.g, ZI: ZI.g, ZU: ZU.g, ZD: ZD.g, MB: MB.g, BA: BA.g };
for (const k of ['ST', 'UT', 'BH', 'KU', 'KL', 'ZI', 'MB', 'BA']) outline(SETS[k], OS);
// ventanas con luz cálida de noche
scene.traverse(o => { if (o.isMesh && o.material?.isMeshPhysicalMaterial && o.material.color?.getHex() === 0x2a4058) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .42; o.material.depthWrite = false; } });
// ---------- reparto ----------
const mats = makeMats(scene), freund = makeFreund(scene), hilde = makeHilde(scene), guenther = makeGuenther(scene), wamsler = makeWamsler(scene), duerr = makeDuerr(scene), mayor = makeMayor(scene), mayorPJ = makeMayorPJ(scene), lehrerin = makeLehrerin(scene), maedchen = makeMaedchen(scene);
kitFace(mats, 'hero'); kitFace(freund, 'kid'); kitFace(hilde, 'girl'); kitFace(guenther, 'mustache'); kitFace(wamsler, 'mustache'); kitFace(duerr, 'plain'); kitFace(mayor, 'mustache'); kitFace(mayorPJ, 'mustache'); kitFace(lehrerin, 'girl'); kitFace(maedchen, 'kid');
const KIDS = Array.from({ length: 22 }, (_, i) => makeKind(scene, i)); KIDS.forEach((c, i) => kitFace(c, ['kid', 'hero', 'girl', 'kid', 'plain', 'girl'][i % 6]));
const ELT = Array.from({ length: 12 }, (_, i) => makeElter(scene, i)); ELT.forEach((c, i) => kitFace(c, ['plain', 'girl', 'mustache', 'girl', 'plain', 'girl'][i % 6]));
const GEIST = Array.from({ length: 34 }, (_, i) => makeGeist(scene, i)); GEIST.forEach((c, i) => kitFace(c, ['plain', 'kid', 'girl', 'mustache', 'plain', 'girl'][i % 6]));
const PALE = Array.from({ length: 3 }, (_, i) => makeGeist(scene, 40 + i, 1)); PALE.forEach(c => kitFace(c, 'plain'));
const CR = KIDS; const MAIN = [mats, freund, hilde, guenther, wamsler, duerr, mayor, mayorPJ, lehrerin, maedchen]; const POOL = [...MAIN, ...KIDS, ...ELT, ...GEIST, ...PALE];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .1; b.renderOrder = 4; c.root.add(b); c.blob = b; });
// ---------- atrezo ----------
const PROPS = [];
function P_(o) { if (!o.parent) scene.add(o); PROPS.push(o); return o; }
const SCHAUF = Array.from({ length: 4 }, () => P_(schaufel(scene))), ANGEL = P_(angel(scene)), BOHR = P_(eisbohrer(scene)), DECKE = P_(decke(scene)), BALL = P_(fussball(scene)), STOCK2 = null;
const HAUF = Array.from({ length: 6 }, (_, i) => P_(schneehaufen(scene, 1 + (i % 3) * .4)));
const PKH = P_(new THREE.Group()); postkarte(PKH, true); const PKS = P_(new THREE.Group()); postkarte(PKS, true, true);
const TASSE = P_(tasse(scene, 0xf4f0e8)), LAMPE = P_(taschenlampe(scene)), BUCH = P_(buch(scene, 'TIERE IM EIS', '#2a6ad8'));
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xd8202a, 0x1aa83a, 0xff4a8a, 0x2a6ad8][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xf4f8ff, { roughness: 1, transparent: true, opacity: .7, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
const BREATH = Array.from({ length: 8 }, () => P_(sphere(.5, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .3, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const ICESH = Array.from({ length: 24 }, (_, i) => P_(box(.5 + (i % 3) * .3, .12, .4 + (i % 2) * .3, new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: .05, transparent: true, opacity: .8 }), .04, scene, 0, 0, 0)));
const SNOWF = aire(scene, 900);
const TL = new THREE.PointLight(0xfff0c8, 0, 26, 1.4); scene.add(TL);
const KNOCK = new THREE.PointLight(0xbfe0ff, 0, 18, 1.4); scene.add(KNOCK);
