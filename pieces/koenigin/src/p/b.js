// ---------- b: escuela, la carta dorada y «las mujeres eligen» (30,13 – 59,45 s) ----------
const FLAG = P_(new THREE.Group()); cyl(.1, .1, 8, mat(0xe8b830, { metalness: .8, roughness: .2 }), 8, FLAG, 0, 4, 0); { const f = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.2, 8, 1), new THREE.MeshStandardMaterial({ map: canvasTex(128, 84, (c, w, h) => { c.fillStyle = '#c81e2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(34, 56); for (let k = 0; k <= 4; k++) c.lineTo(34 + k * 15, 56 - (k % 2 ? 10 : 30)); c.lineTo(94, 56); c.closePath(); c.fill(); c.fillRect(34, 56, 60, 10); }), side: THREE.DoubleSide, roughness: .8 })); f.position.set(1.75, 6.8, 0); f.userData.noOutline = true; FLAG.add(f); FLAG.userData.f = f; }
const LAP = P_(laptop(scene)); const CAKE2 = P_(new THREE.Group()); cake(CAKE2, 0, 1.2); castSh(CAKE2);
const DIAPERS = Array.from({ length: 3 }, () => P_(windel(scene, 1)));
const BOTTLE = P_(new THREE.Group()); cyl(.3, .3, 1.2, mat(0xf4f8ff, { roughness: .1, transparent: true, opacity: .85 }), 12, BOTTLE, 0, .6, 0); cyl(.2, .12, .5, mat(0xffc0a0), 10, BOTTLE, 0, 1.45, 0);
const POSTBIKE = P_(new THREE.Group()); bike(POSTBIKE, 0xffcc1a, 1); castSh(POSTBIKE); { const bag = box(1.8, 1.4, 1.2, mat(0xffcc1a, { roughness: .6 }), .2, POSTBIKE, 0, 2.6, -2.4); }
const BRIEFE = Array.from({ length: 6 }, () => P_(goldBrief(scene, 1)));
const BRIEFO = P_(briefOffen(scene, 1));
const GLOBE2 = P_(sphere(1, new THREE.MeshStandardMaterial({ map: GLOBET, roughness: .4 }), scene, 0, 0, 0, 28, 18));
// alumnos sentados en los pupitres del aula: lista de [personaje, pupitre (0–8)], todos mirando a la pizarra (-z)
const DESKS = [[-11, -2], [0, -2], [11, -2], [-11, 6], [0, 6], [11, 6], [-11, 14], [0, 14], [11, 14]];
function sitzen(L, list, mode = 'neutral') { list.forEach(([c, d], i) => { const [x, z] = DESKS[d]; sit(c, KLX + x + (i % 2 ? .4 : -.4), 2.45, z + 2.8, PI, L, mode === 'laugh' ? { ...LAUGH(L.T + i), lLx: 1.5, rLx: 1.5 } : mode === 'clap' ? { aLx: 1.3, aRx: 1.3, aLz: -.2 - Math.sin(L.T * 14 + i) * .25, aRz: -.2 - Math.sin(L.T * 14 + i) * .25, aLe: 1.3, aRe: 1.3 } : mode === 'point' ? { aRx: 1.6, aRe: .1, aLx: LAUGH(L.T).aLx, aLe: 1.6 } : { aLx: .9, aRx: .9, aLe: 1.2, aRe: 1.2 });
  if (mode === 'laugh' || mode === 'point') laughF(c, L.T + i); else if (mode === 'clap') cara(c, L.T + i, { expr: 'joy' }); else cara(c, L.T + i, { expr: 'neutral' }); }); }
const TISCH = P_(new THREE.Group()); box(6.4, .3, 3.6, mat(0xd8c8a0, { roughness: .6 }), .05, TISCH, 0, 2.75, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.25, 2.6, .25, mat(0x3a3a40, { metalness: .5 }), 0, TISCH, sx * 2.9, 1.3, sz * 1.5); castSh(TISCH);
const noDesks = () => KL.desks.forEach(d => d.visible = false);
RS.push(() => { KL.desks.forEach(d => d.visible = true); DUST.forEach(d => d.material.color.setHex(0xd8d0c4)); });

// 28 «In der Schule»: el colegio por fuera; los niños corren hacia la puerta; suena el timbre
shot(30.13, 'W', 'punch', L => { schuleS(L); [...MAED.slice(0, 4), ...JUNGS.slice(0, 4)].forEach((c, i) => { run(c, L, SCX + (i - 3.5) * 2.6, -4 + (i % 3) * 2.4, PI + (i - 3.5) * .05, 6, i, { expr: 'happy', mouth: 'open_smile' }); });
  cm([SCX, 7, 24, SCX, 9, -16, 50], [SCX, 6.6, 21, SCX, 9, -16, 50], L.k); SHC = V(SCX, 0, -8); },
  [[.02, 'bell_far', .6], [.1, 'kids_laugh', .4], [.2, 'run_cobble', .5]]);
// 29 «die Mädchen, wie man ein Land führt»: en el aula, una chica en el atril con la bandera y el globo; las demás aplauden a los lados; pizarra «FÜHREN»
shot(30.87, 'Z', null, L => { klasseS(L, 'maedchen'); noDesks(); show(ATRIL, KLX, 0, -8, 0, .75); show(FLAG, KLX + 2.8, 0, -11.4, -.3); FLAG.userData.f.rotation.y = Math.sin(L.T * 3) * .25;
  const g = MAED[0]; pose(g, KLX, 0, -9.8, 0, L, FIST(L.T), 'determined', { mouth: 'open_smile' }); show(GLOBE2, KLX - 2.6, 6.4, -11.4, L.T * 2, .9);
  [[MAED[1], -4.6, -11.6, .5], [MAED[3], 4.6, -11.6, -.5]].forEach(([c, x, z, ry], i) => { pose(c, KLX + x, 0, z, ry, L, { aLx: 1.3, aRx: 1.3, aLz: -.2 - Math.sin(L.T * 14 + i) * .25, aRz: -.2 - Math.sin(L.T * 14 + i) * .25, aLe: 1.3, aRe: 1.3 }, 'joy'); });
  cm([KLX, 7.4, 2.6, KLX, 6.4, -10, 46], [KLX, 7.2, 1.2, KLX, 6.4, -10, 46], L.k); },
  [[.05, 'applause', .5], [.3, 'cloth', .4], [.8, 'cheer', .3]]);
// 30 «Reden hält»: la chica de cerca habla al micro con gestos; ondas
shot(32.53, 'C', 'punch', L => { klasseS(L, 'maedchen'); noDesks(); show(ATRIL, KLX + 1.2, 0, -7.2, -.3, .7); const g = MAED[0]; pose(g, KLX, 0, -10.2, 0, L, { aRx: 1.5 + Math.sin(L.T * 8) * .3, aRz: .4, aRe: .6, aLx: .4, aLe: .6 }, 'happy', { mouth: Math.sin(L.T * 22) > 0 ? 'open_smile' : 'o' });
  for (let i = 0; i < 3; i++) { const k = (L.T * 1.6 + i / 3) % 1; badge3('q', ')', hp(g).add(V(1.4 + k * 2.2, .2, .8)), 1, .3 + k * .4); }
  onFace(g, 6.4, .5, -1.2, 40, L.k, 5.4); },
  [[.02, 'radio', .4], [.2, 'cheer', .2]]);
// 31 «und Milliarden verdient»: una chica en su pupitre con el portátil: la gráfica sube; billetes y monedas saltan; caja registradora
shot(33.17, 'F', null, L => { klasseS(L, 'maedchen'); const g = MAED[2], t = L.lt; noDesks();
  pose(g, KLX, 0, -6, 0, L, { aLx: .8, aRx: .8, aLe: .9, aRe: .9, aLz: -.15, aRz: -.15 }, t > .3 ? 'joy' : 'happy', { mouth: t > .3 ? 'open_smile' : 'smile' });
  show(LAP, 0, 0, 0, PI, 1.1); LAP.position.copy(handW(g)).lerp(handW(g, 'L'), .5).add(V(0, -1.6, 1.0)); LAP.rotation.x = -.9; LAP.userData.scr.userData.draw((c, w, h) => { c.fillStyle = '#0a1430'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3aff7a'; c.lineWidth = 8; c.beginPath(); const n = 12; for (let i = 0; i <= n * Math.min(1, t * 1.4); i++) { const x = 20 + i / n * (w - 40), y = h - 30 - (i / n) ** 2 * (h - 60) + Math.sin(i * 2) * 6; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.fillStyle = '#ffd23f'; c.font = `700 34px ${FONT}`; c.textAlign = 'left'; c.fillText('+1.000.000.000 €', 14, 38); });
  notesThrow(V(KLX, 6, -5), L.t0 + .3, L.T, 24, { seed: 8 }); coinBurst(V(KLX, 5.4, -5), L.t0 + .35, L.T, 10, 0, { vy: 10, spread: 4, y0: 0 });
  cm([KLX, 7.4, 5.6, KLX, 5.6, -6, 46], [KLX, 7.2, 4.4, KLX, 5.6, -6, 46], L.k); top('MILLIARDEN', (t - .3) * 4, 'gold', .14, .9); },
  [[.25, 'cash_reg', .9], [.3, 'money_rain', .7], [.35, 'coins', .6], [.05, 'keys', .4]]);
// 32 «Wir Jungs dagegen lernten»: el aula de los chicos (pizarra «WINDELN»): de pie tras los pupitres, cada uno con su muñeco-bebé, su tarta o sus pañales
shot(34.32, 'R', null, L => { klasseS(L, 'jungs'); sitzen(L, [[JUNGS[0], 1], [JUNGS[1], 4], [JUNGS[2], 7], [JUNGS[3], 0], [JUNGS[4], 2]]); JUNGS.slice(0, 5).forEach((c, i) => cara(c, L.T + i, { expr: i % 2 ? 'worried' : 'neutral', mouth: 'flat' }));
  [1, 7].forEach((d, i) => { const b = BABIES[i]; const [x, z] = DESKS[d]; pose(b, KLX + x, 3.95, z - .4, PI, L, { aLx: 2.4, aRx: 2.4, aLz: .4, aRz: .4 }, 'joy', { mouth: 'open_smile' }); });
  [4].forEach((d, i) => { const [x, z] = DESKS[d]; show(DIAPERS[i], KLX + x - .8, 4.1, z - .6, .3); show(CAKE2, KLX + x + 1, 3.95, z - .6, 0, .9); });
  cm([KLX + 1, 10.6, -13.6, KLX, 4.4, 4, 56], [KLX - 1, 10.4, -13.2, KLX, 4.4, 4, 56], L.k); },
  [[.05, 'baby_gasp', .4], [.4, 'chair_roll', .3], [.7, 'sigh', .4]]);
// 33 «Windeln wechseln»: un chico cambia el pañal al bebé: el pañal viejo sale volando, el nuevo se pone; el bebé ríe
shot(35.34, 'C', 'punch', L => { klasseS(L, 'jungs'); noDesks(); show(TISCH, KLX, 0, -2.6, 0); const j = JUNGS[1], t = L.lt;
  pose(j, KLX, 0, -5.0, 0, L, { aLx: 1.1 + Math.sin(L.T * 10) * .15, aRx: 1.1 - Math.sin(L.T * 10) * .15, aLe: .9, aRe: .9, lean: .1, headX: .15 }, t > .5 ? 'joy' : 'worried', { mouth: t > .5 ? 'open_smile' : 'grimace' });
  const b = BABIES[2]; put(b, KLX, 3.0, -2.6, 0); b.root.rotation.x = -PI / 2 + .3; actuar(b, 0, [[0, { lLx: 1.2 + Math.sin(L.T * 9) * .4, rLx: 1.2, lRx: 1.2 - Math.sin(L.T * 9) * .4, aLx: 2.2, aRx: 2.2 }]], { T: L.T }); cara(b, L.T, { expr: 'joy', mouth: 'open_smile', eyes: 'happy' }); b.blob.visible = false;
  const u = clamp((t - .1) / .6); show(DIAPERS[0], KLX + u * 4, 3.4 + 4 * 3 * u * (1 - u), -2.6 + u * 1, u * 9); show(DIAPERS[1], KLX, 3.1, -1.4, 0);
  cm([KLX, 7.6, 5.4, KLX, 5.6, -3.6, 46], [KLX, 7.4, 4.6, KLX, 5.6, -3.6, 46], L.k); },
  [[.1, 'whoosh', .5], [.3, 'baby_gasp', .4], [.55, 'kids_laugh', .4], [.7, 'tape', .5]]);
// 34 «Kuchen backen»: un chico saca la tarta y le estalla una nube de harina en la cara (sigue sonriendo)
shot(36.4, 'S', null, L => { klasseS(L, 'jungs'); noDesks(); const j = JUNGS[3], t = L.lt; pose(j, KLX, 0, -4, 0, L, { aLx: .9, aRx: .9, aLe: .9, aRe: .9, aLz: -.25, aRz: -.25 }, t > .25 ? 'joy' : 'happy', { mouth: 'open_smile', eyes: t > .25 ? 'happy' : undefined });
  show(CAKE2, 0, 0, 0, L.T * .4, .75); CAKE2.position.copy(handW(j)).lerp(handW(j, 'L'), .5).add(V(0, -.9, .8)); dust(V(KLX, 5, -3), L.t0 + .22, L.T, 18, .55); DUST.forEach(d => d.material.color.setHex(0xfaf8f0)); onBody(j, 12, .2, .1, 42, L.k, 10.5, .05, 3); },
  [[.2, 'pop', .5], [.24, 'soft_air', .7], [.5, 'kids_laugh', .3]]);
// 35 «und Familien versorgen»: otro chico da el biberón al bebé en brazos y lo mece
shot(37.16, 'I', null, L => { klasseS(L, 'jungs'); noDesks(); const j = JUNGS[4]; pose(j, KLX, 0, -4, 0, L, { aLx: .8, aLe: 1.4, aLz: -.4, aRx: 1.0, aRe: 1.3, aRz: -.4, headX: .25, lean: Math.sin(L.T * 3) * .05 }, 'warm', { mouth: 'smile' });
  const b = BABIES[3]; put(b, 0, 0, 0, 0); actuar(b, 0, [[0, { aLx: 1.6, aRx: 1.6, lLx: .6, lRx: .6 }]], { T: L.T }); cara(b, L.T, { expr: 'joy', mouth: 'o', eyes: 'happy' }); b.blob.visible = false;
  const hl = handW(j, 'L'); b.root.position.copy(hl).add(V(.6, -1.3, .9)); b.root.rotation.z = PI / 2 - .3 + Math.sin(L.T * 3) * .1; show(BOTTLE, 0, 0, 0, 0); BOTTLE.position.copy(handW(j)).add(V(0, .1, .3)); BOTTLE.rotation.z = 1.9;
  onBody(j, 11, -.15, .1, 42, L.k, 9.6, .05, 3); },
  [[.05, 'lullaby', .4], [.4, 'gulp', .4]]);
// 36 «Aber ich hatte einen ganz anderen»: yo, entre los chicos, aparto el muñeco y miro hacia arriba soñando; acercamiento lento
shot(38.21, 'G', 'slow', L => { klasseS(L, 'jungs'); noDesks(); show(TISCH, KLX, 0, -.6, 0); pose(ich, KLX, 0, -3.6, 0, L, { aRx: 1.4, aRz: -.2, aRe: 1.6, aLx: .5, headX: -.35, headY: .2 }, 'happy', { mouth: 'smile', eyes: 'happy' }); const b = BABIES[0]; pose(b, KLX - 1.8, 2.9, -.6, -.6, L, { aLx: 2, aRx: 2 }, 'neutral');
  pose(JUNGS[0], KLX - 5.4, 0, -7.4, .4, L, { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 }, 'neutral'); pose(JUNGS[2], KLX + 5.4, 0, -7.4, -.4, L, { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 }, 'neutral');
  for (let i = 0; i < 5; i++) badge3('q', '✦', hp(ich).add(V(Math.sin(L.T * 2 + i * 1.3) * 2.4, 2 + (i % 3) * .8, 0)), 1, .3);
  cm([KLX, 6.6, 7, KLX, 5.2, -3.4, 46], [KLX, 6.4, 5, KLX, 5.2, -3.4, 46], L.k); },
  [[.1, 'musicbox2', .4]]);
// 37 «Traum.»: el sueño, de cerca: mis ojos brillan y aparece una corona dorada sobre mi cabeza
const CRSMALL = P_(crown(scene, .5));
shot(39.35, 'F', null, L => { klasseS(L, 'jungs'); noDesks(); pose(ich, KLX, 0, -3.4, 0, L, { headX: -.3, aLx: .5, aRx: .5 }, 'joy', { mouth: 'open_smile', eyes: 'happy' }); const k = clamp(L.lt * 2.5);
  show(CRSMALL, 0, 0, 0, L.T, .5 * spring(k)); CRSMALL.position.copy(hp(ich)).add(V(0, 1.55 * .9 + (1 - k) * 2, 0)); TINT = 'rgba(255,200,80,.12)';
  onFace(ich, 6.6, .2, 0, 40, L.k, 5.8); },
  [[.05, 'magic_hit', .5], [.2, 'choir', .5], [.5, 'sparkle', .5]]);
// 38 «Ich wollte Präsident werden»: el sueño: yo en el atril delante del palacio, banner «ELIAS FÜR PRÄSIDENT», confeti y gente aplaudiendo; luz dorada
shot(40.27, 'P', 'punch', L => { stadt(L, 'dusk', 'elias'); show(ATRIL, 0, 0, -30, 0, .8); show(BANNER2, 0, 13.4, -33.5, 0, .5); show(TISCH, 0, 0, -32, 0, 1); TISCH.scale.set(.5, .5, .5); pose(ich, 0, 1.5, -32, 0, L, FIST(L.T), 'joy', { mouth: 'open_smile' }); attach(CRSMALL, ich.head, [0, 1.48, 0], [0, 0, 0], 1);
  crowdBox(L, -16, -6, -24, -16, 4, 6, { mode: 'cheer', face: V(0, 3, -30), list: JUNGS.slice(10) }); crowdBox(L, 6, 16, -24, -16, 4, 7, { mode: 'cheer', face: V(0, 3, -30), list: JUNGS.slice(14) });
  confetti(V(0, 0, -26), L.t0, L.T, 60, 16); TINT = 'rgba(255,190,60,.1)'; cm([0, 8.8, -16.5, 0, 6.6, -32, 42], [0, 8.6, -19, 0, 6.6, -32, 42], L.k); SHC = V(0, 0, -28); },
  [[.02, 'cheer', .6], [.1, 'firework', .5], [.4, 'party_horn', .4]]);
// 39 «Als ich das meiner Lehrerin erzählte»: yo junto a la mesa de la profesora, se lo cuento; ella levanta la vista por encima de las gafas
shot(41.7, 'W', null, L => { klasseS(L, 'jungs'); noDesks(); const T0 = KLX - 8; put(lehrerin, T0, 0, -6.6, .6); actuar(lehrerin, 0, [[0, { aLx: .8, aRx: .9, aLe: 1.2, aRe: 1.1, headX: .15, headY: -.2 }]], { T: L.T }); cara(lehrerin, L.T, { expr: 'sus', mouth: 'flat' }); FACES.push(lehrerin);
  pose(ich, T0 + 3.8, 0, -4.6, -1.0, L, { aRx: 1.3 + Math.sin(L.T * 6) * .2, aRz: .3, aRe: .7, aLx: .4 }, 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' });
  cm([T0 + 4.4, 7.4, 8.6, T0 + 1.8, 5.2, -5.6, 46], [T0 + 4, 7.2, 7.4, T0 + 1.8, 5.2, -5.6, 46], L.k); },
  [[.1, 'steps', .3], [.6, 'pencil', .4]]);
// 40 «lachte die ganze Klasse»: toda la clase se ríe y me señala (desde mi punto de vista, junto a la pizarra)
shot(43.36, 'C', 'punch', L => { klasseS(L, 'jungs'); noDesks();
  [[MAED[0], -2.4, -6], [JUNGS[1], 2.4, -6], [MAED[1], -5.6, -3], [JUNGS[3], 0, -3], [MAED[2], 5.6, -3], [JUNGS[4], -3, 0], [JUNGS[5], 3, 0]].forEach(([c, x, z], i) => pose(c, KLX + x, 0, z, PI - x * .06, L, i % 2 ? { ...POINT, lean: -.1 + Math.sin(L.T * 14 + i) * .04, headX: -.15 } : LAUGH(L.T + i), 'joy', { mouth: Math.sin(L.T * 22 + i) > 0 ? 'laugh' : 'open_smile', eyes: 'happy' }));
  cm([KLX, 7, -13.6, KLX, 4.6, -2, 56], [KLX, 6.8, -13.2, KLX, 4.6, -2, 56], L.k); SHAKE = .25; },
  [[.02, 'kids_laugh', .8], [.3, 'laugh_m', .4]]);
// 41 «„Ein Junge als Präsident?»: la profesora se ríe a carcajadas, la mano en la tripa
shot(44.65, 'Z', null, L => { klasseS(L, 'jungs'); noDesks(); pose(lehrerin, KLX - 6, 0, -6.6, .2, L, { ...LAUGH(L.T), aLx: .8, aLz: -.3, aLe: 1.5 }, 'joy', { mouth: Math.sin(L.T * 22) > 0 ? 'laugh' : 'open_smile', eyes: 'happy' });
  onFace(lehrerin, 6.6, .1, -.4, 40, L.k, 5.6); },
  [[.05, 'laugh_old', .6]]);
// 42 «Das ist unmöglich."»: yo, triste, se me escapa una lágrima; la clase sigue riéndose detrás
shot(46.21, 'B', 'slow', L => { klasseS(L, 'jungs'); noDesks(); pose(ich, KLX, 0, -6, 0, L, { headX: .3, aLx: .2, aRx: .2, lean: .05 }, 'sad', { mouth: 'grimace' }); tears(ich, L.T);
  [[JUNGS[1], -4.2], [MAED[2], 4.2]].forEach(([c, x], i) => pose(c, KLX + x, 0, -10, -x * .1, L, LAUGH(L.T + i), 'joy', { mouth: 'laugh', eyes: 'happy' })); onFace(ich, 8, .4, .3, 42, L.k, 6.6); },
  [[.1, 'sad_tone', .5], [.3, 'kids_laugh', .3]]);
// 43 «Am selben Abend»: la calle al atardecer, farolas encendidas; la cartera llega en bici con la cartera llena de cartas doradas
shot(47.49, 'S', null, L => { strasseS(L, 'dusk'); const X = STX, z = -14 + L.lt * 9; show(POSTBIKE, X - 3, 0, z, 0); sit(post, X - 3, 3.2, z - .3, 0, L, { aLx: 1.5, aRx: 1.5, aLe: .3, aRe: .3, lLx: 1.2 + Math.sin(L.T * 9) * .5, lRx: 1.2 - Math.sin(L.T * 9) * .5 }); cara(post, L.T, { expr: 'happy', mouth: 'smile' }); FACES.push(post);
  for (let i = 0; i < 3; i++) show(BRIEFE[i], X - 3 + (i - 1) * .4, 4.2 + i * .12, z - 2.6, 0, .6);
  cm([X + 3, 6, z + 13, X - 3, 4.6, z, 46], [X + 2.6, 5.8, z + 12, X - 3, 4.6, z, 46], L.k); SHC = V(X - 3, 0, z); },
  [[.05, 'wheels', .5], [.3, 'door_bell', .5], [.6, 'crickets', .3]]);
// 44 «bekam jeder Junge der Stadt»: tres chicos en la acera reciben cada uno una carta dorada que llega volando
shot(48.27, 'R', null, L => { strasseS(L, 'dusk'); const X = STX; [JUNGS[6], JUNGS[7], JUNGS[8]].forEach((c, i) => { const x = X - 12 + i * 0, z = -4 + i * 4; const k = clamp((L.lt - .15 - i * .15) * 3);
  pose(c, X - 13, 0, -4.5 + i * 4.5, PI / 2 + .55, L, k < 1 ? { aLx: 1.6, aRx: 1.6, aLe: .4, aRe: .4 } : { aLx: 2.4, aRx: 2.4, aLe: .4, aRe: .4, headX: -.1 }, k < 1 ? 'happy' : 'joy', { mouth: 'open_smile' });
  const h = handW(c).lerp(handW(c, 'L'), .5).add(V(0, .3, .4)); const s = V(X + 6, 6, -10); show(BRIEFE[i], 0, 0, 0, 0, .6); BRIEFE[i].position.copy(arc([s.x, s.y, s.z], [h.x, h.y, h.z], 2.5, easeOut(k))); BRIEFE[i].rotation.set(0, k < 1 ? k * 12 : PI / 2 + .55, 0); });
  cm([X - 1, 6.4, 7.5, X - 13, 5, 0, 48], [X - 1.5, 6.2, 6.5, X - 13, 5, 0, 48], L.k); SHC = V(X - 13, 0, 0); },
  [[.15, 'whoosh', .4], [.3, 'whoosh', .4], [.45, 'whoosh', .4], [.6, 'paper', .5]]);
// 45 «einen goldenen Brief vom Palast»: yo en la puerta de casa con la carta dorada brillando (sello de cera con corona)
shot(49.61, 'F', 'punch', L => { strasseS(L, 'dusk'); const X = STX; pose(ich, X - 21.6, 2.4, 0, PI / 2, L, { aLx: 1.05, aRx: 1.05, aLe: .9, aRe: .9, aLz: -.2, aRz: -.2 }, 'shock', { mouth: 'o' });
  show(BRIEFE[0], 0, 0, 0, PI / 2, 1.1); BRIEFE[0].position.copy(handW(ich)).lerp(handW(ich, 'L'), .5).add(V(.6, -.7, 0)); BRIEFE[0].rotation.x = -.15;
  for (let i = 0; i < 6; i++) badge3('q', '✦', BRIEFE[0].position.clone().add(V(0, Math.sin(L.T * 3 + i) * 1.4, Math.cos(L.T * 2 + i * 1.7) * 1.8)), 1, .3);
  lp(0, X - 19, 6, 0, 30, 0xffd890, 20); onBody(ich, 11, 0, .12, 42, L.k, 9.2, 0, 3.2); SHC = V(X - 21, 0, 0); },
  [[.02, 'ding_reveal', .6], [.1, 'sparkle', .6], [.4, 'paper', .4]]);
// 46 «„Morgen um neun Uhr»: la carta abierta de cerca: «PFLICHT! EHEFRAU-ZUTEILUNG · MORGEN 9:00 UHR»; mis ojos por encima
shot(51.31, 'I', null, L => { strasseS(L, 'dusk'); const X = STX; pose(ich, X - 21.6, 2.4, 0, PI / 2, L, { aLx: 1.6, aRx: 1.6, aLe: .5, aRe: .5, aLz: -.25, aRz: -.25, headX: .2 }, 'worried', { mouth: 'flat' });
  show(BRIEFO, 0, 0, 0, PI / 2, 1.5); BRIEFO.position.copy(handW(ich)).lerp(handW(ich, 'L'), .5).add(V(.7, 1.2, 0)); lp(0, X - 18, 7, 0, 30, 0xffe0b0, 18);
  const c = BRIEFO.position; cm([c.x + 8.2, c.y + .9, .6, c.x, c.y + .9, 0, 40], [c.x + 7.2, c.y + .9, .4, c.x, c.y + .9, 0, 40], L.k); SHC = V(X - 21, 0, 0); },
  [[.05, 'pages', .5], [.4, 'clock_tick', .5]]);
// 47 «wird jedem Jungen eine»: en la calle, otros chicos leen su carta y se quedan blancos; a uno se le cae
shot(52.44, 'G', null, L => { strasseS(L, 'dusk'); const X = STX; [JUNGS[6], JUNGS[7], JUNGS[8]].forEach((c, i) => { pose(c, X - 13 + (i - 1) * .5, 0, -4.5 + i * 4.5, PI / 2 + .55 - i * .15, L, i === 1 ? { aLx: .3, aRx: .3, aLz: .5, aRz: .5, headX: .1 } : { aLx: 1.6, aRx: 1.6, aLe: .5, aRe: .5, headX: .2 }, 'shock', { mouth: i % 2 ? 'o' : 'grimace' });
  show(BRIEFE[i], 0, 0, 0, PI / 2, .6); if (i === 1) { const u = clamp(L.lt * 2); BRIEFE[i].position.copy(c.root.position).add(V(1.4, 3.4 * (1 - u) + .1, 0)); BRIEFE[i].rotation.set(-u * PI / 2, PI / 2, u); } else BRIEFE[i].position.copy(handW(c)).lerp(handW(c, 'L'), .5).add(V(.4, .4, 0)); });
  cm([X - 1, 6.4, 7.5, X - 13, 5, 0, 48], [X - 2, 6.2, 6.5, X - 13, 5, 0, 48], L.k); SHC = V(X - 13, 0, 0); },
  [[.05, 'gasp', .5], [.3, 'paper', .4], [.5, 'sad_trombone', .3]]);
// 48 «Ehefrau zugeteilt."»: yo, de cerca, en shock: la carta tiembla; corazón que se rompe
shot(53.6, 'C', 'punch', L => { strasseS(L, 'dusk'); const X = STX; pose(ich, X - 21.6, 2.4, 0, PI / 2, L, { aLx: 1.0, aRx: 1.0, aLe: .9, aRe: .9, aLz: -.2, aRz: -.2, headX: -.1 + Math.sin(L.T * 30) * .03 }, 'shock', { mouth: 'grimace', eyes: 'wide' });
  show(BRIEFE[0], 0, 0, 0, PI / 2, 1); BRIEFE[0].position.copy(handW(ich)).lerp(handW(ich, 'L'), .5).add(V(.6, -.3 + Math.sin(L.T * 40) * .05, 0)); sweat(ich, L.T, 2);
  badge3('heart', '', hp(ich).add(V(0, 2.6, 0)), (L.lt - .2) * 4, .7); onFace(ich, 6, .1, 0, 40, L.k, 5.4); SHC = V(X - 21, 0, 0); },
  [[.02, 'impact', .5], [.3, 'glass_crack', .5], [.4, 'gasp', .4]]);
// 49 «Denn hier suchen sich»: en la plaza, chicos en fila; tres mujeres pasan por delante mirándolos como en una tienda
shot(54.83, 'W', null, L => { stadt(L); const row = JUNGS.slice(9, 15); row.forEach((c, i) => { pose(c, (i - 2.5) * 3.2, 0, 30, 0, L, { aLx: .2, aRx: .2, headY: Math.sin(L.T * 2 + i) * .2 }, 'worried', { mouth: 'flat' }); });
  DAMEN.slice(0, 3).forEach((d, i) => { walk(d, L, -9 + i * 3.4, 35, PI / 2, 2, i, { expr: 'sus', mouth: 'smile', pose: { headY: .9, aRx: .5, aRe: 1 } }); FACES.push(d); });
  cm([0, 6, 50, 0, 4.8, 32, 50], [-1, 5.8, 48, 0, 4.8, 32, 50], L.k); SHC = V(0, 0, 32); },
  [[.05, 'steps', .4], [.4, 'hmm', .4]]);
// 50 «die Frauen ihre Männer aus.»: una mujer señala a un chico y se lo lleva tirando de la corbata; él tropieza
shot(55.79, 'Z', null, L => { stadt(L); const t = L.lt, j = JUNGS[11], d = DAMEN[1]; const k = clamp((t - .35) / .6);
  pose(d, -1.6 - k * 4, 0, 34, t < .35 ? .3 : -PI / 2 - .4, L, t < .35 ? POINT : { aRx: 1.2, aRz: -.4, aRe: .2, ...walkP(L.T, 2) }, 'smug', { mouth: 'grin' });
  pose(j, 1.4 - k * 4, 0, 32.5, -PI / 2 + .9, L, t < .35 ? { aLx: .2, aRx: .2 } : { lean: .3, aLx: 1.4, aRx: 1.4, aLz: .5, aRz: .5, headX: .2, ...walkP(L.T, 4), lean: .3 }, 'shock', { mouth: 'o' });
  JUNGS.slice(12, 15).forEach((c, i) => pose(c, 4 + i * 3.2, 0, 30, 0, L, { aLx: .2, aRx: .2 }, 'worried', { mouth: 'flat' }));
  if (t < .5) badge3('heart', '', hp(j).add(V(0, 2.4, 0)), (t - .1) * 4, .5); cm([-1, 6, 47, -1.4, 5, 32, 48], [-3, 5.8, 46, -2.6, 5, 32, 48], L.k); SHC = V(0, 0, 32); },
  [[.1, 'whistle_inno', .4], [.4, 'cloth', .5], [.5, 'whoosh', .4]]);
// 51 «Und ein Mann darf niemals»: un hombre levanta la mano para protestar; la mujer se cruza de brazos y le fulmina con la mirada
shot(57.09, 'S', null, L => { stadt(L); const m = EXS[1], d = DAMEN[4];
  pose(m, 1.8, 0, 36, -.6, L, L.lt < .6 ? { aRx: 2.6, aRz: .2, aRe: .4, aLx: .3 } : { aRx: .8, aRe: .8, aLx: .3, headX: .25 }, L.lt < .6 ? 'determined' : 'worried', { mouth: L.lt < .6 ? 'open_smile' : 'flat' });
  pose(d, -1.8, 0, 36, .6, L, { aLx: 1.3, aRx: 1.3, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, lean: -.05 }, 'angry', { mouth: 'flat' });
  cm([0, 6.4, 50, 0, 5.4, 36, 44], [0, 6.2, 48, 0, 5.4, 36, 44], L.k); SHC = V(0, 0, 36); },
  [[.1, 'hmm', .4], [.6, 'growl', .3]]);
// 52 «Nein sagen.»: «NEIN» rojo gigante tachado con un sello; el hombre se encoge
shot(58.62, 'C', 'punch', L => { stadt(L); const m = EXS[1]; pose(m, 0, 0, 36, 0, L, { crouch: .15, lean: .1, aLx: .6, aRx: .6, aLz: -.2, aRz: -.2, headX: .3 }, 'sad', { mouth: 'grimace' }); const k = clamp(L.lt * 4);
  badge('red', 'NEIN', W / 2, H * .15, k, 1, 1.3); if (L.lt > .25) FX2D.push(c => { c.save(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 28; c.lineCap = 'round'; const e = clamp((L.lt - .25) * 6); c.beginPath(); c.moveTo(W * .22, H * .1); c.lineTo(W * .22 + W * .56 * e, H * .1 + H * .1 * e); c.stroke(); c.restore(); });
  onBody(m, 12, 0, .1, 44, L.k, 10.5); SHC = V(0, 0, 36); },
  [[.02, 'stamp', .8], [.25, 'slam', .6], [.4, 'sad_trombone', .4]]);
