// ---------- b: la cena de los 312, nadie tiene la culpa, Huss siempre, la noche de los girasoles (25,77 – 54,03 s) ----------
const KZ = 168;                         // casa de la señora Kowalski (este)
function abendTisch(L) { show(TISCH, 2.5, 0, KZ, PI / 2, .74); show(TOPF, 2.5, 3.66, KZ + 3.4, 0, .9); }
const CZ = ZLX;                         // celda
// 23 «Einmal rief eine Mutter ihr Kind»: atardecer; la señora Kowalski remueve la olla en la mesa larga de la calle
shot(25.77, 'F', null, L => { dorf(L, { t: 'dusk' }); abendTisch(L); const st = Math.sin(L.T * 6);
  pose(kowa, 7.4, SW, KZ + 3.4, -PI / 2 + .15, L, { aRx: 1.3 + st * .15, aRz: -.3 + st * .2, aRe: 1.1, aLx: .6, aLe: 1.2, headX: .3 }, 'happy', { mouth: 'smile' }); attach(KELLE, kowa.aR.hand, [0, -.3, .1], [PI, 0, 0], 1);
  orb(L.k, V(6, 4.6, KZ + 2.4), null, [17, -PI / 2 + .45, .16, 44], [14, -PI / 2 + .25, .14, 44]); }, [[0, 'pan_sizzle', .6], [.5, 'spoon', .6], [1.0, 'crickets', .3]]);
// 24 «zum Abendessen»: la cuchara golpea la olla tres veces
shot(27.3, 'W', null, L => { dorf(L, { t: 'dusk' }); abendTisch(L); const b = Math.abs(Math.sin(L.lt * PI / .29));
  pose(kowa, 7.4, SW, KZ + 3.4, -PI / 2 + .15, L, { aRx: 1.6 - b * .5, aRz: -.4, aRe: .6, headX: .2 }, 'happy', { mouth: 'open_smile' }); attach(KELLE, kowa.aR.hand, [0, -.3, .1], [PI, 0, 0], 1);
  cm([-2, 7.4, KZ + 7.5, 3.6, 4.6, KZ + 3.4, 42], [-1.5, 7, KZ + 6.8, 3.6, 4.6, KZ + 3.4, 38], L.k); }, [[.05, 'click_metal', .8], [.34, 'click_metal', .8], [.63, 'click_metal', .8]]);
// 25 «Patrick!»: la señora Kowalski grita con las manos en bocina
shot(28.17, 'C', 'punch', L => { dorf(L, { t: 'dusk' }); abendTisch(L); pose(kowa, -1.5, 0, KZ - 6, PI - .2, L, SHOUT, 'shout', { mouth: 'scream' }); onFace(kowa, 3.8, .2, .9, 38, L.k, 3.2); }, [[.05, 'whoosh', .5]]);
// 26 «Dreihundertzwölf Kinder kamen angerannt.»: una estampida de niños (todos con «PATRICK») corre calle arriba hacia la mesa
shot(28.84, 'W', null, L => { dorf(L, { t: 'dusk' }); abendTisch(L); crowdBox(L, -6, 6, 92, 140, 26, 17, { list: KIDS, mode: 'run', ry: 0, jit: .12, speed: 13, expr: 'happy' });
  crowdBox(L, -10.4, -8, 100, 140, 4, 18, { y: SW, list: NB, mode: 'shock' }); for (let i = 0; i < 5; i++) dust(V(lerp(-5, 5, i / 4), 0, 106 + L.lt * 13), L.t0, L.T, 4 + i, 1.2);
  cm([1, 2.6, KZ - 6, 0, 3.6, 120, 50], [1, 3, KZ - 10, 0, 3.4, 122, 48], L.k); badge('big', '312', W / 2, H * .28, (L.lt - .1) * 3, 1, 1.2); }, [[0, 'crowd_run', .9], [.2, 'kids_cheer', .5], [.1, 'ding_reveal', .5]]);
// 27 «angerannt.»: desde arriba: los niños rodean la mesa; la señora Kowalski, con la cuchara en alto, se queda de piedra
shot(30.0, 'R', null, L => { dorf(L, { t: 'dusk' }); abendTisch(L); pose(kowa, 8, SW, KZ + 3.4, -PI / 2, L, { aRx: 2.4, aRe: .3, aLx: .9, aLz: .5, aLe: 1.8 }, 'shock', { mouth: 'o' }); attach(KELLE, kowa.aR.hand, [0, -.3, .1], [PI, 0, 0], 1);
  DOF = .3; crowdAt(L, 2.5, KZ, 24, 5.5, 13, 19, { list: KIDS, mode: i => i % 3 ? 'cheer' : 'look', face: V(2.5, 0, KZ), full: true, jit: .15 });
  cm([-12, 34, KZ + 16, 2.5, 0, KZ, 46], [-10, 30, KZ + 13, 2.5, 0, KZ, 46], L.k); }, [[0, 'kids_laugh', .7]]);
// 28 «Und niemand bekommt hier jemals Ärger.»: un policía apoyado en el coche patrulla, sonriente, se encoge de hombros
shot(30.62, 'S', null, L => { dorf(L); show(POLC[0], 15, 0, -84, PI / 2, 1.6); pose(COPS[0], 12.4, 0, -76, .3, L, 'shrug', 'happy', { mouth: 'smile' });
  crowdBox(L, -14, 6, -110, -88, 8, 21, { list: KIDS, mode: i => i % 2 ? 'run' : 'cheer', ry: i => i * 1.7, speed: 6 });
  onBody(COPS[0], 13, -.2, .08, 44, L.k, 11, .2); }, [[.1, 'whistle', .5], [.5, 'kids_laugh', .5]]);
// 29 «jemals Ärger.»: un niño saca la lengua y el policía le acaricia la cabeza
shot(31.48, 'C', null, L => { dorf(L); show(POLC[0], 15, 0, -84, PI / 2, 1.6); pose(COPS[0], 12.4, 0, -76, 1.1, L, { aRx: 2.3, aRz: -.4, aRe: .7, headX: .3 }, 'happy', { mouth: 'smile' }); const k = KIDS[5]; pose(k, 15.2, 0, -74.6, -.5, L, { aLx: .3, aRx: .3, headX: -.3 }, 'smug', { mouth: 'grin' });
  cm([18, 6.2, -63, 13.8, 4, -75.4, 40], [17.4, 5.8, -65, 13.8, 4, -75.4, 38], L.k); }, [[.1, 'boing_metal', .3], [.4, 'kids_laugh', .4]]);
// 30 «Wer hat das Fenster eingeschlagen?»: la abuela señala la ventana rota de la escuela; el policía apunta en su libreta
shot(32.32, 'F', null, L => { dorf(L); show(FENSTER, -61.2, 6.6, -96, PI / 2); pose(oma, -55, 0, -91, -PI / 2 - .35, L, { aRx: 1.7, aRz: .1, aRe: .1, aLx: .5, aLe: 1.4 }, 'angry', { mouth: 'talk' }); talk(oma, L.T, 32.32, 33.9, 'angry');
  pose(COPS[2], -52, 0, -96, -PI / 2 + .4, L, 'phone_look', 'neutral');
  orb(L.k, V(-56, 5, -94), null, [20, PI / 2 + .45, .12, 46], [17, PI / 2 + .2, .1, 46]); }, [[.1, 'glass_break', .5], [.5, 'pencil', .5]]);
// 31 «Patrick!»: delante de la ventana, diez niños con «PATRICK» se señalan el pecho a la vez; la abuela y el policía se miran
shot(34.08, 'Z', 'punch', L => { dorf(L); show(FENSTER, -61.2, 6.6, -96, PI / 2); crowdBox(L, -58, -46, -102, -86, 10, 23, { list: KIDS, mode: 'look', face: V(-30, 0, -94), jit: .3 });
  POST.push(() => { for (const c of KIDS) if (c.root.visible) actuar(c, 0, [[0, { aRx: 1.5, aRz: -.9, aRe: 1.9, aLx: .2, headX: -.1 }]], { T: L.T }); });
  orb(L.k, V(-52, 4, -94), null, [20, PI / 2 + .05, .1, 46], [18, PI / 2 - .1, .1, 44]); }, [[.05, 'pop', .4]]);
// 32 «Wer hat den Roller geklaut?»: el granjero, furioso, con la cadena cortada y su cartel «MEIN ROLLER!» delante de la Polizei
shot(34.86, 'W', null, L => { dorf(L); show(KETTE, 56, 0, -112, -PI / 2 + .3); pose(bauer, 55, 0, -106, -PI / 2 - .6, L, { aRx: 1.7, aRz: .2, aRe: .2, aLx: 1.2, aLz: -.3, aLe: 1.6, headY: .2 }, 'angry', { mouth: 'talk' }); talk(bauer, L.T, 34.86, 35.95, 'angry');
  pose(COPS[3], 52, 0, -112, -PI / 2 + .9, L, 'phone_look', 'neutral');
  cm([38, 7, -98, 54.5, 4.5, -109, 44], [40, 6.6, -100, 54.5, 4.5, -109, 42], L.k); }, [[.1, 'chain_rattle', .7]]);
// 33 «Patrick!»: un niño con «PATRICK» pasa en el patinete por detrás; el policía y el granjero se encogen de hombros
shot(36.08, 'C', 'punch', L => { dorf(L); show(KETTE, 56, 0, -112, -PI / 2 + .3); pose(bauer, 55, 0, -106, -PI / 2 - .6, L, 'shrug', 'confused', { mouth: 'wavy' }); pose(COPS[3], 52, 0, -112, -PI / 2 + .9, L, 'shrug', 'happy', { mouth: 'smile' });
  const k = KIDS[7], x = 45, z = -90 - L.lt * 18; show(ROLLER, x, 0, z, PI); pose(k, x, 1, z, PI, L, { aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4, lean: .1 }, 'happy', { mouth: 'grin' });
  cm([34, 6, -95, 54, 4.4, -109, 46], [35, 6, -96, 54, 4.4, -109, 44], L.k); }, [[.05, 'wheels', .7]]);
// 34 «Dann haben sie mich bemerkt.»: zoom lento: los vecinos de la calle se van girando hacia Huss uno a uno
shot(36.84, 'B', 'slow', L => { dorf(L); pose(huss, 0, 0, 60, PI, L, { aLx: .1, aRx: .1, headY: Math.sin(L.T * 2) * .3 }, 'worried', { mouth: 'flat' }); sweat(huss, L.T, 1);
  crowdAt(L, 0, 60, 14, 9, 17, 25, { mode: 'look', face: V(0, 0, 60), turn: i => clamp((L.lt - i * .06) / .5), expr: 'sus', mouth: 'flat', full: false, gap: .7 });
  cm([3, 4.6, 70, 0, 4, 60, 44], [2, 4.4, 66.5, 0, 4, 60, 42], L.k); }, [[.3, 'cloth', .5]]);
// 35 «Das einzige Kind der Stadt»: desde arriba: Huss en el centro de un círculo de Patricks que lo miran
shot(37.94, 'I', null, L => { dorf(L); pose(huss, 0, 0, -110 + 16, 0, L, { aLx: .2, aRx: .2, headX: -.4, headY: Math.sin(L.T * 3) * .4 }, 'worried', { mouth: 'grimace' });
  crowdAt(L, 0, -94, 30, 7, 14, 27, { mode: 'look', face: V(0, 0, -94), full: true, jit: .1, expr: 'sus', mouth: 'flat' }); crowdAt(L, 0, -94, 12, 6, 9, 28, { list: KIDS, mode: 'look', face: V(0, 0, -94), full: true, jit: .1, expr: 'sus', mouth: 'flat' });
  const a = L.k * .7; cam([Math.sin(a) * 6, lerp(46, 38, L.k), -94 + Math.cos(a) * 6], [0, 0, -94], 46); }, [[.1, 'murmur', .6]]);
// 36 «mit einem anderen Namen.»: travelling por los pechos: «PATRICK», «PATRICK», «PATRICK»… y la camiseta «HUSS»
shot(39.1, 'S', null, L => { dorf(L); for (let i = 0; i < 4; i++) { const x = -6 + i * 3.1; if (i === 3) { pose(huss, x, 0, 30, 0, L, { aLx: .1, aRx: .1, headX: .15 }, 'sad', { mouth: 'frown' }); continue; } pose(NB[20 + i], x, 0, 30, 0, L, { aLx: .1, aRx: .1, headY: .4 }, 'sus', { mouth: 'flat' }); }
  cm([-7, 4.2, 37, -6, 3.4, 30, 40], [3.1, 3.6, 36.4, 3.3, 2.7, 30, 40], L.k, x => x); }, [[.1, 'whoosh_soft', .5], [.9, 'sad_tone', .4]]);
// 37 «Seitdem ist alles meine Schuld.»: todos señalan a Huss; a él se le escapan las lágrimas
shot(40.16, 'G', null, L => { dorf(L); pose(huss, 0, 0, 60, 0, L, { aLx: .9, aRx: .9, aLz: .3, aRz: .3, aLe: 1.8, aRe: 1.8, headX: .2 }, 'cry', { mouth: 'grimace_wide' }); tears(huss, L.T);
  crowdAt(L, 0, 60, 14, 7, 13, 29, { mode: 'point', face: V(0, 0, 60), jit: .05, expr: 'angry', gap: .9 });
  onBody(huss, 9, .15, .1, 46, L.k, 7.5, -.1); }, [[.05, 'gasp', .5], [.4, 'cry_girl', .3]]);
// 38 «Ich war schon dreiundvierzig Mal im Gefängnis.»: la celda: Huss sentado en el catre, aburrido; el policía cierra la reja
shot(41.51, 'C', null, L => { zelle_(L); sit(huss, CZ - 5.4, 4.6, -4, PI / 2 + .4, L, { aLx: 1.1, aRx: 1.1, aLe: 2.2, aRe: 2.2, headX: .2 }); cara(huss, L.T, { expr: 'tired', mouth: 'flat' }); pose(COPS[1], CZ + 9.5, 0, 11.6, -PI / 2 + .3, L, { aRx: 1.4, aRe: .3 }, 'neutral');
  cm([CZ + 1, 8.5, 22, CZ - 3, 5, 0, 46], [CZ, 8, 19, CZ - 3.5, 5, -1, 44], L.k); }, [[.1, 'keys', .7], [.4, 'slam', .6]]);
// 39 «im Gefängnis.»: los palotes en la pared: «43»
shot(42.6, 'Z', 'punch', L => { zelle_(L); sit(huss, CZ - 5.4, 4.6, -4, PI / 2 + .4, L, { headX: .2 }); cara(huss, L.T, { expr: 'tired', mouth: 'flat' }); cm([CZ - 1, 12, 3, CZ - 3, 12, -9.4, 44], [CZ - 1.5, 12, 1.5, CZ - 3, 12, -9.4, 44], L.k);
  badge('red', '43', W / 2, H * .33, (L.lt - .15) * 3, 1, 1.3); }, [[.1, 'chalk', .7], [.15, 'ding_reveal', .5]]);
// 40 «Dann, eines Morgens,»: amanecer, canta el gallo; los jardines llenos de girasoles brillan al sol
shot(43.84, 'F', null, L => { dorf(L, { t: 'dawn' }); cm([2, 7, 46, -18, 6, 70, 48], [2, 8, 52, -18, 7, 76, 48], L.k); }, [[.05, 'rooster', .8], [.3, 'birds', .5]]);
// 41 «war jede Sonnenblume der Stadt weg.»: zoom lento: el mismo jardín: solo tallos mordidos
shot(45.0, 'B', 'slow', L => { dorf(L, { t: 'dawn', sun: 'eaten' }); pose(NB[30], -12.6, 0, 70, PI / 2 + .6, L, 'hands_head', 'shock', { mouth: 'scream' });
  cm([2, 7, 52, -18, 3, 76, 48], [-2, 6, 62, -16, 3, 76, 44], L.k); }, [[.15, 'gasp', .7]]);
// 42 «Alle.»: plano aéreo: la calle entera: todos los jardines pelados
shot(46.55, 'W', null, L => { dorf(L, { t: 'dawn', sun: 'eaten' }); crowdBox(L, -10.4, -8, 30, 180, 6, 31, { y: SW, mode: 'shock' }); crowdBox(L, 8, 10.4, 30, 180, 6, 32, { y: SW, mode: 'shock' });
  cm([0, 90, 230, 0, 0, 100, 50], [0, 80, 215, 0, 0, 92, 50], L.k); }, [[.05, 'wind', .6]]);
// 43 «In einer einzigen Nacht.»: huellas de pezuña en la tierra de los jardines
shot(47.38, 'S', null, L => { dorf(L, { t: 'dawn', sun: 'eaten', spur: 1 }); cm([-17, 5, 98, -15, .3, 86, 46], [-17, 4.4, 105, -15, .3, 93, 46], L.k); }, [[.1, 'creepy_ting', .6], [.2, 'leaves', .4]]);
// 44 «Die ganze Stadt stand vor meinem Haus.»: desde la puerta de Huss: la calle llena de vecinos furiosos con carteles
shot(48.28, 'R', null, L => { dorf(L, { sun: 'eaten', husSun: 'full' }); crowdBox(L, -10, 6, HZ - 18, HZ + 18, 26, 33, { mode: 'point', face: V(-28, 0, HZ), jit: .25, expr: 'angry' });
  POST.push(() => { const v = NB.filter(c => c.root.visible); PINS.forEach((p, i) => { const c = v[i * 5 + 2]; if (c) { attach(p, c.aR.hand, [0, -.6, .4], [PI / 2 - .3, 0, 0], .9); } }); });
  cm([-25, 8, HZ, 0, 4, HZ, 48], [-23, 7.4, HZ - .5, 0, 4, HZ, 46], L.k); }, [[0, 'shout_crowd', .7]]);
// 45 «vor meinem Haus.»: primer plano de vecinos gritando con sus carteles «GEBT SIE HER!»
shot(49.1, 'G', null, L => { dorf(L, { sun: 'eaten', husSun: 'full' }); [papa, bauer, oma, kowa].forEach((c, i) => { pose(c, -8 + i * 3.6, 0, HZ - 3 + (i % 2) * 2, -PI / 2 + .3, L, i % 2 ? SHOUT : { aRx: 2.6, aRe: .6, aLx: 1.4, aLe: 1.6 }, 'angry', { mouth: 'scream' }); });
  attach(PINS[2], papa.aR.hand, [0, -.6, .4], [PI / 2 - .3, 0, 0], .9); attach(PINS[3], oma.aR.hand, [0, -.6, .4], [PI / 2 - .3, 0, 0], .8);
  crowdBox(L, -4, 8, HZ - 14, HZ + 14, 12, 34, { mode: 'point', face: V(-28, 0, HZ), expr: 'angry' }); cm([-17, 5, HZ - 1, -2, 4.4, HZ, 46], [-16, 5, HZ + 1, -2, 4.4, HZ, 42], L.k); }, [[0, 'shout_crowd', .6]]);
// 46 «Aber in dieser Nacht saß ich schon im Gefängnis.»: de noche, en la celda, Huss duerme tan tranquilo con la luna en la ventana
shot(49.97, 'F', null, L => { zelle_(L, true); sit(huss, CZ - 5.4, 4.6, -4, PI / 2 + .2, L, { aLx: 2.8, aRx: 2.8, aLe: 2.6, aRe: 2.6, aLz: -.2, aRz: -.2, headX: -.1 }); cara(huss, L.T, { eyes: 'closed', mouth: 'smile' });
  badge('q', 'Zzz', W * .32, H * .3, (L.lt - .3) * 3, 1, .6); cm([CZ + 1, 7, 8.6, CZ - 4.4, 5.5, -3, 44], [CZ, 6.6, 7.6, CZ - 4.6, 5.5, -3, 42], L.k); }, [[.1, 'snore', .6], [.2, 'crickets', .4]]);
// 47 «im Gefängnis.»: Huss abre un ojo tras los barrotes y sonríe pícaro
shot(51.0, 'G', null, L => { zelle_(L, true); pose(huss, CZ + 2, 0, 7, 0, L, { aLx: 1.9, aRx: 1.9, aLe: 1.5, aRe: 1.5, aLz: .1, aRz: -.1 }, 'smug', { eyes: 'wink', mouth: 'smirk' });
  onFace(huss, 4.6, 0, .5, 40, L.k, 3.8); }, [[.1, 'blink', .6]]);
// 48 «Also konnte es zum ersten Mal nicht ich gewesen sein.»: ante la casa de Huss, los vecinos se miran confundidos, «?»
shot(51.94, 'I', null, L => { dorf(L, { sun: 'eaten', husSun: 'full' }); crowdBox(L, -9, 5, HZ - 12, HZ + 12, 18, 35, { mode: 'look', face: V(-28, 0, HZ), jit: .9, expr: 'confused', mouth: 'wavy' });
  POST.push(() => { NB.filter(c => c.root.visible).forEach((c, i) => { if (i % 2) actuar(c, 0, [[0, { aRx: 2.6, aRz: -.4, aRe: 2.0, headX: .1, headY: .3 }]], { T: L.T }); }); });
  cm([-21, 8, HZ + .4, 0, 4, HZ - 2, 46], [-20, 7.4, HZ - .2, 0, 4, HZ - 2, 46], L.k); badge('q', '?', W * .3, H * .3, (L.lt - .2) * 3); badge('q', '?', W * .68, H * .36, (L.lt - .4) * 3, 1, .8); }, [[.2, 'murmur', .5]]);
// 49 «nicht ich gewesen sein.»: el policía abre la reja de día; Huss sale de la celda con aire triunfal
shot(53.0, 'R', null, L => { zelle_(L); walk(huss, L, CZ + 1, 10.4, 0, 4.2, 0, { expr: 'smug', mouth: 'smirk' }); pose(COPS[1], CZ + 7, 0, 12, -PI / 2 - .4, L, { aRx: 1.2, aRe: .4 }, 'confused', { mouth: 'flat' });
  cm([CZ - 2, 5.5, 22, CZ + 1, 4, 8, 44], [CZ - 1, 5, 19, CZ + 1, 4, 9, 44], L.k); }, [[.05, 'door_open', .7], [.3, 'steps', .5]]);
