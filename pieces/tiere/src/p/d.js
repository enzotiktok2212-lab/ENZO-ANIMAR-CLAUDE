// ---------- d: la emboscada y la gran pelea; el lobo en la grúa (115,29 – 166,54 s) ----------
const IX = SBX + 2, IZ = 4;                   // dónde peleo en el Steinbruch
const KX = SBX + 30, KZ = -24, KTOP = 37.25;  // la grúa: torre y altura del brazo
function ring(L, list, r, o = {}) { list.forEach((w, i) => { const a = (o.a0 ?? .1) * PI + i / list.length * PI * (o.span ?? 2); const x = IX + Math.cos(a) * r, z = IZ - Math.sin(a) * r; bestie(w, L, x, z, Math.atan2(IX - x, IZ - z), i, o); }); }
const PACK = () => [WOLF[1], WOLF[2], WOLF[3], WOLF[4], WOLF[5], SNAKE[0], SNAKE[1], ADLER[0], ADLER[1], RHINO[0]];

// 1 «Wölfe,»: tres lobos salen de la oscuridad, enseñando los dientes
shot(115.29, 'Z', 'punch', L => { bruch_(); [WOLF[1], WOLF[2], WOLF[3]].forEach((w, i) => { const c = bestie(w, L, IX - 3 + i * 3, IZ - 10 + kk(L, 0, .5) * 2 + (i === 1 ? 1 : 0), 0, i); c.jaw(.7); });
  cam([IX, 4, IZ - 1], [IX, 4, IZ - 9], 52); },
  [[0, 'growl', .9]]);
// 2 «Adler,»: águilas que aterrizan con las alas abiertas
shot(115.85, 'W', null, L => { bruch_(); [ADLER[0], ADLER[1]].forEach((a, i) => { const k = easeOut(kk(L, 0, .4)); const c = put(a, IX - 2.4 + i * 4.8, lerp(5, 0, k), IZ - 8, 0); act(c, L, [[0, { aLz: 1.4 + Math.sin(L.T * 20) * .3 * (1 - k), aRz: 1.4 - Math.sin(L.T * 20) * .3 * (1 - k), lLx: .3 }]]); cara(c, L.T, { expr: 'angry', mouth: 'grimace' }); glow(c); });
  cam([IX, 5.4, IZ + 5], [IX, 5, IZ - 8], 54); },
  [[0, 'wings_flap', .8], [.35, 'land', .5]]);
// 3 «Schlangen, Nashörner.»: serpientes sacando la lengua; detrás dos rinocerontes enormes
shot(116.41, 'S', null, L => { bruch_(); [SNAKE[0], SNAKE[1]].forEach((s, i) => bestie(s, L, IX - 2.4 + i * 4.8, IZ - 7, 0, i, { mouth: 'o' })); [RHINO[0], RHINO[1]].forEach((r, i) => bestie(r, L, IX - 5 + i * 10, IZ - 15, 0, i + 2));
  const e = easeInOut(L.k); cam([IX + lerp(-2, 2, e), 4.4, IZ + 2], [IX, 5.6, IZ - 10], 54); },
  [[0, 'steam', .5], [.5, 'heavy_step', .8], [.8, 'heavy_step', .7]]);
// 4 «Über dreißig Tiere»: plano cenital: más de treinta animales me rodean (30+)
shot(117.72, 'R', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, null, { expr: 'shock', mouth: 'o' });
  ring(L, PACK(), 11, { span: 2 }); crowdBox(L, IX - 18, IX + 18, IZ - 22, IZ - 14, 6, 3, { list: [...BAER, ...BIBER, ...SCHAF.slice(0, 1)], mode: 'scared' });
  NB('30+', L, .1, 'num', .2, 1.3); const e = easeInOut(L.k); cam([IX + 3, lerp(34, 28, e), IZ + 12], [IX, 0, IZ - 2], 54); },
  [[0, 'growl_low', .8], [.2, 'crowd_tense', .5]]);
// 5 «krochen aus der Dunkelheit»: contrapicado a ras de suelo: serpientes y lobos se arrastran desde las sombras
shot(118.78, 'B', null, L => { bruch_(3); [SNAKE[2], WOLF[4], SNAKE[3]].forEach((s, i) => { const c = put(s, IX - 3 + i * 3, 0, IZ - 12 + L.lt * 2.6, 0); act(c, L, [[0, { crouch: .7, lean: .9, aLx: 1.6 + Math.sin(L.T * 6 + i) * .4, aRx: 1.6 - Math.sin(L.T * 6 + i) * .4, headX: -.6, lLk: 1.2, lRk: 1.2 }]]); cara(c, L.T, { expr: 'angry', mouth: 'grimace' }); glow(c); zunge(c, L); });
  cam([IX, 2, IZ + 3], [IX, 2.4, IZ - 10], 54); },
  [[0, 'crawl', .7], [.4, 'steam', .4]]);
// 6 «Der größte Wolf»: zoom lento: el lobo jefe avanza entre los demás
shot(120.15, 'I', 'slow', L => { bruch_(); const b = bestie(boss, L, IX, IZ - 9 + L.k * 1.6, 0, 0, { pose: () => walkP(L.T * .6, 0), mouth: 'flat' }); [WOLF[1], WOLF[2]].forEach((w, i) => bestie(w, L, IX + (i ? 4 : -4), IZ - 11, 0, i + 1));
  const e = easeIn(L.k); cam([IX + 1.4, lerp(3, 4, e), IZ + lerp(4, 0, e)], [IX, 7.4, IZ - 8], 54); },
  [[0, 'heavy_step', .8], [.5, 'heavy_step', .8], [.3, 'growl_low', .6]]);
// 7 «starrte mich mit seinen»: el lobo me mira fijamente; yo en primer término
shot(121.07, 'F', null, L => { bruch_(); const b = bestie(boss, L, IX, IZ - 6, 0, 0, { pose: () => ({ headX: .15, aLx: .2, aRx: .2 }), mouth: 'flat', expr: 'angry' }); const c = yo(L, IX + .6, 0, IZ + 1, PI, null);
  cam([IX + 2.6, 6.6, IZ + 6], [IX - .4, 7, IZ - 6], 48); },
  [[0, 'tension_low', .6]]);
// 8 «glühenden gelben Augen an»: ojos amarillos que se encienden, primerísimo plano
shot(121.99, 'C', 'punch', L => { bruch_(3); const b = bestie(boss, L, IX, IZ - 6, 0, 0, { pose: () => ({ headX: .1 }), mouth: 'flat', expr: 'angry' }); glow(b, at(L, .2)); if (b.props.glowM) b.props.glowM.color.setRGB(1.6, 1.3, .2);
  const h = hp(b); cam([h.x, h.y + 1.2, h.z + 7 - L.k * 1.2], [h.x, h.y + 1.1, h.z], 34); },
  [[.2, 'creepy_ting', .8], [.25, 'magic_hit', .5]]);
// 9 «„Der berühmte Schwertkämpfer“»: el lobo habla, la mandíbula se mueve
shot(123.84, 'P', null, L => { bruch_(); const b = bestie(boss, L, IX, IZ - 6, .15, 0, { pose: () => ({ aRx: 1.2, aRe: .6, aRz: .2, headX: .05 }), expr: 'smug' }); knurr(b, L, 123.84, 125.8); talk(b, L.T, 123.84, 125.8, 'smug');
  const h = hp(b); cam([h.x + 3, h.y - 1, h.z + 9], [h.x, h.y - .6, h.z], 48); },
  [[0, 'growl_low', .5]]);
// 10 «der Mauer!“, knurrte er»: los dos frente a frente, de perfil
shot(125.28, 'G', null, L => { bruch_(); const b = bestie(boss, L, IX - 4, IZ, PI / 2, 0, { pose: () => ({ aRx: .4, lean: .2, headX: .1 }), mouth: 'grimace' }); knurr(b, L, 125.28, 126.45); const c = yo(L, IX + 4, 0, IZ, -PI / 2, null, { sw: 'back' });
  const e = easeInOut(L.k); cam([IX + lerp(-1, 1, e), 5.6, IZ + 22], [IX, 5, IZ], 50); },
  [[.5, 'growl', .9]]);
// 11 «„Heute Nacht gehört dein Kopf“»: me señala la cabeza con una garra
shot(126.90, 'Z', null, L => { bruch_(); const b = bestie(boss, L, IX - 4, IZ, PI / 2, 0, { pose: () => ({ aRx: 1.6, aRe: .1, lean: .25 }), expr: 'angry' }); knurr(b, L, 126.90, 128.34); talk(b, L.T, 126.9, 128.34, 'angry');
  const c = yo(L, IX + 3, 0, IZ, -PI / 2, null, { sw: 'back', expr: 'neutral' }); cam([IX - 6, 7.4, IZ + 5.4], [IX + .5, 6, IZ], 46); },
  [[0, 'growl_low', .6]]);
// 12 «„dein Kopf uns!“»: primer plano de la garra apuntándome a la cara (DEIN KOPF)
shot(127.84, 'R', 'punch', L => { bruch_(); const b = bestie(boss, L, IX - 3.2, IZ, PI / 2, 0, { pose: () => ({ aRx: 1.6, aRe: .1, lean: .3 }), expr: 'angry' }); knurr(b, L, 127.84, 128.8); const c = yo(L, IX + 3, 0, IZ, -PI / 2, null, { sw: 'back', expr: 'smug', mouth: 'flat' });
  NB('DEIN KOPF', L, .1, 'red', .2, 1); cam([IX + lerp(1.4, .8, L.k), 6.6, IZ + 9], [IX + .4, 5.8, IZ], 48); },
  [[0, 'impact_soft', .6], [.2, 'growl', .7]]);
// 13 «Ich zog beide Schwerter»: saco las dos espadas: chispas
shot(129.09, 'W', null, L => { bruch_(); const k = easeOut(kk(L, .05, .4)); const c = yo(L, IX + 3, 0, IZ, -PI / 2, k < .5 ? { aRx: 3, aLx: 3, aRe: 1.6, aLe: 1.6 } : GUARD(L.T), { sw: k < .5 ? 'back' : 'up', expr: 'determined' });
  FUNK.arc(0, 16, V(IX + 3, 7, IZ), V(IX + 3, 3, IZ + 1.5), (L.lt - .3) * 2, { h: 1.5, w: 2, size: .25 }); const e = easeOut(L.k); cam([IX + 5.4, 4.6, IZ + lerp(9, 7.5, e)], [IX + 3, 4.2, IZ], 48); },
  [[.1, 'whoosh', .7], [.3, 'metal_hit', .8], [.35, 'sparks', .5]]);
// 14 «„Heute selbstbewusst?“»: sonrío de medio lado, con las espadas listas
shot(130.27, 'S', null, L => { bruch_(); const c = yo(L, IX + 3, 0, IZ, -PI / 2 - .4, GUARD); talk(c, L.T, 130.27, 131.6, 'smug'); onFace(c, 5, -.1, .4, 44, L.k, 4.4); },
  [[0, 'metal_hit', .3], [.3, 'chuckle_m', .5]]);
// 15 «sagte ich»: al lobo se le eriza el pelo de rabia
shot(131.71, 'F', null, L => { bruch_(); const b = bestie(boss, L, IX - 3.2, IZ, PI / 2 + .3, 0, { pose: () => ({ lean: .3, crouch: .2, aLx: .8, aRx: .8, headX: Math.sin(L.T * 30) * .03 }), expr: 'angry', mouth: 'grimace' }); b.jaw(.4);
  const h = hp(b); cam([h.x + 6, h.y, h.z + 7], [h.x, h.y + .2, h.z], 46); },
  [[0, 'growl', .8]]);
// 16 «„Dann pariere das!“»: golpe de zoom: giro las espadas y apunto (PARIERE DAS)
shot(132.45, 'I', 'punch', L => { bruch_(); const c = yo(L, IX + 3, 0, IZ, -PI / 2 - .3, { ...GUARD(L.T), aRx: 1.6, aRe: .1, aRz: -.1, lean: .2 }); talk(c, L.T, 132.45, 133.1, 'determined'); slash(0, V(IX + 1.5, 5, IZ), 4, L.lt * 9, .05, L.lt, 0xbfefff);
  NB('PARIERE DAS!', L, .2, 'big', .2, .85); const e = easeOut(L.k); cam([IX - 3, 5, IZ + lerp(8, 6, e)], [IX + 2, 4.6, IZ], 46); },
  [[0, 'whoosh', .7], [.2, 'determined_hit', .8]]);
// 17 «Alle griffen gleichzeitig an»: plano cenital: todos saltan a la vez hacia mí
shot(133.58, 'B', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, GUARD); const r = lerp(10, 3.4, easeIn(kk(L, .1, 1))); ring(L, PACK(), r, { span: 2, pose: (T, i) => ({ ...PROWL(T, i), aLx: 2.6, aRx: 2.6, lean: .6 }) });
  PACK().forEach((w, i) => { w.root.position.y = Math.sin(kk(L, .1 + i * .02, 1) * PI) * 2.4; });
  rayos(L, .5); cam([IX + 1, lerp(24, 20, L.k), IZ + 4], [IX, 0, IZ], 56); },
  [[0, 'growl', 1], [.1, 'crowd_run', .6], [.3, 'wings_flap', .5]]);
// 18 «Die Schlangen spuckten ihr Gift»: las serpientes escupen gotas verdes
shot(135.27, 'G', null, L => { bruch_(); [SNAKE[0], SNAKE[1], SNAKE[2]].forEach((s, i) => { const c = bestie(s, L, IX - 5 + i * 5, IZ - 8, Math.atan2(-(i - 1) * 5, 12), i, { mouth: 'o', pose: () => ({ lean: -.2, headX: -.2, aLx: .6, aRx: .6 }) }); const h = hp(c);
    spray(GIFT.slice(i * 10), 10, V(h.x, h.y + .4, h.z + .8), L.lt, { t0: .2 + i * .1, v: 3, up: 4, spread: .3, seed: i + 3 }); });
  cam([IX + 6, 4.4, IZ + 4], [IX, 4.6, IZ - 7], 52); },
  [[.2, 'spit', .8], [.3, 'spit', .7], [.4, 'spit', .7]]);
// 19 «aber ich wusste schon»: mis ojos tranquilos, primerísimo plano
shot(136.83, 'P', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, GUARD, { expr: 'neutral' }); onFace(c, 3.4, .25, 0, 34, L.k, 3); },
  [[0, 'heartbeat_soft', .6], [.3, 'shimmer', .4]]);
// 20 «wo es landen würde»: cámara lenta: líneas de puntos marcan dónde caerá cada gota
shot(137.65, 'C', 'slow', L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, GUARD, { expr: 'determined' }); const P = [[-2, -2], [1.6, -1.4], [-1, 2], [2.2, 1.8], [0, -3.4], [-2.6, .6]];
  P.forEach(([dx, dz], i) => { const f = (L.lt * .5 + i * .15) % 1; const g = GIFT[i]; show(g, IX + dx * 1.4 + (1 - f) * 3, 6 * (1 - f * f), IZ + dz * 1.4 - (1 - f) * 4, 0); });
  FX2D.push(cx => { cx.save(); cx.setLineDash([14, 12]); cx.lineWidth = 6; cx.strokeStyle = 'rgba(122,240,58,.9)'; P.forEach(([dx, dz]) => { const a = proj(V(IX + dx * 1.4 + 3, 6, IZ + dz * 1.4 - 4)), b = proj(V(IX + dx * 1.4, 0, IZ + dz * 1.4)); if (a[2] >= 1 || b[2] >= 1) return; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.quadraticCurveTo((a[0] + b[0]) / 2, a[1], b[0], b[1]); cx.stroke(); }); cx.restore(); });
  const e = easeInOut(L.k); orb(e, V(IX, 2.6, IZ), null, [13, .3, .5, 50], [12, -.3, .55, 50]); },
  [[0, 'slowmo', .6], [.2, 'sparkle', .4]]);
// 21 «und trat genau dazwischen»: doy un paso exacto entre las gotas que caen
shot(138.37, 'S', null, L => { bruch_(); const k = easeInOut(kk(L, .1, .6)); const c = yo(L, IX + k * 1.4, 0, IZ - k * .4, PI + .3, { ...GUARD(L.T), lLx: .7 * Math.sin(k * PI), lRx: -.3 }, { expr: 'smug', mouth: 'smile' });
  [[-1, -1], [2.6, -1.4], [0, 1.6], [3, 1.2]].forEach(([dx, dz], i) => { const f = kk(L, .1 + i * .08, .5 + i * .08); if (f < 1) show(GIFT[i], IX + dx, 6 * (1 - f), IZ + dz, 0); else dust(V(IX + dx, 0, IZ + dz), L.t0 + .5 + i * .08, L.T, 3, .3); });
  cam([IX + 1, 3.4, IZ + 9], [IX + .8, 3, IZ], 50); },
  [[.15, 'step', .6], [.5, 'splat', .6], [.6, 'sizzle', .6]]);
// 22 «dazwischen»: el veneno chisporrotea en el suelo, a mi alrededor; yo intacto
shot(139.31, 'R', null, L => { bruch_(); const c = yo(L, IX + 1.4, 0, IZ - .4, PI + .3, GUARD, { expr: 'smug', mouth: 'smile' }); [[-1, -1], [2.6, -1.4], [0, 1.6], [3, 1.2]].forEach(([dx, dz], i) => { show(GIFT[i], IX + dx, .1, IZ + dz, 0); GIFT[i].scale.set(2.4, .2, 2.4); });
  FUNK.arc(0, 20, V(IX, 0, IZ), V(IX + 1, .5, IZ), (L.lt % .5) * 2, { h: 1, w: 4, size: .2 }); const e = easeOut(L.k); cam([IX - 4, lerp(8, 6, e), IZ + 6], [IX + 1, 1.6, IZ], 50); },
  [[0, 'sizzle', .7]]);
// 23 «Die Adler stürzten sich»: las águilas se lanzan en picado desde el cielo
shot(140.11, 'W', null, L => { bruch_(); [ADLER[0], ADLER[1], ADLER[2]].forEach((a, i) => { const f = kk(L, i * .1, 1); const c = put(a, IX - 6 + i * 4 + f * 4, 22 - f * 16, IZ - 14 + f * 12, PI / 2 + .3); act(c, L, [[0, { aLz: .5, aRz: .5, aLx: 2.6, aRx: 2.6, lean: 1 }]]); c.root.rotation.x = .8; cara(c, L.T, { expr: 'angry', mouth: 'scream' }); glow(c); });
  cam([IX + 8, 5, IZ + 10], [IX - 2, 14, IZ - 6], 56); },
  [[0, 'whoosh_down', .8], [.3, 'wings_flap', .6], [.4, 'shout_angry', .4]]);
// 24 «auf meinen Rücken»: vienen por mi espalda; yo de frente a cámara sin moverme
shot(141.15, 'Z', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, 0, GUARD, { expr: 'neutral' }); [ADLER[0], ADLER[1]].forEach((a, i) => { const f = kk(L, 0, 1); const cc = put(a, IX + (i ? 2.6 : -2.6), 8 - f * 3, IZ - 8 + f * 5, 0); act(cc, L, [[0, { aLx: 2.6, aRx: 2.6, lean: .8 }]]); cara(cc, L.T, { expr: 'angry', mouth: 'scream' }); glow(cc); });
  cam([IX + .6, 5, IZ + 9], [IX, 5, IZ - 2], 50); },
  [[0, 'whoosh_dark', .7], [.3, 'tension_hit', .6]]);
// 25 «und ich schlug sie nieder»: tajo hacia atrás con las dos espadas: plumas por todas partes
shot(142.05, 'G', 'punch', L => { bruch_(); const k = easeOut(kk(L, .05, .25)); const c = yo(L, IX, 0, IZ, 0, { aRx: lerp(.4, -1.4, k), aLx: lerp(.4, -1.4, k), aRz: -.4, aLz: .4, aRe: .1, aLe: .1, twist: .2 * k }, { expr: 'neutral' });
  [ADLER[0], ADLER[1]].forEach((a, i) => { const f = kk(L, .2, 1); const cc = put(a, IX + (i ? 2.6 : -2.6) + (i ? 1 : -1) * f * 4, 5 - f * 5, IZ - 3 - f * 2, f * 4); act(cc, L, [[0, 'recoil']]); cara(cc, L.T, { eyes: 'closed', mouth: 'wavy' }); });
  spray(FEDER, 24, V(IX, 5, IZ - 2.6), L.lt, { t0: .2, v: 5, up: 3, g: .2, life: 2 }); slash(0, V(IX, 5, IZ - 2.4), 7, .2, .15, L.lt, 0xbfefff); cam([IX + .6, 5, IZ + 9], [IX, 5, IZ - 2], 50); },
  [[.15, 'swipe', .9], [.2, 'feathers', .8], [.3, 'impact', .6]]);
// 26 «ohne mich umzudrehen»: ni me giro: ojos cerrados, plumas que caen despacio
shot(142.95, 'F', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, 0, { aRx: .3, aLx: .3, aRz: .2, aLz: -.2 }, { sw: 'low', expr: 'smug', mouth: 'smile' }); cara(c, L.T, { eyes: 'closed', mouth: 'smirk' });
  FEDER.forEach((f, i) => { const r = RNG(i * 3); show(f, IX - 4 + r() * 8, 9 - ((L.lt * .9 + r()) % 1) * 9, IZ - 2 + r() * 4, 0); f.rotation.set(L.T * 2 + i, i, Math.sin(L.T * 3 + i)); }); onFace(c, 5, 0, .3, 44, L.k, 4.4); },
  [[0, 'feathers', .5], [.3, 'wind_soft', .4]]);
// 27 «Ein Nashorn»: el rinoceronte rasca la tierra con la pata, listo para embestir
shot(144.08, 'B', null, L => { bruch_(); const r = put(RHINO[1], IX - 2, 0, IZ - 18, 0); r.root.scale.setScalar(2.6); act(r, L, [[0, { lean: .4, crouch: .2, lLx: -.4 + Math.max(0, Math.sin(L.T * 9)) * .7, aLx: .5, aRx: .5, headX: .3 }]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' }); glow(r);
  dust(V(IX - 2, 0, IZ - 16), L.t0 + .1, L.T, 8, .7); cam([IX + 6, 4, IZ - 4], [IX - 2, 7, IZ - 18], 52); },
  [[0, 'heavy_step', .8], [.3, 'breath_monster', .7]]);
// 28 «so groß wie ein Traktor»: a su lado parezco diminuto (TRAKTOR)
shot(144.88, 'I', null, L => { bruch_(); const r = put(RHINO[1], IX - 4, 0, IZ - 6, PI / 2); r.root.scale.setScalar(2.6); act(r, L, [[0, { lean: .3, headX: .1 }]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' }); const c = yo(L, IX + 6, 0, IZ - 6, -PI / 2, GUARD);
  NB('WIE EIN TRAKTOR', L, .2, 'red', .2, .75); const e = easeInOut(L.k); cam([IX + lerp(0, 2, e), 6, IZ + 20], [IX, 7, IZ - 6], 52); },
  [[0, 'engine', .5], [.2, 'breath_monster', .6]]);
// 29 «raste direkt auf mich zu»: el rinoceronte embiste directo hacia la cámara
shot(146.26, 'R', null, L => { bruch_(); const f = L.lt / 1.49; const r = put(RHINO[1], IX, Math.abs(Math.sin(L.T * 12)) * .4, IZ - 28 + f * 22, 0); r.root.scale.setScalar(2.6); act(r, L, [[0, runP(L.T * 1.3, 0)]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' }); glow(r);
  dust(V(IX, 0, IZ - 28 + f * 22), L.t0 + .2, L.T, 12, 1); const sh = Math.sin(L.T * 50) * .1 * f; cam([IX + sh, 3 + sh, IZ + 4], [IX, 6, IZ - 10], 56); },
  [[0, 'heavy_step', .8], [.5, 'heavy_step', .8], [1, 'heavy_step', .9]]);
// 30 «Ich ließ es vorbeirauschen»: me aparto en el último instante; pasa rozando
shot(147.75, 'Z', null, L => { bruch_(); const k = easeOut(kk(L, .1, .4)); const c = yo(L, IX + k * 3, 0, IZ, -PI / 2, { ...GUARD(L.T), lean: -.3 * k, twist: .4 * k }, { expr: 'smug', mouth: 'smile' });
  const r = put(RHINO[1], IX - 1, 0, IZ - 10 + L.lt * 16, 0); r.root.scale.setScalar(2.6); act(r, L, [[0, runP(L.T * 1.3, 0)]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' }); dust(V(IX - 1, 0, IZ - 10 + L.lt * 16), L.t0, L.T, 10, .9);
  cam([IX + 14, 4.6, IZ + 3], [IX + 1, 4, IZ], 52); },
  [[0, 'whoosh', .8], [.2, 'heavy_step', .7]]);
// 31 «und stieß mein Schwert durch seinen Panzer»: estocada: chispas en el blindaje
shot(149.01, 'W', 'punch', L => { bruch_(); const k = easeOut(kk(L, .1, .3)); const r = put(RHINO[1], IX - 1.6, 0, IZ + 8, 0); r.root.scale.setScalar(2.6); act(r, L, [[0, { lean: .2, aLx: .4, aRx: .4 }]]); cara(r, L.T, { expr: at(L, .3) ? 'shock' : 'angry', mouth: at(L, .3) ? 'o' : 'grimace' });
  const c = yo(L, IX + 4.4, 0, IZ + 8, -PI / 2, { aRx: 1.6, aRe: 0, aRz: 0, lean: .4 * k, lLx: .7, lRx: -.5, lLk: .5, aLx: .4 }, { expr: 'angry', mouth: 'grimace' });
  FUNK.arc(0, 26, V(IX + 1.6, 5, IZ + 8), V(IX + 4, 2, IZ + 10), (L.lt - .25) * 2.2, { h: 2, w: 3, size: .3 }); NB('PANZER', L, .3, 'red', .2, .9); cam([IX + 4, 5, IZ + 17], [IX + 2, 4.6, IZ + 8], 50); },
  [[.2, 'metal_rip', .9], [.25, 'sparks', .7], [.3, 'impact', .8]]);
// 32 «seinen Panzer»: el rinoceronte cae de lado, nube de polvo
shot(149.79, 'C', null, L => { bruch_(); const f = easeIn(kk(L, 0, .6)); const r = put(RHINO[1], IX - 1.6, 0, IZ + 8, 0); r.root.scale.setScalar(2.6); r.root.rotation.z = f * 1.45; act(r, L, [[0, 'recoil']]); cara(r, L.T, { eyes: 'closed', mouth: 'wavy' });
  dust(V(IX - 4, 0, IZ + 8), L.t0 + .55, L.T, 20, 1.6); const sh = at(L, .6) ? Math.sin(L.T * 60) * .2 * (1 - kk(L, .6, 1)) : 0; cam([IX + 8 + sh, 5 + sh, IZ + 22], [IX - 2, 4, IZ + 8], 50); },
  [[.6, 'thud_heavy', 1], [.62, 'rubble', .6], [.7, 'dust', .5]]);
// 33 «Und je länger der Kampf dauerte»: montaje: tajos contra los lobos, uno tras otro
shot(150.84, 'S', null, L => { bruch_(); const ph = (L.lt * 2.6) % 1; const c = yo(L, IX, 0, IZ, PI / 2 + Math.floor(L.lt * 2.6) * 1.8, CUT(easeOut(ph))); [WOLF[1], WOLF[2], WOLF[3]].forEach((w, i) => { const a = i * 2.1; const f = kk(L, i * .4 + .15, i * .4 + .6); const cc = put(w, IX + Math.cos(a) * (3.4 + f * 4), Math.sin(f * PI) * 2, IZ + Math.sin(a) * (3.4 + f * 4), -a - PI / 2); act(cc, L, [[0, f > 0 ? 'recoil' : PROWL(L.T, i)]]); cara(cc, L.T, { expr: f > 0 ? 'shock' : 'angry', mouth: 'o' }); });
  slash(0, V(IX, 4.4, IZ), 6, L.lt * 7, .15, L.lt); slash(1, V(IX, 4.4, IZ), 6, L.lt * 7 + 2, .55, L.lt); slash(2, V(IX, 4.4, IZ), 6, L.lt * 7 + 4, .95, L.lt); orb(L.k, V(IX, 3.6, IZ), null, [13, 0, .3, 52], [13, 1.4, .25, 52]); },
  [[.15, 'swipe', .7], [.2, 'impact', .5], [.55, 'swipe', .7], [.6, 'impact', .5], [.95, 'swipe', .7], [1, 'impact', .5]]);
// 34 «desto schneller wurden meine Schwerter»: las espadas se vuelven estelas de luz; líneas de velocidad
shot(152.44, 'G', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, { ...CUT((L.T * 7) % 1), twist: Math.sin(L.T * 20) * .6 }, { expr: 'angry', mouth: 'grimace' }); for (let i = 0; i < 6; i++) slash(i, V(IX, 4.2, IZ), 5 + (i % 2), i * 1.1 + L.lt * 9, (i * .23) % 1.3, L.lt % 1.3, 0xbfefff);
  rayos(L, .8); NB('SCHNELLER', L, .2, 'cyan', .2, .95); cam([IX + 1, 4.4, IZ - lerp(9, 7, L.k)], [IX, 4.2, IZ], 50); },
  [[0, 'whoosh', .6], [.2, 'whoosh', .6], [.4, 'whoosh', .6], [.6, 'whoosh', .6], [.8, 'whoosh', .6], [1.1, 'whoosh', .6]]);
// 35 «Keiner von ihnen berührte»: lobos tendidos en el suelo a mi alrededor; yo en pie
shot(153.96, 'P', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI, null, { sw: 'low', expr: 'neutral' }); [WOLF[1], WOLF[2], WOLF[3], WOLF[4], WOLF[5], SNAKE[0]].forEach((w, i) => { const a = i / 6 * PI * 2; const cc = put(w, IX + Math.cos(a) * 6, .4, IZ + Math.sin(a) * 6, a); cc.root.rotation.x = -PI / 2; cc.blob.visible = false; act(cc, L, [[0, { aLz: 1, aRz: 1 }]]); cara(cc, L.T, { eyes: 'closed', mouth: 'wavy', noBlink: true }); });
  const e = easeInOut(L.k); cam([IX + 2, lerp(16, 13, e), IZ + 10], [IX, 1, IZ], 52); },
  [[0, 'groan', .5], [.4, 'wind_night', .4]]);
// 36 «auch nur ein Haar von mir»: una garra se detiene a un centímetro de mi pelo (0)
shot(155.26, 'B', 'punch', L => { bruch_(); const c = yo(L, IX, 0, IZ, PI + .4, null, { sw: 'low', expr: 'smug', mouth: 'smile' }); const w = put(WOLF[5], IX - 2.4, 0, IZ - 1.8, .9); act(w, L, [[0, { aRx: lerp(2.4, 1.9, easeOut(kk(L, 0, .2))), aRe: .1, lean: .3 }]]); cara(w, L.T, { expr: 'shock', mouth: 'o' }); w.root.rotation.z = -kk(L, .5, 1.3) * 1.2;
  NB('0', L, .15, 'num', .2, 1.3); const h = hp(c); cam([h.x + 3, h.y + 1, h.z - 6.5], [h.x - 1, h.y + .3, h.z], 44); },
  [[.05, 'whoosh_dark', .6], [.15, 'freeze_hit', .8], [.6, 'thud', .5]]);
// 37 «Der große Wolf wollte fliehen»: el lobo jefe huye a cuatro patas hacia la grúa
shot(156.76, 'W', null, L => { bruch_(); const x = IX + 4 + L.lt * 9; const b = put(boss, x, Math.abs(Math.sin(L.T * 12)) * .4, IZ - 6 - L.lt * 6, PI / 2 + .5); act(b, L, [[0, { ...runP(L.T * 1.2, 0), lean: .7 }]]); cara(b, L.T, { expr: 'shock', mouth: 'grimace' }); glow(b);
  NB('FLUCHT', L, .2, 'red', .2, .9); cam([x - 8, 6, IZ + 8 - L.lt * 4], [x + 2, 5, IZ - 8 - L.lt * 6], 52); },
  [[0, 'run_grass', .8], [.3, 'whimper', .5]]);
// 38 «Aber wenn ich mir meine Beute»: primerísimo plano: entorno los ojos
shot(158.32, 'Z', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI / 2 + .3, null, { sw: 'low', expr: 'angry', mouth: 'flat' }); cara(c, L.T, { eyes: 'squint', mouth: 'flat' }); onFace(c, 3.2, .3, 0, 34, L.k, 2.9); },
  [[0, 'determined_hit', .5], [.3, 'heartbeat', .5]]);
// 39 «ausgesucht habe»: apunto con la espada al lobo que huye a lo lejos (BEUTE)
shot(159.22, 'R', null, L => { bruch_(); const c = yo(L, IX, 0, IZ, PI / 2 + .6, { aRx: 1.6, aRe: 0, aLx: .3 }, { sw: 'up', expr: 'angry' }); const b = put(boss, KX - 6, 0, KZ + 8, PI / 2 + .6); act(b, L, [[0, runP(L.T * 1.2, 0)]]); glow(b);
  NB('BEUTE', L, .3, 'red', .2, 1); cam([IX - 4, 5.6, IZ + 6], [IX + 14, 5, IZ - 14], 48); },
  [[0, 'metal_hit', .4], [.3, 'tension_hit', .6]]);
// 40 «lasse ich sie nie mehr los»: salto hacia delante, persiguiéndolo
shot(160.60, 'C', null, L => { bruch_(); const f = kk(L, 0, 1); const c = yo(L, IX + f * 14, Math.sin(Math.min(1, f * 1.6) * PI) * 3, IZ - f * 12, PI / 2 + .9, { aRx: 2.6, aLx: 1.6, lLx: 1.1, lRx: -.6, lLk: 1, lean: .5 }, { expr: 'angry', mouth: 'grimace' });
  cam([IX + f * 14 + 6, 4.6, IZ - f * 12 + 9], [IX + f * 14, 4, IZ - f * 12], 52); },
  [[0, 'jump', .7], [.5, 'land', .6], [.6, 'run_grass', .6]]);
// 41 «Ich jagte ihn auf den alten Kran»: el lobo trepa por la torre de la grúa; yo detrás
shot(162.20, 'G', null, L => { bruch_(); const yb = 8 + L.lt * 9, yi = 2 + L.lt * 9; const b = put(boss, KX, yb, KZ + 2.2, PI); act(b, L, [[0, { aRx: 2.9 + Math.sin(L.T * 10) * .2, aLx: 2.9 - Math.sin(L.T * 10) * .2, lLx: .8 + Math.sin(L.T * 10) * .4, lRx: .8 - Math.sin(L.T * 10) * .4, lLk: 1, lRk: 1 }]]); glow(b); cara(b, L.T, { expr: 'shock', mouth: 'grimace' });
  const c = yo(L, KX + .4, yi, KZ + 2.2, PI, { aRx: 2.9, aLx: 2.6, lLx: .9, lRk: 1 }, { sw: 'back', expr: 'angry' }); cam([KX + 12, yb - 1, KZ + 14], [KX, yb - 2, KZ], 54); },
  [[0, 'metal_creak', .7], [.3, 'chain_rattle', .5], [.6, 'metal_bang', .5]]);
// 42 «und schlug ihn»: arriba, en el brazo de la grúa, salto sobre él con las espadas en alto (KRAN)
shot(163.76, 'I', 'slow', L => { bruch_(); const b = put(boss, KX - 14, KTOP, KZ, PI / 2); act(b, L, [[0, { ...GUARD(L.T), aLx: 1.6, aRx: 1.6, lean: -.2 }]]); cara(b, L.T, { expr: 'shock', mouth: 'grimace' }); glow(b);
  const f = kk(L, 0, .78); const c = yo(L, KX - 6 - f * 6, KTOP + Math.sin(f * PI) * 4, KZ, -PI / 2, { aRx: 3, aLx: 3, aRz: .3, aLz: -.3, lLx: .8, lRx: -.4, lLk: 1 }, { expr: 'angry', mouth: 'scream' });
  NB('KRAN', L, .2, 'cyan', .2, .9); const e = easeInOut(L.k); cam([KX - 9, KTOP + lerp(1, 3, e), KZ + lerp(16, 12, e)], [KX - 11, KTOP + 4, KZ], 54); },
  [[0, 'wind_strong', .5], [.1, 'jump', .6], [.4, 'whoosh_up', .6]]);
// 43 «mit beiden Schwertern gleichzeitig»: tajo en X con las dos espadas: destello
shot(164.54, 'Z', 'punch', L => { bruch_(); const k = easeOut(kk(L, .05, .25)); const b = put(boss, KX - 14, KTOP, KZ, PI / 2); act(b, L, [[0, at(L, .25) ? 'recoil' : GUARD(L.T)]]); cara(b, L.T, { expr: 'shock', mouth: 'scream' }); glow(b);
  const c = yo(L, KX - 11.4, KTOP, KZ, -PI / 2, { ...CUT(k), aLz: lerp(-.2, .9, k), aRz: lerp(.3, -.9, k) }, { expr: 'angry', mouth: 'grimace' });
  slash(0, V(KX - 13.4, KTOP + 4, KZ), 9, .75, .2, L.lt, 0xbfefff); slash(1, V(KX - 13.4, KTOP + 4, KZ), 9, -.75, .2, L.lt, 0xbfefff); FX2D.push(cx => { const f = kk(L, .2, .45); if (f <= 0 || f >= 1) return; cx.fillStyle = `rgba(255,255,255,${(1 - f) * .8})`; cx.fillRect(0, 0, W, H); });
  cam([KX - 12.6, KTOP + 4.2, KZ + 10], [KX - 12.6, KTOP + 4, KZ], 50); },
  [[.15, 'swipe', 1], [.2, 'golpe_metal', 1], [.22, 'flash', .6], [.3, 'shout_angry', .5]]);
// 44 «herunter»: el lobo cae desde lo alto de la grúa hacia el Steinbruch
shot(165.34, 'B', null, L => { bruch_(); const f = kk(L, 0, 1.2); const b = put(boss, KX - 14 - f * 2, KTOP - f * f * 30, KZ + f * 2, PI / 2); b.root.rotation.z = f * 4; act(b, L, [[0, { aLz: 2, aRz: 2, lLx: .6, lRx: -.6 }]]); cara(b, L.T, { expr: 'shock', mouth: 'scream' });
  const c = yo(L, KX - 11.4, KTOP, KZ, -PI / 2, { aRx: .4, aLx: .4, aRz: .4, aLz: -.4 }, { sw: 'low', expr: 'neutral' });
  cam([KX - 12, 5, KZ + 24], [KX - 13, KTOP - 8 - f * 12, KZ], 60); },
  [[0, 'whoosh_down', .9], [.2, 'shout_far', .5], [1.1, 'thud_heavy', .8]]);
