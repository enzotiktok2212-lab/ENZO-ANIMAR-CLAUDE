// ---------- b: las sirenas, la caza, los Hoffmann, la fiesta en el jardín, la tarta, el alcalde con el Taler (40 – 92,8 s) ----------
const DECKEL = P_(new THREE.Group()); { const t = textPlane(2.2, 2.2, 220, 220, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.beginPath(); c.arc(w / 2, h / 2, 108, 0, 7); c.fill(); c.strokeStyle = '#c8101e'; c.lineWidth = 8; c.stroke(); txt(c, 'BIER', w / 2, h / 2 - 18, 40, '#c8101e'); txt(c, 'DECKEL', w / 2, h / 2 + 24, 34, '#1a1a1a'); }); DECKEL.add(t); }
const KAMERA = Array.from({ length: 3 }, () => P_(new THREE.Group())); KAMERA.forEach(k => { box(1.4, 1.0, .9, mat(0x1a1a1e, { roughness: .4 }), .12, k, 0, 0, 0); const l = cyl(.36, .4, .7, mat(0x2a2a2e, { metalness: .6 }), 14, k, 0, 0, .7); l.rotation.x = PI / 2; box(.5, .3, .3, mat(0xe8e8e8), .05, k, -.3, .6, 0); });
// el patio delantero de los Brandt: Papa en el camino (z = -9.6), Graf en la acera (z = -5.8)
const HOF = { papa: [0, -9.4], graf: [0, -5.6] };
function hofCrowd(L, mode = 'cheer', n = 16, seed = 61) { crowdAt(L, 0, -2, n, 7, 18, seed, { mode, face: PT(0, 4, -10), gap: 1.3 }); }

// 34 «Aber von der Abendsirene» la sirena en lo alto del poste aúlla contra el cielo oscuro
shot(wt('Aber', 1, 40) - .02, 'Z', null, L => { gasse(L); const s = MG.SI.head; s.rotation.y = L.T * 2; badge('tag', 'ABENDSIRENE', W / 2, H * .17, (L.lt - .2) / .3);
  cm([-24, 4, 6, -30, 17, 12.5, 50], [-25, 3.5, 5, -30, 18.4, 12.5, 46], L.k); sh(V(-30, 0, 12), 30); }, [[0, 'siren', .7]]);
// 35 «bis zur Morgensirene» la sirena de la plaza, junto al reloj del Rathaus; las manecillas avanzan
shot(wt('bis', 1, 41) - .02, 'W', null, L => { markt(L); MP.SI.head.rotation.y = L.T * 2; MP.R.hand.rotation.z = -L.T * 3; MP.R.hand2.rotation.z = -L.T * .3; badge('tag', 'MORGENSIRENE', W / 2, H * .17, (L.lt - .2) / .3);
  cm([MPX - 18, 8, -8, MPX - 10, 30, -36, 52], [MPX - 18.5, 7, -9, MPX - 10, 31, -36, 52], L.k); sh(V(MPX - 20, 0, -26), 40); }, [[0, 'siren', .5], [.2, 'clock_tick', .4]]);
// 36 «darf jeder in der Stadt die Gewinner jagen.» la multitud con antorchas, redes y linternas sale de la plaza; focos
shot(wt('darf', 1, 42) - .02, 'C', null, L => { markt(L); hunters(L, MPX, 0, 22, 17, { ry: 0, r0: 3, r1: 16, face: PT(MPX, 0, 60), beams: 7, gap: 0, speed: 4 });
  badge('red', 'JAGEN!', W / 2, H * .2, (L.T - wt('jagen', 1, 42)) / .3, 1, .9); cm([MPX + 6, 3.5, 30, MPX, 6, -6, 54], [MPX + 5, 3.2, 27, MPX, 6.4, -6, 54], L.k); sh(V(MPX, 0, 4), 40); }, [[0, 'crowd_run', .7], [.3, 'shout_crowd', .5], [.8, 'bark', .5]]);
// 37 «Wer sie fängt,» una red cae sobre alguien que huye por la nieve y lo tumba
shot(wt('Wer', 1, 43.5) - .02, 'S', 'punch', L => { gasse(L, { fog: .009 }); const c = EX[14], k = clamp(L.lt / .5); put(c, 14 - L.lt * 4 * (1 - k), 0, 2, -PI / 2); act(c, L, [[0, runP(L.T, 1)], [.45, { lean: .6, crouch: .5, aLx: 1.6, aRx: 1.6, headX: -.2 }]], 'shock', { mouth: 'o' });
  NET.visible = true; NET.position.set(14 - 1, 11 - easeIn(k) * 6.8, 2); NET.rotation.set(-PI / 2 + .2, 0, 0); { const pa = NET.mesh.geometry.attributes.position, b = NET.base; for (let i = 0; i < pa.count; i++) { const r = Math.hypot(b[i * 3], b[i * 3 + 1]); pa.setZ(i, b[i * 3 + 2] - Math.max(0, 3.4 - r) * k * 1.0 + Math.sin(r * 2 + L.T * 7) * .25); } pa.needsUpdate = true; }
  put(EX[15], 22, 0, -1, -PI / 2 - .3); act(EX[15], L, { aRx: 2.4, aRe: .3, lean: -.1 }, 'angry', { mouth: 'grin' }); torch(EX[15], L);
  cm([6, 5, 12, 13, 3.6, 2, 48], [7, 5, 11, 13, 3.4, 2, 48], L.k); sh(V(13, 0, 2), 30); }, [[0, 'whoosh_down', .6], [.45, 'thud_snow', .8], [.5, 'gasp', .5]]);
// 38 «behält den Taler.» el cazador levanta el Taler con una sonrisa enorme; brilla en la niebla
shot(wt('behält') - .02, 'F', null, L => { gasse(L, { fog: .009 }); const c = EX[15]; put(c, 13, 0, 2, -PI / 2 - .2); act(c, L, [[0, { aRx: 1.4, aRe: .8 }], [.15, { aRx: 2.8, aRz: .2, aRe: .1, headX: -.25 }, { anti: .2 }]], 'smug', { mouth: 'grin' });
  inHand(TALER, c, 'R', [0, -1.2, .2], [0, L.T * 2, 0], .8); POST.push(() => { const p = wpos(TALER); glowAt(p, 110); rays(p, L.T, .8); sparkle(p, L.T, 10, 120); }); onBody(c, 16, .3, -.05, 42, L.k, 13.5); sh(V(13, 0, 2), 25); }, [[.15, 'magic_hit', .6], [.2, 'evil_laugh', .4]]);
// 39 «Noch nie hat es eine Familie» una familia corre entre los abetos; los haces de los focos los atrapan
shot(wt('Noch', 1, 45) - .02, 'W', null, L => { forest(L); const fam = [EX[16], EX[17], EX[18]]; fam.forEach((c, i) => { put(c, WAX - 3 + i * 3, Math.abs(Math.sin(L.T * 13 + i)) * .35, -20 + L.lt * 8 + (i % 2) * 2, 0); act(c, L, runP(L.T, i), 'fear', { mouth: 'o' }); });
  POST.push(() => { for (let j = 0; j < 3; j++) beam(PT(WAX - 30 + j * 30, 22, -70), PT(WAX - 3 + Math.sin(L.T * 2 + j) * 6, 0, -16 + L.lt * 8), .5, 1.1); }); xl(2, PT(WAX, 10, -14), 0xe8f0ff, 40, 40);
  badge('red', '0 ×', W / 2, H * .2, (L.lt - .25) / .3); cm([WAX + 2, 4, 2, WAX, 4.2, -18, 52], [WAX + 1.5, 4, 1, WAX, 4.2, -14, 52], L.k); sh(V(WAX, 0, -14), 30); }, [[0, 'run_grass', .6], [.1, 'snow_steps', .6], [.4, 'jadeo', .4]]);
// 40 «bis zum Sonnenaufgang geschafft.» el reloj del Rathaus: las agujas giran deprisa y nunca llegan; «NIE»
shot(wt('bis', 1, 46.5) - .02, 'R', null, L => { markt(L); MP.R.hand.rotation.z = -L.T * 9; MP.R.hand2.rotation.z = -L.T * .8; badge('red', 'NIE', W / 2, H * .2, (L.lt - .3) / .3);
  cm([MPX + 3, 30, -20, MPX, 42, -37, 42], [MPX + 2, 32, -24, MPX, 42, -37, 38], L.k); sh(V(MPX, 0, -36), 40); }, [[0, 'clock_spin', .6], [.4, 'tick_down', .4]]);
// 41 «Jedes Jahr kommt am Morgen jemand anderes» una silueta sale caminando de la niebla espesa con un farol
shot(wt('Jedes', 1, 48) - .02, 'B', null, L => { gasse(L, { fog: .02 }); const c = EX[19]; put(c, -26 + L.lt * 3.6, 0, 1, PI / 2); act(c, L, walkP(L.T, 2), 'sus'); torch(c, L); xl(2, PT(-24 + L.lt * 3.6, 6, 1), 0xffd8a0, 25, 20);
  cm([2, 4.2, 3, -24, 4.6, 1, 46], [1, 4.2, 2.6, -22, 4.6, 1, 44], L.k); sh(V(-22, 0, 1), 30); }, [[0, 'steps_snow', .6], [.2, 'wind_howl', .4]]);
// 42 «mit dem Taler aus der Nacht.» primer plano: la mano enguantada con la moneda dorada; detrás, la cara satisfecha
shot(wt('mit', 1, 49.5) - .02, 'Z', null, L => { gasse(L, { fog: .016 }); const c = EX[19]; put(c, -20, 0, 1, PI / 2); act(c, L, { aRx: 1.5, aRe: .9, aRz: -.2 }, 'smug', { mouth: 'grin' }); inHand(TALER, c, 'R', [0, -1.2, .2], [0, -PI / 2 + Math.sin(L.T) * .3, 0], .7);
  POST.push(() => { const p = wpos(TALER); glowAt(p, 90); sparkle(p, L.T, 8, 100); const h = hp(c); cam([p.x + 8, p.y + .4, p.z + 3.2], [lerp(p.x, h.x, .5), lerp(p.y, h.y, .45), lerp(p.z, h.z, .5)], 40 - L.k * 4); }); sh(V(-20, 0, 1), 20); }, [[.1, 'coin_flip', .5]]);
// 43 «Letztes Jahr waren es die Hoffmanns.» la casa de los Hoffmann, a oscuras entre las casas iluminadas; «HOFFMANN»
shot(wt('Letztes') - .02, 'B', 'slow', L => { gasse(L, { fog: .009 }); badge('tag', 'FAMILIE HOFFMANN', W / 2, H * .17, (L.lt - .2) / .3);
  cm([-46, 6, 8, -48, 9, -22, 50], [-47, 7, 3, -48, 9, -22, 46], L.k); sh(V(-48, 0, -20), 40); }, [[.1, 'wind_howl', .5], [.3, 'owl', .4]]);
// 44 «Ihr Haus steht immer noch zum Verkauf,» el cartel «ZU VERKAUFEN» delante, nieve sin pisar, ventanas negras
shot(wt('Ihr', 1, 52.3) - .02, 'S', null, L => { gasse(L, { fog: .009 }); cm([-38, 4.2, -4, -45, 4.2, -14, 44], [-39, 4.4, -5, -45, 4.4, -14, 42], L.k); sh(V(-44, 0, -12), 25); }, [[.1, 'wood_creak', .4], [.2, 'wind', .3]]);
// 45 «und das Schild davor ist voller Kratzspuren» primer plano de los arañazos en el cartel
shot(wt('und', 1, 54) - .02, 'Z', 'slow', L => { gasse(L, { fog: .006 }); xl(2, PT(-44, 6, -8), 0xc8d8ff, 18, 18); cm([-43.4, 4.6, -6.4, -44, 4.2, -12.5, 34], [-43.6, 4.4, -7.6, -44, 4.2, -12.5, 32], L.k); sh(V(-44, 0, -12), 15); }, [[.1, 'papel_arruga', .5], [.1, 'papel_arruga', .4]]);
// 46 «von Hundekrallen.» un perro rastreador gruñe enseñando los dientes en la oscuridad
shot(wt('von', 1, 55.8) - .02, 'C', 'punch', L => { gasse(L, { fog: .012 }); const h = HUNDE[0]; show(h, -40, 0, -6, PI / 2 + .4); h.headG.rotation.x = -.1 + Math.sin(L.T * 20) * .04; h.tail.rotation.x = .1; h.legs.forEach(l => l.rotation.x = 0);
  POST.push(() => { const p = wpos(h.headG); cam([p.x + 4.6, p.y + .6, p.z + 3.4], [p.x, p.y - .2, p.z], 42 - L.k * 4); xl(2, p.clone().add(V(3, 3, 3)), 0xc8d8ff, 20, 15); }); sh(V(-40, 0, -6), 15); }, [[0, 'growl', .9], [.4, 'bark', .6]]);

// 47 «Um elf» 11:00: la gente empieza a llegar por la calle nevada hacia la casa de los Brandt
shot(wt('Um', 1, 56.5) - .02, 'W', null, L => { gasse(L); crowdAt(L, 12, 0, 12, 3, 16, 71, { mode: 'walk', ry: -PI / 2 - .2, gap: 0, speed: 3, face: PT(0, 0, -10) }); badge('clock', '11:00', W / 2, H * .2, (L.lt - .05) / .3);
  cm([-12, 6, 6, 8, 4, -2, 50], [-10, 6.4, 5, 6, 4, -4, 50], L.k); sh(V(6, 0, -2), 40); }, [[0, 'steps_snow', .5], [.2, 'murmur', .5]]);
// 48 «stand die halbe Stadt in unserem Garten» plano general: el jardín y la calle llenos de gente con farolillos frente a la casita
shot(wt('halbe', 1, 57) - .02, 'Z', null, L => { gasse(L); hofCrowd(L, i => i % 3 ? 'stare' : 'talk', 24, 66); for (const [c, x] of [[papa, -2.4], [mama, -.8], [tim, .8], [emma, 2.2]]) { put(c, x, 1.75, -16.4, 0); act(c, L, { aLz: .1 }, 'worried'); }
  cm([0, 14, 12, 0, 4, -12, 52], [0, 12, 10, 0, 4, -13, 52], L.k); sh(V(0, 0, -8), 50); }, [[0, 'crowd', .6], [.1, 'murmur', .5]]);
// 49 «und jubelte,» la gente aclama y salta; confeti; los Brandt en el porche, incómodos
shot(wt('und', 1, 58.5) - .02, 'F', null, L => { gasse(L); hofCrowd(L, 'cheer', 16, 69); confetti(PT(0, 2, -6), L.t0, L.T, 70, 1.4); for (const [c, x] of [[papa, -2.4], [mama, -.8], [tim, .8], [emma, 2.2]]) { put(c, x, 1.75, -16.4, 0); act(c, L, { aLz: .1, headY: Math.sin(L.T + x) * .2 }, 'worried'); }
  cm([7, 4.2, -2, -1, 4.8, -12, 48], [6, 4.4, -3, -1, 4.8, -12, 48], L.k); sh(V(0, 0, -8), 40); }, [[0, 'cheer', .7], [.2, 'confetti', .5]]);
// 50 «als wäre es ein Volksfest.» bailan con matasuegras y vasos de Glühwein; «VOLKSFEST»
shot(wt('als', 1, 59.4) - .02, 'R', null, L => { gasse(L); crowdAt(L, 0, -3, 10, 3, 9, 77, { mode: i => i % 2 ? 'clap' : 'cheer', face: PT(4, 4, 8) }); confetti(PT(0, 2, -3), L.t0 - .4, L.T, 60, 1.2); badge('gold', 'VOLKSFEST', W / 2, H * .2, (L.lt - .1) / .3, 1, .9);
  orb(L.k, PT(0, 4, -3), null, [20, .5, .12, 50], [17, .25, .12, 50]); sh(V(0, 0, -3), 30); }, [[0, 'party_horn', .6], [.1, 'kids_laugh', .4]]);
// 51 «Frau Winter von nebenan» la vecina mayor sale de su casa con una tarta en las manos, despacio por la nieve
shot(wt('Frau') - .02, 'S', null, L => { gasse(L); put(winter, 18 - L.lt * 2.2, 0, -12, -PI / 2 - .3); act(winter, L, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2, aRz: -.2, aLe: .8, aRe: .8, ...walkP(L.T * .7, 0), aLx: 1.3, aRx: 1.3 }]], 'sad'); inHand(TORTE, winter, 'R', [-.9, -1.6, 1.3], [0, 0, 0], .6); breath(winter, L.T);
  POST.push(() => onBody(winter, 15, 1.2, .12, 42, L.k, 13)); sh(V(16, 0, -12), 25); }, [[0, 'steps_snow', .5]]);
// 52 «brachte uns eine Torte.» se la da a Mama en el porche; Mama sonríe forzada
shot(wt('brachte') - .02, 'W', null, L => { gasse(L); put(winter, 1.6, 0, -11.4, PI - .5); put(mama, -.6, 1.75, -14.6, .4); act(winter, L, { aLx: 1.5, aRx: 1.5, aLz: -.2, aRz: -.2, aLe: .5, aRe: .5, lean: .1 }, 'sad'); act(mama, L, { aLx: 1.4, aRx: 1.4, aLz: -.25, aRz: -.25, aLe: .6, aRe: .6 }, 'worried', { mouth: 'smile' });
  show(TORTE, .4, 4.2, -12.9, 0, .7); cm([7, 6, -6, .3, 4.8, -13, 44], [6.4, 6.2, -6.8, .3, 4.8, -13, 44], L.k); sh(V(0, 0, -12), 20); }, [[.1, 'plate_slide', .4]]);
// 53 «Darauf stand in blauer Glasur:» vista cenital de la tarta: glaseado azul
shot(wt('Darauf', 1, 62.5) - .02, 'I', null, L => { stubeS(L); show(TORTE, STX + 6, 4.6, -2, L.lt * .1, 1); cm([STX + 6, 13, 2.5, STX + 6, 4.6, -2, 40], [STX + 6, 12, 1.6, STX + 6, 4.6, -2, 40], L.k); }, [[.05, 'sparkle', .3]]);
// 54 «Herzlichen Glückwunsch.» se lee «Herzlichen Glückwunsch»
shot(wt('Herzlichen') - .02, 'Z', null, L => { stubeS(L); show(TORTE, STX + 6, 4.6, -2, .1, 1); cm([STX + 6, 11, -.4, STX + 6, 6.2, -2.1, 32], [STX + 6, 10.4, -.8, STX + 6, 6.2, -2.1, 30], L.k); badge('cyan', 'GLÜCKWUNSCH', W / 2, H * .2, (L.lt - .3) / .3, 1, .8); }, [[.1, 'ding_soft', .5]]);
// 55 «Und darunter, ganz klein:» la cámara baja despacio hacia la letra diminuta
shot(wt('Und', 1, 64.8) - .02, 'S', 'slow', L => { stubeS(L, { fill: 8, h: .5 }); renderer.toneMappingExposure = .8; show(TORTE, STX + 6, 4.6, -2, .1, 1); cm([STX + 6, 11, .6, STX + 6, 6.33, -1.25, 30], [STX + 6, 9.6, .2, STX + 6, 6.33, -1.25, 27], L.k); }, []);
// 56 «Tut mir leid.» Frau Winter, con los ojos húmedos, baja la mirada
shot(wt('Tut') - .02, 'C', null, L => { gasse(L); put(winter, 1.6, 0, -11.4, PI - .3); act(winter, L, { headX: .35, aLx: .4, aRx: .4, aLz: -.3, aRz: -.3, aLe: 1.4, aRe: 1.4 }, 'sad', { mouth: 'frown' }); tears(winter, L.T); breath(winter, L.T);
  badge('blue', 'tut mir leid', W / 2, H * .2, (L.lt - .05) / .25, 1, .7); onFace(winter, 4.6, -.2, .5, 40, L.k, 4); sh(V(1.6, 0, -11), 15); }, [[0, 'sad_tone', .6], [.1, 'sniff', .4]]);

// 57 «Dann kam Bürgermeister Graf» el alcalde entra con su abrigo negro y la cadena dorada; la gente se aparta
shot(wt('Dann', 1, 66.7) - .02, 'W', null, L => { gasse(L); put(graf, 8 - L.lt * 3, 0, -2.5 - L.lt * .8, -PI / 2 - .3); act(graf, L, walkP(L.T * .8, 0), 'smug', { mouth: 'grin' }); breath(graf, L.T);
  crowdAt(L, 6, 0, 10, 4.5, 12, 81, { mode: 'stare', face: PT(6, 4, -2), gap: .9 }); badge('tag', 'BÜRGERMEISTER GRAF', W / 2, H * .17, (L.T - wt('Graf')) / .3); POST.push(() => onBody(graf, 15, -.6, .02, 42, L.k, 13)); sh(V(6, 0, -2), 30); }, [[0, 'steps_heavy', .6], [.1, 'murmur', .4]]);
// 58 «unsere Einfahrt hoch» sube por la entrada de los Brandt, junto al coche familiar
shot(wt('unsere', 1, 67.8) - .02, 'S', null, L => { gasse(L); put(graf, -11, 0, -6.4 - L.lt * 3, PI); act(graf, L, walkP(L.T * .8, 0), 'smug'); breath(graf, L.T);
  cm([-3, 5.8, -13, -11, 4.8, -8, 46], [-3.4, 5.8, -12.6, -11, 4.8, -9, 44], L.k); sh(V(-11, 0, -10), 25); }, [[0, 'steps_snow', .6]]);
// 59 «und zog die Lostrommel auf einem kleinen Anhänger» tira de la barra del remolque con el bombo detrás
shot(wt('und', 1, 68.7) - .02, 'Z', null, L => { gasse(L); put(graf, -11, 0, -8.6 - L.lt * 2.2, PI); act(graf, L, { ...walkP(L.T * .8, 0), aRx: .5, aRz: -.2, aRe: .3, lean: .18 }, 'determined'); show(TROMMEL, -11, 0, -1.6 - L.lt * 2.2, PI, .85); TROMMEL.drum.rotation.x = L.lt * .4;
  cm([-2, 9, 6, -11, 5, -4, 48], [-3, 9.4, 4.6, -11, 5, -5.5, 48], L.k); sh(V(-11, 0, -4), 30); }, [[0, 'wheels', .6], [.1, 'rattle', .4]]);
// 60 «hinter sich her.» de frente, Graf llega tirando, el remolque rechina en la nieve
shot(wt('kleinen', 1, 69.9) - .02, 'R', null, L => { gasse(L); put(graf, -11, 0, -8.6 - L.lt * 1.4, PI); act(graf, L, { ...walkP(L.T * .8, 0), aRx: .5, aRe: .3, lean: .18 }, 'smug', { mouth: 'grin' }); show(TROMMEL, -11, 0, -1.6 - L.lt * 1.4, PI, .85);
  badge('tag', 'ANHÄNGER', W / 2, H * .17, (L.lt - .15) / .3); cm([-3, 5, -13, -11, 4.8, -9.4, 46], [-3.2, 5, -12.6, -11, 4.8, -9.6, 44], L.k); sh(V(-11, 0, -10), 25); }, [[0, 'metal_creak', .5]]);
// 61 «Für die Kameras» fotógrafos con flashes
shot(wt('Für', 1, 71.4) - .02, 'F', null, L => { gasse(L); const ph = [EX[20], EX[21], EX[22]]; ph.forEach((c, i) => { put(c, -4 + i * 4, 0, -2.5 + Math.abs(i - 1), PI + (i - 1) * .3); act(c, L, { aLx: 1.6, aRx: 1.6, aLz: -.3, aRz: -.3, aLe: 1.6, aRe: 1.6, headX: .1 }, 'neutral'); inHand(KAMERA[i], c, 'R', [-.5, -1.1, .9], [0, 0, 0], 1); });
  const fl = [.1, .4, .7].some(t => L.lt > t && L.lt < t + .06); if (fl) grade.uniforms.flash.value = .35; xl(2, PT(0, 6, -1), 0xffffff, fl ? 60 : 0, 30);
  cm([0, 6, -14, 0, 5, -2, 48], [0, 6.2, -13, 0, 5, -2, 48], L.k); sh(V(0, 0, -3), 25); }, [[.1, 'foto', .6], [.4, 'foto', .6], [.7, 'foto', .6], [0, 'film_roll', .3]]);
// 62 «schüttelte er Papa die Hand» apretón de manos sonriente para las cámaras; Papa serio
shot(wt('schüttelte') - .02, 'S', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.8, 0, -8.6, -PI / 2 + .3); const sh_ = Math.sin(L.T * 14) * .12;
  act(papa, L, { aRx: 1.35 + sh_, aRz: -.25, aRe: .2 }, 'worried'); act(graf, L, { aRx: 1.35 + sh_, aRz: -.25, aRe: .2 }, 'smug', { mouth: 'grin' }); hofCrowd(L, 'clap', 12, 91);
  cm([0, 6.4, 4, 0, 5.2, -8.8, 48], [.4, 6.2, 3, 0, 5.2, -8.8, 48], L.k); sh(V(0, 0, -8), 25); }, [[.05, 'cloth', .5], [.2, 'aplauso_solo', .4]]);
// 63 «und gab ihm den Taler.» el Taler pasa de la mano enguantada de Graf a la de Papa
shot(wt('gab') - .02, 'Z', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.8, 0, -8.6, -PI / 2 + .3); act(papa, L, { aRx: 1.3, aRz: -.25, aRe: .4 }, 'worried'); act(graf, L, { aRx: 1.3, aRz: -.25, aRe: .4 }, 'smug');
  inHand(TALER, L.lt < .35 ? graf : papa, 'R', [0, -1.25, .3], [PI / 2, 0, 0], .55); POST.push(() => { const p = wpos(TALER); glowAt(p, 70); sparkle(p, L.T, 8, 90); cam([p.x, p.y + 1.4, p.z + 8], [p.x, p.y + .4, p.z], 44 - L.k * 3); }); sh(V(0, 0, -8), 20); }, [[.3, 'coin_flip', .6]]);
// 64 «Golden, warm» la moneda brilla sobre la palma de Papa; vaho del frío
shot(wt('Golden', 1, 74) - .02, 'I', null, L => { gasse(L); put(papa, 0, 0, -9.4, 0); act(papa, L, { aRx: 1.5, aRz: -.2, aRe: .7, headX: .4 }, 'shock', { mouth: 'o' }); inHand(TALER, papa, 'R', [0, -1.25, .5], [PI / 2, 0, L.T * .4], .6); breath(papa, L.T);
  POST.push(() => { const p = wpos(TALER); glowAt(p, 120); rays(p, L.T, .6); sparkle(p, L.T, 10, 110); cam([p.x + 1.2, p.y + 3.4, p.z + 3.6], [p.x, p.y, p.z], 40 - L.k * 3); }); badge('gold', 'WARM', W / 2, H * .2, (L.T - wt('warm', 1, 74)) / .3, 1, .8); sh(V(0, 0, -9), 15); }, [[.1, 'magic_hit', .5], [.5, 'sparkle', .4]]);
// 65 «und so groß wie ein Bierdeckel.» la moneda al lado de un posavasos de cerveza: igual de grandes
shot(wt('und', 1, 74.85) - .02, 'W', null, L => { gasse(L); show(TALER, -.8, 5, 6, 0, .95); show(DECKEL, 1.6, 5, 6, 0, 1); TALER.rotation.y = Math.sin(L.T * 1.4) * .3; glowAt(wpos(TALER), 60); badge('tag', 'BIERDECKEL', W / 2, H * .2, (L.T - wt('Bierdeckel')) / .3);
  cm([.4, 5.4, 12.5, .4, 5, 6, 38], [.4, 5.3, 11.5, .4, 5, 6, 38], L.k); sh(V(0, 0, 6), 15); }, [[.6, 'pop', .5]]);
// 66 «„Tragen Sie ihn immer bei sich“, sagte er.» Graf le da golpecitos en el pecho a Papa, con sonrisa de político
shot(wt('Tragen') - .02, 'S', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(papa, L, { aRx: .8, aRe: 1.4 }, 'worried'); act(graf, L, { aRx: 1.4 + Math.max(0, Math.sin(L.T * 9)) * .15, aRe: .5, headZ: .1 }, 'smug'); talk(graf, L.T, L.t0, L.t1, 'smug');
  POST.push(() => { const h = hp(graf); cam([h.x - 2.4, h.y + .2, h.z + 8.5], [lerp(h.x, -1.6, .4), h.y - 1.4, h.z], 44); }); sh(V(0, 0, -8), 20); }, [[0, 'knock', .2]]);
// 67 «„Wer ihn bei Sonnenaufgang hält, bekommt das Glück.“» contrapicado de Graf con el bombo detrás
shot(wt('Wer', 1, 77.8) - .02, 'Z', null, L => { gasse(L); put(graf, 1.6, 0, -8.6, -PI / 2 + .6); act(graf, L, { aRx: .9 + Math.sin(L.T * 3) * .2, aRz: .3, aRe: .8 }, 'smug'); talk(graf, L.T, L.t0, L.t1, 'smug'); show(TROMMEL, -11, 0, -12, PI, .85);
  onFace(graf, 6.4, -2.2, -1.2, 44, L.k, 5.4); sh(V(0, 0, -8), 20); }, []);
// 68 «Papa sah auf den Taler.» Papa baja la mirada hacia la moneda; su cara iluminada por el oro
shot(wt('Papa', 1, 79.7) - .02, 'C', null, L => { gasse(L); put(papa, 0, 0, -9.4, .2); act(papa, L, { aRx: 1.4, aRz: -.2, aRe: .9, headX: .45 }, 'worried'); inHand(TALER, papa, 'R', [0, -1.25, .5], [PI / 2, 0, 0], .55); breath(papa, L.T);
  POST.push(() => glowAt(wpos(TALER), 80)); onFace(papa, 5, -.8, .6, 40, L.k, 4.3); sh(V(0, 0, -9), 15); }, [[.1, 'heartbeat', .5]]);
// 69 «„Warum sagen dann alle,» Papa levanta la vista hacia Graf (por encima del hombro de Graf)
shot(wt('Warum') - .02, 'S', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(papa, L, { aRx: 1.0, aRe: 1.0, aLx: .5, aLz: .3, aLe: 1 }, 'worried'); talk(papa, L.T, L.t0, L.t1, 'worried'); act(graf, L, {}, 'smug');
  POST.push(() => { const h = hp(papa); cam([h.x + 2.4, h.y + .2, h.z + 8], [h.x, h.y - 1, h.z], 42); }); sh(V(0, 0, -8), 20); }, []);
// 70 «dass ihn bekommt, wer uns fängt?“» primer plano de Papa; Emma se agarra a su pierna
shot(wt('dass', 1, 82) - .02, 'Z', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(emma, -2.6, 0, -7.4, PI / 2); act(papa, L, { aRx: 1.0, aRe: 1.0, aLx: .6, aLz: .3, aLe: 1 }, 'fear'); talk(papa, L.T, L.t0, L.t1, 'fear'); act(emma, L, { aLx: 1.3, aRx: 1.3, aLz: -.3, aRz: -.3, aLe: 1, aRe: 1 }, 'fear');
  onBody(papa, 11, .5, .1, 42, L.k, 9.5, .4); sh(V(-2, 0, -8), 20); }, [[.1, 'tension_str', .4]]);
// 71 «Der Bürgermeister lächelte.» Graf sonríe despacio; zoom lento
shot(wt('Der', 1, 83.6) - .02, 'B', 'slow', L => { gasse(L); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(graf, L, { headZ: .08 }, 'smug', { mouth: L.lt > .3 ? 'grin' : 'flat' }); onFace(graf, 5.4, 0, -.6, 40, L.k, 4.2); sh(V(1.6, 0, -8.6), 15); }, []);
// 72 «„Weil ihn keiner freiwillig hergibt,» Graf habla con calma; detrás, Krause enrolla su red
shot(wt('Weil') - .02, 'W', null, L => { gasse(L); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(graf, L, { aRx: .8, aRz: .2, aRe: 1.2 }, 'smug'); talk(graf, L.T, L.t0, L.t1, 'smug');
  put(krause, 7, 0, -3.5, -PI / 2 - .6); act(krause, L, { aLx: 1.3, aRx: 1.3, aLz: -.2, aRz: -.2, aLe: 1, aRe: 1 }, 'sus', { mouth: 'grin' }); NET.visible = true; NET.position.set(6.2, 4.2, -2.6); NET.rotation.set(0, -PI / 2, 0); NET.scale.setScalar(.35);
  onFace(graf, 7, -.4, 2.2, 46, L.k, 6.2); sh(V(4, 0, -6), 25); }, []);
// 73 «solange er noch rennen kann.“» Graf hace con dos dedos un gesto de correr
shot(wt('solange') - .02, 'C', null, L => { gasse(L); put(graf, 1.6, 0, -8.6, -PI / 2 + .3); act(graf, L, { aRx: 1.4 + Math.sin(L.T * 14) * .12, aRz: -.2, aRe: .9 }, 'smug', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'grin' }); badge('red', 'RENNEN', W / 2, H * .2, (L.T - wt('rennen')) / .3, 1, .8);
  onBody(graf, 11, .2, .1, 42, L.k, 9.5); sh(V(1.6, 0, -8.6), 20); }, [[.3, 'evil_laugh', .3]]);
// 74 «Alle im Garten lachten.» la multitud se ríe a carcajadas
shot(wt('Alle', 1, 87) - .02, 'F', null, L => { gasse(L); hofCrowd(L, 'laugh', 18, 97); cm([0, 7.4, -15, 0, 4.4, 3, 54], [1, 7.2, -14.4, 0, 4.4, 3, 54], L.k); sh(V(0, 0, -2), 40); }, [[0, 'laugh_m', .7], [.1, 'laugh_deep', .5], [.3, 'laugh_old', .5]]);
// 75 «Papa wollte ihm den Taler zurückgeben,» Papa le tiende la moneda de vuelta
shot(wt('Papa', 1, 88.2) - .02, 'S', null, L => { gasse(L); put(papa, -1.6, 0, -9.0, PI / 2 - .3); put(graf, 1.8, 0, -8.6, -PI / 2 + .3); act(papa, L, [[0, { aRx: .9, aRe: 1 }], [.3, { aRx: 1.55, aRe: .1, lean: .1 }]], 'worried'); act(graf, L, {}, 'smug');
  inHand(TALER, papa, 'R', [0, -1.25, .4], [0, PI / 2, 0], .55); POST.push(() => glowAt(wpos(TALER), 60)); cm([0, 6.2, -1, 0, 5, -8.8, 46], [.6, 6, -1.8, 0, 5, -8.8, 46], L.k); sh(V(0, 0, -8), 20); }, [[.3, 'cloth', .4]]);
// 76 «aber der Bürgermeister steckte beide Hände in die Taschen.» Graf mete las manos en los bolsillos del abrigo
shot(wt('aber', 1, 89.8) - .02, 'Z', null, L => { gasse(L); put(graf, 1.8, 0, -8.6, -PI / 2 + .5); act(graf, L, [[0, { aLx: .6, aRx: .6 }], [.4, { aLx: -.15, aRx: -.15, aLz: .22, aRz: .22, aLe: .7, aRe: .7, lean: -.06 }]], 'smug', { mouth: 'grin' });
  POST.push(() => { const p = graf.root.position; cam([p.x - 6.5, 4.2, p.z + 6], [p.x, 3.8, p.z], 42); }); sh(V(1.8, 0, -8.6), 20); }, [[.4, 'cloth', .5]]);
// 77 «„Kein Umtausch, Frank.“» primer plano de Graf, frío; se da la vuelta
shot(wt('Kein', 1, 91.5) - .02, 'C', 'punch', L => { gasse(L); put(graf, 1.8, 0, -8.6, -PI / 2 + .3); act(graf, L, { aLx: -.15, aRx: -.15, aLz: .22, aRz: .22, aLe: .7, aRe: .7 }, 'smug'); talk(graf, L.T, L.t0, L.t1, 'smug'); badge('red', 'KEIN UMTAUSCH', W / 2, H * .2, (L.lt - .1) / .3, 1, .8);
  onFace(graf, 4.6, -.3, -.4, 40, L.k, 4.1); sh(V(1.8, 0, -8.6), 15); }, []);
