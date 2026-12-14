// ---------- e: Zara sola, el último combate, los cachorros, el fuego (166,54 – 213,8 s) ----------
const DX = SBX - 26, DZ = -26;            // la guarida
const ZAX = DX, ZAZ = DZ + 10, YX = DX + 1, YZ = DZ + 20;   // Zara delante de la guarida; yo enfrente
const PILE = (x, z, k = 1) => FUR_.forEach((f, i) => { const r = RNG(i * 13 + 5); const a = r() * PI * 2, d = r() * 1.6; show(f, x + Math.cos(a) * d, .3 + r() * .9 * (1 - d / 2) * k, z + Math.sin(a) * d, 0); f.scale.setScalar(1.4 + r()); });
const noche_ = (f = 5) => { bruch_(f); SB.BUSH.forEach(g => { const p = g.getWorldPosition(V(0, 0, 0)); if (Math.hypot(p.x - DX, p.z - DZ - 6) < 13) g.visible = false; }); };
const vacio = L => { noche_(3); FILL.intensity = 2; hemi.intensity = .9; FX2D.push(cx => { const g = cx.createRadialGradient(W / 2, H * .45, H * .18, W / 2, H * .45, H * .62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.97)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H); }); };
function zaraD(L, pose = 'idle', o = {}) { return zaraAt(L, o.x ?? ZAX, o.z ?? ZAZ, o.ry ?? 0, pose, o); }
function yoD(L, pose = null, o = {}) { return yo(L, o.x ?? YX, 0, o.z ?? YZ, o.ry ?? PI, pose, o); }
const caidos = L => [WOLF[1], WOLF[2], SNAKE[0], ADLER[0]].forEach((w, i) => { const c = put(w, ZAX - 9 + i * 6, .4, ZAZ + 4 + (i % 2) * 3, i); c.root.rotation.x = -PI / 2; act(c, L, [[0, { aLz: 1, aRz: 1 }]]); cara(c, L.T, { eyes: 'closed', mouth: 'wavy', noBlink: true }); });

// 1 «Nur noch Zara war übrig»: plano general: Zara sola ante la guarida; los demás, tendidos
shot(166.54, 'F', null, L => { noche_(); zaraD(L, { aLz: .5, aRz: .5, aLx: .3, aRx: .3 }, { expr: 'worried', mouth: 'flat' }); caidos(L); const c = yoD(L, null, { sw: 'low' });
  NB('NUR ZARA', L, .2, 'gold', .2, .9); const e = easeInOut(L.k); cam([YX + lerp(8, 6, e), 9, YZ + 10], [ZAX, 4, ZAZ], 50); },
  [[0, 'wind_night', .6], [.3, 'groan', .4]]);
// 2 «Sie rannte nicht weg»: avanzo hacia ella; ella no se mueve, abre los brazos para tapar algo
shot(168.03, 'W', null, L => { noche_(); zaraD(L, OPEN, { expr: 'determined', mouth: 'grimace' }); const c = yoD(L, walkP(L.T * .7, 0), { sw: 'low', z: YZ - L.lt * 2 });
  cam([YX - 3, 4.4, YZ + 5 - L.lt * 2], [ZAX, 5, ZAZ], 50); },
  [[0, 'steps', .6], [.5, 'steps', .6]]);
// 3 «Sie stand einfach da»: Zara, plano medio, firme
shot(169.09, 'S', null, L => { noche_(); const z = zaraD(L, OPEN, { expr: 'determined', mouth: 'flat' }); onFace(z, 7, -1, .3, 48, L.k, 6); },
  [[0, 'breath_heavy', .6]]);
// 4 «und verdeckte etwas hinter sich»: a ras de suelo, entre sus piernas: algo se mueve en la oscuridad de la guarida (?)
shot(170.13, 'P', 'slow', L => { noche_(4); const z = zaraD(L, OPEN, { expr: 'determined' }); badge3('q', '?', V(DX, 3, DZ + 2), kk(L, .5, .8));
  FX2D.push(cx => { for (let i = 0; i < 3; i++) { const p = proj(V(DX - 2 + i * 2, 1.2, DZ + 1.4)); if (p[2] >= 1) continue; const on = Math.sin(L.T * 3 + i * 2) > -.2; if (!on) continue; cx.fillStyle = 'rgba(255,220,90,.9)'; for (const s of [-1, 1]) { cx.beginPath(); cx.arc(p[0] + s * 14, p[1], 6, 0, PI * 2); cx.fill(); } } });
  const e = easeIn(L.k); cam([ZAX + 1, 1.2, ZAZ + lerp(9, 6.5, e)], [DX, 1.6, DZ], 50); },
  [[.2, 'crouch_leaves', .5], [.5, 'whimper', .5], [.6, 'tension_low', .5]]);
// 5 «„Bitte“, sagte sie»: Zara suplica
shot(171.82, 'R', null, L => { noche_(); const z = zaraD(L, { aLx: 1.3, aRx: 1.3, aLz: -.45, aRz: -.45, aLe: .8, aRe: .8, headX: .15 }, { expr: 'worried', mouth: 'wavy' }); talk(z, L.T, 171.82, 172.64, 'worried'); onFace(z, 5, -.2, -.3, 44, L.k, 4.4); },
  [[0, 'whimper', .6]]);
// 6 «„Nicht sie.“»: niega con la cabeza, las garras en alto
shot(173.11, 'B', null, L => { noche_(); const z = zaraD(L, { aLx: 1.6, aRx: 1.6, aLz: .3, aRz: .3, aLe: .4, aRe: .4, headY: Math.sin(L.T * 9) * .3 }, { expr: 'cry', mouth: 'wavy' }); tears(z, L.T); zFace(z, 6, 1, 44); },
  [[0, 'sob', .5]]);
// 7 «„Sie sind auch von Jonas.“»: un destello del recuerdo: Jonas sonriendo junto a ella (dorado)
shot(173.85, 'G', null, L => { traum(); use('SB'); const z = zaraAt(L, ZX, ZZ, .6, { headZ: .1 }, { expr: 'happy', mouth: 'smile' }); const j = put(jonas, ZX + 2, 0, ZZ + 1.6, -PI / 2 - .7); act(j, L, [[0, { aRx: 1.2, aRz: .5, headZ: -.1 }]]); cara(j, L.T, { expr: 'joy', mouth: 'grin' });
  for (let i = 0; i < 3; i++) badge3('heart', '', V(ZX + 1 + Math.sin(i * 2), 7.6 + ((L.lt + i / 3) % 1) * 2.4, ZZ + 1), 1, .35); talk(z, L.T, 173.85, 174.9, 'cry');
  const e = easeInOut(L.k); cam([ZX - 4.6, 5.4, ZZ + lerp(6, 5, e)], [ZX + 1, 5, ZZ + .8], 48); },
  [[0, 'memory_whoosh', .6], [.3, 'music_box', .4]]);
// 8 «Ich fixierte sie»: zoom lento a mis ojos
shot(175.20, 'I', 'slow', L => { noche_(); const c = yoD(L, null, { sw: 'low', expr: 'angry' }); cara(c, L.T, { eyes: 'squint', mouth: 'flat' }); onFace(c, 4, .3, 0, 38, easeIn(L.k), 2.8); },
  [[0, 'heartbeat', .6]]);
// 9 «und nichts anderes auf der Welt»: el mundo desaparece: solo ella y yo en el vacío
shot(176.49, 'C', null, L => { vacio(L); const z = zaraD(L, OPEN, { expr: 'worried' }); const c = yoD(L, GUARD, { z: ZAZ + 9 }); TINT = 'rgba(10,0,20,.25)'; FILL.intensity = 2.2; hemi.intensity = .9;
  const e = easeInOut(L.k); cam([ZAX + lerp(12, 10, e), 5, ZAZ + lerp(17, 15, e)], [ZAX, 4.6, ZAZ + 4.5], 50); },
  [[0, 'silence_hit', .7], [.2, 'drone_dark', .5]]);
// 10 «existierte mehr»: la cámara gira alrededor de los dos en el vacío
shot(177.66, 'Z', null, L => { vacio(L); zaraD(L, OPEN, { expr: 'worried' }); yoD(L, GUARD, { z: ZAZ + 9 }); TINT = 'rgba(10,0,20,.25)'; FILL.intensity = 2.2; hemi.intensity = .9; orb(L.k, V(ZAX, 4.4, ZAZ + 4.5), null, [17, .3, .2, 50], [17, -.5, .25, 50]); },
  [[0, 'whoosh_time', .5], [.4, 'drone_dark', .5]]);
// 11 «Dann traf ich sie»: me lanzo hacia ella con las dos espadas
shot(178.95, 'W', 'punch', L => { noche_(); const f = easeIn(kk(L, 0, .9)); zaraD(L, { aLx: .8, aRx: .8 }, { expr: 'shock', mouth: 'o' }); yoD(L, { aRx: 2.8, aLx: 2.6, lean: .6, lLx: 1, lRx: -.6, lLk: .9 }, { z: lerp(ZAZ + 9, ZAZ + 3, f), expr: 'angry', mouth: 'scream' });
  cam([ZAX + 9, 4.4, ZAZ + 6], [ZAX, 4.4, ZAZ + 4], 50); },
  [[0, 'whoosh', .8], [.3, 'shout_angry', .6]]);
// 12 «mit allem, was ich hatte»: impacto: destello y tajo
shot(179.93, 'Z', null, L => { noche_(); const k = easeOut(kk(L, .05, .25)); const z = zaraD(L, at(L, .25) ? 'recoil' : { aLx: .8, aRx: .8 }, { expr: 'shock', mouth: 'scream' }); yoD(L, CUT(k), { z: ZAZ + 3.4, expr: 'angry', mouth: 'scream' });
  slash(0, V(ZAX, 5, ZAZ + 1.2), 7, .8, .2, L.lt, 0xffffff); FX2D.push(cx => { const f = kk(L, .2, .4); if (f <= 0 || f >= 1) return; cx.fillStyle = `rgba(255,255,255,${(1 - f) * .7})`; cx.fillRect(0, 0, W, H); }); spray(FUR_, 14, V(ZAX, 5, ZAZ + 1), L.lt, { t0: .22, v: 4, up: 4 });
  cam([ZAX - 7, 5, ZAZ + 7], [ZAX, 4.6, ZAZ + 2], 50); },
  [[.2, 'swipe', 1], [.22, 'impact', .9], [.25, 'r_lion_growl', .6]]);
// 13 «Hieb um Hieb»: tajos encadenados (arcos)
shot(181.16, 'S', null, L => { noche_(); const ph = (L.lt * 4) % 1; zaraD(L, { aLx: 1.4, aRx: 1.4, aLz: -.3, aRz: -.3, lean: -.2 }, { expr: 'shock', mouth: 'grimace' }); yoD(L, CUT(easeOut(ph)), { z: ZAZ + 3.4, ry: PI + Math.sin(L.T * 9) * .3 });
  for (let i = 0; i < 4; i++) slash(i, V(ZAX, 4.6, ZAZ + 1.4), 6, i * 1.6, i * .25, L.lt, 0xbfefff); cam([ZAX + 9, 4.6, ZAZ + 2.6], [ZAX, 4.4, ZAZ + 1.8], 50); },
  [[0, 'swipe', .7], [.25, 'swipe', .7], [.5, 'swipe', .7], [.75, 'swipe', .7]]);
// 14 «schneller und schneller»: ya no se ven las espadas, solo estelas; líneas de velocidad
shot(182.10, 'R', null, L => { noche_(); zaraD(L, { aLx: 1.4, aRx: 1.4, aLz: -.3, aRz: -.3, lean: -.3 }, { expr: 'shock', mouth: 'grimace' }); yoD(L, { ...CUT((L.T * 9) % 1), twist: Math.sin(L.T * 25) * .5 }, { z: ZAZ + 3.4, expr: 'angry', mouth: 'scream' });
  for (let i = 0; i < 6; i++) slash(i, V(ZAX, 4.6, ZAZ + 1.6), 5 + (i % 3), i * 1.05 + L.lt * 11, (i * .17) % 1, L.lt % 1, 0xbfefff); rayos(L, .9);
  NB('SCHNELLER', L, .1, 'cyan', .2, .95); cam([ZAX - 1, 5, ZAZ + 12 - L.k * 2], [ZAX, 4.6, ZAZ + 2.4], 50); },
  [[0, 'whoosh', .6], [.15, 'whoosh', .6], [.3, 'whoosh', .6], [.45, 'whoosh', .6], [.6, 'whoosh', .6], [.75, 'whoosh', .6], [.9, 'whoosh', .6]]);
// 15 «bis ihre Krallen zerbrachen»: las garras saltan en pedazos (chispas)
shot(183.24, 'C', 'punch', L => { noche_(); const z = zaraD(L, { aLx: 1.6, aRx: 1.6, aLz: -.2, aRz: -.2, aLe: .3, aRe: .3 }, { expr: 'shock', mouth: 'scream' }); if (at(L, .3)) z.props.claws.forEach(g => g.visible = false);
  const hR = z.aR.hand.getWorldPosition(V(0, 0, 0)), hL = z.aL.hand.getWorldPosition(V(0, 0, 0)); FUNK.arc(0, 30, hR, hR.clone().add(V(2, -3, 3)), (L.lt - .3) * 2, { h: 2, w: 2.4, size: .3 }); FUNK.arc(30, 30, hL, hL.clone().add(V(-2, -3, 3)), (L.lt - .3) * 2, { h: 2, w: 2.4, size: .3 });
  NB('KRALLEN', L, .3, 'red', .2, 1); const h = hR.clone().lerp(hL, .5); cam([h.x + 1, h.y + 1.6, h.z + 7], [h.x, h.y, h.z], 46); },
  [[.28, 'glass_break', .8], [.3, 'metal_rip', .6], [.32, 'sparks', .6]]);
// 16 «bevor sie sie heben konnte»: intenta levantar los brazos… demasiado tarde
shot(184.56, 'P', null, L => { noche_(); const k = kk(L, 0, .9); const z = zaraD(L, { aLx: lerp(.4, 1.1, k), aRx: lerp(.4, 1.1, k), headX: .2 }, { expr: 'cry', mouth: 'wavy' }); z.props.claws.forEach(g => g.visible = false); yoD(L, { ...GUARD(L.T), aRx: .6, aLx: .6 }, { z: ZAZ + 4, sw: 'low' });
  cam([ZAX + 7, 6, ZAZ + 2.6], [ZAX, 5.6, ZAZ], 46); },
  [[0, 'slowmo', .5], [.4, 'whimper', .5]]);
// 17 «„Ich hasse euch alle!“»: primerísimo plano: grito; todo se tiñe de rojo
shot(185.52, 'I', 'punch', L => { noche_(); const c = yoD(L, GUARD, { z: ZAZ + 4, expr: 'angry', mouth: 'scream' }); talk(c, L.T, 185.52, 186.6, 'angry'); TINT = 'rgba(200,0,0,.22)'; onFace(c, 4, .1, .2, 40, L.k, 3.4); },
  [[0, 'shout_angry', .7], [.1, 'braam_short', .7]]);
// 18 «alle!“, sagte ich»: barrido sobre los animales tendidos que me miran con miedo
shot(186.48, 'W', null, L => { noche_(); TINT = 'rgba(200,0,0,.18)'; [WOLF[1], WOLF[2], SNAKE[0], ADLER[0], WOLF[3]].forEach((w, i) => { const c = sit(w, ZAX - 10 + i * 5, .2, ZAZ + 8 + (i % 2) * 2, PI, L, { aLx: 2, aRx: 2, aLe: 1.6, aRe: 1.6 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); });
  const px = ZAX - 12 + L.lt * 14; cam([px, 3.6, ZAZ + 2], [px + 2, 2.6, ZAZ + 10], 50); },
  [[0, 'gasp_crowd', .5], [.3, 'whimper', .5]]);
// 19 «„Dich und all deine Viecher!“»: apunto con la espada a Zara
shot(187.92, 'F', null, L => { noche_(); TINT = 'rgba(200,0,0,.18)'; const z = zaraD(L, { aLx: .5, aRx: .5, headX: .2 }, { expr: 'cry', mouth: 'wavy' }); z.props.claws.forEach(g => g.visible = false);
  const c = yoD(L, { aRx: 1.6, aRe: 0, aLx: .3 }, { z: ZAZ + 5.4, sw: 'up', expr: 'angry', mouth: 'scream' }); talk(c, L.T, 187.92, 189.3, 'angry'); cam([ZAX + 8, 5.4, ZAZ + 3], [ZAX + .4, 4.6, ZAZ + 3.4], 48); },
  [[0, 'metal_hit', .4], [.3, 'shout_m', .5]]);
// 20 «„Zur Hölle“»: el cielo se vuelve rojo; llamas detrás de mí
shot(189.49, 'G', 'slow', L => { noche_(); TINT = 'rgba(220,30,0,.3)'; const c = yoD(L, GUARD, { z: ZAZ + 5.4, expr: 'angry', mouth: 'scream' }); talk(c, L.T, 189.49, 190.5, 'angry'); fire(0, 40, V(YX, 0, ZAZ + 9), L.T, 2.2, { r: 4 });
  NB('ZUR HÖLLE', L, .1, 'red', .2, 1); onFace(c, 6, -.4, -.2, 48, easeIn(L.k), 4.6); },
  [[0, 'fire_roar', .7], [.2, 'braam', .6]]);
// 21 «mit jedem Einzelnen von euch!“»: barrido lateral rojo: yo con las dos espadas entre ellos
shot(190.51, 'B', null, L => { noche_(); TINT = 'rgba(220,30,0,.25)'; const c = yoD(L, GUARD, { z: ZAZ + 5.4, expr: 'angry', mouth: 'grimace' }); talk(c, L.T, 190.51, 191.3, 'angry'); zaraD(L, { aLx: .5, aRx: .5 }, { expr: 'cry', mouth: 'wavy' }); zara.props.claws.forEach(g => g.visible = false);
  orb(L.k, V(ZAX, 4.4, ZAZ + 3), null, [14, .8, .15, 50], [14, -.4, .15, 50]); },
  [[0, 'fire_crackle', .6], [.3, 'growl_low', .4]]);
// 22 «Und mit dem letzten Schnitt»: cámara lenta: el último tajo; destello blanco
shot(191.70, 'Z', 'slow', L => { noche_(); const k = easeOut(kk(L, .3, .8)); zaraD(L, { aLx: .4, aRx: .4, headX: -.2 }, { expr: 'sad', mouth: 'flat', eyes: 'closed' }); zara.props.claws.forEach(g => g.visible = false); yoD(L, CUT(k), { z: ZAZ + 3.4, expr: 'angry', mouth: 'grimace' });
  slash(0, V(ZAX, 5, ZAZ + 1.4), 9, .5, .6, L.lt, 0xffffff); FX2D.push(cx => { const f = kk(L, .7, 1.1); if (f <= 0 || f >= 1) return; cx.fillStyle = `rgba(255,255,255,${(1 - f)})`; cx.fillRect(0, 0, W, H); });
  cam([ZAX + 8.5, 4.6, ZAZ + 2.2], [ZAX, 4.6, ZAZ + 2], 48); },
  [[0, 'slowmo', .6], [.6, 'swipe', 1], [.7, 'flash', .7]]);
// 23 «war sie nur noch ein Haufen Fell»: un montón de pelo en el suelo; me quedo de pie (HAUFEN FELL)
shot(192.82, 'S', null, L => { noche_(); PILE(ZAX, ZAZ); const c = yoD(L, { aRx: .3, aLx: .3, aRz: .3, aLz: -.3 }, { x: ZAX + 3, z: ZAZ + 3.4, ry: PI + .6, sw: 'low', expr: 'neutral' });
  NB('HAUFEN FELL', L, .2, 'gold', .2, .9); const e = easeInOut(L.k); cam([ZAX - 3, lerp(8, 7, e), ZAZ + 9], [ZAX + .6, 1.6, ZAZ + 1], 50); },
  [[0, 'thud', .7], [.2, 'cloth', .5], [.6, 'wind_night', .5]]);
// 24 «Hinter ihr lagen»: paso por encima del montón hacia la guarida
shot(194.65, 'R', null, L => { noche_(); PILE(ZAX, ZAZ); const c = yoD(L, walkP(L.T * .7, 0), { z: ZAZ + 2 - L.lt * 2, sw: 'low', expr: 'sus' });
  cam([ZAX + 3, 8.4, ZAZ + 10 - L.lt * 2], [DX, 2, DZ], 50); },
  [[0, 'steps', .6], [.4, 'leaves', .4]]);
// 25 «drei kleine Junge»: en el nido, tres cachorros de león acurrucados (3)
shot(195.51, 'I', 'slow', L => { noche_(); junge(L, DX, .6, DZ + 1.6, 0, { r: .9, s: .75 }); NB('3', L, .4, 'num', .2, 1.3); NB('KLEINE JUNGE', L, .6, 'gold', .27, .8);
  const e = easeIn(L.k); cam([DX + .6, lerp(5.4, 4.6, e), DZ + lerp(13, 10, e)], [DX, 1, DZ + 1.4], 46); },
  [[0, 'baby_coo', .5], [.4, 'purr', .5], [.6, 'sparkle', .4]]);
// 26 «Ich fasse es nicht»: me llevo la mano a la frente
shot(197.19, 'C', null, L => { noche_(); const c = yoD(L, 'facepalm', { z: DZ + 7, sw: 'low', expr: 'shock', mouth: 'o' }); onFace(c, 6, -.4, .3, 46, L.k, 5.4); },
  [[0, 'sigh_deep', .6]]);
// 27 «dass Jonas eine Löwin klargemacht hat»: recuerdo dorado: Jonas guiña un ojo con Zara (KLARGEMACHT)
shot(198.49, 'P', null, L => { traum(); use('SB'); const z = zaraAt(L, ZX, ZZ, .7, { headZ: .15 }, { expr: 'smug', mouth: 'smile' }); const j = put(jonas, ZX + 2, 0, ZZ + 1.4, -PI / 2 - .7); act(j, L, [[0, { aRx: 2.4, aRe: 1.9, aRz: .3 }]]); cara(j, L.T, { eyes: 'wink', mouth: 'grin' });
  NB('KLARGEMACHT', L, .3, 'heart', .2, .85); const e = easeOut(L.k); cam([ZX - 4.4, 5.4, ZZ + lerp(7, 5.6, e)], [ZX + 1, 5, ZZ + .8], 48); },
  [[0, 'memory_whoosh', .5], [.3, 'wink', .6]]);
// 28 «Sie hat ihn nicht gefressen»: los cachorros, con la tripa vacía, gimen
shot(200.65, 'B', null, L => { noche_(); junge(L, DX, .6, DZ + 1.6, 0, { r: .9, s: .75, up: .3 }); const e = easeInOut(L.k); cam([DX + lerp(-4, -2, e), 4, DZ + 11], [DX, 1, DZ + 1.4], 44); },
  [[0, 'whimper', .6], [.4, 'stomach', .6]]);
// 29 «weil sie Hunger hatte»: no tenía hambre ella (HUNGER tachado)
shot(201.71, 'G', null, L => { traum(); use('SB'); const z = zaraAt(L, ZX, ZZ, .2, 'idle', { expr: 'neutral', mouth: 'smile' }); NB('HUNGER', L, .1, 'x', .2, 1); onFace(z, 6, -.4, .2, 46, L.k, 5.4); },
  [[0, 'buzzer_wrong', .6]]);
// 30 «Sie hat ihn gefressen,»: los tres cachorros abren la boca, hambrientos
shot(202.79, 'F', 'punch', L => { noche_(); junge(L, DX, .6, DZ + 1.6, 0, { r: .9, s: .75, up: .45 }); CUBS.forEach(c => { const m = c.userData.mouth; if (m) m.scale.y = 1 + Math.abs(Math.sin(L.T * 8)); });
  cam([DX, 3, DZ + 8], [DX, 1, DZ + 1.4], 40); },
  [[0, 'baby_gasp', .6], [.3, 'whimper', .5]]);
// 31 «weil ihre Babys Hunger hatten»: primer plano de los cachorros (BABYS – HUNGER)
shot(203.89, 'R', null, L => { noche_(); junge(L, DX, .6, DZ + 1.6, 0, { r: .9, s: .75, up: .3 }); NB('BABYS', L, .1, 'heart', .2, .9); NB('HUNGER', L, .5, 'red', .27, .85);
  const e = easeInOut(L.k); cam([DX + lerp(2, .5, e), 2.6, DZ + 7], [DX, 1, DZ + 1.4], 38); },
  [[0, 'stomach', .6], [.4, 'baby_coo', .4]]);
// 32 «Also beschloss ich»: enciendo una antorcha con la hoguera; la luz me ilumina la cara
shot(205.46, 'W', null, L => { noche_(); const c = yoD(L, { aRx: 1.6, aRe: 1.2, aRz: .2, headX: .1 }, { z: DZ + 9, sw: 'back', expr: 'angry', mouth: 'flat' }); attach(LOG[1], c.aR.hand, [0, -.4, .3], [PI / 2 - .4, 0, 0], .25);
  const h = c.aR.hand.getWorldPosition(V(0, 0, 0)); fire(0, 18, V(h.x, h.y + .6, h.z + .4), L.T, .45, { r: .4, size: 1.6 }); FILL.intensity = 1.6; FILL.color.setRGB(1, .6, .3); onFace(c, 4.6, 0, .4, 44, L.k, 4); },
  [[0, 'ignite', .8], [.2, 'fire_crackle', .6]]);
// 33 «alles zu verbrennen»: lanzo la antorcha: el fuego prende en la guarida (plano lejano)
shot(206.34, 'Z', null, L => { noche_(); const f = kk(L, 0, .5); const t = V(lerp(YX, DX, f), 5 + Math.sin(f * PI) * 3 - f * 4, lerp(DZ + 9, DZ + 1, f)); if (f < 1) { show(LOG[1], t.x, t.y, t.z, f * 9); LOG[1].scale.setScalar(.25); fire(0, 8, t, L.T, .4, { r: .3 }); }
  if (at(L, .5)) fire(10, 60, V(DX, 0, DZ + 1), L.T, 2.6 * kk(L, .5, 1), { r: 5 }); const c = yoD(L, { aRx: 2.2, aRe: .2, lean: .2 }, { z: DZ + 9, sw: 'back', expr: 'angry' });
  NB('VERBRENNEN', L, .4, 'red', .2, .9); cam([DX + 9, 6, DZ + 22], [DX + 1, 4, DZ + 2], 50); },
  [[0, 'whoosh', .7], [.5, 'fire_whoosh', .9], [.6, 'fire_roar', .7]]);
// 34 «Zusammen mit Jonas' Traum»: la imagen del sueño (dorada) se quema por los bordes
shot(207.35, 'C', null, L => { traum(); use('D'); const j = jon(L, 0, 0, 0, 0, { aLz: .9, aRz: -.9, aLx: .3, aRx: .3 }, { expr: 'joy', mouth: 'open_smile' }); [SCHAF[0], KIDS[1]].forEach((c, i) => { const o = put(c, i ? 2.4 : -2.4, 0, 0, 0); act(o, L, [[0, { aLz: i ? .9 : .2, aRz: i ? -.2 : -.9 }]]); laughF(o, L.T); });
  cam([0, 4.4, 9.5], [0, 4, 0], 50); FX2D.push(cx => { const k = kk(L, 0, 1.1); const g = cx.createRadialGradient(W / 2, H / 2, H * .55 * (1 - k), W / 2, H / 2, H * .75 * (1 - k) + 40); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.3, 'rgba(255,120,20,.95)'); g.addColorStop(.5, 'rgba(40,10,0,1)'); g.addColorStop(1, 'rgba(0,0,0,1)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H); }); },
  [[0, 'fire_crackle', .7], [.3, 'paper', .5]]);
// 35 «und seiner Tierfreundin»: la guarida y el montón de pelo arden en la noche (plano general)
shot(208.47, 'S', null, L => { noche_(); PILE(ZAX, ZAZ); fire(0, 40, V(DX, 0, DZ + 1), L.T, 2.6, { r: 5 }); fire(40, 30, V(ZAX, 0, ZAZ), L.T, 1.8, { r: 2 }); FILL.intensity = 1.2; FILL.color.setRGB(1, .5, .2);
  const e = easeInOut(L.k); cam([DX + lerp(14, 10, e), 8, DZ + 30], [DX, 4, DZ + 4], 52); },
  [[0, 'fire_roar', .7], [.4, 'wind_night', .5]]);
// 36 «Ich schätze, ich brauche jetzt einen neuen Schüler»: me alejo del fuego, de espaldas a él
shot(210.14, 'P', null, L => { noche_(); fire(0, 40, V(DX, 0, DZ + 1), L.T, 2.6, { r: 5 }); FILL.intensity = 1.2; FILL.color.setRGB(1, .5, .2); const c = yoD(L, walkP(L.T * .7, 0), { z: DZ + 12 + L.lt * 2, ry: 0, sw: 'back', expr: 'neutral' }); talk(c, L.T, 210.14, 211.9, 'neutral');
  NB('NEUER SCHÜLER', L, 1.3, 'gold', .2, .85); cam([YX + .6, 4.6, DZ + 20 + L.lt * 2], [YX, 4.2, DZ + 12 + L.lt * 2], 48); },
  [[0, 'steps', .5], [.6, 'steps', .5], [.3, 'fire_crackle', .5]]);
// 37 «Der hier taugt nichts mehr»: dejo caer la espada de Jonas al suelo, junto al fuego
shot(212.54, 'G', null, L => { noche_(); fire(0, 30, V(DX, 0, DZ + 1), L.T, 2.2, { r: 5 }); FILL.intensity = 1.2; FILL.color.setRGB(1, .5, .2); const c = yoD(L, { aRx: .9, aRe: .3, headX: .3 }, { z: DZ + 13, ry: 0, sw: 'back', expr: 'neutral', mouth: 'smirk' });
  const f = kk(L, .2, .6); if (f <= 0) attach(SW[2], c.aR.hand, [0, -.5, .15], [0, 0, 0], 1); else { const h = V(YX + .9, 3 - f * 3, DZ + 13.6); show(SW[2], h.x, Math.max(.1, h.y), h.z, 0); SW[2].rotation.set(f > .99 ? PI / 2 : f * 2, 0, f * 1.4); }
  const e = easeInOut(L.k); cam([YX + 5, 3.6, DZ + 20], [YX + .6, 3, DZ + 13], 48); },
  [[.5, 'metal_clank', .8]]);
