// ---------- a: gancho, la regla, el TANZPLAN, el árbitro (0 – 22,5 s) ----------
// 1 «In dieser Stadt»: GANCHO. Calle llena de gente bailando; por encima de los tejados asoma ES y copia el baile. Golpe de zoom.
shot(0, 'Z', 'hook', L => { strasse(L, 'day'); const X0 = 40; clearNear(X0, 24, -21, 21);
  crowdDance(L, EX.slice(0, 14), grid(X0 - 11, X0 + 11, -9, 5, 5, 3, 0, .9, 4).concat([[X0 - 6, -15, .2], [X0 + 6, -15, -.2]]).map(([x, z, r], i) => [x, z < -12 ? z : z, r]), {});
  giant(X0 + 2, -22, -55, 5.6, 0, 'savage', L.T + .4, { jaw: .3, pupil: 1.1 });
  cm([X0, 7, 16, X0, 24, -60, 68], [X0, 6.8, 14, X0, 26, -60, 64], L.k); sh(V(X0, 0, 0), 40); },
  [[0, 'city_amb', .5], [.05, 'crowd_murmur', .4], [.3, 'boot_stomp', .5]]);
// 2 (canción) ES en la plaza del valle: salta con los brazos arriba; casas pequeñitas a sus pies
shot(0.87, 'W', null, L => { talS(L); const M = giant(TX, 0, -10, 9, 0, 'gigante', L.T - .87, { jaw: .35, pupil: 1.15 }); const c = gc();
  crowdDance(L, EX.slice(0, 8), grid(TX - 22, TX + 22, 95, 110, 4, 2, 0, 1, 5).map(([x, z, r]) => [x, z, r]), {});
  cm([TX + 40, 95, 330, c.x, c.y - 10, c.z, 50], [TX + 30, 85, 295, c.x, c.y - 6, c.z, 48], L.k); sh(V(TX, 0, 60), 160); if (L.lt > .25 && L.lt < .45) quake(L, V(TX, 2, 40), 2); },
  [[0, 'boom', .5], [.3, 'impact', .5], [.6, 'rumble_far', .4]]);
// 3 (canción) sentadilla de rana con las manos juntas arriba; las casas tiemblan (contrapicado desde una calle)
shot(2.0, 'Z', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'gigante', L.T - .87, { jaw: .4, pupil: 1.2 }); const c = gc();
  for (const h of TS.HOUSES) if (Math.hypot(h.position.x, h.position.z) < 160) h.position.y = Math.abs(Math.sin(L.T * 30 + h.position.x)) * .5;
  cm([TX - 120, 60, 230, c.x, c.y, c.z, 50], [TX - 105, 52, 205, c.x, c.y + 2, c.z, 48], L.k); quake(L, V(TX, 2, 40), 1.5); sh(V(TX, 0, 40), 160); },
  [[0, 'thump', .6], [.4, 'rubble', .4]]);
// 4 (canción) se tira a cuatro patas DE LADO, pierna estirada atrás, y mueve la cadera (perreo) — de perfil
shot(3.0, 'R', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'gigante', L.T - .87, { jaw: .3, tongue: true, pupil: 1.1 }); const c = gc();
  cm([c.x + 6, 70, 280, c.x, c.y - 4, c.z, 46], [c.x + 2, 64, 255, c.x, c.y - 4, c.z, 44], L.k); sh(V(TX, 0, 30), 160); },
  [[0, 'whoosh_down', .5], [.2, 'thud', .5]]);
// 5 (canción) perreo desde abajo, con tejados en primer plano
shot(3.8, 'C', null, L => { talS(L); giant(TX, 0, -10, 9, 0, 'gigante', L.T - .87, { jaw: .45, tongue: true, pupil: 1.2 }); const c = gc();
  cm([TX + 190, 55, 190, c.x, c.y, c.z, 46], [TX + 170, 50, 170, c.x, c.y, c.z, 44], L.k); sh(V(TX + 40, 0, 40), 160); quake(L, V(TX + 60, 2, 60), 1); },
  [[0, 'impact_soft', .5]]);
// 6 «tanzt jeder.»: en la parada del bus un señor con maletín baila; los que esperan también
shot(4.57, 'S', null, L => { strasse(L, 'day'); const X0 = 120; clearNear(X0, 24, -21, 21);
  dput(EX[3], X0, SW, -15, 0, 'savage', L, 0, { off: 1.3, expr: 'happy' }); crowdDance(L, EX.slice(16, 20), [[X0 - 5, -17.5, .3], [X0 + 5, -17.5, -.3], [X0 - 8, -14, .4], [X0 + 8, -14.5, -.4]], { y: SW });
  const p = EX[3].root.position; cm([p.x + 2, 5.6, p.z + 14, p.x, 3.6, p.z, 46], [p.x - 1, 5.2, p.z + 11, p.x, 3.8, p.z, 44], L.k); sh(V(X0, 0, -15), 26); },
  [[0, 'city_day', .4], [.3, 'steps', .3], [.9, 'car_pass', .3]]);
// 7 «Und zwar so viel,»: la calle entera baila, plano alto
shot(5.98, 'W', null, L => { strasse(L, 'day'); const X0 = 200; clearNear(X0, 24, -21, 21);
  crowdDance(L, EX.slice(0, 22), grid(X0 - 12, X0 + 12, -10, 10, 6, 4, 0, 1, 7), {});
  cm([X0 - 4, 16, 16, X0, 1, -4, 56], [X0 + 4, 15, 15, X0, 1, -4, 54], L.k); sh(V(X0, 0, 0), 40); },
  [[0, 'crowd_murmur', .4], [.4, 'footsteps_group', .4]]);
// 8 «dass sogar ES uns nachmacht.»: una chica baila delante; detrás de los tejados ES hace EXACTAMENTE el mismo paso
shot(7.1, 'I', 'slow', L => { strasse(L, 'day'); const X0 = 260; clearNear(X0, 24, -21, 21); const t = L.T - 7.1;
  dput(EX[1], X0 - 2, 0, 6, .25, 'savage', L, 7.1, { expr: 'happy' });
  giant(X0 + 6, 0, -100, 7.5, -.1, 'savage', t * .95, { jaw: .2, pupil: 1.3 });
  cm([X0 - 4, 5, 16, X0 + 1, 20, -50, 62], [X0 - 3, 5.2, 14.5, X0 + 1, 22, -50, 60], L.k); sh(V(X0, 0, 0), 40); },
  [[.1, 'mystery_tone', .5]]);
// 9 «Denn wenn ihm langweilig wird,»: el ojo enorme se cierra a medias, aburrido, por encima de los tejados
shot(8.71, 'F', null, L => { talS(L); const k = clamp(L.lt / .9); const M = giant(TX, 0, -10, 9, 0, null, L.T, { jaw: .05, pupil: .9, blink: lerp(.1, .55, k), look: [0, -.3] }, { pose: { headX: .15, headZ: .12, aLx: .2, aRx: .2, aLz: .15, aRz: .15 } }); const e = eyeW();
  cm([e.x + 4, e.y - 6, e.z + 75, e.x, e.y - 3, e.z, 40], [e.x + 2, e.y - 5, e.z + 62, e.x, e.y - 3, e.z, 38], L.k); sh(V(TX, 0, 40), 120); },
  [[0, 'yawn_low', .5], [.5, 'clock_tick', .4]]);
// 10 «bekommt es Hunger.»: abre la boca de dientes de sierra; sale la lengua; la cámara se acerca de golpe
shot(9.81, 'C', 'punch', L => { talS(L); const k = clamp(L.lt / .5); giant(TX, 0, -10, 9, 0, null, L.T, { jaw: lerp(.1, 1, easeOut(k)), tongue: k > .4, pupil: lerp(1, .55, k), look: [0, -.4] }, { pose: { headX: -.1, aLx: .5, aRx: .5, aLe: .8, aRe: .8 } });
  const m = ES.jaw.getWorldPosition(V(0, 0, 0)); cm([m.x + 5, m.y + 2, m.z + 75, m.x, m.y + 4, m.z, 44], [m.x + 3, m.y + 2, m.z + 55, m.x, m.y + 4, m.z, 40], L.k); sh(V(TX, 0, 40), 120); },
  [[0, 'growl', .7], [.4, 'stomach', .5], [.9, 'gulp', .4]]);
// 11 «Deshalb tanzt hier immer irgendjemand.»: plaza del valle, el cartel TANZPLAN; un panadero baila al lado mirando el reloj
shot(11.52, 'S', null, L => { talS(L); const P = V(TX + 10, 0, 30); show(PLAN, P.x, 0, P.z, -.2, 1);
  dput(EX[4], P.x + 7, 0, P.z + 3, -.4, 'dackel', L, 11.52, { expr: 'happy' }); dput(EX[9], P.x - 7, 0, P.z + 4, .4, 'zahnarzt', L, 11.52, { off: .8 });
  cm([P.x - 3, 10, P.z + 30, P.x, 9, P.z, 48], [P.x - 1, 10, P.z + 24, P.x, 9, P.z, 46], L.k); sh(P, 40); },
  [[0, 'clock_tick', .5], [.5, 'pencil', .3]]);
// 12 «irgendjemand.» primer plano del TANZPLAN: las horas aparecen una a una
shot(12.6, 'Z', 'punch', L => { talS(L); const P = V(TX + 10, 0, 30); show(PLAN, P.x, 0, P.z, -.2, 1);
  dput(EX[4], P.x + 7, 0, P.z + 3, -.4, 'dackel', L, 11.52, { expr: 'happy' });
  const t = V(P.x + Math.sin(-.2) * .3, 9.3, P.z + .3); cm([t.x + 1.5, t.y + .4, t.z + 14, t.x, t.y, t.z, 40], [t.x + .5, t.y + .2, t.z + 11, t.x, t.y, t.z, 38], L.k); sh(P, 30);
  ['05:00', '08:00', '12:00', '20:00', '02:00'].forEach((h, i) => { if (L.lt > i * .16) badge('num', h, W * (.3 + (i % 2) * .4), H * (.2 + i * .05), (L.lt - i * .16) / .2, 1, .55); }); },
  [[0, 'stamp', .5], [.16, 'pop', .4], [.32, 'pop', .4], [.48, 'pop', .4], [.64, 'pop', .4]]);
// 13 «Den ganzen Tag.»: mediodía en la plaza con la fuente; todos bailan al sol
shot(13.59, 'W', null, L => { talS(L, 'noon'); const C = V(TX + 40, 0, 40);
  crowdDance(L, EX.slice(0, 18), grid(C.x - 22, C.x + 6, C.z + 6, C.z + 22, 6, 3, -.4, 1.2, 9), {});
  cm([C.x - 30, 14, C.z + 50, C.x - 8, 4, C.z + 10, 50], [C.x - 22, 13, C.z + 46, C.x - 8, 4, C.z + 10, 48], L.k); sh(C, 50); },
  [[0, 'fountain', .5], [.2, 'birds', .4], [.4, 'kids_laugh', .3]]);
// 14 «Und die ganze Nacht.»: de noche la Nachtschicht baila bajo las farolas; detrás, el ojo de ES brilla sobre los tejados
shot(14.45, 'B', null, L => { strasse(L, 'night'); const X0 = 320; clearNear(X0, 24, -21, 21);
  crowdDance(L, SCH, [[X0 - 5, 2, .2], [X0 - 1.5, -1, 0], [X0 + 2, 1.5, -.1], [X0 + 5.5, -1.5, -.25]], { name: 'savage' });
  giant(X0 + 4, 0, -80, 8.5, 0, 'savage', L.T, { jaw: .2, pupil: 1.4 }); ES.eye.children[0].material.emissiveIntensity = 1.6;
  POST.push(() => { ES.eye.children[0].material.emissiveIntensity = .35; });
  cm([X0, 5.5, 16, X0 + 2, 34, -50, 62], [X0, 5.8, 14, X0 + 2, 36, -50, 60], L.k); sh(V(X0, 0, 0), 40); },
  [[0, 'crickets', .5], [.2, 'owl', .4], [.6, 'wind_night', .3]]);
// 15 «Sogar der Schiedsrichter.»: estadio; primer plano del árbitro con el silbato en la boca
shot(16.02, 'R', null, L => { stadionS(L, 'day'); const R = V(SDX + 3, 0, -20); pose(schiri, R.x, 0, R.z, -.1, L, { aRx: 2.0, aRz: -.4, aRe: 2.1, aLx: .2, aLz: .15, headX: -.05 }, 'determined', { mouth: 'o' });
  crowdDance(L, EX.slice(20, 24), [[SDX - 30, -6, 1.2], [SDX - 33, 0, 1.2], [SDX - 36, 6, 1.2], [SDX - 30, 8, 1.2]], { y: 3 });
  onFace(schiri, 6, 0, .4, 40, L.k, 4.6); sh(R, 30); },
  [[0, 'crowd_murmur', .5], [.3, 'whistle', .6]]);
// 16 «Mitten im Elfmeter.»: el balón en el punto de penalti; el delantero coge carrerilla… y el árbitro ya mueve la cadera
shot(17.56, 'C', 'punch', L => { stadionS(L, 'day'); const k = clamp(L.lt / .9); show(BALL, SDX, .8, -24, 0, 1.6);
  walk(EX[5], L, SDX + 4, -10, PI + .3, 3.2, 1, { expr: 'determined' }); dput(schiri, SDX - 5, 0, -18, .6, 'savage', L, 17.56, { expr: 'happy', off: 0 });
  pose(EX[6], SDX, 0, -34, 0, L, { aLx: .9, aRx: .9, aLz: .9, aRz: .9, crouch: .4, lLk: .5, lRk: .5 }, 'determined');
  cm([SDX + 10, 3, -6, SDX - 1, 2, -26, 46], [SDX + 7, 2.6, -10, SDX - 1, 2, -26, 44], L.k); sh(V(SDX, 0, -22), 30); },
  [[0, 'whistle_inno', .5], [.2, 'run_grass', .4]]);
// 17 (canción «savage») el árbitro baila delante de la portería: de frente
shot(18.56, 'G', null, L => { stadionS(L, 'day'); const R = V(SDX + 1, 0, -22); dput(schiri, R.x, 0, R.z, 0, 'savage', L, 18.56, { expr: 'happy' }); show(BALL, SDX - 3, .8, -24, 0, 1.6);
  pose(EX[6], SDX, 0, -34, 0, L, { aLx: .3, aRx: .3, aLz: .3, aRz: .3 }, 'confused', { mouth: 'o' });
  onBody(schiri, 9, 0, .1, 42, L.k, 7.6, .2, 2.7); sh(R, 30); }, []);
// 18 (canción) vuelta lateral: el delantero se rasca la cabeza y el portero se pone a bailar también
shot(19.8, 'S', null, L => { stadionS(L, 'day'); const R = V(SDX + 1, 0, -22); dput(schiri, R.x, 0, R.z, 0, 'savage', L, 18.56, { expr: 'happy' }); show(BALL, SDX - 3, .8, -24, 0, 1.6);
  pose(EX[5], SDX + 7, 0, -14, -2.4, L, 'hands_head', 'confused', { mouth: 'o' }); dput(EX[6], SDX - 1, 0, -33, 0, 'dackel', L, 19.8, { expr: 'happy' });
  onBody(schiri, 11, -.7, .14, 44, L.k, 10, -.35, 2.7); sh(R, 30); }, []);
// 19 (canción) plano abierto: la grada entera baila con él
shot(21.0, 'W', null, L => { stadionS(L, 'day'); const R = V(SDX + 1, 0, -22); dput(schiri, R.x, 0, R.z, 0, 'savage', L, 18.56, { expr: 'happy' });
  crowdDance(L, EX.slice(8, 26), grid(SDX - 42, SDX - 27, -16, 16, 3, 6, 1.4, .6, 11).map(([x, z, r], i) => [x, z, r]), { y: 0 });
  dput(EX[6], SDX - 1, 0, -33, 0, 'dackel', L, 19.8, { expr: 'happy' });
  cm([SDX + 28, 14, 10, SDX - 6, 3, -20, 50], [SDX + 24, 12, 4, SDX - 6, 3, -20, 48], L.k); sh(V(SDX - 10, 0, -15), 50); }, []);
