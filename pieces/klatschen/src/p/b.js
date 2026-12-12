// ---------- b: la búsqueda nocturna (19,85 – 38,96 s) ----------
// Mondtal: calle a lo largo de z (x = MX ± 15); farolas en x = MX ± 13; la casa de Mika: MH (puerta MD, mirando a +x).
const DP = () => hW(MD.pv);   // bisagra de la puerta de Mika (x ≈ MX - 15)
// 18 «Also beschloss ich herauszufinden,»: Mika de pie en su cuarto, aprieta los puños y asiente decidido
shot(19.85, 'W', null, L => { kzS(L); const m = pose(mika, KZX + 2, 0, 2, -.3, L, [[0, { aLx: .2, aRx: .2 }], [.3, { aLx: .9, aRx: .9, aLe: 2.2, aRe: 2.2, aLz: .3, aRz: .3, headX: .15 }], [.6, { aLx: .9, aRx: .9, aLe: 2.2, aRe: 2.2, aLz: .3, aRz: .3, headX: -.1 }]], 'determined', { mouth: 'flat' });
  onBody(m, 13, .15, .1, 42, L.k, 11, -.1, 3); }, [[.3, 'cloth', .5], [.6, 'whoosh_up', .4]]);
// 19 «woher das Geräusch kommt.»: en la ventana, mano en la oreja; ondas que vienen de fuera
shot(21.48, 'S', null, L => { kzS(L); const m = pose(mika, KZX + 4, 0, -8.2, PI, L, { aRx: 2.4, aRz: .5, aRe: 2.4, lean: .12, headY: Math.sin(L.T * 2) * .25 }, 'worried', { mouth: 'flat' });
  rings(V(KZX + 4, 9.5, -12.5), L.T, 3, .55); const h = hp(m); cm([KZX + 11, h.y + .8, -5.2, h.x, h.y - 1, h.z, 44], [KZX + 10, h.y + .7, -5.6, h.x, h.y - 1, h.z, 42], L.k); sh(V(KZX + 4, 0, -8), 16); }, [[0, 'wind', .3], [.3, 'creepy_ting', .4]]);
// 20 «Um zwei Uhr nachts»: el despertador marca 2:00 (parpadea), primerísimo plano
shot(22.83, 'C', 'punch', L => { kzS(L); show(CLOCK, KZX - 3.8, 3.4, -8.3, .15, 1.6); CLOCK.userData.set(Math.floor(L.T * 3) % 2 ? '2:00' : '2 00', '#ff4a3a');
  cm([KZX - 3.4, 5.6, -1.6, KZX - 3.8, 4.4, -8.3, 40], [KZX - 3.5, 5.4, -2.8, KZX - 3.8, 4.4, -8.3, 38], L.k); sh(V(KZX - 4, 0, -8), 10); }, [[0, 'tick', .6], [.4, 'tick', .5]]);
// 21 «nahm ich meine Taschenlampe.»: la coge de la mesilla y la enciende: ¡clic! haz de luz
shot(23.79, 'Z', null, L => { kzS(L); const on = L.lt > .55; const m = pose(mika, KZX - 1.6, 0, -4.6, -.9, L, [[0, { aRx: .6, lean: .15 }], [.5, { aRx: 1.5, aRe: .2, aRz: -.1, aLx: .5, aLe: 1.2 }]], on ? 'determined' : 'worried', { mouth: on ? 'smile' : 'flat' });
  torch(m, on ? 1 : 0); if (on) DARK = 0; const h = hp(m); cm([h.x + 8, h.y + .6, h.z + 8, h.x - .5, h.y - 1.4, h.z - 1, 44], [h.x + 7, h.y + .5, h.z + 6.6, h.x - .5, h.y - 1.4, h.z - 1, 42], L.k); sh(V(KZX - 2, 0, -5), 16); }, [[.2, 'rummage', .5], [.55, 'switch', .7], [.6, 'hum_glow', .3]]);
// 22 «Ich prüfte jede Straße,»: Mondtal de noche: Mika camina por el centro de la calle con la linterna; plano abierto y lateral
shot(25.11, 'R', null, L => { mondS(L); const z0 = DP().z - 30; const m = walk(mika, L, MX, z0, PI, 2.2, 0, { expr: 'determined', pose: { aRx: 1.4, aRe: .2 } }); torch(m, 1, Math.sin(L.T * 2) * .2);
  const p = m.root.position; cm([p.x + 9, 6, p.z + 14, p.x, 3.4, p.z - 2, 48], [p.x + 6, 5.6, p.z + 10, p.x, 3.4, p.z - 2, 46], L.k); sh(p, 24); }, [[0, 'steps', .5], [.2, 'cricket', .4], [.6, 'owl', .3]]);
// 23 «jedes Haus,»: ilumina una puerta de otra casa (lado derecho)
shot(26.68, 'S', null, L => { mondS(L); const d = MT.DOORS.find(d => d.side > 0 && d.z < DP().z - 50) || MT.DOORS[10]; const dp = hW(d.pv); const m = pose(mika, dp.x - 7, 0, dp.z + 1.6, PI / 2 + .2, L, { aRx: 1.5, aRe: .15, aLx: .3, lean: .08 }, 'worried', { mouth: 'flat' }); torch(m, 1);
  cm([dp.x - 16, 8, dp.z - 4, dp.x - 1, 4, dp.z + 1, 46], [dp.x - 15, 7.6, dp.z - 3.4, dp.x - 1, 4, dp.z + 1, 44], L.k); sh(V(dp.x - 4, 0, dp.z), 18); }, [[0, 'steps', .4], [.3, 'door_bell', .2]]);
// 24 «jedes Fenster.»: contrapicado: Mika barre con la linterna la fila de ventanas de una fachada; cada ventana se enciende al pasar el haz
shot(27.55, 'F', null, L => { mondS(L); const d = MT.DOORS.find(d => d.side < 0 && d.z < DP().z - 40) || MT.DOORS[5]; const dp = hW(d.pv); const sw = Math.sin(L.lt * 2.4 - 1.2);
  const m = pose(mika, dp.x + 11, 0, dp.z - 5, -PI / 2 + sw * .35, L, { aRx: 2.2, aRe: .1, headX: -.45, headY: sw * .2 }, 'worried', { mouth: 'flat' }); torch(m, 1);
  cm([dp.x + 21, 3.6, dp.z - 2, dp.x, 9.4, dp.z - 6, 50], [dp.x + 20, 3.8, dp.z - 2.6, dp.x, 9.8, dp.z - 6, 48], L.k); sh(V(dp.x + 3, 0, dp.z - 5), 22); }, [[0, 'whoosh_soft', .4], [.3, 'switch', .3]]);
// 25 «Stille.»: plano general de la calle vacía bajo la luna, Mika pequeño en el centro con su haz de luz; nada se mueve
shot(28.41, 'B', null, L => { mondS(L, { dark: true }); const z = DP().z - 70; const m = pose(mika, MX, 0, z, PI - .2 + Math.sin(L.T) * .3, L, { aRx: 1.4, aRe: .2 }, 'worried', { mouth: 'flat' }); torch(m, 1);
  cm([MX + 2, 16, z + 34, MX, 3, z - 6, 46], [MX + 1.6, 14, z + 30, MX, 3, z - 6, 44], L.k); sh(V(MX, 0, z), 30); }, [[0, 'silence_tick', .6], [.3, 'cricket', .3]]);
// 26 «Sogar der Klatsch-Detektor»: primer plano del detector en la farola: pantalla con ojos cerrados y «zzz»
const DETL = () => { const l = MT.LAMPS.find(l => { const p = hW(l); return p.x < MX && p.z < DP().z - 60; }) || MT.LAMPS[6]; return hW(l); };
shot(29.25, 'I', null, L => { mondS(L); const lp_ = DETL(); show(DET, lp_.x + 1.2, 9, lp_.z, PI / 2, 1); DET.userData.set('sleep', L.T);
  const t = V(lp_.x + 1.2, 9, lp_.z); zzz(t.clone().add(V(0, 1.4, 0)), L.T); badge('tag', 'KLATSCH-DETEKTOR', W / 2, H * .2, (L.lt - .15) / .3);
  cm([t.x + 6, t.y + .6, t.z + 2, t.x, t.y, t.z, 40], [t.x + 4.6, t.y + .5, t.z + 1.2, t.x, t.y, t.z, 38], L.k); sh(t, 10); }, [[0, 'snore', .5], [.15, 'pop', .4]]);
// 27 «an der Laterne schlief.»: contrapicado: Mika apunta la linterna al detector dormido
shot(30.48, 'W', null, L => { mondS(L); const lp_ = DETL(); show(DET, lp_.x + 1.2, 9, lp_.z, PI / 2, 1); DET.userData.set('sleep', L.T); zzz(V(lp_.x + 1.2, 10.4, lp_.z), L.T);
  const m = pose(mika, lp_.x + 5, 0, lp_.z + 1.5, -PI / 2 - .25, L, { aRx: 2.3, aRe: .1, headX: -.45 }, 'confused', { mouth: 'flat' }); torch(m, 1);
  cm([lp_.x + 14, 2.4, lp_.z + 7, lp_.x + 2.4, 6.6, lp_.z, 52], [lp_.x + 13, 2.6, lp_.z + 5.6, lp_.x + 2.4, 6.8, lp_.z, 50], L.k); sh(V(lp_.x + 3, 0, lp_.z), 16); }, [[0, 'snore', .4], [.5, 'zzz', .3]]);
// 28 «Dann hörte ich es.»: Mika se queda helado; zoom lento a su cara
shot(31.65, 'Z', 'slow', L => { mondS(L); const z = DP().z - 52; const m = pose(mika, MX + 1, 0, z, PI * .9, L, [[0, { aRx: 1.4, aRe: .2 }], [.3, { aRx: .6, aRe: .6, lean: -.08, headY: -.4 }]], 'shock', { mouth: 'o', eyes: 'wide' }); torch(m, 1, -.4);
  onFace(m, 5, .1, -.8, 42, L.k, 3); }, [[.3, 'heartbeat', .5]]);
// 29 «KLATSCH! KLATSCH!»: plano largo: al fondo de la calle SU casa tiembla con cada golpe (ondas); Mika da un salto
shot(33.06, 'C', 'punch', L => { mondS(L); const p = DP(); const z = p.z - 30; const m = pose(mika, MX + 2, 0, z + 8, PI * .05, L, [[0, GEST.recoil]], 'shock', { mouth: 'o' }); torch(m, 1, .1); saltar(m, L.lt, 0, { h: 1.2, dur: .35 });
  const j = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] <= L.T).pop(); shakeHouse(MH, L.T, j && L.T - j[0] < .4 ? 1 : .3); rings(V(p.x - 4, 10, p.z), L.T, 3, 1.2);
  klatschFX(L, 33, 34.1, { pos: [[.3, .2], [.7, .28]] }); klatschHit(L, 33, 34.1);
  cm([MX + 7, 7, z - 9, p.x - 2, 7, p.z, 46], [MX + 6.4, 7, z - 7.6, p.x - 2, 7, p.z, 44], L.k); sh(V(MX, 0, z + 12), 30); }, [[0, 'shake', .4]]);
// 30 «Ich folgte dem Geräusch.»: Mika corre calle arriba hacia su casa, travelling lateral
shot(34.17, 'S', null, L => { mondS(L); const z0 = DP().z - 28; const m = run(mika, L, MX + 2, z0, 0, 6.5, 0, { expr: 'determined', mouth: 'flat', pose: { aRx: 1.4, aRe: .2 } }); torch(m, 1);
  const p = m.root.position; cm([p.x + 10, 4.6, p.z + 2, p.x, 3.4, p.z + 1, 46], [p.x + 10, 4.6, p.z + 2, p.x, 3.4, p.z + 1, 46], 0); sh(p, 20); }, [[0, 'run_cobble', .6]]);
// 31 «Näher und näher.»: desde detrás de la casa: Mika se acerca de frente, las ondas cada vez más grandes
shot(35.23, 'G', null, L => { mondS(L); const p = DP(); const m = walk(mika, L, MX + 1, p.z - 18, -.08, 4.2, 0, { expr: 'worried', pose: { aRx: 1.4, aRe: .2, lean: .1 } }); torch(m, 1);
  rings(V(p.x - 2, 6, p.z), L.T, 4, .8 + L.k * .8); shakeHouse(MH, L.T, .15);
  const q = m.root.position; cm([q.x + 2, 4.6, q.z + 12, q.x, 3.6, q.z, 44], [q.x + 1.6, 4.4, q.z + 9, q.x, 3.6, q.z, 42], L.k); sh(q, 20); }, [[0, 'steps', .5], [.4, 'heartbeat', .4]]);
// 32 «Es war in meinem Haus.»: Mika delante de SU casa (buzón «MIKA»), la señala horrorizado; la casa vibra
shot(36.77, 'Z', 'punch', L => { mondS(L); const p = DP(); const m = pose(mika, p.x + 10, 0, p.z + 4, PI / 2 + .6, L, [[0, { aRx: 1.3, aRz: -1.1, aRe: .1, aLx: .5, aLz: .6, aLe: 1.4, headY: .35, lean: -.08 }]], 'shock', { mouth: 'o' }); torch(m, 0);
  shakeHouse(MH, L.T, .25); badge('tag', 'MEIN HAUS?!', W / 2, H * .18, (L.lt - .2) / .3);
  cm([p.x + 19, 5, p.z + 9, p.x + 3, 5.4, p.z + 1.4, 52], [p.x + 18, 5, p.z + 8.4, p.x + 3, 5.4, p.z + 1.4, 50], L.k); sh(V(p.x + 4, 0, p.z), 26); }, [[0, 'gasp', .6], [.3, 'creepy_ting', .5]]);
// 33 «Ich ging hinein.»: la puerta se abre despacio con un crujido y Mika entra de puntillas
shot(38.14, 'I', null, L => { mondS(L); const p = DP(); MD.pv.rotation.y = -1.55 * easeOut(clamp(L.lt / .45)); const m = put(mika, p.x + 5 - L.lt * 3, 0, p.z + 1.8, -PI / 2); actuar(m, 0, [[0, tipP(L.T)]], { T: L.T }); cara(m, L.T, { expr: 'worried', mouth: 'flat' }); torch(m, 1);
  cm([p.x + 12, 6.8, p.z - 4.6, p.x + 2.4, 4, p.z + 1.8, 46], [p.x + 11, 6.6, p.z - 3.6, p.x + 2.4, 4, p.z + 1.8, 44], L.k); sh(V(p.x + 4, 0, p.z), 16); }, [[0, 'wood_creak', .6], [.1, 'door_open', .5]]);
