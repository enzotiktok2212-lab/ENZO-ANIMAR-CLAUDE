// ===== D: todos se paran, la Walze se queda quieta, se desenrolla y el final (135,2 – 171,6 s) =====
const FRONT = (L, n = 40, o = {}) => { const all = [paul, lotta, oma, ...RUN, ...KIDS].slice(0, n); all.forEach((c, i) => { const col = i % 13, row = Math.floor(i / 13); put(c, -30 + col * 5 + (row % 2) * 2.5, 0, (o.z ?? 40) + row * 6, (o.ry ?? PI) + (col - 6) * .02); actuar(c, 0, [[0, o.pose ?? { aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'determined' }); }); };
// 117 «Eines Morgens zählte ich:» amanecer: el pueblo entero reunido mirando a la Walze, Paul delante
shot(135.21, 'S', null, L => { valle(L, { m: 'dawn', zW: -60, v: 2, n: 14 }); SUNDISK.position.set(0, 330, -1300); FRONT(L, 52, { z: 44 }); put(paul, 0, 0, 36, PI);
  ver(L, V(0, 4, 44), [70, .25, .3, 48], [64, .2, .3, 48]); sh(V(0, 0, 44), 60); }, [[.1, 'birds_morning', .6], [.4, 'crowd_murmur', .4]]);
// 118 «„Drei.» 3 (Paul de frente, el pueblo detrás)
shot(136.11, 'C', 'punch', L => { valle(L, { m: 'dawn', zW: -60, v: 2, n: 10 }); FRONT(L, 30, { z: 18, ry: 0 }); put(paul, 0, 0, 38, 0); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 136.1, 136.6, 'angry');
  onBody(paul, 15, .2, .06, 44, L.k, 13); sh(V(0, 0, 40), 30); badge('big', '3', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .8]]);
// 119 «Zwei.» 2 (desde el lado: la fila entera conteniendo el aire)
shot(136.59, 'F', 'punch', L => { valle(L, { m: 'dawn', zW: -60, v: 2, n: 10 }); FRONT(L, 40, { z: 44, ry: PI, expr: 'worried' }); put(paul, 0, 0, 38, PI); ver(L, V(0, 3, 44), [50, 1.25, .1, 46], [46, 1.2, .1, 46]); sh(V(0, 0, 44), 50); badge('big', '2', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .8]]);
// 120 «Eins.“» 1 (Paul y Lotta y la Oma, cuerpos enteros)
shot(137.06, 'Z', 'punch', L => { valle(L, { m: 'dawn', zW: -60, v: 2, n: 10 }); [oma, paul, lotta].forEach((c, i) => { put(c, -4 + i * 4, 0, 40, .05); actuar(c, 0, [[0, { aLx: .4, aRx: .4, aLz: -.3, aRz: -.3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); });
  ver(L, V(0, 2.6, 40), [24, .1, .08, 44], [21, .05, .08, 44]); sh(V(0, 0, 40), 30); badge('big', '1', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .9]]);
// 121 «Und das ganze Dorf blieb stehen.» aéreo: todos plantados a la vez, el polvo se asienta
shot(137.53, 'I', null, L => { valle(L, { m: 'dawn', zW: -60, v: 1, n: 10, ss: .6 }); FRONT(L, 55, { z: 44 }); dust(V(0, 0, 50), L.t0, L.T, 14, 2); ver(L, V(0, 0, 50), [120, .3, .65, 48], [110, .25, .65, 48]); sh(V(0, 0, 50), 70); badge('gold', 'ALLE STEHEN', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.05, 'step_stop', 1], [.3, 'crowd_gasp', .5]]);
// 122 «Die Walze drehte sich noch eine halbe Runde …» zoom lento: la Walze se acerca muy despacio a la primera fila
shot(139.0, 'W', 'slow', L => { const zW = valle(L, { m: 'dawn', zW: -40, v: lerp(3, .2, L.k), n: 10, ss: .5 }); FRONT(L, 40, { z: 44, ry: PI, expr: 'scared' });
  ver(L, V(0, 12, 20), [110, .9, .12, 56], [70, .8, .12, 54], easeIn); sh(V(0, 0, 30), 60); }, [[.1, 'stone_grind', .8], [.6, 'heartbeat', .6]]);
// 123 «und dann stand sie still.» golpe y silencio: la Walze quieta justo delante de la punta de las zapatillas de Paul
shot(140.4, 'C', 'punch', L => { const zW = -10; valle(L, { m: 'dawn', zW, v: 0, staub: false }); const zs = wSurf(zW, 6); put(paul, 0, 0, zs + 2.5, PI); actuar(paul, 0, [[0, { aLx: .1, aRx: .1, lean: -.05 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' });
  ver(L, V(0, 5, zs), [17, .9, .06, 54], [15, .85, .06, 54]); sh(V(0, 0, zs), 30); badge('green', 'STILL', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[0, 'impact_deep', .7]]);
// 124 «Zum ersten Mal in der Geschichte hörte man nichts.» plano general en calma, sin polvo, la luz dorada
shot(141.68, 'S', null, L => { valle(L, { m: 'dawn', zW: -10, v: 0, staub: false }); FRONT(L, 55, { z: 44, expr: 'shock' }); ver(L, V(0, 14, 40), [150, .3, .14, 52], [140, .28, .14, 52]); sh(V(0, 0, 30), 120); }, [[.1, 'silence_air', .5]]);
// 125 «Keine Schritte.» los pies de la fila, quietos
shot(143.52, 'F', null, L => { valle(L, { m: 'dawn', zW: -10, v: 0, staub: false }); FRONT(L, 20, { z: 44 }); ver(L, V(0, 2, 44), [24, PI + .5, .05, 44], [22, PI + .45, .05, 44]); sh(V(0, 0, 44), 30); badge('tag', 'KEINE SCHRITTE', W / 2, H * .15, clamp((L.lt - .1) / .3)); }, [[.2, 'silence_air', .4]]);
// 126 «Keinen Stein.» la Walze entera quieta, ni una piedra cae
shot(144.18, 'Z', null, L => { valle(L, { m: 'dawn', zW: -10, v: 0, staub: false }); ver(L, V(0, 150, -10), [600, .9, .08, 50], [580, .88, .08, 50]); sh(V(0, 0, 0), 200); badge('tag', 'KEIN STEIN', W / 2, H * .15, clamp((L.lt - .1) / .3)); }, [[.2, 'silence_air', .4]]);
// 127 «Nur Vögel.» una bandada cruza; la Oma sonríe mirando arriba
shot(144.92, 'W', null, L => { valle(L, { m: 'dawn', zW: -10, v: 0, staub: false }); BIRDSON = 1; put(oma, 0, 0, 40, .1); actuar(oma, 0, [[0, { headX: -.4, aLx: .3, aRx: .3 }]], { T: L.T }); cara(oma, L.T, { expr: 'warm' });
  onBody(oma, 16, .2, .02, 46, L.k, 14); sh(V(0, 0, 40), 30); }, [[.05, 'birds', .9]]);
// 128 «Dann machten wir einen Schritt zurück,» todos dan un paso atrás, hacia la Walze
shot(145.55, 'S', null, L => { valle(L, { m: 'dawn', zW: -40, v: 0, staub: false }); const t = easeInOut(clamp(L.lt / .6)); const all = [paul, lotta, oma, ...RUN.slice(0, 15)]; all.forEach((c, i) => { put(c, -26 + i * 3, 0, 44 - t * 3, PI * .97); actuar(c, 0, [[0, { lLx: Math.sin(t * PI) * .6, lLk: Math.sin(t * PI) * .5, aLx: .3, aRx: .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); });
  ver(L, V(0, 3, 42), [30, PI + .6, .1, 46], [28, PI + .55, .1, 46]); sh(V(0, 0, 42), 40); }, [[.2, 'step_stop', .8]]);
// 129 «alle zusammen.» aéreo: la fila entera retrocede a la vez
shot(146.77, 'Z', null, L => { valle(L, { m: 'dawn', zW: -40, v: 0, staub: false }); FRONT(L, 55, { z: 44 - easeInOut(clamp(L.lt / .5)) * 3 }); ver(L, V(0, 0, 48), [100, .1, .6, 48], [96, .1, .6, 48]); sh(V(0, 0, 48), 60); badge('gold', 'ALLE ZUSAMMEN', W / 2, H * .15, clamp((L.lt - .1) / .3)); }, [[.1, 'crowd_step', .8]]);
// 130 «Und die Walze rollte sich ein Stück ab.» la Walze rueda hacia atrás: detrás aparece hierba en vez de roca
shot(147.5, 'I', null, L => { STR.g.visible = true; STR.H.forEach(h => h.scale.y = .02); STR.BAUM.scale.setScalar(.02); STR.BANK.forEach(b => b.scale.y = .02); const zW = valle(L, { m: 'dawn', zW: -40, v: -10, n: 10, ss: .5 });
  ver(L, V(0, 90, zW), [520, 1.25, .05, 50], [500, 1.22, .05, 50]); sh(V(0, 0, zW), 200); }, [[.1, 'stone_grind', .8], [.5, 'earth_rumble', .6]]);
// 131 «Ein Haus kam zum Vorschein.» la casa sale del suelo y se levanta entera
shot(148.87, 'C', null, L => { STR.g.visible = true; STR.H.forEach((h, i) => h.scale.y = i === 0 ? spring(clamp(L.lt / .5)) : .02); STR.BAUM.scale.setScalar(.02); STR.BANK.forEach(b => b.scale.y = .02); valle(L, { m: 'dawn', zW: -340, v: 0, staub: false });
  ver(L, V(-26, 6, -20), [40, 1.0, .1, 48], [36, .95, .1, 48]); sh(V(-26, 0, -20), 40); }, [[.1, 'house_pop', .9], [.4, 'ding_reveal', .6]]);
// 132 «Meine Oma fing an zu weinen,» la Oma delante de la casa, lágrimas
shot(150.0, 'W', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); put(oma, -14, 0, -16, -PI / 2 + .3); actuar(oma, 0, [[0, { aLx: 1.7, aRx: 1.7, aLe: 1.6, aRe: 1.6, headX: .1 }]], { T: L.T }); cara(oma, L.T, { expr: 'cry' }); tears(oma, L.T);
  ver(L, V(-14, 3, -16), [18, PI / 2 + .5, .08, 44], [16, PI / 2 + .45, .08, 44]); sh(V(-14, 0, -16), 30); }, [[.1, 'sob_old', .7], [.4, 'music_swell', .5]]);
// 133 «denn über der Tür stand ihr Name.» la puerta con el letrero GRETA (fachada entera)
shot(151.24, 'Z', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); ver(L, V(-21, 5, -16.5), [22, 1.5, .02, 44], [19, 1.5, .02, 44]); sh(V(-26, 0, -20), 30); badge('gold', 'GRETA', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.2, 'ding_soft', .7]]);
// 134 «Es war das Haus,» la Oma toca la puerta de su casa natal, Paul y Lotta detrás
shot(152.37, 'S', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); put(oma, -18, 0, -15.5, -PI / 2); actuar(oma, 0, [[0, { aRx: 1.7, aRe: .2, aLx: .3, lean: .1 }]], { T: L.T }); cara(oma, L.T, { expr: 'cry' }); tears(oma, L.T); put(paul, -12, 0, -12, -PI / 2 - .4); put(lotta, -11, 0, -18, -PI / 2 + .3); cara(paul, L.T, { expr: 'warm' }); cara(lotta, L.T, { expr: 'warm' });
  ver(L, V(-17, 3, -15), [26, .9, .08, 46], [24, .85, .08, 46]); sh(V(-17, 0, -15), 30); }, [[.2, 'door_creak', .5]]);
// 135 «in dem sie geboren wurde.» en sepia: la Oma abraza a Paul delante de la casa
shot(153.12, 'I', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); grade.uniforms.sepia.value = .45; put(oma, -15, 0, -14, -PI / 2 + .6); put(paul, -13.4, 0, -12.6, -PI / 2 - 2.4); actuar(oma, 0, [[0, GEST.hug_self]], { T: L.T }); actuar(paul, 0, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.5, aRz: -.5 }]], { T: L.T }); cara(oma, L.T, { expr: 'warm', eyes: 'closed', noBlink: true }); cara(paul, L.T, { expr: 'warm' });
  ver(L, V(-14, 3, -13), [20, .2, .08, 46], [18, .15, .08, 46]); sh(V(-14, 0, -13), 30); }, [[.1, 'music_box', .5], [.4, 'hug', .6]]);
// 136 «Noch ein Schritt:» otro paso atrás todos juntos (pies)
shot(154.27, 'C', null, L => { STR.g.visible = true; valle(L, { m: 'dawn', zW: -340, v: 0, staub: false }); const t = easeInOut(clamp(L.lt / .5)); [paul, lotta, oma, ...RUN.slice(0, 6)].forEach((c, i) => { put(c, -12 + i * 3, 0, 20 - t * 3, PI); actuar(c, 0, [[0, { lLx: Math.sin(t * PI) * .6, lLk: Math.sin(t * PI) * .5 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); });
  ver(L, V(0, 2.4, 19), [22, .6, .06, 44], [21, .55, .06, 44]); sh(V(0, 0, 19), 30); }, [[.1, 'step_stop', .8]]);
// 137 «eine ganze Straße,» la calle entera aparece de golpe, con sus casas
shot(155.04, 'W', null, L => { STR.g.visible = true; STR.H.forEach((h, i) => h.scale.y = i < 2 ? 1 : spring(clamp((L.lt - i * .02) / .4))); valle(L, { m: 'day', zW: -340, v: 0, staub: false }); ver(L, V(0, 8, -120), [190, 0, .25, 50], [170, 0, .22, 50]); sh(V(0, 0, -120), 140); badge('gold', 'EINE GANZE STRASSE', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.05, 'house_pop', .8], [.3, 'crowd_cheer', .6]]);
// 138 «mit Gärten und Bänken,» jardines con flores y un banco entero en primer término
shot(155.76, 'S', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); ver(L, V(-15, 2, -30), [20, .8, .12, 46], [18, .75, .12, 46]); sh(V(-15, 0, -30), 30); }, [[.1, 'birds', .6]]);
// 139 «und ein Baum,» el pie del árbol gigante con la gente al lado (diminuta)
shot(156.86, 'Z', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); [paul, lotta, oma].forEach((c, i) => { put(c, -6 + i * 4, 0, -218, PI); cara(c, L.T + i, { expr: 'shock' }); actuar(c, 0, [[0, { headX: -.5 }]], { T: L.T }); });
  ver(L, V(0, 20, -232), [80, .2, .05, 52], [74, .2, .05, 52]); sh(V(0, 0, -230), 60); }, [[.1, 'leaves', .7]]);
// 140 «so riesig,» grúa hasta la copa enorme
shot(157.54, 'F', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); cm([6, 4, -188, 0, 60, -250, 76], [6, 4, -188, 0, 150, -250, 76], L.k); sh(V(0, 0, -250), 80); badge('big', 'RIESIG', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'whoosh_up', .6]]);
// 141 «dass niemand wusste, wie er heißt.» la gente bajo el árbol rascándose la cabeza: ?
shot(158.02, 'W', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); [paul, lotta, oma, ...RUN.slice(0, 4)].forEach((c, i) => { put(c, -12 + i * 4, 0, -214 + (i % 2) * 2, PI + (i - 3) * .1); actuar(c, 0, [[0, i % 2 ? GEST.think : GEST.shrug]], { T: L.T }); cara(c, L.T + i, { expr: 'confused' }); });
  ver(L, V(0, 4, -218), [36, .1, .1, 46], [33, .05, .1, 46]); sh(V(0, 0, -218), 40); badge('q', '?', W / 2, H * .15, clamp((L.lt - .1) / .3)); }, [[.1, 'hmm', .6], [.4, 'confused', .5]]);
// 142 «In dieser Nacht schlief ich in einem Bett ohne Räder.» noche: Paul dormido y feliz en su cama de madera, sin ruedas
shot(159.43, 'I', null, L => { use('ZIM'); inside(.7, 30); lie(paul, ZIMX - 4, 3.0, -3, 0, L, { aLx: .1, aRx: .1 }); sleepF(paul, L.T);
  cm([ZIMX + 6, 9, 10, ZIMX - 4, 2.5, -6, 46], [ZIMX + 5, 8.5, 8.5, ZIMX - 4, 2.5, -6, 46], L.k); badge('tag', 'OHNE RÄDER', W / 2, H * .15, clamp((L.lt - .3) / .3)); }, [[.1, 'snore_kid', .6], [.4, 'night_crickets', .5]]);
// 143 «Und am nächsten Morgen wachte ich am selben Ort auf.» mañana: Paul se despierta, se estira y mira por la ventana: el mismo árbol
shot(161.65, 'S', null, L => { use('ZIM'); inside(1.1, 40, 'garden'); sit(paul, ZIMX - 4, 2.6, -4, 0, L, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }); grin(paul, L.T);
  cm([ZIMX + 4, 7, 10, ZIMX - 3, 4, -5, 46], [ZIMX + 3.5, 7, 9, ZIMX - 3, 4, -5, 46], L.k); badge('tag', 'AM SELBEN ORT', W / 2, H * .15, clamp((L.lt - .3) / .3)); }, [[.1, 'birds_morning', .7], [.4, 'yawn', .5]]);
// 144 «Meine Oma hat vor ihrem alten Haus einen Apfelbaum gepflanzt.» la Oma planta el manzano con la pala, Paul riega
shot(163.77, 'W', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); show(APFEL, -14, 0, -10, 0, .45); put(oma, -11, 0, -10, -PI / 2 + .2); actuar(oma, 0, [[0, { aRx: 1.2 + Math.sin(L.T * 4) * .2, aLx: 1.1, lean: .25 }]], { T: L.T }); grin(oma, L.T); inHand(SPATEN, oma, 'R', [0, -1, .2], .7);
  put(paul, -14, 0, -5.5, PI); actuar(paul, 0, [[0, { aRx: 1.3, aRe: .4, lean: .1 }]], { T: L.T }); grin(paul, L.T); inHand(KANNE, paul, 'R', [0, -.4, .3], .8);
  ver(L, V(-13.5, 4.5, -9), [22, -1.3, .1, 44], [20, -1.25, .1, 44]); sh(V(-14, 0, -9), 30); badge('red', 'APFELBAUM', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'dig', .8], [.5, 'pour', .6]]);
// 145 «Sie sagt, diesmal sehen wir ihn wachsen.» lapso: el manzano crece y se llena de manzanas; la Oma sonríe
shot(166.47, 'Z', null, L => { STR.g.visible = true; valle(L, { m: 'day', zW: -340, v: 0, staub: false }); show(APFEL, -14, 0, -10, 0, lerp(.45, 1.6, easeInOut(L.k))); put(oma, -9.5, 0, -10, -PI / 2 + .4); actuar(oma, 0, [[0, { aLx: .3, aRx: .3, headX: -.2 }]], { T: L.T }); talk(oma, L.T, 166.4, 168.1, 'warm');
  ver(L, V(-12, 6, -10), [26, 1.0, .1, 46], [28, .95, .12, 46]); sh(V(-12, 0, -10), 30); badge('green', 'DIESMAL', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'magic_rise', .6], [.6, 'birds', .5]]);
// 146 «Die Walze liegt immer noch da hinten.» plano general al atardecer: la calle, el árbol y la Walze quieta al fondo
shot(168.22, 'S', null, L => { STR.g.visible = true; const zW = valle(L, { m: 'dusk', zW: -340, v: 0, staub: false }); SUNDISK.position.set(-700, 240, -1600); ver(L, V(0, 60, -200), [330, .25, .12, 50], [320, .22, .12, 50]); sh(V(0, 0, -200), 160); }, [[.1, 'evening_pad', .6], [.5, 'birds_evening', .5]]);
// 147 «Ganz still.» la Walze quieta contra el cielo del atardecer
shot(169.68, 'F', null, L => { STR.g.visible = true; valle(L, { m: 'dusk', zW: -340, v: 0, staub: false }); SUNDISK.position.set(-700, 240, -1600); ver(L, V(0, 150, -340), [520, 1.0, .1, 50], [500, .98, .1, 50]); sh(V(0, 0, -340), 200); }, [[.1, 'wind_soft', .5]]);
// 148 «Falls jemand vergisst, warum.» zoom lento final: Paul, Lotta y la Oma bajo el manzano miran a la Walze al fondo
shot(170.24, 'Z', 'slow', L => { STR.g.visible = true; valle(L, { m: 'dusk', zW: -340, v: 0, staub: false }); SUNDISK.position.set(-700, 240, -1600); show(APFEL, -14, 0, -10, 0, 1.6); [paul, lotta, oma].forEach((c, i) => { put(c, -6 + i * 3, 0, 6, PI); cara(c, L.T + i, { expr: 'warm' }); });
  cm([2, 6, 40, 0, 40, -340, 54], [1, 5, 30, 0, 60, -340, 50], L.k, easeIn); sh(V(0, 0, 0), 60); }, [[.1, 'music_swell', .6]]);
