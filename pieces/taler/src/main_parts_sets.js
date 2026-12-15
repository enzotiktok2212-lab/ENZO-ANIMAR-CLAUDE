// ---------- escenarios ----------
// Lindenstraße (X = 0): calle a lo largo de z, línea en x = 0; casas izq. x = -36 / der. x = 36; mi casa en (0, -150) fachada a +z (frente z = -141).
// Gigantes: Petryk (-105, -55), Papa Frita (105, -55). Jardín trasero z ≈ -190. Mi cuarto en X = 3000.
const XM = { brick: [await pbrMat('red_brick', 3, { color: 0xd8b0a0 }), await pbrMat('medieval_red_brick', 3, { color: 0xe0b8a8 })],
  plaster: [0xf2d27a, 0x9ac8d8, 0xf0a890, 0xb8d8a0, 0xe8c4d8, 0xf4ece0].map(c => mat(c, { roughness: .85 })), stone: mat(0xa8a49c, { roughness: .85 }),
  roof: await pbrMat('red_slate_roof_tiles_01', 4), roofCu: mat(0x5aa08a, { roughness: .6, metalness: .3 }), cobble: await pbrMat('cobblestone_square', 30), pavers: await pbrMat('square_pavers', 12) };
const LS = await lindenstrasse(scene, 0, XM); const HAUS = LS.HAUS;
const ZIX = 3000; const ZI = zimmerLinie(scene, ZIX);
const SETS = { LS: LS.g, ZI: ZI.g };
for (const k in SETS) outline(SETS[k], OS);
// ---------- reparto ----------
const ich = makeIch(scene), oma = makeOmaG(scene), luca = makeLuca(scene), wendt = makeWendt(scene), post = makePostbote(scene);
kitFace(ich, 'hero'); kitFace(oma, 'girl'); kitFace(luca, 'kid'); kitFace(wendt, 'mustache'); kitFace(post, 'plain');
const EX = Array.from({ length: 22 }, (_, i) => makeExtra(scene, i + 60)); EX.forEach((c, i) => kitFace(c, ['girl', 'plain', 'girl', 'hero', 'girl', 'mustache'][i % 6]));
const CR = EX; const MAIN = [ich, oma, luca, wendt, post]; const POOL = [...MAIN, ...EX];
const BLOBT = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.5, 'rgba(0,0,0,.26)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
POOL.forEach(c => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), new THREE.MeshBasicMaterial({ map: BLOBT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); b.rotation.x = -Math.PI / 2; b.position.y = .06; b.renderOrder = 1; c.root.add(b); c.blob = b; });
// ---------- criaturas ----------
const PET = hase(scene, { look: 'smug', seed: 1, scale: 1 }), PF = kartoffel(scene, { seed: 3, salt: 1, scale: 1 });
const HCOL = [['#f4f0ea', '#ffffff'], ['#8a8a94', '#e8e8ee'], ['#ff8ab8', '#ffe8f0'], ['#c8945a', '#f8ead8'], ['#f2a43c', '#fbf4ea'], ['#f8e070', '#fffbe8'], ['#6a5a4a', '#d8c8b8'], ['#ffffff', '#f4f4f4']];
const HATS = [null, 'bow', 'glasses', 'scarf', null, 'cap', 'bow', null];
const HASEN = Array.from({ length: 30 }, (_, i) => hase(scene, { col: HCOL[i % 8][0], belly: HCOL[i % 8][1], seed: 10 + i, hat: HATS[(i * 3) % 8], look: i % 5 === 0 ? 'smug' : 'cute' }));
const KCOL = ['#e8b464', '#d8a058', '#f0c47a', '#c89050', '#e8c070'], KHAT = [null, 'beret', 'straw', 'bandana', null, null], SNK = [[0x7a5ad8, 0xffffff], [0xd82a2a, 0xffffff], [0x2a8ad8, 0xffffff], [0x3ab85a, 0xffffff], [0xf6d02a, 0x1a1a1a]];
const KARTS = Array.from({ length: 30 }, (_, i) => kartoffel(scene, { col: KCOL[i % 5], seed: 40 + i, hat: KHAT[i % 6], sneak: SNK[i % 5], cloth: i % 3 ? undefined : false }));
const NEU = hase(scene, { col: '#4a3a7a', belly: '#a898c8', inner: 0xc8a8e8, iris: 0xd81a2a, brow: 0x1a1030, seed: 77, look: 'smug' });
const HH = herde(scene, 'hase', 900, [0xf4f0ea, 0x8a8a94, 0xff8ab8, 0xc8945a, 0xf2a43c, 0xf8e070, 0xffffff]), KH = herde(scene, 'kartoffel', 900, [0xffffff, 0xf0d8b0, 0xe8c8a0]);
const CRE = [PET, PF, ...HASEN, ...KARTS, NEU];
CRE.forEach(c => { c.base = c.spec.scale; c.root.visible = false; outline(c.root, OC * .8); });
const csc = (c, s) => { c.root.scale.setScalar(s); c.spec.scale = s; return c; };
const putC = (c, x, y, z, ry = 0, s = c.base) => { c.root.visible = true; c.root.position.set(x, y, z); c.root.rotation.set(0, ry, 0); csc(c, s); return c; };
// ---------- atrezo ----------
const PROPS = [];
const P_ = o => { if (!o.parent) scene.add(o); PROPS.push(o); return o; };
// zanahoria suelta (la de la Oma) y patata suelta
const KAR = P_(new THREE.Group()); { const c = new THREE.Mesh(new THREE.ConeGeometry(.32, 1.9, 10), mat(0xf07a1a, { roughness: .55 })); c.rotation.x = PI; c.position.y = -.2; KAR.add(c); for (let q = 0; q < 4; q++) { const l = cyl(.04, .08, 1.1, mat(0x3a9a3a), 4, KAR, (q - 1.5) * .1, 1.2, 0); l.rotation.z = (q - 1.5) * .3; } }
// caja con 40 zanahorias y caja con 40 bolsas de Pommes (paquetes del cartero)
const KISTE = P_(new THREE.Group()); { const wd = mat(0xb8885a, { roughness: .8 }); box(4, 1.6, 3, wd, .08, KISTE, 0, .8, 0); for (let i = 0; i < 20; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.2, 1.4, 8), mat(0xf07a1a, { roughness: .6 })); c.position.set(-1.6 + (i % 5) * .8, 1.9, -1 + (i / 5 | 0) * .66); c.rotation.set(PI + .3, 0, (i % 3 - 1) * .3); KISTE.add(c); const l = cyl(.03, .06, .7, mat(0x3a9a3a), 4, KISTE, c.position.x, 2.9, c.position.z); } }
const TUETEN = P_(new THREE.Group()); { const wd = mat(0xb8885a, { roughness: .8 }); box(4, 1.6, 3, wd, .08, TUETEN, 0, .8, 0); for (let i = 0; i < 12; i++) { const b = G0(TUETEN, -1.5 + (i % 4) * 1, 1.6, -.9 + (i / 4 | 0) * .9); box(.8, 1.3, .5, mat(0xd82a2a, { roughness: .5 }), .06, b, 0, .65, 0); for (let q = 0; q < 5; q++) { const f = box(.12, .8, .12, mat(0xf8d040, { roughness: .6 }), .02, b, (q - 2) * .13, 1.5, 0); f.rotation.z = (q - 2) * .1; } } }
function G0(p, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }
// altavoz JBL (pequeño, cilíndrico, naranja, con rejilla y logo)
const JBL = P_(new THREE.Group()); { const body = cyl(.7, .7, 2.6, mat(0xf26a1a, { roughness: .45 }), 24, JBL, 0, 0, 0); body.rotation.z = PI / 2; const gr = canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#e85a10'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 2; y < h; y += 5) for (let x = (y / 5 % 2) * 2.5; x < w; x += 5) { c.beginPath(); c.arc(x, y, 1.2, 0, 7); c.fill(); } });
  const sk = cyl(.72, .72, 2.2, mat(0xffffff, { map: gr, roughness: .7 }), 24, JBL, 0, 0, 0); sk.rotation.z = PI / 2; for (const s of [-1, 1]) { const cap_ = cyl(.74, .74, .22, mat(0x2a2a2a, { roughness: .4 }), 24, JBL, s * 1.25, 0, 0); cap_.rotation.z = PI / 2; const pas = cyl(.45, .45, .06, mat(0x3a3a3a, { metalness: .4, roughness: .3 }), 20, JBL, s * 1.37, 0, 0); pas.rotation.z = PI / 2; }
  const lg = textPlane(.9, .45, 90, 45, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(0, 0, w, h, 8); c.fill(); c.fillStyle = '#f26a1a'; c.font = `700 30px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('JBL', w / 2, h / 2 + 1); }); lg.position.set(0, 0, .74); JBL.add(lg); JBL.userData.pas = JBL.children.filter(m => m.geometry?.parameters?.radiusTop === .45); }
// cristales rotos
const SHARDS = Array.from({ length: 22 }, (_, i) => { const sh = new THREE.Shape(); const r = RNG(i + 3); sh.moveTo(0, 0); sh.lineTo(.4 + r() * .6, r() * .3); sh.lineTo(r() * .5, .5 + r() * .7); sh.closePath(); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshPhysicalMaterial({ color: 0xbfe0ff, roughness: .05, metalness: .2, transparent: true, opacity: .75, side: THREE.DoubleSide, clearcoat: 1 })); scene.add(m); return P_(m); });
const CONF = Array.from({ length: 90 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.3, .45), new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xffffff, 0xf07a1a, 0xff4a8a, 0x8ad84a, 0xd82a2a][i % 6], side: THREE.DoubleSide })); scene.add(p); return P_(p); });
const DUST = Array.from({ length: 20 }, () => P_(sphere(1, mat(0xd8c8a8, { roughness: 1, transparent: true, opacity: .6, depthWrite: false }), scene, 0, 0, 0, 10, 8)));
const SWEAT = Array.from({ length: 3 }, () => P_(sphere(.16, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .85 }), scene, 0, 0, 0, 10, 8)));
const TEAR = Array.from({ length: 4 }, () => P_(sphere(.14, mat(0x9fd8ff, { roughness: .05, transparent: true, opacity: .9 }), scene, 0, 0, 0, 10, 8)));
// luces de fiesta (pista de baile final): focos de colores sobre postes
const DISCO = P_(new THREE.Group()); { for (let i = 0; i < 8; i++) { const z = 90 - i * 30; for (const s of [-1, 1]) { const b = sphere(.9, glowM([0xff4a8a, 0x3ad8ff, 0xffd23f, 0x8aff4a][(i + (s > 0 ? 2 : 0)) % 4], 2.6), DISCO, s * 18, 21, z, 12, 8); } } const ball = sphere(3, mat(0xd8dce4, { metalness: 1, roughness: .15 }), DISCO, 0, 30, 0, 24, 16); DISCO.userData.ball = ball; }
