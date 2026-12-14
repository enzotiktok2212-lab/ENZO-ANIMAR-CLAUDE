// ---------- c: Zara, el abrazo, el Knacken, la emboscada (80,42 – 115,29 s) ----------
const ZX = SBX - 2, ZZ = -8;           // dónde espera Zara en el Steinbruch
const HUG = { aLx: 1.3, aRx: 1.3, aLz: -.5, aRz: -.5, aLe: .9, aRe: .9, headX: .1 };
const OPEN = { aLx: .5, aRx: .5, aLz: 1.2, aRz: 1.2, aLe: .2, aRe: .2, headX: -.1 };
function zaraAt(L, x, z, ry, pose = 'idle', o = {}) { const c = put(zara, x, o.y ?? 0, z, ry); act(c, L, [[0, pose]]); cara(c, L.T, { expr: o.expr ?? 'neutral', mouth: o.mouth ?? 'flat', eyes: o.eyes }); return c; }
function yoBusch(L, o = {}) { const c = put(ich, SBX + 10, 0, 12, PI + .5); act(c, L, [[0, o.pose || { ...GEST.sneak, headX: -.05 }]]); cara(c, L.T, { expr: o.expr ?? 'sus', mouth: o.mouth ?? 'flat' }); espadas(c, 'back'); return c; }
const zFace = (z, d, up = 1.6, f = 46) => { const h = hp(z), a = z.root.rotation.y; cam([h.x + Math.sin(a) * d, h.y + up + 1.1, h.z + Math.cos(a) * d], [h.x, h.y + .55, h.z], f); };
const moonCam = (L, d = 11, k = 0) => { const dir = V(-.26, .32, -.91); const c = V(ZX + 3.5 + k, 3, ZZ + d); cam([c.x, c.y, c.z], [c.x + dir.x * 30, c.y + dir.y * 30, c.z + dir.z * 30], 50); };

// 1 «Dort wartete im Mondlicht»: Zara de espaldas, recortada contra una luna enorme
shot(80.42, 'F', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, PI + .2, { headX: -.2 }); const e = easeInOut(L.k); cam([ZX + 3, 2, ZZ + lerp(16, 13, e)], [ZX - 2, 9, ZZ - 10], 54); },
  [[0, 'wind_night', .6], [.2, 'owl', .5]]);
// 2 «eine riesige Löwin»: zoom lento: se da la vuelta; contrapicado: es enorme (LÖWIN)
shot(81.70, 'I', 'slow', L => { bruch_(); const k = easeInOut(kk(L, 0, .6)); const z = zaraAt(L, ZX, ZZ, lerp(PI + .2, .2, k), { headX: -.1, aLx: .1 }, { expr: 'sus', mouth: 'flat' }); glow(z);
  NB('LÖWIN', L, .5, 'gold', .2, 1); const e = easeIn(L.k); cam([ZX + 1, lerp(1.2, 1.6, e), ZZ + lerp(10, 7.5, e)], [ZX, 6.4, ZZ], 54); },
  [[.1, 'r_lion_growl', .7], [.3, 'growl_low', .5]]);
// 3 «auf ihn.»: Jonas llega corriendo, saludando; Zara le espera
shot(82.90, 'S', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .5, 'idle', { expr: 'happy', mouth: 'smile' }); const j = put(jonas, ZX + 9 - L.lt * 2.6, 0, ZZ + 6, -PI / 2 - .5); act(j, L, [[0, { ...walkP(L.T, 1), aRx: 2.8, aRz: .4 + Math.sin(L.T * 9) * .3 }]]); cara(j, L.T, { expr: 'joy', mouth: 'open_smile' });
  cam([ZX + 13, 4.6, ZZ + 15], [ZX + 3, 4, ZZ + 2], 50); },
  [[0, 'footsteps_grass', .6], [.3, 'hey', .5]]);
// 4 «Jonas hatte»: Jonas sonríe, mirándola de cerca
shot(84.22, 'B', null, L => { bruch_(); const j = put(jonas, ZX + 1.6, 0, ZZ + 1.6, PI + .7); act(j, L, [[0, { headX: -.2, aLx: .3 }]]); cara(j, L.T, { expr: 'joy', mouth: 'grin' }); zaraAt(L, ZX, ZZ, .7, 'idle', { expr: 'happy', mouth: 'smile' });
  cam([ZX - 5.5, 5.2, ZZ + lerp(4.5, 5, L.k)], [ZX + 1.4, 5, ZZ + 1.4], 46); },
  [[0, 'sigh_happy', .5]]);
// 5 «eine Freundin»: nariz con nariz, corazones (FREUNDIN)
shot(85.06, 'Z', 'punch', L => { bruch_(); const j = put(jonas, ZX + 1.5, 0, ZZ + 1.4, -PI / 2 - .7); act(j, L, [[0, { headX: -.25, lean: .1 }]]); cara(j, L.T, { eyes: 'closed', mouth: 'smile' }); const z = zaraAt(L, ZX, ZZ, .85, { headX: .2, lean: .1 }, { eyes: 'closed', mouth: 'smile' });
  for (let i = 0; i < 4; i++) badge3('heart', '', V(ZX + .8 + Math.sin(i * 2) * 1.2, 7.4 + ((L.lt * .8 + i / 4) % 1) * 3, ZZ + .8), 1, .38);
  NB('FREUNDIN', L, .1, 'heart', .2, .95); const e = easeOut(L.k); cam([ZX - lerp(6, 5.4, e), 5.6, ZZ + 5], [ZX + .7, 5.4, ZZ + .7], 50); },
  [[0, 'hearts', .7], [.2, 'kiss', .4]]);
// 6 «Bruder wurde»: yo, escondido tras un arbusto, con cara de no creérmelo
shot(86.06, 'W', null, L => { bruch_(); const c = yoBusch(L, { expr: 'sus', mouth: 'flat' }); onFace(c, 6, -.2, -.3, 44, L.k, 5.4); },
  [[0, 'hmm_m', .6], [.3, 'leaves', .4]]);
// 7 «von einer Katze gerizzt»: Zara le guiña un ojo a Jonas y él se derrite (GERIZZT)
shot(86.78, 'R', 'punch', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .6, { aRx: .6, headZ: .15 }, { expr: 'smug', mouth: 'smile', eyes: at(L, .3) ? 'wink' : undefined });
  const j = put(jonas, ZX + 2, 0, ZZ + 2, -PI / 2 - .8); act(j, L, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, lean: -.2 * kk(L, .3, .8) }]]); cara(j, L.T, { eyes: 'happy', mouth: 'open_smile' });
  NB('GERIZZT', L, .3, 'red', .2, 1); const e = easeOut(L.k); cam([ZX - 4, 4.8, ZZ + lerp(10, 9, e)], [ZX + 1, 4.8, ZZ + 1], 50); },
  [[.3, 'wink', .7], [.4, 'boing', .5]]);
// 8 «Sie hieß Zara»: retrato de Zara (ZARA)
shot(88.10, 'C', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .2, { headY: .15 }, { expr: 'neutral', mouth: 'smile' }); tag(z, 'ZARA', kk(L, .1, .4), 2.8); onFace(z, 6, -.5, -.3, 46, L.k, 5); },
  [[.1, 'pop', .6], [.15, 'purr', .5]]);
// 9 «und heute Nacht»: plano general del Steinbruch: nubes que tapan la luna, la grúa
shot(88.82, 'G', null, L => { bruch_(4); zaraAt(L, ZX, ZZ, .2, { headY: Math.sin(L.T * 2) * .4 }, { expr: 'sus' }); const e = easeInOut(L.k); cam([ZX + lerp(22, 18, e), 18, ZZ + 30], [ZX + 8, 8, ZZ - 14], 52); },
  [[0, 'wind_night', .6], [.3, 'metal_creak', .4]]);
// 10 «war sie unruhig»: Zara camina de un lado a otro, mira alrededor
shot(89.76, 'P', null, L => { bruch_(); const ph = (L.lt * .9) % 1, dx = Math.sin(ph * PI * 2) * 2.4; const z = zaraAt(L, ZX + dx, ZZ, Math.cos(ph * PI * 2) > 0 ? PI / 2 : -PI / 2, walkP(L.T, 1), { expr: 'worried', mouth: 'grimace' }); z.root.rotation.y += Math.sin(L.T * 3) * .3;
  NB('UNRUHIG', L, .2, 'red', .2, .9); cam([ZX + 1, 4.6, ZZ + 11], [ZX, 4.6, ZZ], 50); },
  [[0, 'steps_heavy', .5], [.4, 'growl_low', .5]]);
// 11 «Ihr Schwanz zuckte»: primer plano de la cola: se sacude a tirones
shot(90.76, 'S', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, PI - .6, 'idle', { expr: 'worried' }); z._tail = 1; z.tailT(L.T, 2.4, 22);
  cam([ZX - 3, 3.2, ZZ + 9], [ZX + .2, 2.8, ZZ + 1], 48); },
  [[.05, 'twitch', .7], [.4, 'twitch', .6], [.7, 'twitch', .6]]);
// 12 «immer wieder»: le tiembla el ojo; la cola otra vez
shot(91.68, 'F', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, { headX: Math.sin(L.T * 40) * .03 }, { expr: 'angry', mouth: 'grimace', eyes: Math.sin(L.T * 26) > .5 ? 'closed' : undefined }); z._tail = 1; z.tailT(L.T, 2.4, 22); glow(z);
  onFace(z, 3.6, 0, .3, 40, L.k, 3.2); },
  [[0, 'twitch', .6], [.3, 'heartbeat', .6]]);
// 13 «Jonas rannte zu ihr»: Jonas corre hacia ella por el Steinbruch (travelling lateral)
shot(92.42, 'W', null, L => { bruch_(); const j = corre(jonas, L, ZX + 14, ZZ + 3, -PI / 2, 8, 1, { expr: 'joy', mouth: 'open_smile' }); zaraAt(L, ZX, ZZ, PI / 2 + .3, 'idle', { expr: 'neutral' });
  const px = ZX + 14 - L.lt * 8; cam([px + 2, 4, ZZ + 12], [px - 1, 3.6, ZZ + 2], 50); },
  [[0, 'run_grass', .7], [.2, 'laugh_m', .4]]);
// 14 «und sie öffnete ihre Arme»: zoom lento: Zara abre los brazos; las garras brillan a la luz de la luna
shot(93.50, 'I', 'slow', L => { bruch_(); const k = easeOut(kk(L, 0, .7)); const z = zaraAt(L, ZX, ZZ, .3, { ...OPEN, aLz: lerp(.1, 1.2, k), aRz: lerp(.1, 1.2, k) }, { expr: 'happy', mouth: 'smile' });
  const j = put(jonas, ZX + 3, 0, ZZ + 5, PI + .5); act(j, L, [[0, runP(L.T, 1)]]); cara(j, L.T, { expr: 'joy', mouth: 'open_smile' });
  const e = easeIn(L.k); cam([ZX - 6, lerp(5, 5.4, e), ZZ + lerp(16, 11, e)], [ZX, 5, ZZ], 50); },
  [[.1, 'cloth_whoosh', .5], [.5, 'creepy_ting', .6]]);
// 15 «„Jonas, nicht!“»: golpe de zoom: salgo del arbusto gritando, la mano extendida
shot(95.05, 'Z', 'punch', L => { bruch_(); const c = yoBusch(L, { pose: { aRx: 1.6, aRe: .1, lean: .3, aLx: .3 }, expr: 'shock', mouth: 'scream' }); onFace(c, 4.6, -.3, .3, 44, L.k, 3.8); NB('NICHT!', L, .2, 'red', .2, 1.1); },
  [[0, 'leaves', .6], [.1, 'shout_m', .7]]);
// 16 «schrie ich»: plano general: yo de pie entre los arbustos; Jonas ya está en sus brazos
shot(96.16, 'B', null, L => { bruch_(); const c = yoBusch(L, { pose: { aRx: 1.6, lean: .3 }, expr: 'shock', mouth: 'scream' }); const z = zaraAt(L, ZX, ZZ, .3, OPEN, { expr: 'happy', mouth: 'smile' }); const j = put(jonas, ZX + 1, 0, ZZ + 1.6, PI + .3); act(j, L, [[0, HUG]]);
  cam([SBX + 15, 9, 22], [ZX + 2, 3, ZZ], 52); },
  [[0, 'shout_far', .6], [.3, 'wind', .4]]);
// 17 «Aber es war zu spät»: los brazos se cierran alrededor de Jonas
shot(96.79, 'R', null, L => { bruch_(); const k = easeInOut(kk(L, 0, .6)); const z = zaraAt(L, ZX, ZZ, .3, { aLx: lerp(.5, 1.3, k), aRx: lerp(.5, 1.3, k), aLz: lerp(1.2, -.5, k), aRz: lerp(1.2, -.5, k), aLe: .9 * k, aRe: .9 * k }, { expr: 'happy', mouth: 'smile' });
  const j = put(jonas, ZX + .5, 0, ZZ + 1.4, PI + .3); act(j, L, [[0, HUG]]); cara(j, L.T, { eyes: 'happy', mouth: 'smile' });
  cam([ZX - 6, 4.6, ZZ + 6], [ZX + .3, 4.4, ZZ + .6], 50); },
  [[.3, 'hug', .7], [.5, 'sad_tone', .4]]);
// 18 «Sie umarmte ihn»: el abrazo, de cerca: Jonas feliz sobre su hombro
shot(97.93, 'P', null, L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, HUG, { eyes: 'closed', mouth: 'smile' }); const j = put(jonas, ZX + .5, 0, ZZ + 1.4, PI + .3); act(j, L, [[0, HUG]]); cara(j, L.T, { eyes: 'happy', mouth: 'smile' });
  const e = easeInOut(L.k); cam([ZX + lerp(7, 6, e), 8, ZZ - 6], [ZX + .5, 5.6, ZZ + 1.4], 46); },
  [[0, 'cloth', .5], [.2, 'purr', .5]]);
// 19 «und für eine Sekunde»: zoom lento a la cara de Zara: los ojos se le humedecen
shot(99.06, 'G', 'slow', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, HUG, { expr: 'sad', mouth: 'flat' }); const j = put(jonas, ZX + 2, 0, ZZ + .9, PI + .7); act(j, L, [[0, HUG]]);
  zFace(z, lerp(7, 5, easeIn(L.k)), 1.7, 44); },
  [[0, 'heartbeat_soft', .6]]);
// 20 «ich schwöre»: yo entorno los ojos, sin creérmelo
shot(100.02, 'S', null, L => { bruch_(); const c = yoBusch(L, { pose: { lean: .1, headX: .05 }, expr: 'sus', mouth: 'flat' }); onFace(c, 5.2, -.2, .3, 42, L.k, 4.6); },
  [[0, 'hmm', .5]]);
// 21 «weinte sie»: una lágrima le cae por la mejilla
shot(101.13, 'C', 'punch', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, HUG, { expr: 'cry', mouth: 'wavy' }); const j = put(jonas, ZX + 2, 0, ZZ + .9, PI + .7); act(j, L, [[0, HUG]]); tears(z, L.T);
  zFace(z, lerp(5.4, 4.8, L.k), 1.6, 40); },
  [[0, 'sob', .5], [.2, 'drip', .5]]);
// 22 «Dann hörte ich»: silencio: yo levanto la cabeza, la mano en la oreja
shot(101.78, 'F', null, L => { bruch_(); const c = yoBusch(L, { pose: 'listen', expr: 'worried', mouth: 'flat' }); onFace(c, 5.6, -.2, .5, 44, L.k, 5); },
  [[0, 'silence_tick', .5]]);
// 23 «ein Knacken»: KNACK: el abrazo se aprieta de golpe, la pantalla tiembla
shot(102.44, 'Z', 'punch', L => { bruch_(); const k = at(L, .15) ? 1 : 0; const z = zaraAt(L, ZX, ZZ, .3, { ...HUG, aLz: -.5 - k * .3, aRz: -.5 - k * .3, aLe: .9 + k * .5, aRe: .9 + k * .5 }, { expr: 'angry', mouth: 'grimace', eyes: 'closed' }); const j = put(jonas, ZX + .5, 0, ZZ + 1.4, PI + .3); act(j, L, [[0, HUG]]);
  TINT = `rgba(0,0,0,${.35 * k})`; NB('KNACK!', L, .15, 'red', .2, 1.3); const sh = k * Math.sin(L.T * 80) * .15 * (1 - kk(L, .15, .6)); cam([ZX - 5 + sh, 5 + sh, ZZ + 8], [ZX + .3, 4.6, ZZ + .6], 46); },
  [[.13, 'bones_crack', 1], [.15, 'impact', .7]]);
// 24 «Als sie ihn endlich losließ»: desde detrás de Zara: abre los brazos despacio
shot(103.12, 'W', null, L => { bruch_(); const k = easeInOut(kk(L, .1, 1)); const z = zaraAt(L, ZX, ZZ, .3, { aLx: lerp(1.3, .3, k), aRx: lerp(1.3, .3, k), aLz: lerp(-.5, .5, k), aRz: lerp(-.5, .5, k), aLe: .9 * (1 - k), aRe: .9 * (1 - k) }, { expr: 'neutral', mouth: 'flat' }); glow(z);
  const e = easeInOut(L.k); cam([ZX - 3.6, 6.4, ZZ - lerp(7, 6, e)], [ZX + 1, 4, ZZ + 2], 50); },
  [[0, 'cloth_slide', .6], [.4, 'tension_low', .5]]);
// 25 «fehlte die Hälfte von Jonas»: solo quedan las piernas de Jonas, de pie… y se caen
shot(104.89, 'C', 'slow', L => { bruch_(); jonas.spine.visible = false; const f = easeIn(kk(L, .8, 1.3)); const j = put(jonas, ZX + .9, 0, ZZ + 2.2, PI + .3); act(j, L, [[0, 'idle']]); j.root.rotation.x = -f * 1.4;
  zaraAt(L, ZX - .6, ZZ - .6, .3, { aLx: .3, aRx: .3, aLz: .5, aRz: .5 }, { expr: 'neutral', mouth: 'flat' }); NB('1/2', L, .3, 'red', .2, 1.2);
  const e = easeInOut(L.k); cam([ZX + 4.6, lerp(3.4, 2.8, e), ZZ + lerp(10, 8.5, e)], [ZX + .6, 2.4, ZZ + 1.4], 50); },
  [[.2, 'tension_str', .6], [.85, 'thud', .7]]);
// 26 «„Oh mein Gott“, flüsterte ich»: me tapo la boca, temblando
shot(106.39, 'R', null, L => { bruch_(); const c = yoBusch(L, { pose: { ...GEST.hands_face, crouch: .2 + Math.sin(L.T * 30) * .02 }, expr: 'shock', mouth: 'o' }); sweat(c, L.T); onFace(c, 5.4, -.2, -.3, 44, L.k, 4.8); },
  [[0, 'gasp', .7], [.4, 'whisper', .5]]);
// 27 «„Sie hat Jonas gefressen!“»: Zara se relame; señalo horrorizado (GEFRESSEN)
shot(108.17, 'B', 'punch', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .5, { aRx: .4, headX: -.1 }, { expr: 'smug', mouth: Math.sin(L.T * 9) > 0 ? 'smirk' : 'smile' });
  NB('GEFRESSEN!', L, .3, 'red', .2, 1); onFace(z, 5, -.2, .3, 44, L.k, 4.4); },
  [[0, 'gulp_long', .7], [.3, 'munch', .5]]);
// 28 «Zara zuckte»: Zara se convulsiona, los ojos le brillan
shot(109.55, 'G', null, L => { bruch_(); const s = Math.sin(L.T * 45); const z = zaraAt(L, ZX, ZZ, .3, { lean: .25 + s * .08, twist: s * .15, aLx: .6 + s * .3, aRx: .6 - s * .3, crouch: .2, headX: s * .15 }, { expr: 'angry', mouth: 'grimace' }); glow(z); z._tail = 1; z.tailT(L.T, 2, 30);
  cam([ZX + 2 + s * .08, 4.4, ZZ + 9], [ZX, 4.2, ZZ], 48); },
  [[0, 'twitch', .7], [.2, 'growl', .6]]);
// 29 «und fing an zu brüllen»: Zara ruge a la luna: onda de polvo, la cámara tiembla
shot(110.41, 'Z', 'punch', L => { bruch_(); const z = zaraAt(L, ZX, ZZ, .3, { headX: -.6, aLx: 1.2, aRx: 1.2, aLz: .8, aRz: .8, lean: -.3 }, { expr: 'angry', mouth: 'scream' }); glow(z); dust(V(ZX, 0, ZZ), L.t0 + .1, L.T, 12, .6); rayos(L, .4);
  NB('ROAAAR', L, .1, 'red', .2, 1.1); const sh = Math.sin(L.T * 70) * .12; cam([ZX + 1 + sh, 1.8 + sh, ZZ + 12], [ZX, 6.4, ZZ], 54); },
  [[0, 'roar', 1], [.05, 'r_lion_growl', .7], [.1, 'rumble', .5]]);
// 30 «Dann raschelte es in den Büschen»: los arbustos del borde se sacuden
shot(111.58, 'S', null, L => { bruch_(); const N = [6, 7, 8, 9, 10]; N.forEach((n, i) => { const g = SB.BUSH[n]; const k = at(L, .1 + i * .2) ? 1 : 0; g.rotation.set(Math.sin(L.T * 40 + i) * .12 * k, 0, Math.sin(L.T * 37 + i) * .12 * k); });
  const e = easeInOut(L.k); cam([SBX + lerp(-6, 4, e), 4.4, -6], [SBX, 2.6, -30], 52); },
  [[.1, 'leaves', .7], [.5, 'crouch_leaves', .6], [.9, 'twig_snap', .6]]);
// 31 «und da war es»: ojos brillantes en la oscuridad entre los arbustos
shot(112.98, 'P', null, L => { bruch_(3); [WOLF[1], WOLF[2], WOLF[3], WOLF[4], ADLER[0]].forEach((w, i) => { const a = PI * (.38 + i * .06); bestie(w, L, SBX + Math.cos(a) * 46, -Math.sin(a) * 37 + 6, Math.atan2(-Math.cos(a), Math.sin(a) - .2), i, { mouth: 'flat' }); glow(w); });
  const e = easeIn(L.k); cam([SBX + 2, 4.8, lerp(-10, -14, e)], [SBX + 2, 4.6, -30], 46); },
  [[0, 'creepy_ting', .6], [.2, 'growl_low', .8]]);
// 32 «ein Hinterhalt»: plano grande: lobos, águilas, serpientes salen de los arbustos y me rodean (HINTERHALT)
shot(114.20, 'I', null, L => { bruch_(); const c = yoBusch(L, { pose: GUARD, expr: 'shock', mouth: 'o' }); espadas(c, 'up'); c.root.position.set(SBX + 2, 0, 4); c.root.rotation.y = PI;
  [WOLF[1], WOLF[2], SNAKE[0], WOLF[3], ADLER[1], SNAKE[1], WOLF[4]].forEach((w, i) => { const a = PI * (.15 + i * .12), r = lerp(16, 11, easeOut(L.k)); bestie(w, L, SBX + 2 + Math.cos(a) * r, 4 - Math.sin(a) * r, Math.atan2(-Math.cos(a), Math.sin(a)), i); });
  NB('HINTERHALT', L, .1, 'red', .2, .95); const e = easeOut(L.k); cam([SBX + 2, lerp(16, 13, e), 19], [SBX + 2, 1.5, -2], 54); },
  [[0, 'growl', .9], [.2, 'wings_flap', .5], [.4, 'tension_hit', .7]]);
