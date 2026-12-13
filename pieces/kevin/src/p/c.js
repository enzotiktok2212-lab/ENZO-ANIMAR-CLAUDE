// ---------- c: 3500 sospechosos, la policía, la idea, el último girasol, el macho cabrío gigante, el nuevo nombre (54,03 – 78,9 s) ----------
const PX = 10, PZ = -84;                // el último girasol (maceta en la plaza)
const GS = 2.1;                         // el macho cabrío gigante
function goatRun(L, x, z0, sp = 34, s = GS) { show(GOAT, x, 0, z0 - sp * L.lt, PI, s); GOAT.userData.set(L.T, { run: 1, freq: 11, look: -.1, mouth: .25 }); return GOAT; }
// 50 «Dreitausendfünfhundert Leute»: plano aéreo de la plaza abarrotada: todos señalan a alguien; «3.500»
shot(54.03, 'Z', null, L => { dorf(L, { sun: 'eaten' }); crowdBox(L, -44, 44, -165, -60, 46, 41, { mode: 'point', ry: i => i * 2.4, jit: 0, expr: 'angry' }); crowdBox(L, -40, 40, -160, -64, 22, 42, { list: KIDS, mode: 'point', ry: i => i * 1.9, jit: 0, expr: 'angry' });
  cm([0, 90, 10, 0, 0, -110, 50], [-12, 80, 0, 0, 0, -112, 48], L.k); badge('big', '3.500', W / 2, H * .3, (L.lt - .1) * 3, 1, 1.15); }, [[0, 'shout_crowd', .8], [.1, 'ding_reveal', .6]]);
// 51 «zeigten aufeinander.»: Papa y el granjero se señalan nariz con nariz; detrás, la abuela y la señora Kowalski igual
shot(55.4, 'W', null, L => { dorf(L, { sun: 'eaten' }); const P = { aRx: 1.6, aRz: .05, aRe: .1, aLx: .4, aLz: -.4, aLe: 1.6, lean: .1 };
  pose(papa, -2.4, 0, -80, PI / 2, L, P, 'angry', { mouth: 'scream' }); pose(bauer, 2.4, 0, -80, -PI / 2, L, P, 'angry', { mouth: 'talk_wide' });
  pose(oma, -3.4, 0, -88, PI / 2 + .3, L, P, 'angry', { mouth: 'talk' }); pose(kowa, 1.8, 0, -88.6, -PI / 2 + .3, L, P, 'angry', { mouth: 'grimace' });
  crowdBox(L, -22, 22, -100, -92, 12, 43, { mode: 'point', ry: i => i * 2.4, jit: 0, expr: 'angry' }); orb(L.k, V(0, 5, -82), null, [17, .3, .1, 44], [15, -.05, .08, 44]); }, [[0, 'shout_m', .6], [.5, 'murmur', .5]]);
// 52 «Die Polizei sagte:»: el jefe de policía con el megáfono delante de la Polizei
shot(56.55, 'C', null, L => { dorf(L, { sun: 'eaten' }); pose(chef, 56, 0, -110, -PI / 2 + .2, L, { aRx: 1.5, aRe: 1.3, aRz: -.25, aLx: .4, aLe: .6, headX: -.1 }, 'determined', { mouth: 'o' }); attach(MEGA, chef.aR.hand, [0, -.5, .5], [PI / 2 + .1, 0, 0], 1.1);
  pose(COPS[0], 58, 0, -104, -PI / 2 - .2, L, 'cross', 'determined'); pose(COPS[2], 58, 0, -116, -PI / 2 + .3, L, 'cross', 'determined');
  onBody(chef, 13, -.25, .02, 44, L.k, 10.5, -.05); }, [[.05, 'radio', .6], [.4, 'siren', .3]]);
// 53 «Niemand geht nach Hause, bis wir ihn finden.»: grita por el megáfono, primer plano
shot(57.59, 'S', 'punch', L => { dorf(L, { sun: 'eaten' }); pose(chef, 56, 0, -110, -PI / 2 + .2, L, { aRx: 1.5, aRe: 1.3, aRz: -.25, aLx: .4, aLe: .6, headX: -.1 }, 'shout', { mouth: 'scream' }); attach(MEGA, chef.aR.hand, [0, -.5, .5], [PI / 2 + .1, 0, 0], 1.1);
  onFace(chef, 4.4, .2, -1.4, 40, L.k, 3.8); bubble(chef, 'NIEMAND GEHT!', (L.lt - .2) * 3, 1.2); }, [[.05, 'horn_blast', .5]]);
// 54 «bis wir ihn finden.»: vallas de la policía y coches patrulla cierran la salida del pueblo; los vecinos atrapados detrás
shot(58.5, 'R', null, L => { dorf(L, { sun: 'eaten' }); ABSP.forEach((a, i) => show(a, -24 + i * 12, 0, -50, 0)); POLC.forEach((c, i) => show(c, -14 + i * 14, 0, -40, PI / 2 + (i - 1) * .3, 1.6));
  for (let i = 0; i < 4; i++) pose(COPS[i], -18 + i * 12, 0, -44, PI, L, 'cross', 'determined'); crowdBox(L, -28, 28, -80, -54, 24, 44, { mode: i => i % 2 ? 'shock' : 'look', face: V(0, 0, -20), expr: 'worried', mouth: 'flat' });
  cm([18, 11, -4, -2, 4, -56, 48], [12, 10, -8, -2, 4, -58, 48], L.k); }, [[0, 'siren', .7], [.4, 'metal_creak', .4]]);
// 55 «Fünf Tage lang:»: de noche en la plaza: el reloj del ayuntamiento, la gente agotada sentada en el suelo; «5 TAGE»
shot(59.39, 'B', null, L => { dorf(L, { t: 'night', sun: 'eaten' }); crowdBox(L, -40, 40, -165, -120, 22, 45, { mode: 'look', ry: i => i * .7, jit: 0, expr: 'tired', mouth: 'flat' });
  POST.push(() => { NB.filter(c => c.root.visible).forEach((c, i) => { c.root.position.y = sitY(c, .5); actuar(c, 0, [[0, sitPose({ aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, headX: .4 })]], { T: L.T, weight: false }); c.blob.visible = false; }); });
  cm([10, 10, -96, 0, 26, -192, 50], [8, 9, -100, 0, 30, -192, 50], L.k); badge('big', '5 TAGE', W / 2, H * .3, (L.lt - .1) * 3, 1, 1.05); }, [[0, 'clock_tick', .8], [.1, 'crickets', .5]]);
// 56 «nichts.»: amanece y todos duermen tirados en la plaza; un policía bosteza
shot(60.26, 'F', null, L => { dorf(L, { t: 'dawn', sun: 'eaten' }); crowdBox(L, -24, 24, -92, -66, 20, 46, { mode: 'look', ry: i => i * 1.3, jit: 0 });
  POST.push(() => { NB.filter(c => c.root.visible).forEach((c, i) => { c.root.position.y = sitY(c, .5); actuar(c, 0, [[0, sitPose({ aLx: .3, aRx: .3, headX: .7, lean: .4 })]], { T: L.T, weight: false }); c.blob.visible = false; cara(c, L.T, { eyes: 'closed', mouth: i % 3 ? 'flat' : 'o' }); }); });
  pose(COPS[0], 4, 0, -64, -.3, L, { aLx: 2.7, aRx: 2.7, aLe: .8, aRe: .8, headX: -.3 }, 'tired', { eyes: 'closed', mouth: 'yawn' }); orb(L.k, V(2, 3, -74), null, [26, -.3, .45, 48], [23, -.15, .42, 48]); }, [[0, 'snore_chorus', .7], [.1, 'yawn_big', .6]]);
// 57 «Dann hatte ich eine Idee.»: zoom lento a Huss en la plaza; se le enciende una bombilla sobre la cabeza
shot(60.9, 'I', 'slow', L => { dorf(L, { sun: 'eaten' }); pose(huss, -2, 0, -86, PI + .2, L, { aRx: 1.6, aRe: 2.2, aLx: .5, aLe: 1.3, headX: -.2, headY: .2 }, L.T > 61.5 ? 'happy' : 'confused', { mouth: L.T > 61.5 ? 'grin' : 'wavy' });
  const k = clamp((L.T - 61.45) / .25); if (k > 0) { const h = hp(huss); show(BIRNE, h.x + .6, h.y + 1.3, h.z, 0, spring(k) * .7); lp(0, h.x, h.y + 3, h.z, 80 * k, 0xfff0a0, 20); }
  onBody(huss, 13, .1, .1, 42, L.k, 9, .05, 4.4); }, [[.6, 'power_on', .8], [.65, 'sparkle', .5]]);
// 58 «Ich nahm die letzte Sonnenblume.»: la única maceta que queda con un girasol: Huss lo arranca
shot(61.92, 'W', null, L => { dorf(L, { sun: 'eaten' }); show(POT, PX, 0, PZ); const up = easeOut(clamp((L.lt - .6) / .5));
  pose(huss, PX - 2.4, 0, PZ + .9, PI / 2 + .2, L, { aRx: lerp(1.3, 2.7, up), aRe: .3, aLx: lerp(1.2, .4, up), aLe: .5, crouch: .25 * (1 - up), lean: .2 * (1 - up) }, up > .5 ? 'happy' : 'determined', { mouth: up > .5 ? 'grin' : 'flat' });
  if (L.lt < .6) show(SUN1, PX, 1.6, PZ, PI / 2 + .3, .7); else attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .7); orb(L.k, V(PX - 1.2, 4.6, PZ), null, [14, .8, .08, 44], [11.5, .5, .06, 44]); badge('tag', 'DIE LETZTE', W / 2, H * .13, (L.lt - .2) * 3); }, [[.6, 'rip', .7], [.7, 'leaves', .5]]);
// 59 «Ich hielt sie hoch und rief»: contrapicado: Huss levanta el girasol al cielo
shot(63.45, 'Z', null, L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 0, -96, PI + .3, L, { aRx: 3.0, aRz: .1, aRe: .1, aLx: .4, aLz: -.4, headX: -.35 }, 'determined', { mouth: 'grin' }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
  const h = hp(huss); cm([h.x + 2, .8, h.z - 7, h.x, h.y + 2, h.z, 50], [h.x + 3, .8, h.z - 6, h.x, h.y + 2.4, h.z, 46], L.k); }, [[.1, 'whoosh_up', .6]]);
// 60 «Patrick!»: Huss grita con todas sus fuerzas
shot(64.5, 'C', 'punch', L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 0, -96, PI + .3, L, { aRx: 3.0, aRz: .1, aRe: .1, aLx: 1.9, aLz: -.55, aLe: 2.2, headX: -.3 }, 'shout', { mouth: 'scream' }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
  onFace(huss, 3.6, .1, .8, 40, L.k, 3.1); }, [[.05, 'whoosh', .5]]);
// 61 «Die ganze Stadt drehte sich um.»: la plaza entera se gira hacia Huss
shot(65.25, 'R', null, L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 0, -96, PI + .3, L, { aRx: 3.0, aRz: .1, aRe: .1, headX: -.2 }, 'happy', { mouth: 'open_smile' }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
  crowdBox(L, -40, 40, -165, -108, 36, 47, { mode: 'look', face: V(0, 0, -96), jit: .15, turn: i => clamp((L.lt - (i % 6) * .06) / .45), expr: 'happy', mouth: 'o' });
  cm([0, 16, -80, 0, 3, -140, 50], [0, 17, -82, 0, 3, -140, 50], L.k); }, [[.05, 'crowd_turn', .8], [.1, 'cloth', .6]]);
// 62 «Aber nur einer kam angerannt:»: zoom lento: al fondo de la calle se levanta una nube de polvo; el suelo tiembla
shot(66.56, 'B', 'slow', L => { dorf(L, { sun: 'eaten' }); SHAKE = .25 + L.k * .5; goatRun(L, 0, 420 + 30, 30); for (let i = 0; i < 12; i++) dust(V((i % 3 - 1) * 5, 0, 450 - L.lt * 30 + i), L.t0 + (i % 4) * .3, L.T, 12, 3);
  crowdBox(L, -10.4, -8, -30, -6, 3, 48, { y: SW, mode: 'shock', face: V(0, 0, 400) }); pose(huss, 3, 0, -20, 0, L, { aRx: 1.2, aRe: .2, headX: -.1 }, 'shock', { mouth: 'o' }); attach(SUN1, huss.aR.hand, [0, -.4, 0], [PI, 0, 0], .8);
  cm([5, 6, -36, 0, 8, 200, 44], [4, 6, -34, 0, 8, 200, 36], L.k); }, [[0, 'rumble_far', .8], [.6, 'hooves', .5]]);
// 63 «unser Ziegenbock.»: ¡el macho cabrío, gigante, corre calle abajo hacia la cámara!
shot(68.0, 'C', 'punch', L => { dorf(L, { sun: 'eaten' }); goatRun(L, 0, 120, 36); dust(V(0, 0, 120 - L.lt * 36), L.t0, L.T, 14, 3); SHAKE = .5;
  cm([0, 2.6, 44, 0, 11, 110, 50], [.5, 2.6, 42, 0, 12, 100, 52], L.k); }, [[0, 'hooves', .9], [.15, 'baa', .9]]);
// 64 «Er war so groß wie ein Bus.»: el macho cabrío, parado junto al autobús amarillo: igual de alto
shot(69.02, 'W', null, L => { dorf(L, { sun: 'eaten' }); show(BUS, -1.5, 0, 30, 0); show(GOAT, 8.5, 0, 34, PI + .2, GS); GOAT.userData.set(L.T, { chew: 1, look: .1, turn: -.4 });
  crowdBox(L, -10.4, -8.4, 54, 80, 4, 49, { y: SW, mode: 'shock', face: V(4, 0, 34) }); orb(L.k, V(3, 8, 36), null, [58, -.28, .12, 46], [50, -.1, .1, 46]); }, [[.1, 'chew', .7], [.3, 'car', .4]]);
// 65 «Die Polizei hat ihn eingesperrt.»: los policías lo rodean con vallas y coches patrulla
shot(70.4, 'S', null, L => { dorf(L, { sun: 'eaten' }); show(GOAT, 0, 0, -100, PI / 2, GS); GOAT.userData.set(L.T, { chew: 1, look: .2 }); ABSP.forEach((a, i) => { const an = i / 5 * PI * 2; show(a, Math.sin(an) * 14, 0, -100 + Math.cos(an) * 14, an + PI / 2); });
  POLC.forEach((c, i) => { const an = i / 3 * PI * 2 + .6; show(c, Math.sin(an) * 22, 0, -100 + Math.cos(an) * 22, an, 1.6); }); for (let i = 0; i < 4; i++) { const an = i / 4 * PI * 2 + .3; pose(COPS[i], Math.sin(an) * 17, 0, -100 + Math.cos(an) * 17, an + PI, L, 'push', 'determined'); }
  orb(L.k, V(0, 4, -100), null, [46, .4, .4, 48], [42, .7, .45, 48]); }, [[0, 'siren', .7], [.3, 'metal_creak', .5]]);
// 66 «eingesperrt.»: el macho cabrío, tamaño normal, en la celda, masticando tan tranquilo
shot(71.24, 'G', null, L => { zelle_(L); show(GOAT, CZ + 1, 0, 1, PI * .15); GOAT.userData.set(L.T, { chew: 1, look: .1, turn: .2 }); cm([CZ + 3, 8, 22, CZ + 1, 6, 1, 42], [CZ + 3, 7.5, 19, CZ + 1, 6, 1, 40], L.k); }, [[0, 'slam', .6], [.2, 'chew', .7], [.5, 'baa', .4]]);
// 67 «Und zum ersten Mal in meinem Leben war nichts meine Schuld.»: los vecinos levantan a Huss en hombros; llueven pétalos amarillos
shot(72.06, 'F', null, L => { dorf(L, { sun: 'eaten' }); const b = Math.abs(Math.sin(L.T * 6)) * .6; pose(huss, 0, 6.2 + b, -96, 0, L, CHEERP(L), 'joy'); laughF(huss, L.T); huss.blob.visible = false;
  crowdAt(L, 0, -96, 10, 2.4, 5, 51, { mode: 'cheer', full: true }); crowdAt(L, 0, -96, 16, 7, 14, 52, { mode: i => i % 2 ? 'cheer' : 'clap', from: 0 });
  PETALS.forEach((p, i) => { const r = RNG(i * 3 + 1); p.visible = true; p.position.set((r() - .5) * 16, 18 - ((L.lt * (3 + r() * 2) + r() * 14) % 16), -96 + (r() - .5) * 12); p.rotation.set(L.T * 3 + i, i, L.T * 2); });
  orb(L.k, V(0, 6, -96), null, [24, -.2, .15, 48], [20, .15, .12, 48]); }, [[0, 'cheer', .9], [.1, 'confetti', .6]]);
// 68 «meine Schuld.»: primer plano de Huss feliz en hombros, llorando de alegría
shot(73.4, 'Z', null, L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 6.2 + Math.abs(Math.sin(L.T * 6)) * .5, -96, 0, L, CHEERP(L), 'joy'); laughF(huss, L.T); tears(huss, L.T); huss.blob.visible = false; crowdAt(L, 0, -96, 8, 2.4, 6, 53, { mode: 'cheer', full: true });
  onFace(huss, 5, -.4, .6, 42, L.k, 4.2); }, [[0, 'party_horn', .6]]);
// 69 «Das sollte so bleiben.»: Huss, decidido, camina hacia el ayuntamiento
shot(74.61, 'W', null, L => { dorf(L, { sun: 'eaten' }); walk(huss, L, 0, -150, PI, 3.2, 0, { expr: 'determined', mouth: 'smirk' });
  cm([-4, 3.4, -136, 0, 8, -192, 48], [-3, 3.6, -141, 0, 8, -192, 46], L.k); }, [[.05, 'steps', .7]]);
// 70 «Also habe ich meinen Namen geändert.»: en el Standesamt: el formulario «Huss → PATRICK» y ¡zas!, el sello «GENEHMIGT»
shot(75.67, 'C', null, L => { standesamt(L); const k = clamp((L.T - 76.5) / .12); AM.STAMP.visible = k > 0; AM.STAMP.scale.setScalar(lerp(1.6, 1, easeOut(k)));
  pose(NB[40], AMX, 0, -10, 0, L, { aRx: lerp(1.6, 1.2, k), aRe: 1.2, headX: .4 }, 'neutral', { mouth: 'flat' }); pose(huss, AMX + 1, 0, -1, PI, L, { aLx: .8, aLe: 1.4, headX: .3 }, k > 0 ? 'happy' : 'determined', { mouth: k > 0 ? 'grin' : 'flat' });
  cm([AMX + 1.2, 12.6, -1.6, AMX, 6.5, -5, 40], [AMX + .8, 11.4, -2.6, AMX, 6.5, -5, 38], L.k); }, [[.1, 'pencil', .6], [.85, 'stamp', 1], [.85, 'impact', .5]]);
// 71 «Auf Patrick!»: Huss sale con la camiseta «PATRICK» y su pegatina; al grito la ciudad entera se gira… y, detrás de las casas, también el macho cabrío
shot(77.17, 'I', 'punch', L => { dorf(L, { sun: 'eaten' }); pose(huss, 0, 0, 40, 0, L, L.T > 77.5 ? CHEERP(L) : { aLx: .3, aRx: .3, lean: -.05 }, 'joy', { mouth: 'grin' }); huss.props.huss.visible = false; huss.props.pat.visible = true; if (L.T > 77.5) laughF(huss, L.T);
  crowdBox(L, -10, 10, 8, 30, 24, 55, { mode: 'look', face: V(0, 0, 40), jit: .2, turn: i => clamp((L.T - 77.55 - (i % 5) * .05) / .35), expr: 'happy', mouth: 'o' });
  const g = clamp((L.T - 78.1) / .4); show(GOAT, -30, lerp(-10, 0, easeOut(g)), -4, PI * .1, GS); GOAT.userData.set(L.T, { chew: 1, look: .3, turn: .3 });
  cm([3, 5.4, 52, 0, 5, 30, 50], [3, 6, 50, -6, 7, 24, 54], L.k); }, [[.33, 'cheer', .9], [1.0, 'baa', .7]]);
