// ---------- d: criaturas, la rama, el silencio y el final (95,8 – 127 s) ----------
const CRZ = -40;
function dosBestias(L, o = {}) { const X = KWX; bestia(mama, L, X - 3 + (o.mx ?? 0), CRZ + (o.mz ?? 0), o.mry ?? .3, 1, { eyes: 1, walk: o.walk, headY: o.mh ?? Math.sin(L.T * 1.6) * .25 }); bestia(papa, L, X + 3.4 + (o.px ?? 0), CRZ - 2 + (o.pz ?? 0), o.pry ?? -.3, 1, { eyes: 1, walk: o.walk, headY: o.ph ?? -Math.sin(L.T * 1.6) * .25 }); glowAt(0, X, 3, CRZ + 4, 'rot', 45, 34); return X; }
// yo escondido tras el tronco (agachado)
function escondido(L, p = {}, expr = 'shock', ex = {}) { const X = KWX; pose(ich, X - 2, 0, -10.6, PI, L, { crouch: 1.0, lean: .35, lLx: 1.4, lRx: 1.4, lLk: 2, lRk: 2, ...p }, expr, ex); return ich; }
// 73 «In wenigen Sekunden waren meine Eltern»: plano general: dos criaturas gigantes en el claro, entre los pinos
shot(95.82, 'W', null, L => { waldS(L); const X = dosBestias(L);
  cm([X - 14, 8, -8, X, 12, CRZ, 50], [X - 12, 9, -11, X, 13, CRZ, 48], L.k); sh(V(X, 0, CRZ), 40); },
  [[0, 'growl_low', .6], [.6, 'wind_soft', .4]]);
// 74 «zu schrecklichen Kreaturen geworden,»: la cara de la criatura-mamá: ojos rojos brillantes (zoom lento)
shot(97.62, 'G', 'slow', L => { waldS(L); const X = dosBestias(L, { mh: .2 }); const h = hp(mama);
  cm([h.x + 2.4, h.y + 1, h.z + 9, h.x, h.y + .4, h.z, 40], [h.x + 1.8, h.y + .8, h.z + 7, h.x, h.y + .4, h.z, 38], L.k); sh(V(X, 0, CRZ), 30); },
  [[0, 'creepy_ting', .5], [.3, 'growl_low', .5]]);
// 75 «auf vier unglaublich langen Beinen.»: contrapicado: la criatura-papá da un paso sobre sus cuatro patas larguísimas
shot(99.52, 'S', null, L => { waldS(L); const X = dosBestias(L, { walk: 1, pz: L.lt * 1.5 });
  cm([X + 6, 1.2, CRZ + 12, X + 3, 10, CRZ - 2, 56], [X + 7, 1.4, CRZ + 11, X + 3, 11, CRZ - 2, 54], L.k); sh(V(X, 0, CRZ), 34);
  badge('red', '4 BEINE', W / 2, H * .6, (L.lt - .2) / .3, 1, .9); },
  [[0, 'heavy_step', .6], [.6, 'heavy_step', .6], [.2, 'pop', .4]]);
// 76 «Ich konnte nicht glauben, was ich da sah.»: yo tras el tronco, temblando, sudando, ojos como platos
shot(101.66, 'Z', null, L => { waldS(L); escondido(L, { headX: -.1, aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6 }, 'shock', { mouth: 'o' }); sweat(ich, L.T, 2); dosBestias(L);
  const h = hp(ich); cm([h.x + 1.2, h.y + .6, h.z - 6.4, h.x, h.y - .2, h.z, 40], [h.x + 1, h.y + .5, h.z - 5.4, h.x, h.y - .2, h.z, 38], L.k); sh(h, 14); },
  [[0, 'breath_fast', .6]]);
// 77 «Die Menschen, die mich mein ganzes Leben großgezogen hatten,»: recuerdo cálido: papá me lleva a hombros, mamá ríe (sepia)
shot(103.48, 'I', null, L => { mondS(L); recuerdo(.9); DARK = 0; const X = MX + 2; walk(papa, L, X, -70, 0, 1.4, 0, { expr: 'happy', mouth: 'open_smile' }); walk(mama, L, X - 2.8, -71, 0, 1.4, 2, { expr: 'happy', mouth: 'open_smile' });
  const pp = papa.root.position; put(kid, pp.x, 0, pp.z, 0); kid.root.position.y = 4.9; actuar(kid, 0, [[0, { lLx: 1.4, lRx: 1.4, lLz: .4, aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]], { T: L.T, weight: false }); laughF(kid, L.T); kid.blob.visible = false;
  cm([X + 2, 5, pp.z + 13, X - 1, 5, pp.z, 44], [X + 1.6, 5, pp.z + 11.5, X - 1, 5, pp.z, 42], L.k); sh(pp, 20); },
  [[0, 'flashback', .5], [.3, 'kids_laugh', .4]]);
// 78 «waren nicht mal Menschen!»: golpe: las dos criaturas miran a cámara con los ojos rojos
shot(106.10, 'F', 'punch', L => { waldS(L); const X = dosBestias(L, { mry: .1, pry: -.1, mh: 0, ph: 0 });
  cm([X, 10, -14, X, 13, CRZ, 46], [X, 10.4, -15.5, X, 13, CRZ, 44], L.k); sh(V(X, 0, CRZ), 34); },
  [[0, 'hit_deep', .7], [.05, 'monster_roar', .5]]);
// 79 «Langsam ging ich rückwärts,»: retrocedo de puntillas, mirando a las criaturas
shot(107.02, 'S', null, L => { waldS(L); const X = KWX; put(ich, X - 2, 0, -9 + L.lt * 1.1, PI); actuar(ich, 0, [[0, { ...tipP(L.T, 0), lean: -.1 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'grimace' }); dosBestias(L);
  const h = hp(ich); cm([h.x + 4, h.y + .4, h.z - 9, h.x, h.y - 1.4, h.z, 44], [h.x + 3.6, h.y + .4, h.z - 8, h.x, h.y - 1.4, h.z, 42], L.k); sh(h, 16); },
  [[0, 'tiptoe', .5], [.7, 'leaves', .4]]);
// 80 «aber dann trat ich auf einen trockenen Ast.»: primer plano: mi pie pisa la rama… ¡CRACK!
shot(108.85, 'C', 'punch', L => { waldS(L); const X = KWX; const b = hW(KW.BRANCH); put(ich, b.x + .3, 0, b.z - .9, PI); actuar(ich, 0, [[0, { lLx: -.25, lRx: .3, lRk: .5, aLx: .3, aRx: .3, lean: -.05 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'o' });
  if (L.lt > .9) { badge('big', 'KNACK!', W / 2, H * .24, (L.lt - .9) / .2, 1, 1.1); SHAKE = .4 * clamp(1 - (L.lt - .9) / .3); }
  cm([b.x + 3.6, 1.2, b.z + 2.6, b.x, .4, b.z, 40], [b.x + 3, 1, b.z + 2.2, b.x, .4, b.z, 38], L.k); sh(b, 10); },
  [[.9, 'branch_snap', .9]]);
// 81 «Beide Kreaturen blieben sofort stehen.»: las dos criaturas se paran en seco y giran la cabeza hacia mí
shot(110.77, 'R', null, L => { waldS(L); const t = clamp(L.lt / .4); const X = dosBestias(L, { mh: lerp(.6, -.3, t), ph: lerp(-.6, .3, t), mry: .1, pry: -.1 });
  cm([X - 2, 4, -6, X, 10, CRZ, 46], [X - 2, 4.4, -8, X, 10.6, CRZ, 44], L.k); sh(V(X, 0, CRZ), 34); },
  [[0, 'freeze', .6], [.1, 'growl_low', .5]]);
// 82 «Ich machte das Licht aus»: el móvil: ¡clic!, la luz se apaga; todo oscuro
shot(112.87, 'B', null, L => { waldS(L); escondido(L, { ...HANDP, aRx: 1.1 }, 'shock', { mouth: 'flat' }); const on = L.lt < .6 ? 1 : 0; handy(ich, on); HANDY.userData.led.visible = on > 0; DARK = on ? .1 : .38; dosBestias(L);
  const h = hp(ich); cm([h.x - 3, h.y + 1.6, h.z - 6.5, h.x, h.y, h.z, 42], [h.x - 2.6, h.y + 1.4, h.z - 5.6, h.x, h.y, h.z, 40], L.k); sh(h, 12); },
  [[.6, 'click', .8]]);
// 83 «und hielt mir den Mund zu.»: me tapo la boca con las dos manos, temblando
shot(114.14, 'Z', null, L => { waldS(L); escondido(L, { aLx: 2.1, aRx: 2.1, aLz: -.25, aRz: -.25, aLe: 2.2, aRe: 2.2, headX: Math.sin(L.T * 30) * .02 }, 'shock', { mouth: 'flat', eyes: 'wide' }); DARK = .3; sweat(ich, L.T, 2); dosBestias(L);
  const h = hp(ich); cm([h.x + .8, h.y + .6, h.z - 5, h.x, h.y + .2, h.z, 40], [h.x + .6, h.y + .5, h.z - 4.2, h.x, h.y + .2, h.z, 38], L.k); sh(h, 12); },
  [[0, 'muffle', .6], [.3, 'heartbeat', .6]]);
// 84 «Ein paar Sekunden lang»: plano general muy quieto: el claro, las criaturas inmóviles, la niebla (zoom lento)
shot(115.64, 'W', 'slow', L => { waldS(L, { fog: .007 }); const X = dosBestias(L, { mh: 0, ph: 0, mry: .1, pry: -.1 }); DARK = .28; escondido(L, {}, 'shock');
  cm([X + 8, 14, 6, X, 8, CRZ, 50], [X + 7, 13, 3, X, 8, CRZ, 48], L.k); sh(V(X, 0, CRZ), 40); },
  [[0, 'silence_hit', .4], [.2, 'wind_soft', .3]]);
// 85 «war alles totenstill.»: mis ojos se mueven de un lado a otro en la oscuridad
shot(116.66, 'I', null, L => { waldS(L); escondido(L, { aLx: 2.1, aRx: 2.1, aLz: -.25, aRz: -.25, aLe: 2.2, aRe: 2.2 }, 'shock', { mouth: 'flat', eyes: Math.sin(L.T * 3) > 0 ? 'side_l' : 'side_r' }); DARK = .3; dosBestias(L);
  const h = hp(ich); cm([h.x + .3, h.y + .7, h.z - 3.6, h.x, h.y + .7, h.z, 38], [h.x + .2, h.y + .7, h.z - 3.2, h.x, h.y + .7, h.z, 36], L.k); sh(h, 10); },
  [[0, 'clock_tick', .3]]);
// 86 «Dann hörte ich,»: abro mucho los ojos: algo se acerca
shot(118.26, 'G', null, L => { waldS(L); escondido(L, { aLx: 2.1, aRx: 2.1, aLz: -.25, aRz: -.25, aLe: 2.2, aRe: 2.2, headY: .3 }, 'shock', { mouth: 'flat', eyes: 'wide' }); DARK = .3; dosBestias(L);
  const h = hp(ich); cm([h.x - 1.4, h.y + .6, h.z - 4.4, h.x, h.y + .4, h.z, 40], [h.x - 1.2, h.y + .5, h.z - 3.8, h.x, h.y + .4, h.z, 38], L.k); sh(h, 10); },
  [[0, 'creepy_ting', .5]]);
// 87 «wie hinter mir etwas atmete.»: detrás de mí, en la oscuridad, dos ojos rojos enormes bajan despacio; vaho (zoom lento)
shot(119.27, 'C', 'slow', L => { waldS(L); escondido(L, { aLx: 2.1, aRx: 2.1, aLz: -.25, aRz: -.25, aLe: 2.2, aRe: 2.2 }, 'shock', { mouth: 'flat', eyes: 'wide' }); DARK = .3;
  const X = KWX; bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: lerp(-.2, .3, L.k), lean: lerp(0, .25, L.k) }); glowAt(0, X - 2, 4, -6, 'rot', 26, 14);
  cm([X - 2, 5, -21, X - 2, 8.6, -5, 58], [X - 2, 5, -20, X - 2, 8.8, -5, 56], L.k); sh(V(X, 0, -8), 18); },
  [[0, 'breath_monster', .7], [.8, 'breath_monster', .6]]);
// 88 «Ich drehte mich langsam um»: me giro muy despacio
shot(121.00, 'S', null, L => { waldS(L); const t = easeInOut(clamp(L.lt / 1.4)); const X = KWX; pose(ich, X - 2, 0, -10.6, lerp(PI, .1, t), L, { crouch: 1.0, lean: .2, lLx: 1.4, lRx: 1.4, lLk: 2, lRk: 2, aLx: .8, aRx: .8, aLe: 1.6, aRe: 1.6 }, 'shock', { mouth: 'o', eyes: 'wide' }); DARK = .28;
  bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: .2, lean: .1 });
  const h = hp(ich); cm([h.x + 5.6, h.y + .6, h.z + 1.4, h.x, h.y + .2, h.z, 40], [h.x + 4.8, h.y + .5, h.z + 1.2, h.x, h.y + .2, h.z, 38], L.k); sh(h, 14); },
  [[0, 'cloth', .5], [.5, 'heartbeat', .6]]);
// 89 «und hörte die Stimme meiner Mutter:»: desde detrás de mí: la cabeza de la criatura-mamá baja hasta mi altura, ojos rojos
shot(122.62, 'F', null, L => { waldS(L); const X = KWX; pose(ich, X - 2, 0, -10.6, .1, L, { crouch: 1.0, lean: -.1, lLx: 1.4, lRx: 1.4, lLk: 2, lRk: 2, aLx: .8, aRx: .8, aLe: 1.6, aRe: 1.6 }, 'shock', { mouth: 'o', eyes: 'wide' }); DARK = .25;
  bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: lerp(.2, .35, L.k), lean: lerp(.1, .3, L.k) }); glowAt(0, X - 2, 5, -6, 'rot', 30, 16);
  const h = hp(mama); cm([X - 1, 4.6, -17, h.x, h.y - 1, h.z, 46], [X - 1.2, 4.6, -16, h.x, h.y - 1.2, h.z, 44], L.k); sh(V(X, 0, -6), 20); },
  [[0, 'growl_low', .5]]);
// 90 «Schatz,»: primerísimo plano de la criatura-mamá: los ojos rojos encendidos (zoom lento)
shot(124.30, 'R', 'slow', L => { waldS(L); const X = KWX; bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: .35, lean: .3 }); talk(mama, L.T, 124.3, 126.3, 'angry'); DARK = .2; glowAt(0, X - 2, 5, -6, 'rot', 30, 16);
  const h = hp(mama); const f = V(Math.sin(PI - .1), 0, Math.cos(PI - .1)); cm([h.x + f.x * 8, h.y - .2, h.z + f.z * 8, h.x, h.y + .5, h.z, 40], [h.x + f.x * 6.4, h.y - .1, h.z + f.z * 6.4, h.x, h.y + .5, h.z, 38], L.k); sh(h, 14); },
  [[0, 'whisper_creepy', .5]]);
// 91 «das hättest du nicht sehen sollen.»: la criatura-mamá sonríe… ojos rojos; fundido a negro al final
shot(124.91, 'B', null, L => { waldS(L); const X = KWX; bestia(mama, L, X - 2.4, -2, PI - .1, 1, { eyes: 1, headX: .35, lean: .3, mouth: 'grin' }); cara(mama, L.T, { expr: 'smug', eyes: 'squint', mouth: L.T < 126.3 ? (kitLips(L.T, spoken(124.9, 126.3)) || 'grin') : 'grin' }); DARK = .2 + clamp((L.T - 126.3) / .6) * .8;
  const h = hp(mama); const f = V(Math.sin(PI - .1), 0, Math.cos(PI - .1)); cm([h.x + f.x * 6.4 + .4, h.y - .1, h.z + f.z * 6.4, h.x, h.y + .5, h.z, 38], [h.x + f.x * 5.2 + .3, h.y, h.z + f.z * 5.2, h.x, h.y + .5, h.z, 36], L.k); sh(h, 14); },
  [[0, 'drone_low', .6], [1.4, 'heartbeat', .5]]);
