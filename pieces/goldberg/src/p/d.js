// ---------- d: la cumbre y la dorada (57,6 – 89,6 s) ----------
// en la cumbre: la dorada en (GIX, 0, 0) mirando a +z girada; yo a su derecha
const GRY = .5, MEG = [GIX + 5.2, 4.4], MERY = -2.3;
function meTop(L, keys, face = {}, o = {}) { put(ich, o.x ?? MEG[0], 0, o.z ?? MEG[1], o.ry ?? MERY); actuar(ich, L.lt, keys, { T: L.T }); cara(ich, L.T, face); }
// 49 «Ganz oben auf dem Gipfel»: el Berg entero; arriba del todo algo destella
shot(wt('Ganz'), 'Z', null, L => { stadt(L, { glint: 1 + L.k * 1.5 }); cm([0, 120, -40, 0, 250, BZ, 50], [0, 150, -70, 0, 285, BZ, 46], L.k); sh(V(0, 0, BZ), 300); }, [[0, 'crane_up', .4], [.4, 'shimmer', .4]]);
// 50 «hat etwas geglitzert,»: en la cima, entre las patatas, un destello cegador
shot(wt('hat', 1, 58.9), 'F', null, L => { gipf(L, { dusk: true }); gold(L, GIX, 0, 0, GRY, 1.6, { rays: 1.4 + Math.sin(L.T * 12) * .3 }); grade.uniforms.flash.value = Math.max(0, .5 - L.lt * 1.2);
  cm([GIX + 4, 14, 46, GIX, 4, 0, 40], [GIX + 3, 12, 38, GIX, 4, 0, 40], L.k); sh(V(GIX, 0, 0), 40); }, [[0, 'sparkle', .6], [.2, 'shimmer', .4]]);
// 51 «heller als die Sonne.»: la dorada delante del sol: brilla más que él
shot(wt('heller'), 'R', null, L => { gipf(L); gold(L, GIX, 0, 0, 0, 1.6, { rays: 2, face: { eyes: 'half', mouth: 'smile' } }); grade.uniforms.lift.value = .03;
  cm([GIX, 2.5, 22, GIX, 7, 0, 44], [GIX, 2.2, 19, GIX, 7.5, 0, 44], L.k); sh(V(GIX, 0, 0), 30); }, [[0, 'choir', .4]]);
// 52 «Die goldene Papa Frita.»: zoom lento: la dorada en todo su esplendor
shot(wt('Die', 1, 60.8), 'S', 'slow', L => { gipf(L); gold(L, GIX, 0, 0, .1, 1.6, { rays: 1.2, face: { eyes: 'open', mouth: 'smile' } });
  orbit(V(GIX, 5.5, 0), lerp(24, 15, easeIn(L.k)), .1, .1, 44); sh(V(GIX, 0, 0), 30); }, [[0, 'angel_choir', .35]]);
// 53 «Ich bin sofort losgesprintet,»: corro sendero arriba con el saco a cuestas
shot(wt('Ich', 1, 62), 'W', null, L => { hang(L); const z = lerp(14, -4, L.k); meHang(L, 0, z, PI, [[0, runP(L.T, 0)]], { expr: 'determined', mouth: 'o' }, { sack: 1 }); ich.root.position.y = Math.abs(Math.sin(L.T * 13)) * .35; ich.root.rotation.y = -.35;
  dust(V(LAX, 0, z + 1), Math.floor(L.T * 3) / 3, L.T, 6, .5);
  cm([LAX + 11, 6, z + 10, LAX, 4, z, 44], [LAX + 10, 6, z + 8, LAX, 4, z, 44], L.k); sh(V(LAX, 0, z), 30); }, [[0, 'run_steps', .5], [.4, 'breath_run', .35]]);
// 54 «denn in ein paar Sekunden»: de frente, corriendo con todas mis fuerzas
shot(wt('denn', 1, 63.6), 'C', null, L => { hang(L); const z = lerp(-2, -10, L.k); meHang(L, 0, z, PI, [[0, runP(L.T, 0)]], { expr: 'determined', mouth: 'grimace' }); ich.root.position.y = Math.abs(Math.sin(L.T * 13)) * .35; 
  cm([LAX + 1, 5.5, -21, LAX, 4, -6, 44], [LAX + .5, 5.5, -19, LAX, 4, -8, 44], L.k); sh(V(LAX, 0, -6), 30); }, [[0, 'run_steps', .5], [.5, 'tick_fast', .3]]);
// 55 «wäre ich der reichste Mensch der Welt.»: me imagino rico: corona de billetes, lluvia de dinero
shot(wt('wäre'), 'I', null, L => { gipf(L); meTop(L, [[0, 'cheer']], { expr: 'joy', mouth: 'open_smile' }, { x: GIX, z: 10, ry: 0 }); const j = Math.abs(Math.sin(L.lt * 7)); ich.root.position.y = j * .8; moneyRain(V(GIX, 0, 6), L.T, 140, 22, 8, 24);
  badge('gold', 'REICHSTER MENSCH', W * .5, H * .15, clamp(L.lt / .2), 1, .9); badge('gold', 'DER WELT', W * .5, H * .21, clamp((L.lt - .08) / .2), 1, .9);
  onBody(ich, 19, 0, .12, 44, L.k, 16); sh(V(GIX, 0, 10), 30); }, [[0, 'cash_reg', .5], [.1, 'money_rain', .45], [.2, 'fanfare', .35]]);
// 56 «Doch oben saß sie einfach nur da.»: llego arriba; la dorada está sentada, quieta
shot(wt('Doch', 1, 66), 'W', null, L => { gipf(L); gold(L, GIX, 0, 0, GRY, 1.6, { rays: .5, mode: 'idle', face: { eyes: 'half', mouth: 'flat' } }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'half', mouth: 'flat' } });
  meTop(L, [[0, 'shrug']], { expr: 'confused', mouth: 'flat' });
  orbit(V(GIX + 2.6, 4.2, 2.2), lerp(25, 22, L.k), .25, .14, 44); sh(V(GIX, 0, 2), 30); }, [[0, 'wind', .4], [.4, 'cricket', .3]]);
// 57 «Kein Blinzeln,»: sus ojos de cerca, fijos
shot(wt('Kein', 1, 67.5), 'C', null, L => { gipf(L); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle' }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'open', mouth: 'flat' } });
  const h = V(GIX, 6.4, 0); cm([GIX + Math.sin(GRY) * 7.5, 6.6, Math.cos(GRY) * 7.5, h.x, h.y, h.z, 36], [GIX + Math.sin(GRY) * 6.5, 6.6, Math.cos(GRY) * 6.5, h.x, h.y, h.z, 36], L.k); sh(V(GIX, 0, 0), 20); }, [[0, 'silence_tick', .45]]);
// 58 «keine Bewegung,»: de lado: ni un brote se mueve
shot(wt('keine', 1, 68), 'S', null, L => { gipf(L); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle' }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'open', mouth: 'flat' } });
  orbit(V(GIX, 4.4, 0), lerp(14, 12.5, L.k), GRY + 1.0, .05, 44); sh(V(GIX, 0, 0), 20); }, [[0, 'tick', .4]]);
// 59 «nichts.»: los dos en silencio; sopla el viento
shot(wt('nichts', 1, 68.8), 'R', null, L => { gipf(L); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle' }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'open', mouth: 'flat' } }); meTop(L, [[0, 'cross']], { expr: 'tired', mouth: 'flat' });
  cm([GIX + 2, 9, 30, GIX + 2.6, 4, 2, 44], [GIX + 2, 8.5, 27, GIX + 2.6, 4, 2, 44], L.k); sh(V(GIX, 0, 2), 30); }, [[0, 'wind_soft', .45]]);
// 60 «Also habe ich meine größte Flasche Heinz-Ketchup gezückt,»: saco de la mochila mi botella de Heinz más grande
shot(wt('Also', 1, 69.5), 'Z', null, L => { gipf(L); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle', face: { eyes: 'open', mouth: 'flat' } });
  meTop(L, [[0, { aRx: .6, aRz: -.2, aRe: 1.6, lean: .05, twist: -.4 }], [.5, { aRx: 2.4, aRz: .2, aRe: .3, headX: -.2 }, { dur: .35, anti: 1 }]], { expr: 'determined', mouth: 'smile' }, { ry: .5 });
  inHand(KETCH, ich, 'R', .75, -1.4, .3); sparkleAt(V(MEG[0], 8, MEG[1]), L.T, clamp((L.lt - .6) / .2));
  onBody(ich, 17, -.3, .1, 44, L.k, 15); sh(V(GIX, 0, 2), 30); }, [[0, 'zipper', .45], [.55, 'magic_hit', .4]]);
// 61 «der beste Ketchup überhaupt,»: la botella de cerca, brillando
shot(wt('der', 1, 71.8), 'F', null, L => { gipf(L); meTop(L, [[0, { aRx: 1.7, aRz: .1, aRe: .4, headX: .1 }]], { expr: 'happy', mouth: 'open_smile' }); inHand(KETCH, ich, 'R', .75, -1.4, .4);
  sparkleAt(V(MEG[0] - 1, 7, MEG[1] + 1), L.T, 1);
  POST.push(() => { const p = wpos(KETCH); cm([p.x + 3.2, p.y + 2.4, p.z + 5.5, p.x, p.y + 1.8, p.z, 40], [p.x + 2.7, p.y + 2.3, p.z + 4.6, p.x, p.y + 1.8, p.z, 40], L.k); }); sh(V(GIX, 0, 2), 20); }, [[0, 'ding_good', .45], [.3, 'sparkle', .35]]);
// 62 «und sie ihr vor die Nase gehalten.»: le pongo la botella delante de la cara
shot(wt('und', 1, 73), 'W', null, L => { gipf(L); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle' }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'open', mouth: 'flat' } });
  meTop(L, [[0, { aRx: 1.55, aRz: -.1, aRe: .1, lean: .15 }]], { expr: 'happy', mouth: 'smile' }, { x: GIX + 4.2, z: 3.4 }); inHand(KETCH, ich, 'R', .75, -1.4, .5);
  cm([GIX + 5, 6.5, 15, GIX + 2, 5, 1.5, 44], [GIX + 4.5, 6.3, 13, GIX + 2, 5, 1.5, 44], L.k); sh(V(GIX, 0, 2), 20); }, [[0, 'whoosh_soft', .3], [.2, 'glass_knock', .35]]);
// 63 «Eine Minute.»: espero… 1 minuto
shot(wt('Eine', 1, 74.2), 'I', null, L => { gipf(L); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle' }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'open', mouth: 'flat' } });
  meTop(L, [[0, { aRx: 1.5, aRe: .1, lean: .1 }]], { expr: 'neutral', mouth: 'flat' }, { x: GIX + 4.2, z: 3.4 }); inHand(KETCH, ich, 'R', .75, -1.4, .5);
  badge('tag', '1 MINUTE', W * .5, H * .2, clamp(L.lt / .2), 1, 1.3);
  orbit(V(GIX + 2.2, 4.4, 1.7), lerp(20, 18.5, L.k), .45, .1, 44); sh(V(GIX, 0, 2), 20); }, [[0, 'clock_tick', .5]]);
// 64 «Zwei Minuten.»: 2 minutos: el brazo ya me pesa
shot(wt('Zwei', 1, 75), 'S', null, L => { gipf(L, { dusk: true }); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle' }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'open', mouth: 'flat' } });
  meTop(L, [[0, { aRx: 1.2, aRe: .2, lean: .15, headX: .2 }]], { expr: 'tired', mouth: 'flat' }, { x: GIX + 4.2, z: 3.4 }); inHand(KETCH, ich, 'R', .75, -1.4, .5); sweat(ich, L.T, 2);
  badge('tag', '2 MINUTEN', W * .5, H * .2, clamp(L.lt / .2), 1, 1.3);
  orbit(V(GIX + 2.2, 4.4, 1.7), lerp(18, 16.5, L.k), -.1, .1, 44); sh(V(GIX, 0, 2), 20); }, [[0, 'clock_tick', .5], [.5, 'yawn', .3]]);
// 65 «Sie hat mich nicht mal angeschaut.»: mira al frente, como si yo no existiera; yo, hundido
shot(wt('Sie', 1, 75.9), 'C', null, L => { gipf(L, { dusk: true }); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle' }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'half', mouth: 'flat', lx: -.4 } });
  meTop(L, [[0, 'slump']], { expr: 'sad', mouth: 'frown' }, { x: GIX + 4.6, z: 3.6 }); inHand(KETCH, ich, 'R', .75, -1.4, .3);
  cm([GIX - 3, 6, 15, GIX + 1.8, 4.6, 1.5, 44], [GIX - 2.5, 6, 13.5, GIX + 1.8, 4.6, 1.5, 44], L.k); sh(V(GIX, 0, 2), 20); }, [[0, 'sad_tone', .4]]);
// 66 «Und dann ist etwas passiert,»: zoom lento hacia la dorada: algo va a pasar
shot(wt('Und', 1, 77.2), 'Z', 'slow', L => { gipf(L, { dusk: true }); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle', rays: .3 + L.k * .6 }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'half', mouth: 'flat' } });
  orbit(V(GIX, 5.4, 0), lerp(20, 12, easeIn(L.k)), GRY, .08, 44); sh(V(GIX, 0, 0), 20); }, [[0, 'tension_low', .4]]);
// 67 «womit ich niemals gerechnet hätte.»: yo, con cara de susto
shot(wt('womit'), 'F', null, L => { gipf(L, { dusk: true }); meTop(L, [[0, 'recoil']], { expr: 'worried', mouth: 'grimace' }); inHand(KETCH, ich, 'R', .75, -1.4, .3);
  onFace(ich, 7, .3, -.8, 40, L.k, 6); sh(V(GIX, 0, 2), 20); }, [[0, 'heartbeat', .5]]);
// 68 «Ganz langsam hat sie den Kopf zu mir gedreht»: gira despacio hacia mí
shot(wt('Ganz', 1, 79.7), 'S', null, L => { gipf(L, { dusk: true }); const r = easeInOut(clamp(L.lt / (L.d * .85))); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle', head: r * 1.25 }); GOLD.pose(5, { mode: 'idle', face: { eyes: r > .9 ? 'open' : 'half', mouth: 'flat' } }); GOLD.body.rotation.y = r * 1.25;
  meTop(L, [[0, 'recoil']], { expr: 'shock', mouth: 'o' });
  orbit(V(GIX + 2.4, 4.6, 2), lerp(18, 15, L.k), .1, .12, 44); sh(V(GIX, 0, 2), 20); }, [[0, 'creak', .4], [.8, 'creepy_ting', .35]]);
// 69 «und geflüstert:»: me inclino para oírla
shot(wt('und', 1, 81.6), 'C', null, L => { gipf(L, { dusk: true }); meTop(L, [[0, 'listen']], { expr: 'worried', mouth: 'flat' }, { x: GIX + 3.8 }); gold(L, GIX, 0, 0, GRY, 1.6, { mode: 'idle' }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'open', mouth: 'o' } }); GOLD.body.rotation.y = 1.25;
  cm([GIX + 1, 7, 12, GIX + 2.4, 5.6, 2, 40], [GIX + 1.2, 6.8, 10.5, GIX + 2.4, 5.6, 2, 40], L.k); sh(V(GIX, 0, 2), 20); }, [[0, 'whisper', .4]]);
// 70 «Papa Frita…»: primerísimo plano: susurra su nombre
shot(wt('Papa', 1, 82.3), 'B', 'slow', L => { gipf(L, { dusk: true }); gold(L, GIX, 0, 0, GRY + 1.25, 1.6, { mode: 'idle' }); GOLD.pose(5, { mode: 'idle', face: { eyes: 'half', mouth: Math.sin(L.T * 14) > 0 ? 'o' : 'flat' } });
  const a = GRY + 1.25; cm([GIX + Math.sin(a) * 9, 6.2, Math.cos(a) * 9, GIX, 5.6, 0, 38], [GIX + Math.sin(a) * 7.2, 6, Math.cos(a) * 7.2, GIX, 5.6, 0, 36], L.k); sh(V(GIX, 0, 0), 20); }, [[0, 'shh', .3]]);
// 71 «Papa Fritas,» (canción): ¡se pone a bailar y a cantar!
shot(wt('Papa', 1, 83.3), 'F', 'punch', L => { gipf(L, { heap: 'dance' }); gold(L, GIX, 0, 0, .3, 1.6, { mode: 'sing', rays: 1 }); notes(V(GIX, 8, 0), L.T, 6, 1);
  orbit(V(GIX, 5, 0), lerp(17, 19, L.k), .3, .1, 46); sh(V(GIX, 0, 0), 30); }, [[0, 'magic_hit', .5], [.1, 'confetti_pop', .4]]);
// 72 «Papa Papa Fritas,»: toda la cumbre baila con ella; yo no me lo creo
shot(wt('Papa', 1, 84.5), 'R', null, L => { gipf(L, { heap: 'dance' }); gold(L, GIX, 0, 0, .3, 1.6, { mode: 'dance' }); meTop(L, [[0, 'hands_head']], { expr: 'shock', mouth: 'o' }, { x: GIX + 6, z: 6, ry: -.6 });
  kartsAt(L, [[GIX - 6, 3, .5], [GIX - 4, -5, .3], [GIX + 3, -6, -.2]], 'dance', { s: .95, sync: true }); confRain(V(GIX, 0, 2), L.T, 70, 22, 16, 18);
  cm([GIX + 4, 12, 30, GIX + 1, 4, 0, 46], [GIX + 3, 10, 26, GIX + 1, 4, 0, 46], L.k); sh(V(GIX, 0, 0), 30); }, [[0, 'crowd_cheer', .35]]);
// 73 «una, dos!»: pose final de la dorada, destello
shot(wt('una'), 'C', 'punch', L => { gipf(L, { heap: 'dance' }); gold(L, GIX, 0, 0, .1, 1.6, { mode: 'cheer', rays: 1.5 }); confetti(V(GIX, 0, 0), 0, L.lt, 70, 1.4);
  orbit(V(GIX, 5.2, 0), lerp(15, 16, L.k), .1, .15, 44); sh(V(GIX, 0, 0), 30); }, [[0, 'confetti_pop', .5], [.6, 'cymbal', .35]]);
// 74 «Moment mal …»: yo, totalmente confundido
shot(wt('Moment', 1, 86.5), 'S', null, L => { gipf(L); meTop(L, [[0, 'think']], { expr: 'confused', mouth: 'flat' }, { x: GIX + 5.2, z: 4.4, ry: -.4 });
  cm([GIX + 3.5, 8.6, 13, GIX + 5.2, 4.8, 4.4, 40], [GIX + 3.8, 8.2, 11.5, GIX + 5.2, 4.9, 4.4, 40], L.k); sh(V(GIX, 0, 4), 20); }, [[0, 'record_scratch', .45]]);
// 75 «warum sitzt da hinten noch eine goldene?»: detrás, en otra cima del montón, ¡otra dorada! la cámara se acerca
shot(wt('warum', 1, 87.5), 'Z', 'slow', L => { gipf(L); gold(L, GIX, 0, 0, .3, 1.6, { mode: 'idle', face: { eyes: 'open', mouth: 'smile' } }); meTop(L, [[0, 'point']], { expr: 'shock', mouth: 'o' }, { x: GIX + 3, z: 7, ry: 2.85 });
  putC(GOLD2, GIX + 14, -3.4, -30, -.3, 1.6); GOLD2.pose(L.T, { mode: 'wave', face: { eyes: 'half', mouth: 'smile' } }); GOLD2.halo.material.opacity = .9;
  cm([GIX - 5, 9, 20, GIX + 2, 4, -6, 46], [GIX + 7, 6.5, 4, GIX + 14, 3.5, -30, 30], L.k, easeIn); sh(V(GIX + 6, 0, -14), 40);
  if (L.T > DUR - 1) DARK = clamp((L.T - (DUR - 1)) / 1); }, [[0, 'gasp', .5], [.4, 'mystery', .4]]);
