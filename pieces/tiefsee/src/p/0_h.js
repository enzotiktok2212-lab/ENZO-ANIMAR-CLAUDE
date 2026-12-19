// ===== ayudas de TIEFSEE (escenarios por plano, pantallas, atrezo extra) =====
const TY = 1.25;                                       // suelo del túnel de cristal (z 64.5 … 75.5, eje z = 70)
const cyp = (x, y, z) => V(CYX + x, y, z), crp = (x, y, z) => V(CRX + x, y, z), arp = (x, y, z) => V(ARX + x, y, z), sap = (x, y, z) => V(SAX + x, y, z), hgp = (x, y, z) => V(HGX + x, y, z), sfp = (x, y, z) => V(SFX + x, y, z);
// ---------- atrezo extra ----------
// pantalla pública del túnel, altavoces, cartel SCHUTZKUPPEL, cartel SCHULE en una torre
const TSCR_G = new THREE.Group(); KO.g.add(TSCR_G); TSCR_G.position.set(-40, TY, 65.4); cyl(.2, .2, 6, mat(0x5a6a78, { metalness: .6 }), 8, TSCR_G, 0, 3, 0); const TSG = new THREE.Group(); TSG.position.set(0, 8, .3); TSCR_G.add(TSG); const TSCR = screen(TSG, 7, 4, 420);
const LSP = [-70, -10, 50].map(x => { const g = new THREE.Group(); g.position.set(x, 13.4, 70); KO.g.add(g); const h = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.2, 14, 1, true), mat(0xe8e8e8, { side: THREE.DoubleSide, metalness: .4 })); h.rotation.x = PI / 2 + .5; h.position.z = 1; g.add(h); box(1, 1, 1, mat(0x3a3a3a), .2, g, 0, 0, 0); return g; });
const SCHUTZ = label(12, 2.6, 'SCHUTZKUPPEL →', { bg: '#0a4a2a', fg: '#ffffff', border: '#3aff8a', glow: 1 }); SCHUTZ.position.set(-100, 10, 65); KO.g.add(SCHUTZ);
const SCHUTZ2 = SCHUTZ.clone(); SCHUTZ2.position.set(60, 10, 65); KO.g.add(SCHUTZ2);
{ const sl = label(12, 2.4, 'SCHULE', { bg: '#ffffff', fg: '#2a6ad8', border: '#2a6ad8', glow: .5 }); sl.position.set(-24, 34, -71.7); KO.g.add(sl); }
// campo de fútbol en ruinas en la costa de la superficie
{ const g = new THREE.Group(); g.position.set(SFX - 110, 2.05, -360); SF.g.add(g); const ft = canvasTex(512, 330, (c, w, h) => { c.fillStyle = '#6a6e58'; c.fillRect(0, 0, w, h); const r = RNG(4); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(60,58,50,${r() * .5})`; c.beginPath(); c.arc(r() * w, r() * h, r() * 14, 0, 7); c.fill(); } c.strokeStyle = 'rgba(220,220,210,.7)'; c.lineWidth = 5; c.strokeRect(12, 12, w - 24, h - 24); c.beginPath(); c.moveTo(w / 2, 12); c.lineTo(w / 2, h - 12); c.stroke(); c.beginPath(); c.arc(w / 2, h / 2, 44, 0, 7); c.stroke(); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(105, 68), mat(0xffffff, { map: ft, roughness: 1 })); p.rotation.x = -PI / 2; g.add(p);
  for (const s of [-1, 1]) { for (const z of [-4, 4]) cyl(.3, .3, 5, mat(0xd8d8d0), 6, g, s * 52, 2.5, z); const cb = cyl(.3, .3, 8, mat(0xd8d8d0), 6, g, s * 52, 5, 0); cb.rotation.x = PI / 2; } SF.FIELD = g; }
// rocas para el derrumbe (flashback) y para que el brazo las levante
const FROCKS = Array.from({ length: 8 }, (_, i) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: [0x5a5650, 0x6a6458, 0x4e4a46][i % 3], roughness: .95, flatShading: true })); m.castShadow = true; return P_(m); });
// chispas de soldar, nube de óxido y burbujas: reutilizan DUST/BUB
const SPARK = P_(sphere(.4, new THREE.MeshBasicMaterial({ color: 0xfff0a0 }), scene, 0, 0, 0, 8, 6));
const SPL = new THREE.PointLight(0x9ae8ff, 0, 40, 1.5); scene.add(SPL);
// mitades del bote salvavidas (cuando el monstruo lo rompe)
const BOOT2 = [0, 1].map(s => { const g = new THREE.Group(); const m = new THREE.MeshPhysicalMaterial({ color: 0xff6a1a, roughness: .4, side: THREE.DoubleSide }); const h = new THREE.Mesh(new THREE.SphereGeometry(3, 18, 10, s * PI, PI), m); h.scale.set(1, .5, 2.2); g.add(h); return P_(g); });
// taza de cacao de Lotte (cocina)
const KAKAO = P_(new THREE.Group()); { cyl(.6, .55, 1.2, mat(0x2ad8c8, { roughness: .4 }), 14, KAKAO, 0, .6, 0); const hd = new THREE.Mesh(new THREE.TorusGeometry(.4, .1, 6, 12), mat(0x2ad8c8)); hd.position.set(.7, .6, 0); KAKAO.add(hd); cyl(.5, .5, .1, mat(0x6a3a1a), 12, KAKAO, 0, 1.15, 0); }
// prismáticos
const FERN = P_(new THREE.Group()); { for (const s of [-1, 1]) { const t = cyl(.3, .36, 1.1, mat(0x1a1a1a, { roughness: .4 }), 12, FERN, s * .38, 0, 0); t.rotation.x = PI / 2; } box(.3, .3, .5, mat(0x2a2a2a), .1, FERN, 0, 0, 0); }
// planos (rollos) que se sacan de la estantería
const ROLLE = P_(new THREE.Group()); { const r = cyl(.45, .45, 3.2, mat(0xf2e2b8, { roughness: .9 }), 12, ROLLE); r.rotation.z = PI / 2; }
// bolsa de brötchen (en la mano)
const BROT = P_(new THREE.Group()); { box(1.4, 1.7, 1.0, mat(0xd8b480, { roughness: .9 }), .1, BROT, 0, 0, 0); for (let i = 0; i < 3; i++) { const b = sphere(.38, mat(0xc87a2a, { roughness: .6 }), BROT, -.35 + i * .35, .95, 0, 10, 8); b.scale.y = .7; } }
// cesta de algas (papá)
const KORB = P_(new THREE.Group()); { cyl(1.4, 1.1, 1.4, mat(0xb8884a, { roughness: .9 }), 14, KORB, 0, .7, 0); for (let i = 0; i < 8; i++) { const l = box(.5, 1.6, .1, mat(0x3a8a2a, { roughness: .7 }), .05, KORB, Math.cos(i) * .7, 1.6, Math.sin(i) * .7); l.rotation.set(Math.sin(i) * .4, i, Math.cos(i) * .4); } }
// ---------- escenarios por plano ----------
function kueche(o = {}) { use('KO'); kitchen(o); sh(V(HX, 0, HZ), 26); }
function stadt(o = {}) { use('KO'); sea(o); sh(o.c ?? V(0, 0, 60), o.s ?? 80); }
function tun(o = {}) { use('KO'); sea({ fill: 40, ...o }); sh(o.c ?? V(0, 0, 70), 40); }
function ctrl(o = {}) { use('CR'); tech(.75, 45); sh(crp(0, 0, 0), 50); if (o.techs !== false) seatTechs(o.T ?? 0, o.n ?? 8, o.mood); if (o.alarm) CR.alarm(true, o.T ?? 0); }
function arch(o = {}) { use('AR'); inside(.85, 45); FILL.color.setRGB(1, .88, .7); sh(arp(0, 0, 0), 30); }
function hang(o = {}) { use('HG'); tech(.9, 40); sh(hgp(0, 0, 0), 50); }
function o2w(T, o = {}) { use('SA'); tech(.85, 40); SA.tick(T); sh(sap(0, 0, 0), 40); }
function surf(T, o = {}) { use('SF'); surface(o); SF.V.plume(T); sh(o.c ?? sfp(0, 0, -100), o.s ?? 140); if (o.rain) RAIN.visible = true; }
function cyn(o = {}) { use('CY'); o.clear ? sea({ deep: .45, ...o }) : deep(o); sh(o.c ?? cyp(0, 0, -100), o.s ?? 140); }
// técnicos en sus consolas (sentados, tecleando, mirando la pantalla)
const SEATS = []; for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) SEATS.push([[-23, -9, 9, 23][i], -8 + row * 9 + 3.6]);
function seatTechs(T, n = 8, mood = 'neutral') { for (let i = 0; i < n; i++) { const c = TECH[i], [x, z] = SEATS[[0, 1, 2, 3, 4, 5, 6, 7][i]]; sit(c, CRX + x, 2.95, z, PI, { T }, { aLx: 1.1 + Math.sin(T * 9 + i) * .08, aRx: 1.1 + Math.cos(T * 8 + i) * .08, aLe: 1.1, aRe: 1.1, headX: -.05, headY: Math.sin(T * .7 + i) * .15 }); cara(c, T + i, { expr: mood }); } }
function typing(c, L, i = 0) { return { aLx: 1.15 + Math.sin(L.T * 11 + i) * .08, aRx: 1.15 + Math.cos(L.T * 10 + i) * .08, aLe: 1.2, aRe: 1.2, aLz: -.15, aRz: -.15, headX: .25 }; }
// pantallas
const sonarDraw = (c, w, h, T, o = {}) => { ui(c, w, h, o.title ?? 'SONAR', '#3aff8a', '#021208'); c.strokeStyle = 'rgba(58,255,138,.5)'; c.lineWidth = 3; for (let r = 1; r <= 4; r++) { c.beginPath(); c.arc(w / 2, h * .56, r * h * .1, 0, 7); c.stroke(); }
  const a = T * 3; c.fillStyle = 'rgba(58,255,138,.25)'; c.beginPath(); c.moveTo(w / 2, h * .56); c.arc(w / 2, h * .56, h * .42, a, a + .6); c.closePath(); c.fill(); c.fillStyle = '#3aff8a'; c.beginPath(); c.arc(w / 2 + Math.cos(1.2) * h * .2, h * .56 + Math.sin(1.2) * h * .2, h * .025, 0, 7); c.fill();
  if (o.ping) { c.strokeStyle = `rgba(58,255,138,${1 - (T * 2 % 1)})`; c.beginPath(); c.arc(w / 2, h * .56, (T * 2 % 1) * h * .42, 0, 7); c.stroke(); } if (o.txt) { c.font = `700 ${h * .08}px ${FONT}`; c.fillStyle = '#3aff8a'; c.textAlign = 'center'; c.fillText(o.txt, w / 2, h * .95); } };
const warnDraw = (c, w, h, a, b, col = '#ffd23f', blink = 1) => { ui(c, w, h, 'WARNUNG', col, '#120a02'); if (blink > .5) { c.fillStyle = col; c.globalAlpha = .18; c.fillRect(0, h * .11, w, h * .89); c.globalAlpha = 1; } c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = col; c.beginPath(); c.moveTo(w / 2, h * .2); c.lineTo(w / 2 + h * .16, h * .48); c.lineTo(w / 2 - h * .16, h * .48); c.closePath(); c.fill(); c.fillStyle = '#120a02'; c.font = `700 ${h * .2}px ${FONT}`; c.fillText('!', w / 2, h * .38);
  c.fillStyle = '#ffffff'; c.font = `700 ${h * .12}px ${FONT}`; c.fillText(a, w / 2, h * .64); if (b) { c.font = `700 ${h * .08}px ${FONT}`; c.fillStyle = col; c.fillText(b, w / 2, h * .82); } };
const probeDraw = (c, w, h, rows, o = {}) => { ui(c, w, h, o.title ?? 'PROBEN', '#2ad8ff'); c.textBaseline = 'middle'; c.textAlign = 'center'; rows.forEach(([n, res, col], i) => { const y = h * (.24 + i * .24); c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(w * .3, y - h * .1, w * .4, h * .2); c.font = `700 ${h * .07}px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText(n, w / 2, y - h * .045);
  c.font = `700 ${h * .08}px ${FONT}`; c.fillStyle = col; c.fillText(res, w / 2, y + h * .05); }); if (o.k) { c.fillStyle = '#ffffff'; c.font = `700 ${h * .07}px ${FONT}`; c.textAlign = 'center'; c.fillText(o.k, w / 2, h * .9); } };
const valDraw = (c, w, h, rows, title = 'WASSERSONDE') => { ui(c, w, h, title, '#2ad8ff'); c.textBaseline = 'middle'; rows.forEach(([n, a, col], i) => { const x = w * (.5 + (i - (rows.length - 1) / 2) * .14); c.fillStyle = 'rgba(42,216,255,.12)'; c.fillRect(x - w * .065, h * .25, w * .13, h * .55); c.font = `700 ${h * .06}px ${FONT}`; c.textAlign = 'center'; c.fillStyle = '#9ae8ff'; c.fillText(n, x, h * .33); c.font = `700 ${h * (a.length > 8 ? .06 : .12)}px ${FONT}`; c.fillStyle = col; c.fillText(a, x, h * .56); }); };
const tempDraw = (c, w, h, T, warn = 0) => { ui(c, w, h, warn ? 'WARNUNG' : 'WASSERTEMPERATUR', warn ? '#ffd23f' : '#2ad8ff'); c.strokeStyle = warn ? '#ffd23f' : '#3aff8a'; c.lineWidth = 4; c.beginPath(); for (let x = 0; x < w; x += 6) { const y = h * .6 + Math.sin(x * .04 + T * 2) * h * .08 - (warn && x > w * .6 ? (x - w * .6) * .5 : 0); c.lineTo(x, y); } c.stroke();
  c.fillStyle = '#ffffff'; c.font = `700 ${h * .14}px ${FONT}`; c.textAlign = 'right'; c.fillText(warn ? 'TRÜB!' : '4,2 °C', w * .95, h * .3); if (warn && Math.floor(T * 4) % 2) { c.fillStyle = 'rgba(255,210,63,.35)'; c.fillRect(0, 0, w, h); } };
// contador de aire en los paneles laterales y la pantalla grande
const airPanels = (n, col = '#ff3a2a') => { CR.AIRL.draw('a' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN NOTLUFT', col, { size: .46 })); CR.AIRR.draw('a' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN NOTLUFT', col, { size: .46 })); };
const tScreen = (key, fn) => TSCR.draw(key, fn);
// caras
const worried = (c, T, k = 0) => cara(c, T, { expr: 'worried' });
// sonido de habla: boca con las palabras entre a y b
const say = (c, L, a, b, expr = 'talk') => talk(c, L.T, a, b, expr);
// de rodillas sobre el banco de la ventana (o cualquier superficie a la altura y)
function kneel(c, x, y, z, ry, L, pose = {}) { const s = c.spec.scale || 1; put(c, x, y - 1.02 * s, z, ry); actuar(c, 0, [[0, { lLx: -.05, lRx: -.05, lLk: 1.6, lRk: 1.6, ...pose }]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
const BY = 3.2, BZ = HZ - 8.6;   // banco de la ventana: asiento y = 3.2, z ≈ 141.4
// manojo de algas (en la mano de papá)
const ALGEN = P_(new THREE.Group()); for (let i = 0; i < 6; i++) { const l = box(.4, 2.6, .08, mat([0x3a8a2a, 0x5a9a2a][i % 2], { roughness: .7 }), .04, ALGEN, (i - 2.5) * .22, 1.2, 0); l.rotation.z = (i - 2.5) * .12; }
function handW(c, s) { c.root.updateMatrixWorld(true); return (s === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)); }

// agua aspirada hacia un punto (partículas que convergen): usa BUB
function suck(c, T, n = 90, o = {}) { BUB.visible = true; const r = RNG(o.seed ?? 6); for (let i = 0; i < 120; i++) { if (i >= n) { _bd.position.set(0, -999, 0); _bd.scale.setScalar(.001); } else { const k = (T * (o.v ?? .6) + r()) % 1, a = r() * PI * 2, rr = (o.r ?? 26) * (1 - k) + 1; const d = o.dir ?? V(0, 0, -1);
  _bd.position.set(c.x + Math.cos(a) * rr * (1 - k * .5), c.y + Math.sin(a) * rr * .7, c.z + d.z * (1 - k) * (o.len ?? 40) * -1); _bd.scale.setScalar(.8 + r() * .8); } _bd.updateMatrix(); BUB.setMatrixAt(i, _bd.matrix); } BUB.instanceMatrix.needsUpdate = true; }
// ventanas del Wasserwerk (se apagan)
const WWWIN = []; KO.WW.traverse(o => { if (o.isMesh && o.material?.emissiveIntensity > 0 && o.material.emissive?.getHex() === 0x9ae8ff) WWWIN.push(o); });
const wwLights = k => WWWIN.forEach(m => m.material.emissiveIntensity = .6 * k);
// fuente de agua potable (Trinkbrunnen) en el túnel
const TRINK = new THREE.Group(); KO.g.add(TRINK); TRINK.position.set(24, TY, 66.2); cyl(.9, 1.1, 3.6, mat(0xd8e2e8, { metalness: .4, roughness: .3 }), 14, TRINK, 0, 1.8, 0); cyl(1.4, 1.2, .5, mat(0xd8e2e8, { metalness: .4 }), 14, TRINK, 0, 3.8, 0);
const TRWAS = new THREE.Mesh(new THREE.TorusGeometry(.6, .1, 6, 16, PI), new THREE.MeshPhysicalMaterial({ color: 0xbff4ff, transparent: true, opacity: .7, roughness: 0 })); TRWAS.position.set(.2, 4.1, 0); TRINK.add(TRWAS); TRWAS.userData.noAO = true;
{ const l = label(5, 1, 'TRINKWASSER', { bg: '#0a2a3a', fg: '#9ae8ff', border: 0, glow: .8 }); l.position.set(0, 6.5, 0); TRINK.add(l); }
// rejilla de ventilación (LUFT) en el túnel con cintas que ondean
const VENT = new THREE.Group(); KO.g.add(VENT); VENT.position.set(36, 12.4, 70); { const b = cyl(2.2, 2.2, .6, mat(0x5a6a78, { metalness: .6 }), 20, VENT, 0, 0, 0); const RIB = []; for (let i = 0; i < 8; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(.35, 2.6), new THREE.MeshStandardMaterial({ color: [0x2ad8ff, 0xffffff][i % 2], side: THREE.DoubleSide })); const a = i / 8 * PI * 2; r.position.set(Math.cos(a) * 1.6, -1.5, Math.sin(a) * 1.6); VENT.add(r); RIB.push(r); } VENT.RIB = RIB; const l = label(4, 1, 'LUFT', { bg: '#0a2a3a', fg: '#ffffff', border: 0, glow: .8 }); l.position.set(0, -.8, 2.4); VENT.add(l); }
const ventOn = (T, k = 1) => VENT.RIB.forEach((r, i) => { r.rotation.x = k * (.5 + Math.sin(T * 9 + i) * .4); r.rotation.y = Math.sin(T * 5 + i) * .3 * k; });
// fantasmas del Rathaus (para «dreimal so hoch»)
const RHG = [0, 1, 2].map(i => { const g = KO.RH.clone(true); g.traverse(o => { if (o.isMesh) { o.material = new THREE.MeshBasicMaterial({ color: 0x9af0ff, transparent: true, opacity: .35, depthWrite: false }); o.userData.noAO = true; o.castShadow = false; } }); scene.add(g); return P_(g); });

// río de lodo negro: corre por la repisa (y 72, z -340 → -170), cae por el acantilado (z -166, y 72 → 0) y se extiende en la base
function flow(T, o = {}) { const n = 420; MUD.visible = true; const r = RNG(31), d = new THREE.Object3D(); for (let i = 0; i < n; i++) { const u = (T * (o.v ?? .08) + r()) % 1, sx = (r() - .5) * 72, sc = 1.8 + r() * 2.4; let x = CYX + sx, y, z;
  if (u < .55) { const k = u / .55; z = lerp(-360, -168, k); y = 71 + r() * 2.5; } else if (u < .8) { const k = (u - .55) / .25; z = -166 + Math.sin(k * PI) * 6 + k * 4; y = lerp(72, 4, k * k); x = CYX + sx * .9; } else { const k = (u - .8) / .2; z = -160 + k * 60; y = 3 + r() * 6 * (1 - k); x = CYX + sx * (1 + k * .6); }
  d.position.set(x, y, z); d.scale.setScalar(sc); d.rotation.set(T + i, i, 0); d.updateMatrix(); MUD.setMatrixAt(i, d.matrix); } MUD.instanceMatrix.needsUpdate = true; }

// archivo: cámara alta delante de la mesa mirando la cara de un personaje (detrás de la mesa)
function arFace(ch, L, dx = 0, d = 10) { const p = ch.root.position, fy = p.y + 4.6 * (ch.spec.scale || 1); cm([p.x + dx, fy + 4.2, p.z + d, p.x, fy - .4, p.z, 40], [p.x + dx * .9, fy + 3.8, p.z + d * .86, p.x, fy - .4, p.z, 38], L.k); }

// cámara para la pantalla gigante entera (desde el fondo de la sala)
function bigCam(L, dx = 0) { cm([CRX + dx, 13, 23, CRX + dx, 13, -25, 50], [CRX + dx, 13, 20, CRX + dx, 13, -25, 48], L.k); }
// contador en la pantalla gigante (más legible que los paneles laterales)
function bigAir(L, n, col = '#ff3a2a', sub = 'MINUTEN NOTLUFT') { CR.BIG.draw('ba' + n + col, (c, w, h) => bigNum(c, w, h, n, sub, col)); airPanels(n, col); cm([CRX, 13, 6, CRX, 13, -25, 46], [CRX, 13, 2, CRX, 13, -25, 44], L.k); }
// cara de cerca, con el objetivo exactamente en la cara (para niños pequeños)
function faceCam(ch, L, d = 6, side = 0, dy = .3) { const h = hp(ch), s = ch.spec.scale || 1, fy = h.y + .55 * s, a = ch.root.rotation.y, fx = Math.sin(a), fz = Math.cos(a), dd = lerp(d, d * .88, easeInOut(L.k)); cam([h.x + fx * dd + fz * side, fy + dy, h.z + fz * dd - fx * side], [h.x, fy - .2, h.z], 40); }
