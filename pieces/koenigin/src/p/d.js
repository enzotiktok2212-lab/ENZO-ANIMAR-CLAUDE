// ---------- d: el bisabuelo, «¡arrestadlo!», el palacio tiembla, el trono se desliza, la escalera secreta y lo de abajo (88,84 – 120,4 s) ----------
// piel de la reina: se puede poner pálida (kreidebleich)
const QSKIN = []; queen.root.traverse(m => { if (m.isMesh && m.material && m.material.color && m.material.color.getHex() === 0xf6d6c0) QSKIN.push(m.material); });
const pale = k => QSKIN.forEach(m => m.color.setHex(0xf6d6c0).lerp(new THREE.Color(0xeef2f6), k));
RS.push(() => { pale(0); TS.SLAB.position.z = -85.25; TS.BACK.visible = true; TS.CHAND.forEach(c => c.rotation.set(0, 0, 0)); });
const slide = k => { TS.SLAB.position.z = -85.25 - 9.5 * k; TS.BACK.visible = k < .02; };
// polvo que cae del techo (temblor)
function staubFall(T0, T, x0, z0, n = 24, w = 30) { DUST.forEach((d, i) => { if (i >= n) return; const r = RNG(i * 11 + 5), t = (T - T0 - r() * .6); if (t < 0) return; d.visible = true; d.position.set(x0 + (r() - .5) * w, 38 - 9 * t * t, z0 + (r() - .5) * w); d.scale.setScalar(.35 + r() * .4); d.material.opacity = .55; }); }
const LOCH = (L) => { lp(2, TSX, -6, -96, 120, 0xff8a2a, 50); lp(3, TSX, 2, -84, 60, 0xffb060, 20); };

// 78 «Ich traute meinen Augen nicht.»: yo, de cerca, ojos como platos y boca abierta (golpe de zoom)
shot(88.84, 'C', 'punch', L => { saal(L, { z: -34 }); pose(ich, TSX, 0, -34, 0, L, { aLx: 1.5, aRx: 1.5, aLe: .5, aRe: .5, aLz: -.3, aRz: -.3, headX: -.05, lean: -.05 }, 'shock', { mouth: 'o', eyes: 'wide' });
  const h = handW(ich).lerp(handW(ich, 'L'), .5); show(POLA, 0, 0, 0, 0, 1.0); POLA.position.copy(h.add(V(0, -.4, .6))); POLA.rotation.x = -.4;
  onFace(ich, 5.8, .1, 0, 40, L.k, 5.0); },
  [[.02, 'impact', .5], [.1, 'gasp', .5], [.5, 'ding_reveal', .4]]);
// 79 «Der Mann sah genauso aus wie ich.»: sostengo la Polaroid junto a mi cara: la misma cara; «=»
shot(90.48, 'S', null, L => { saal(L, { z: -34 }); pose(ich, TSX, 0, -34, 0, L, { aRx: 2.25, aRz: .55, aRe: 1.9, aLx: .4, headY: -.15 }, 'shock', { mouth: 'o' });
  show(POLA, 0, 0, 0, 0, 1.25); const hp_ = hp(ich); POLA.position.copy(hp_).add(V(1.75, .7, .3)); POLA.rotation.y = -.1;
  badge3('big', '=', hp_.clone().add(V(1.15, .9, .8)), (L.lt - .3) * 4, .9); onFace(ich, 8.4, .1, .5, 40, L.k, 7.6); },
  [[.05, 'whoosh_soft', .4], [.35, 'pling', .6], [.6, 'gasp', .4]]);
// 80 «„Elias,»: Papa grita y señala la foto
shot(92.36, 'Z', 'punch', L => { saal(L, { z: -30 }); pose(papa, TSX + 2.4, 0, -29, -.6, L, { ...POINT, aRz: -.2, lean: -.05, headX: -.1 }, 'shout', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' }); wob(papa, L.T, .05, 10);
  pose(ich, TSX - 2.2, 0, -33, .7, L, { aLx: 1.4, aRx: 1.4, aLe: .5, aRe: .5 }, 'shock', { mouth: 'o' }); show(POLA, 0, 0, 0, .7, .9); POLA.position.copy(handW(ich).lerp(handW(ich, 'L'), .5).add(V(.2, .5, .4)));
  cm([TSX + .4, 7.2, -16.5, TSX + .2, 5.6, -31, 46], [TSX + .4, 7, -18, TSX + .2, 5.6, -31, 46], L.k); },
  [[.02, 'shout_m', .4]]);
// 81 «das ist dein Urgroßvater!"»: la foto cobra vida (marco de Polaroid): el rey me guiña el ojo y la corona brilla
shot(93.34, 'F', 'slow', L => { saal(L, { z: -86 }); sit(uropa, TSX, 3 + 3.6 * .9, -86.2, 0, L, { aRx: .9, aRe: .9, aLx: 2.6, aLz: .2, aLe: .5 }); cara(uropa, L.T, { expr: 'happy', mouth: 'smile', eyes: L.lt > .4 && L.lt < .7 ? 'closed' : 'happy' }); FACES.push(uropa);
  for (let i = 0; i < 5; i++) badge3('q', '✦', hp(uropa).add(V((i - 2) * .9, 2.2 + (i % 2) * .5, .5)), (L.lt - i * .1) * 4, .35);
  onFace(uropa, 8, .2, 0, 40, L.k, 6.4); grade.uniforms.warm.value = 1.1; FX2D.push(polaFrame); },
  [[.05, 'choir', .5], [.45, 'sparkle', .6]]);
// 82 «Die Königin schrie:»: la reina grita de cerca (temblor)
shot(94.56, 'C', 'punch', L => { saal(L, { z: -40 }); pose(queen, TSX, 0, -38, 0, L, { ...SHOUT, aRx: 1.6, aRe: .2, aRz: .1 }, 'shout', { mouth: 'grimace' }); TINT = 'rgba(200,0,0,.05)'; onFace(queen, 6.6, .2, -.3, 40, L.k, 5.8); SHAKE = .5; },
  [[.02, 'shout_m', .4], [.05, 'braam_short', .5]]);
// 83 «„Wachen! Nehmt ihn fest!"»: la reina señala a Papa; los guardias corren hacia él
shot(95.67, 'W', null, L => { saal(L, { z: -30 }); pose(queen, TSX - 4.6, 0, -38, .6, L, { ...POINT, aRz: -.3 }, 'angry', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'grimace' });
  pose(papa, TSX + 3.4, 0, -24, -.6, L, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, lean: -.1 }, 'shock', { mouth: 'o' }); wob(papa, L.T);
  WACHEN.slice(0, 6).forEach((w, i) => { const a = -.9 + i * .1; run(w, L, TSX - 6 + i * 1.6, -46 + (i % 2) * 2.5, .55, 7, i, { expr: 'angry', mouth: 'o', pose: { aRx: 1.5, aRe: .3 } }); });
  cm([TSX - 1, 9, -12, TSX - .5, 4.6, -32, 50], [TSX - .5, 8.8, -13.5, TSX - .5, 4.6, -32, 50], L.k); },
  [[.02, 'crowd_run', .6], [.3, 'chain_rattle', .4]]);
// 84 «Doch bevor sie ihn packen konnten»: dos guardias se lanzan; Papa se agacha y ellos chocan entre sí y caen
shot(97.25, 'G', null, L => { saal(L, { z: -24 }); const t = L.lt, k = clamp(t / .55); pose(papa, TSX, 0, -24, 0, L, k < .6 ? { aLx: .6, aRx: .6 } : { crouch: .45, lean: .35, aLx: 2.4, aRx: 2.4, aLe: 1.6, aRe: 1.6, headX: .4 }, 'shock', { mouth: 'grimace' }); wob(papa, L.T, .07, 12);
  [[WACHEN[0], -1], [WACHEN[1], 1]].forEach(([w, sd], i) => { const x = TSX + sd * lerp(7, .9, k); const fall = clamp((t - .55) / .35); put(w, x + sd * fall * 1.2, 3.4 * k * (1 - k) * 2 * (1 - fall) + .1, -24, -sd * PI / 2); w.root.rotation.z = sd * (.6 * k + fall * .9); w.root.rotation.order = 'YXZ';
    actuar(w, 0, [[0, { aLx: 2.4, aRx: 2.4, aLe: .3, aRe: .3, lean: .6, lLx: -.6, lRx: .4 }]], { T: L.T }); cara(w, L.T, { expr: fall > 0 ? 'shock' : 'angry', mouth: 'o', eyes: fall > .3 ? 'closed' : undefined }); FACES.push(w); });
  if (t > .55) for (let i = 0; i < 3; i++) badge3('q', '✦', V(TSX + (i - 1) * .8, 7.2 + (i % 2) * .6, -24), (t - .55) * 4, .4);
  cm([TSX + 1.5, 6.6, -10.5, TSX, 4.6, -24, 48], [TSX + 1, 6.4, -11.5, TSX, 4.6, -24, 48], L.k); },
  [[.1, 'whoosh', .5], [.55, 'metal_hit', .7], [.58, 'thud', .6], [.7, 'laugh_m', .2]]);
// 85 «rief mein Vater: „Frauen haben diese Welt»: Papa, en contrapicado, puño en alto, grita
shot(98.64, 'Z', 'punch', L => { saal(L, { z: -24 }); pose(papa, TSX, 0, -24, 0, L, { ...FIST(L.T), aLx: .6, aLz: .3, lean: -.12, headX: -.15 }, 'shout', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' }); wob(papa, L.T, .05, 10);
  onBody(papa, 13, .15, -.12, 48, L.k, 11.5, .05, 3.6); },
  [[.02, 'shout_crowd', .3], [.4, 'braam_short', .4]]);
// 86 «nicht immer regiert!"»: la reina se queda con la boca abierta; las damas detrás también
shot(100.51, 'S', null, L => { saal(L, { z: -40 }); pose(queen, TSX, 0, -38, 0, L, { aLx: .9, aRx: .3, aLe: 2.1, aLz: -.3, lean: -.06 }, 'shock', { mouth: 'o', eyes: 'wide' });
  DAMEN.slice(0, 3).forEach((d, i) => pose(d, TSX + (i - 1) * 3.4, 0, -44, (i - 1) * -.2, L, { aLx: 2.2, aRx: 2.2, aLz: -.3, aRz: -.3, aLe: 2.3, aRe: 2.3 }, 'shock', { mouth: 'o' }));
  cm([TSX, 7, -26.5, TSX, 5.4, -40, 44], [TSX, 6.8, -28, TSX, 5.4, -40, 44], L.k); },
  [[.05, 'gasp_f', .6], [.4, 'gasp', .4]]);
// 87 «Da fing der ganze Palast»: plano general: la sala tiembla, cae polvo del techo, la gente se tambalea
shot(101.75, 'R', null, L => { saal(L, { z: -40 }); reihen(L, { mode: 'gasp' }); TS.CHAND.forEach((c, i) => c.rotation.z = Math.sin(L.T * 9 + i) * .12); staubFall(L.t0, L.T, TSX, -40, 24, 34);
  cm([TSX, 18, 6, TSX, 5, -46, 52], [TSX, 17.4, 4, TSX, 5, -46, 52], L.k); SHAKE = 1; },
  [[.02, 'rumble_far', .8], [.1, 'explosion', .3], [.3, 'glass_rattle', .5], [.5, 'murmur', .4]]);
// 88 «an zu beben.»: una lámpara de araña se balancea y cruje; los chicos caen al suelo
shot(102.55, 'C', null, L => { saal(L, { z: -30 }); const c0 = TS.CHAND[2]; TS.CHAND.forEach((c, i) => c.rotation.z = Math.sin(L.T * 7 + i) * .22); const t = L.lt;
  [JUNGS[3], JUNGS[9], JUNGS[14]].forEach((j, i) => { const f = clamp((t - i * .12) / .4); put(j, TSX + (i - 1) * 3.6, 0, -26 - i, (i - 1) * .4); j.root.rotation.order = 'YXZ'; j.root.rotation.x = -f * 1.35; j.root.position.y = f * .9;
    actuar(j, 0, [[0, { aLx: 2.6 * f, aRx: 2.6 * f, aLz: .5, aRz: .5, lLx: .6 * f }]], { T: L.T }); cara(j, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' }); FACES.push(j); });
  staubFall(L.t0 - .4, L.T, TSX, -28, 20, 16); cm([TSX + 2, 12, -12, TSX, 9, -28, 52], [TSX + 1, 11.4, -13, TSX, 8, -28, 52], L.k); SHAKE = .8; },
  [[.05, 'metal_creak', .6], [.3, 'thud', .5], [.45, 'thud', .5], [.6, 'rubble', .4]]);
// 89 «Der Königsthron rutschte»: el trono empieza a deslizarse hacia atrás con un chirrido de piedra; polvo
shot(103.85, 'F', null, L => { saal(L, { z: -80 }); const k = easeIn(clamp(L.lt / .94)) * .35; slide(k); wachenStand(L, 6); dust(V(TSX, 3, -80.5), L.t0, L.T, 14, .9);
  cm([TSX + 5, 11, -62, TSX, 6, -86, 46], [TSX + 4, 10.4, -64, TSX, 6, -86, 46], L.k); SHAKE = .4; },
  [[.02, 'stretch_creak', .7], [.2, 'rubble', .6], [.5, 'gears', .5]]);
// 90 «nach hinten.»: plano abierto: la losa del trono termina de deslizarse y deja un hueco negro; todos miran
shot(104.79, 'W', null, L => { saal(L, { z: -80 }); slide(.35 + easeOut(clamp(L.lt / .7)) * .65); reihen(L, { mode: 'look', at: V(TSX, 0, -84), maxZ: -40 }); LOCH(L);
  pose(queen, TSX - 6, 0, -66, .3, L, { aLx: 1.6, aRx: 1.6, aLe: 1.7, aRe: 1.7 }, 'shock', { mouth: 'o' }); pose(ich, TSX + 4, 0, -64, -.4, L, { aLx: .4, aRx: .4 }, 'shock', { mouth: 'o' });
  cm([TSX, 16, -44, TSX, 2, -82, 48], [TSX, 15.4, -46, TSX, 2, -82, 48], L.k); },
  [[.02, 'slam', .6], [.1, 'rubble', .5], [.5, 'creepy_ting', .4]]);
// 91 «Und darunter war eine geheime Treppe.»: miramos dentro del hueco: una escalera de piedra con antorchas que baja; luz cálida
shot(106.01, 'I', 'slow', L => { saal(L, { z: -84, h: .8 }); slide(1); LOCH(L); TS.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1));
  cm([TSX, 13, -72, TSX, -4, -94, 46], [TSX, 11, -76, TSX, -6, -96, 46], L.k); },
  [[.05, 'fire_crackle', .6], [.3, 'wind', .4]]);
// 92 «Tief unter die Erde.»: la cámara baja por la escalera hacia la oscuridad
shot(107.79, 'P', null, L => { saal(L, { z: -84, h: .6 }); slide(1); LOCH(L); const k = easeIn(L.k); TS.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1));
  cam([TSX, lerp(6, -15, k), lerp(-82, -106, k)], [TSX, lerp(-9, -27, k), lerp(-98, -124, k)], 54); DARK = .1 * k; },
  [[.02, 'whoosh_down', .6], [.2, 'drip', .5], [.6, 'hum_low', .5]]);
// 93 «Die Königin wurde kreidebleich.»: la cara de la reina se pone blanca; sudor
shot(109.06, 'B', 'slow', L => { saal(L, { z: -70 }); slide(1); pale(easeInOut(clamp(L.lt / .8))); pose(queen, TSX, 0, -66, 0, L, { aLx: .8, aRx: .8, aLe: 1.5, aRe: 1.5, aLz: -.3, aRz: -.3, headX: .05 }, 'shock', { mouth: 'grimace', eyes: 'wide' }); sweat(queen, L.T, 2);
  onFace(queen, 7, .2, 0, 40, L.k, 6); },
  [[.1, 'shiver', .5], [.4, 'heartbeat', .5]]);
// 94 «„Elias.»: la reina me agarra del brazo, suplicante
shot(110.89, 'Z', null, L => { saal(L, { z: -74 }); slide(1); pale(1); LOCH(L); pose(ich, TSX + 1.8, 3, -79.2, -.45, L, { aLx: .3, aRx: .3, headY: .5 }, 'determined', { mouth: 'flat' });
  put(queen, TSX - 2.2, 3, -77.2, .9); reach(queen, handW(ich, 'L').add(V(0, .3, 0)), { aRx: .6, aRe: .9, lean: .1 }, 'L', .3); cara(queen, L.T, { expr: 'worried', mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'o' }); FACES.push(queen);
  cm([TSX, 9.6, -64, TSX, 7.6, -78.4, 44], [TSX, 9.4, -65, TSX, 7.6, -78.4, 44], L.k); },
  [[.05, 'cloth', .5]]);
// 95 «Egal, was du tust.»: la reina, pálida, con las manos juntas, suplica
shot(111.6, 'S', null, L => { saal(L, { z: -74 }); slide(1); pale(1); pose(queen, TSX - 1.4, 3, -77.4, .25, L, { aLx: 1.5, aRx: 1.5, aLz: -.55, aRz: -.55, aLe: 1.4, aRe: 1.4, lean: .1, headX: .1 }, 'worried', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'o' }); sweat(queen, L.T, 2);
  onFace(queen, 7, .2, .3, 40, L.k, 6.2); },
  [[.05, 'whisper', .5]]);
// 96 «Geh da nicht runter."»: yo, al borde del hueco, miro hacia abajo; detrás, la reina niega con la cabeza
shot(112.98, 'R', null, L => { saal(L, { z: -80 }); slide(1); pale(1); LOCH(L); pose(ich, TSX + .4, 3, -80.4, 0, L, { headX: .45, aLx: .3, aRx: .3, lean: .12 }, 'determined', { mouth: 'flat' });
  pose(queen, TSX - 3.4, 3, -77, .5, L, { aLx: 1.2, aRx: 1.2, aLz: -.3, aRz: -.3, aLe: 1.2, aRe: 1.2, headY: Math.sin(L.T * 9) * .4 }, 'worried', { mouth: 'grimace' });
  cm([TSX + 1.2, 9.6, -66.5, TSX - .8, 6.2, -79.4, 44], [TSX + 1, 9.4, -67.5, TSX - .8, 6.2, -79.4, 44], L.k); },
  [[.1, 'heartbeat', .5], [.5, 'wind', .4]]);
// 97 «Also bin ich natürlich runtergegangen.»: sonrío de lado y bajo los escalones (cámara abajo, en la escalera, mirando hacia arriba)
shot(114.13, 'G', null, L => { saal(L, { z: -84, h: .6 }); slide(1); LOCH(L); const k = clamp(L.lt / 1.6); const st = k * 5;
  put(ich, TSX, 2.4 - 1.1 * st, -81.6 - 1.6 * st, PI); actuar(ich, 0, [[0, { ...walkP(L.T, 1), lean: .08 }]], { T: L.T }); cara(ich, L.T, { expr: 'smug', mouth: 'grin' }); FACES.push(ich); ich.root.rotation.y = PI;
  const p = ich.root.position; cam([p.x + .6, p.y + 2.6, p.z - 7.5], [p.x, p.y + 3.4, p.z], 50); TS.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1)); },
  [[.05, 'steps', .6], [.5, 'drip', .4], [.9, 'creepy_ting', .3]]);
// 98 «Und was ich dort unten fand,»: el túnel de piedra con antorchas; camino hacia la cámara con cuidado
shot(115.77, 'B', null, L => { unten(L, { z: -14 }); const z = -6 - L.lt * 4.4; walk(ich, L, UWX, z, PI, 0, 0, { expr: 'worried', mouth: 'flat', pose: { aRx: .6, aRe: .6 } }); FACES.push(ich); ich.root.rotation.y = PI;
  UW.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1)); cm([UWX + .8, 6.4, z - 8.4, UWX, 4.6, z, 48], [UWX + .6, 6.2, z - 8, UWX, 4.6, z, 48], L.k); },
  [[.02, 'steps', .5], [.3, 'drip', .4], [.6, 'fire_crackle', .4]]);
// 99 «hat alles verändert,»: mi cara iluminada desde delante: boca abierta (golpe de zoom)
shot(117.13, 'F', 'punch', L => { unten(L, { z: -60 }); pose(ich, UWX, 0, -72, PI, L, { aLx: .5, aRx: .5, aLz: .3, aRz: .3, headX: -.25 }, 'shock', { mouth: 'o', eyes: 'wide' }); lp(2, UWX, 6, -80, 120, 0xffc060, 30);
  const h = hp(ich); cam([h.x + .3, h.y + .5, h.z - 6.4], [h.x, h.y + .2, h.z], 42); },
  [[.02, 'ding_reveal', .6], [.1, 'choir', .6]]);
// 100 «was ich über unsere Welt wusste.»: la cámara redonda: la estatua dorada gigante de un REY, retratos de reyes, coronas por el suelo; yo, pequeño, delante; alejamiento lento
shot(118.3, 'B', null, L => { unten(L, { z: -95 }); put(KSTAT, UWX, 4, -111, 0); actuar(KSTAT, 0, [[0, { aRx: 2.9, aRz: .1, aRe: .1, aLx: .4 }]], { T: 0 }); pose(ich, UWX, 0, -86, PI, L, { headX: -.5, aLx: .4, aRx: .4, aLz: .3, aRz: .3 }, 'shock', { mouth: 'o' }); ich.root.rotation.y = PI;
  UW.TORCH.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(L.T * 14 + i) * .25, 1)); for (let i = 0; i < 6; i++) badge3('q', '✦', V(UWX + Math.sin(i * 1.3) * 6, 18 + Math.cos(i * 2) * 6, -110), (L.lt - i * .1) * 3, .35);
  cm([UWX + 1, 10, -66, UWX, 14, -105, 52], [UWX + 1.5, 11, -60, UWX, 14, -105, 52], L.k); DARK = clamp((L.T - (DUR - .8)) / .8) * .9; },
  [[.05, 'choir', .7], [.3, 'braam', .5], [1.2, 'hum_low', .5]]);
