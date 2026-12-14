// ---------- d: el quinto baile, ES lo copia, se acerca y quiere bailar con nosotros (67,6 – 90,9 s) ----------
// 57 «Rechter Fuß vor.»: primer plano de las zapatillas de Leo: el pie derecho da el primer paso del quinto baile
shot(67.64, 'Z', 'punch', L => { friedS(L, 'day'); dput(leo, FHX, 0, 8, 0, 'rightfoot', L, 67.64, { expr: 'determined', mouth: 'flat' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  const p = leo.root.position; cm([p.x + 2.2, 1.2, p.z + 6, p.x, .9, p.z + .4, 44], [p.x + 1.6, 1.1, p.z + 5, p.x, .9, p.z + .4, 42], L.k); sh(p, 16); },
  [[0, 'boot_stomp', .5]]);
// 58 (canción «right foot creep») Leo baila el quinto baile entre la gente del funeral, que lo mira boquiabierta
shot(68.54, 'W', null, L => { friedS(L, 'day'); dput(leo, FHX, 0, 8, 0, 'rightfoot', L, 67.64, { expr: 'determined', mouth: 'smile' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  crowdBox(L, FHX - 12, FHX + 12, 0, 5, 8, 9, { list: EX.slice(0, 8), mode: 'shock', face: V(FHX, 3, 8) });
  cm([FHX - 2, 5.5, 24, FHX, 3.2, 8, 46], [FHX + 1, 5.2, 22, FHX, 3.2, 8, 44], L.k); sh(V(FHX, 0, 8), 24); }, []);
// 59 (canción) más cerca: las gafas con los dedos, sonríe con la gorra de Opa
shot(69.8, 'S', null, L => { friedS(L, 'day'); dput(leo, FHX, 0, 8, 0, 'rightfoot', L, 67.64, { expr: 'happy', mouth: 'open_smile' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  crowdBox(L, FHX - 10, FHX + 10, 0, 4, 6, 10, { list: EX.slice(8, 14), mode: 'shock', face: V(FHX, 3, 8) });
  cm([FHX + 3, 4.6, 19, FHX, 3.4, 8, 44], [FHX + 1.5, 4.4, 17.5, FHX, 3.4, 8, 42], L.k); sh(V(FHX, 0, 8), 20); }, []);
// 60 «Und plötzlich blieb ES stehen.»: ES, que iba a pisar, se queda congelado con el pie en el aire
shot(71.16, 'C', 'punch', L => { friedS(L, 'day'); giant(FHX, 0, -470, 12, 0, null, L.T, { jaw: .2, pupil: 1.2 }, { pose: { lRx: .9, lRk: .9, aLx: .6, aLz: .5, aLe: .6, aRx: .4, aRz: .6, lean: -.1 } });
  pose(leo, FHX + 2.2, 0, 9, .3, L, { aLx: .3, aRx: .3, headX: -.25 }, 'shock', { mouth: 'o' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  cm([FHX + 2, 3, 16, FHX, 40, -300, 52], [FHX + 2, 3.2, 14, FHX, 44, -300, 50], L.k); sh(V(FHX, 0, 8), 40); },
  [[0, 'freeze', .7], [.2, 'silence_tick', .5]]);
// 61 «Denn diesen Tanz hatte es noch nie gesehen.»: zoom lento al ojo: la pupila se dilata, enorme
shot(72.89, 'Z', 'slow', L => { friedS(L, 'day'); giant(FHX, 0, -470, 12, 0, null, L.T, { jaw: .1, pupil: lerp(1, 2.2, easeInOut(L.k)) }, { pose: { aLx: .3, aRx: .3, aLz: .4, aRz: .4, headX: .2 } });
  const e = eyeW(); cm([e.x, e.y - 4, e.z + 90, e.x, e.y, e.z, 34], [e.x, e.y - 2, e.z + 55, e.x, e.y, e.z, 30], L.k); sh(V(FHX, 0, -400), 200); },
  [[0, 'heartbeat', .6]]);
// 62 «gesehen.»: ladea la cabeza, curioso, como un perrito
shot(74.0, 'I', null, L => { friedS(L, 'day'); const k = easeInOut(clamp(L.lt / 1)); giant(FHX, 0, -470, 12, 0, null, L.T, { jaw: .25, pupil: 1.8, look: [0, .2] }, { pose: { headZ: .45 * k, headX: .1, aLx: .3, aRx: .3, aLz: .4, aRz: .4, tilt: .08 * k } });
  const c = gc(); cm([c.x + 40, c.y - 10, c.z + 280, c.x, c.y + 30, c.z, 40], [c.x + 30, c.y - 6, c.z + 250, c.x, c.y + 32, c.z, 38], L.k); sh(V(FHX, 0, -400), 200); },
  [[.2, 'question_ding', .5]]);
// 63 «Und dann hat es mich nachgemacht.»: ES empieza el quinto baile: pie derecho… en el valle, con Leo bailando delante
shot(75.59, 'W', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'rightfoot', (L.T - 75.59) * .8, { jaw: .3, pupil: 1.4 }); const c = gc();
  cm([TX + 30, 85, 300, c.x, c.y - 6, c.z, 48], [TX + 22, 80, 280, c.x, c.y - 4, c.z, 46], L.k); sh(V(TX, 0, 40), 160); quake(L, V(TX, 2, 40), .8); },
  [[0, 'boom', .5], [.6, 'thump', .5]]);
// 64 (canción «savage») ES baila feliz sobre la ciudad, con la lengua fuera
shot(77.42, 'R', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'savage', (L.T - 77.42) * .9, { jaw: .45, tongue: true, pupil: 1.3 }); const c = gc();
  cm([c.x + 10, 70, 290, c.x, c.y, c.z, 48], [c.x + 4, 64, 265, c.x, c.y, c.z, 46], L.k); sh(V(TX, 0, 40), 160); }, []);
// 65 (canción) contrapicado desde una calle: casitas a sus pies
shot(78.6, 'G', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'savage', (L.T - 77.42) * .9, { jaw: .45, tongue: true, pupil: 1.3 }); const c = gc();
  cm([TX, 12, 230, c.x, c.y + 10, c.z, 56], [TX, 10, 215, c.x, c.y + 12, c.z, 54], L.k); sh(V(TX, 0, 120), 160); quake(L, V(TX, 2, 150), .6); }, []);
// 66 (canción) la gente de la plaza baila con él y le aplaude
shot(79.8, 'S', null, L => { talS(L); giant(TX, 0, -40, 9, 0, 'savage', (L.T - 77.42) * .9, { jaw: .45, tongue: true, pupil: 1.3 });
  crowdDance(L, EX.slice(0, 16), grid(TX - 16, TX + 16, 50, 66, 5, 3, 0, 1.2, 15), { name: 'savage', expr: 'happy' });
  cm([TX, 8, 86, TX, 40, -40, 58], [TX, 8.5, 80, TX, 44, -40, 56], L.k); sh(V(TX, 0, 50), 80); }, []);
// 67 «Bisher hat es uns nämlich immer nur aus dem Tal nachgemacht.»: desde la colina, el pueblo baila; muy al fondo, ES copia en el valle
shot(81.14, 'W', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'zahnarzt', L.T - 81.14, { jaw: .2, pupil: 1.1 });
  crowdDance(L, EX.slice(0, 10), grid(TX - 6, TX + 6, 380, 390, 4, 3, 0, .6, 17), { name: 'zahnarzt' });
  cm([TX + 2, 14, 412, TX, 22, 0, 48], [TX + 1, 14, 406, TX, 26, 0, 46], L.k); sh(V(TX, 0, 380), 40); },
  [[0, 'wind', .4], [.5, 'birds', .3]]);
// 68 «aus dem Tal nachgemacht.»: más cerca de la gente; ES, pequeño y lejano, hace lo mismo
shot(82.6, 'F', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'zahnarzt', L.T - 81.14, { jaw: .2, pupil: 1.1 });
  crowdDance(L, EX.slice(0, 10), grid(TX - 6, TX + 6, 380, 390, 4, 3, 0, .6, 17), { name: 'zahnarzt' });
  cm([TX - 4, 6, 404, TX + 1, 16, 0, 50], [TX - 3, 6.5, 401, TX + 1, 18, 0, 48], L.k); sh(V(TX, 0, 380), 30); }, []);
// 69 «Aber für den fünften Tanz kam es näher.»: ¡PUM! un pie gigante aterriza en mitad de la calle del pueblo
shot(84.28, 'C', 'punch', L => { strasse(L, 'day'); const X0 = 230; clearNear(X0, 40, -21, 21); const k = clamp(L.lt / .25);
  giant(X0, lerp(30, 0, easeIn(k)), -2, 6, 0, null, L.T, { jaw: .3, pupil: 1.3 }, { pose: { aLx: .4, aRx: .4, aLz: .4, aRz: .4 } });
  crowdBox(L, X0 - 40, X0 - 20, -8, 8, 6, 19, { list: EX.slice(0, 6), mode: 'shock', face: V(X0, 3, -2) });
  if (L.lt > .25) quake(L, V(X0, 1, 0), 2);
  cm([X0 - 75, 6, 8, X0, 26, -2, 52], [X0 - 68, 6, 7, X0, 28, -2, 50], L.k); sh(V(X0 - 30, 0, 0), 70); },
  [[.2, 'boom', .9], [.25, 'rubble', .6], [.3, 'crowd_gasp', .5]]);
// 70 «kam es näher.»: ES se asoma por encima de los tejados y baja el ojo hacia la calle
shot(85.5, 'Z', 'slow', L => { strasse(L, 'day'); const X0 = 290; clearNear(X0, 30, -21, 21); giant(X0, 0, -58, 6.5, 0, null, L.T, { jaw: .2, pupil: 1.6, look: [0, -.5] }, { pose: { lean: .25 + .35 * easeInOut(L.k), headX: -.5, aLx: 1.0, aRx: 1.0, aLz: .6, aRz: .6, aLe: .4, aRe: .4 } });
  pose(leo, X0, 0, 8, PI + .2, L, { headX: -.5 }, 'shock', { mouth: 'o' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  cm([X0 + 2, 3, 16, X0, 44, -50, 64], [X0 + 1.5, 3, 15, X0, 42, -50, 60], L.k); sh(V(X0, 0, -10), 60); },
  [[0, 'riser', .5], [.4, 'growl', .4]]);
// 71 «In dieser Stadt tanzt jeder.»: desde arriba: toda la calle baila… y ES, enorme, baila detrás de los tejados
shot(86.64, 'W', null, L => { strasse(L, 'day'); const X0 = -230; clearNear(X0, 30, -21, 21);
  crowdDance(L, EX.slice(0, 24), grid(X0 - 14, X0 + 14, -10, 10, 6, 4, 0, 1.2, 21), {});
  giant(X0 + 4, 0, -70, 7, 0, 'savage', L.T - 86.64, { jaw: .45, tongue: true, pupil: 1.3 });
  cm([X0, 44, 16, X0 + 2, 6, -36, 58], [X0, 42, 14, X0 + 2, 8, -36, 56], L.k); sh(V(X0, 0, -10), 70); },
  [[0, 'crowd_murmur', .4], [.4, 'cheer', .4]]);
// 72 «Und jetzt will ES mit uns tanzen.»: ES se inclina sobre los tejados y baja la mano hacia Leo, como invitándole a bailar
shot(88.6, 'Z', 'slow', L => { strasse(L, 'day'); const X0 = -280; clearNear(X0, 30, -21, 21); const k = easeInOut(clamp(L.lt / 1.6));
  giant(X0, 0, -52, 6, 0, null, L.T, { jaw: .35, pupil: 1.6, look: [0, -.5] }, { pose: { lean: .55, headX: -.6, aRx: lerp(.8, 1.7, k), aRz: .05, aRe: .1, aLx: .5, aLz: .5, aLe: .4 } });
  pose(leo, X0 + 1, 0, 8, PI + .2, L, { headX: -.5, aRx: lerp(.2, 1.5, k), aRe: .2 }, 'shock', { mouth: 'o' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  cm([X0 + 4, 2.6, 17, X0, 36, -40, 66], [X0 + 3, 2.6, 16, X0, 34, -40, 62], L.k); sh(V(X0, 0, -10), 60); },
  [[0, 'riser', .6], [.8, 'magic_hit', .5], [1.8, 'braam', .6]]);
