// ---------- b: el Metzger, los dentistas, la Weststadt y el Dackel (22,5 – 44 s) ----------
// 20 «Denn letztes Jahr hat der Metzger»: Bruno baila detrás del mostrador cortando salchichas al ritmo; una clienta baila también
shot(22.52, 'W', null, L => { metzS(L); dput(bruno, MZX, 0, 10, 0, 'savage', L, 20.0, { expr: 'happy' }); dput(EX[2], MZX - 7, 0, 12, .3, 'dackel', L, 21);
  cm([MZX + 3, 7, 21, MZX, 4.5, 8, 50], [MZX + 2, 6.8, 19.5, MZX, 4.5, 8, 48], L.k); sh(V(MZX, 0, 0), 30); },
  [[0, 'counter_fast', .4], [.3, 'cash_reg', .4]]);
// 21 «einen einzigen Song lang aufgehört.»: se para, se seca el sudor y se apoya en el mostrador, rendido
shot(23.8, 'S', null, L => { metzS(L); const b = pose(bruno, MZX, 0, 10, 0, L, [[0, { aRx: 2.0, aRz: -.4, aRe: 2.2, aLx: .3 }], [.6, { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, lean: .35, headX: .3 }]], 'tired', { mouth: 'o' }); sweat(b, L.T, 2);
  badge('gold', '1 SONG', W / 2, H * .22, L.lt / .3, 1, .9); notes(hp(b).add(V(0, 2, 0)), L.T, 3, .6);
  onFace(bruno, 6.5, .5, -.8, 42, L.k, 5.2); sh(V(MZX, 0, 0), 30); },
  [[0, 'sigh', .6], [.4, 'record_scratch', .5]]);
// 22 «aufgehört.»: plano medio, él sentado en un taburete abanicándose; detrás, la ventana del fondo… vacía
shot(24.9, 'Z', null, L => { metzS(L); sit(bruno, MZX + 1, 3.2, 9, 0, L, { aRx: 1.6, aRz: -.3, aRe: 1.4 + Math.sin(L.T * 14) * .4, aLx: .2, headX: .1 }); cara(bruno, L.T, { expr: 'tired', eyes: 'half', mouth: 'flat' });
  cm([MZX + 3, 8, 21, MZX, 7, -6, 50], [MZX + 2, 8, 19.5, MZX, 7.5, -6, 48], L.k); sh(V(MZX, 0, -6), 30); },
  [[0, 'cloth', .4], [.5, 'clock_tick', .5]]);
// 23 «Und prompt wurde ihm langweilig.»: golpe: el OJO de ES llena la ventana detrás de Bruno; él se gira aterrado
shot(25.93, 'C', 'punch', L => { metzS(L); eyeAt(V(MZX, 15, -31), 7, 0, { jaw: 0, pupil: .8, blink: .45, look: [0, -.2] });
  pose(bruno, MZX + 1, 0, 9, -.2, L, 'shock', 'shock', { mouth: 'grimace' });
  cm([MZX + 2, 7, 21, MZX, 10, -20, 56], [MZX + 1, 7.2, 19.5, MZX, 10.5, -20, 54], L.k); sh(V(MZX, 0, -6), 34); },
  [[0, 'braam_short', .6], [.3, 'gasp_old', .6]]);
// 24 «langweilig.»: zoom lento al ojo aburrido: el párpado baja, la pupila se encoge
shot(26.91, 'F', 'slow', L => { metzS(L); eyeAt(V(MZX, 15, -31), 7, 0, { jaw: 0, pupil: lerp(.8, .45, L.k), blink: lerp(.45, .6, L.k), look: [0, -.2] });
  cm([MZX, 14, 6, MZX, 15, -26, 46], [MZX, 14.6, -6, MZX, 15, -26, 44], L.k); sh(V(MZX, 0, -10), 30); },
  [[0, 'heartbeat', .5]]);
// 25 «Darum tanzen sogar die Zahnärzte.»: consulta; el dentista con sus gafas-lupa sonríe y empieza a mover los hombros
shot(27.82, 'I', null, L => { zahnS(L); show(DCHAIR, ZAX, 0, 0, -.4); const c = dput(arzt, ZAX + 3, 0, 4, -.5, 'zahnarzt', L, 27.82, { expr: 'happy', tempo: .7 });
  onFace(arzt, 6, .3, .6, 42, L.k, 5); sh(V(ZAX, 0, 0), 26); },
  [[0, 'room_tone', .4], [.3, 'servo', .4]]);
// 26 «Zahnärzte.»: el paciente en el sillón, la ayudante con la bandeja; los dos dentistas mueven la cadera
shot(28.9, 'S', null, L => { zahnS(L); show(DCHAIR, ZAX, 0, 0, -.4); sit(EX[13], ZAX - .6, 3.4, -.6, -.4, L, { lean: -.5, headX: -.2, aLx: .15, aRx: .15, aLz: .25, aRz: .25 }); cara(EX[13], L.T, { expr: 'worried', mouth: 'o' });
  dput(arzt, ZAX + 3.6, 0, 4, -.9, 'zahnarzt', L, 27.82, { expr: 'happy' }); dput(helf, ZAX - 5, 0, 4, .7, 'zahnarzt', L, 28.2, { expr: 'happy' }); show(MONI, ZAX - 6, 9, -8, .5);
  cm([ZAX + 2, 8, 16, ZAX + .5, 4.5, 2, 56], [ZAX + 1.5, 7.8, 15, ZAX + .5, 4.5, 2, 54], L.k); sh(V(ZAX, 0, 0), 26); },
  [[0, 'beep', .3], [.5, 'beep', .3]]);
// 27 «Mitten beim Bohren.»: primer plano: el taladro zumba junto a la boca abierta del paciente, que mira con ojos como platos
shot(29.86, 'Z', 'punch', L => { zahnS(L); show(DCHAIR, ZAX, 0, 0, -.4); const p = sit(EX[13], ZAX - .6, 3.4, -.6, -.4, L, { lean: -.5, headX: -.2, aLx: .15, aRx: .15, aLz: .25, aRz: .25 }); cara(EX[13], L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  const a = pose(arzt, ZAX + 3.2, 0, 2.4, -1.1, L, { aRx: 1.4, aRz: -.4, aRe: .9, lean: .3, headX: .3 }, 'happy', { mouth: 'smile' }); attach(DRILL, a.aR.hand, [0, -.5, .3], [0, PI / 2, 0], 1); DRILL.rotation.z = Math.sin(L.T * 60) * .02;
  const h = hp(EX[13]); cm([h.x - 1, h.y + 4, h.z + 12, h.x + 2.4, h.y + .5, h.z, 48], [h.x - .6, h.y + 3.6, h.z + 10.5, h.x + 2.4, h.y + .5, h.z, 46], L.k); sh(V(ZAX, 0, 0), 20); },
  [[0, 'drill', .6], [.2, 'gasp', .5]]);
// 28 (canción) el dentista baila de frente con el taladro en la mano; la ayudante detrás
shot(31.08, 'R', null, L => { zahnS(L); show(DCHAIR, ZAX - 6, 0, -4, .4); const c = dput(arzt, ZAX + 1, 0, 2, 0, 'zahnarzt', L, 31.08, { expr: 'happy' });
  dput(helf, ZAX - 5, 0, -3, .2, 'zahnarzt', L, 31.08, { off: .4 }); onBody(arzt, 10, 0, .1, 44, L.k, 8.6, .15, 2.7); sh(V(ZAX, 0, 0), 26); }, []);
// 29 (canción) de lado: el monitor marca 72 y el paciente mueve la cabeza al ritmo
shot(32.4, 'G', null, L => { zahnS(L); show(DCHAIR, ZAX - 6, 0, -4, .4); sit(EX[13], ZAX - 6.6, 3.4, -4.6, .4, L, { lean: -.5, headX: -.2 + Math.sin(L.T * 10) * .15, headZ: Math.sin(L.T * 5) * .2, aLx: .6, aRx: .6 }); cara(EX[13], L.T, { expr: 'happy', mouth: 'smile' });
  dput(arzt, ZAX + 1, 0, 2, -.3, 'zahnarzt', L, 31.08, { expr: 'happy' }); show(MONI, ZAX - 11, 8, -9, .6);
  onBody(arzt, 12, -.9, .16, 46, L.k, 11, -.6, 2.4); sh(V(ZAX - 3, 0, 0), 26); }, []);
// 30 (canción) contrapicado: dentista y ayudante bailando juntos
shot(33.7, 'W', null, L => { zahnS(L); dput(arzt, ZAX + 2.5, 0, 1, -.25, 'zahnarzt', L, 31.08, { expr: 'happy' }); dput(helf, ZAX - 2.5, 0, 1, .25, 'zahnarzt', L, 31.08, { expr: 'happy' });
  cm([ZAX, 3, 19, ZAX, 4.4, 1, 54], [ZAX, 3.2, 16.5, ZAX, 4.4, 1, 52], L.k); sh(V(ZAX, 0, 0), 26); }, []);
// 31 (canción) el paciente se levanta y se une al baile
shot(35.0, 'S', null, L => { zahnS(L); dput(arzt, ZAX + 3.5, 0, 1, -.25, 'zahnarzt', L, 31.08, { expr: 'happy' }); dput(helf, ZAX - 3.5, 0, 1, .25, 'zahnarzt', L, 31.08, { expr: 'happy' }); dput(EX[13], ZAX, 0, 3, 0, 'savage', L, 35.0, { expr: 'happy' });
  cm([ZAX - 3, 8, 14, ZAX, 4, 0, 50], [ZAX + 2, 8, 12.5, ZAX, 4, 0, 48], L.k); sh(V(ZAX, 0, 0), 26); }, []);
// 32 «Früher hatten wir nämlich mal eine Weststadt.»: el cartel WESTSTADT torcido entre escombros
shot(36.29, 'F', null, L => { talS(L); const P = V(TX - 300, 0, 60); show(WEST, P.x, 0, P.z, .3, 1.3);
  cm([P.x + 6, 9, P.z + 22, P.x, 11, P.z, 46], [P.x + 3, 10, P.z + 17, P.x, 11.5, P.z, 44], L.k); sh(P, 40); },
  [[0, 'wind', .5], [.3, 'metal_creak', .5]]);
// 33 «Weststadt.»: desde el aire: donde había casas solo quedan HUELLAS gigantes
shot(37.3, 'Z', 'slow', L => { talS(L); const P = V(TX - 300, 0, -20);
  cm([P.x + 80, 260, P.z + 220, P.x, 0, P.z - 10, 50], [P.x + 60, 220, P.z + 170, P.x, 0, P.z - 10, 48], L.k); sh(P, 260); },
  [[0, 'wind_howl', .4]]);
// 34 «Und sogar der Dackel tanzt.»: en la acera, el Dackel Otto (con pañuelo) mira a cámara y menea el rabo
shot(38.44, 'I', null, L => { strasse(L, 'day'); const X0 = -150; clearNear(X0, 24, -21, 21); pose(otto, X0, SW, -15, 0, L, { aLx: .4, aRx: .4, headZ: Math.sin(L.T * 3) * .15 }, 'happy', { mouth: 'open_smile' }); otto.tail.rotation.y = Math.sin(L.T * 16) * .6;
  walk(EX[7], L, X0 + 8, -17, -PI / 2, 1, 2, { expr: 'happy' });
  cm([X0 + 1, 4.5, -3, X0, 2.6, -15, 44], [X0 + .5, 4.2, -5, X0, 2.6, -15, 42], L.k); sh(V(X0, 0, -15), 26); },
  [[0, 'bark', .5], [.6, 'city_day', .4]]);
// 35 (canción) Otto baila en la acera, de frente
shot(39.97, 'W', null, L => { strasse(L, 'day'); const X0 = -150; clearNear(X0, 24, -21, 21); dput(otto, X0, SW, -15, 0, 'dackel', L, 39.97, { expr: 'happy' });
  cm([X0 - 1, 4.6, 0, X0, 2.5, -15, 46], [X0 + 1, 4.4, -2, X0, 2.5, -15, 44], L.k); sh(V(X0, 0, -15), 26); }, []);
// 36 (canción) la dueña y los que pasan se ponen a bailar con él
shot(41.3, 'S', null, L => { strasse(L, 'day'); const X0 = -150; clearNear(X0, 24, -21, 21); dput(otto, X0, SW, -15, 0, 'dackel', L, 39.97, { expr: 'happy' });
  crowdDance(L, [EX[7], EX[13], EX[14]], [[X0 - 4.5, -16.5, .3], [X0 + 4.5, -16.5, -.3], [X0 + 7, -13.5, -.5]], { y: SW, name: 'dackel' });
  cm([X0 + 1, 7, 6, X0, 3, -15, 50], [X0 - 1, 6.5, 3, X0, 3, -15, 48], L.k); sh(V(X0, 0, -15), 30); }, []);
// 37 (canción) contrapicado de Otto con el rabo a toda velocidad
shot(42.6, 'R', null, L => { strasse(L, 'day'); const X0 = -150; clearNear(X0, 24, -21, 21); dput(otto, X0, SW, -15, .2, 'dackel', L, 39.97, { expr: 'happy' });
  const p = otto.root.position; cm([p.x + 2.4, 1.4, p.z + 7, p.x, 3, p.z, 50], [p.x + 1.6, 1.6, p.z + 6, p.x, 3, p.z, 48], L.k); sh(V(X0, 0, -15), 20); }, []);
