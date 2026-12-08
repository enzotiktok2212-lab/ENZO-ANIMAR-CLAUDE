// ---------- a: gancho, la regla, antes (Biber, Bären, Schafe), la expulsión, la guerra (0 – 36,30 s) ----------
const recuerdo = () => { gold(); grade.uniforms.sepia.value = .22; grade.uniforms.vig.value = .44; };
// 1 «In dieser Welt»: GANCHO. La calle: humanos a la izquierda, animales a la derecha, frente a frente; golpe de zoom
shot(0, 'Z', 'hook', L => { stadt_(); [[-3, -1.8, 0], [-5, -3.8, 3], [-1.4, -4.6, 5]].forEach(([x, z, i]) => { const c = put(EX[i], x, 0, z, PI / 2 + .5); act(c, L, [[0, i % 2 ? 'recoil' : 'fists']]); cara(c, L.T, { expr: i % 2 ? 'shock' : 'angry', mouth: i % 2 ? 'o' : 'grimace' }); });
  bestie(boss, L, 2.4, .4, -PI / 2 - .5, 0); bestie(WOLF[0], L, 4.4, -2.6, -PI / 2 - .4, 1); bestie(RHINO[0], L, 7, -5.5, -PI / 2 - .3, 2); bestie(ADLER[0], L, 5.2, 2.6, -PI / 2 - .5, 3);
  badge('cyan', 'MENSCHEN', W * .28, H * .2, (L.lt - .05) / .3, 1, .55); badge('red', 'TIERE', W * .72, H * .2, (L.lt - .3) / .3, 1, .55); const e = easeOut(L.k); const pb = 10 * (1 - easeOut(clamp(L.lt / .25))); cam([lerp(-12, -10.5, e) - pb * .95, lerp(6, 5.4, e), lerp(4.4, 4, e) + pb * .28], [2.4, 4.2, .4], 54); },
  [[0, 'impact', .8], [.1, 'growl', .6], [.4, 'gasp', .5]]);
// 2 «leben Menschen»: la gente de la ciudad pasea (madre con niño, señor con periódico) — cámara lateral que viaja
shot(.88, 'W', null, L => { stadt_(); anda(EX[0], L, -16, 1.5, PI / 2, 2.6, 0, { mouth: 'smile', expr: 'happy' }); anda(KIDS[0], L, -18.5, 2.6, PI / 2, 2.6, 2, { expr: 'happy', mouth: 'open_smile' }); anda(EX[3], L, -12, -1.4, PI / 2, 2.2, 4);
  anda(EX[5], L, -21, -.6, PI / 2, 2.4, 6, { expr: 'happy', mouth: 'smile' }); const px = -16 + L.lt * 2.5; cam([px + 3, 4.6, 7], [px + 1, 3.4, 0], 54); },
  [[0, 'pasos', .6], [.3, 'gente', .5]]);
// 3 «mit Tieren.»: los animales cruzan hacia la cámara: lobo, águila, serpiente, rinoceronte
shot(1.76, 'S', null, L => { stadt_(); anda(WOLF[1], L, 22, -1.5, -PI / 2 - .1, 2.6, 0, { expr: 'sus' }); anda(ADLER[1], L, 26, 2, -PI / 2, 2.4, 2, { expr: 'smug' }); anda(SNAKE[1], L, 19, 3.2, -PI / 2 + .15, 2.4, 4, { expr: 'sus' }); anda(RHINO[1], L, 30, -3, -PI / 2, 2.2, 6, { expr: 'angry' });
  for (const c of [WOLF[1], ADLER[1], SNAKE[1]]) zunge(c, L); const e = easeInOut(L.k); cam([lerp(6, 8, e), 4.4, lerp(7, 5, e)], [22, 4, 0], 46); },
  [[0, 'pasos', .7], [.3, 'growl', .5]]);
// 4 «Diese Tiere sind so groß wie wir»: un hombre y un lobo espalda con espalda, la marca de altura igual
shot(2.64, 'C', 'punch', L => { stadt_(); const h = put(EX[1], -1.6, 0, 1, 0); act(h, L, [[0, { headY: .3, aLx: .1 }]]); cara(h, L.T, { expr: 'worried', mouth: 'grimace' }); sweat(h, L.T);
  const w = put(WOLF[2], 1.6, 0, 1, 0); act(w, L, [[0, { headY: -.3, aRx: .2 }]]); cara(w, L.T, { expr: 'smug', mouth: 'grimace' });
  FX2D.push(c => { const y = proj(V(0, 5.6, 1))[1]; c.save(); c.strokeStyle = '#ff3a4a'; c.lineWidth = 9; c.setLineDash([26, 16]); c.beginPath(); c.moveTo(W * .1, y); c.lineTo(W * .9, y); c.stroke(); c.restore(); });
  NB('GLEICH GROSS', L, .25, 'gold', .2, .85); const e = easeOut(L.k); cam([0, 3.4, lerp(16, 13.5, e)], [0, 3, 1], 46); },
  [[.05, 'tape', .7], [.3, 'pop', .6]]);
// 5 «so schlau wie wir»: el águila con gafas lee un libro gordo en un banco y pasa la página
shot(4.55, 'R', null, L => { stadt_(); const a = sit(ADLER[2], -6, 1.3, 12.5, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, headX: .3 }); cara(a, L.T, { expr: 'smug', mouth: 'flat' });
  const b = attach(BUCH, a.aR.hand, [.5, -.7, .5], [-.4, 0, 0], 1.1); BUCH.userData.page.rotation.y = -kk(L, .3, .7) * PI;
  NB('SCHLAU', L, .2, 'cyan', .2, .9); const e = easeInOut(L.k); cam([-6 + lerp(-2, 1, e), 4.8, 12.5 - 11], [-6, 3.6, 12.5], 46); },
  [[.3, 'pagina', .8]]);
// 6 «und das Schlimmste:»: zoom lento al gran lobo, que gira la cabeza hacia nosotros
shot(5.85, 'I', 'slow', L => { stadt_(); const b = put(boss, 4, 0, 2, -.6 + kk(L, 0, .6) * .6); act(b, L, [[0, { headY: lerp(-.6, 0, easeOut(kk(L, 0, .6))), aLx: .2, aRx: .2 }]]); cara(b, L.T, { expr: 'sus', mouth: 'flat' });
  crowdBox(L, -10, -2, 8, 10, 3, 9, { list: EX.slice(6), mode: 'look' }); onFace(b, lerp(6, 3.6, easeIn(L.k)), 0, 0, 40); },
  [[.1, 'growl', .7]]);
// 7 «Sie hassen uns.»: los lobos gruñen y una familia retrocede; tinte rojo
shot(6.86, 'C', 'punch', L => { stadt_(); const k = easeOut(kk(L, 0, .4)); bestie(boss, L, 2, -1, PI / 2 - .3, 0, { mouth: 'grimace' }); boss.jaw(.9 * k);
  bestie(WOLF[0], L, 0, 2.8, PI / 2 - .5, 1); bestie(WOLF[3], L, -.5, -4, PI / 2, 2); const m = put(EX[2], 9 + k * 1.2, 0, 0, -PI / 2); act(m, L, [[0, 'recoil']]); cara(m, L.T, { expr: 'shock', mouth: 'o' }); const kd = put(KIDS[1], 10.4 + k * 1.2, 0, 2, -PI / 2); act(kd, L, [[0, 'cower']]); cara(kd, L.T, { expr: 'shock', mouth: 'grimace' });
  TINT = `rgba(180,0,20,${.18 * k})`; NB('HASS', L, .15, 'red', .2, 1.1); cam([lerp(8.6, 8, k), 5.6, 9], [3, 3.8, -.5], 54); },
  [[0, 'growl', 1], [.2, 'gasp', .6]]);
// 8 «Und jeder Mensch kennt die eine Regel,»: una madre le enseña a su hijo el cartel de la plaza (REGEL NR. 1)
shot(7.92, 'W', null, L => { stadt_(); show(TAFEL, -2, 0, 9.6, PI); const m = put(EX[4], .6, 0, 7, PI - .4); act(m, L, [[0, { aLx: 1.6, aLz: -.1, aLe: .1, headY: .35 }]]); talk(m, L.T, 7.92, 9.74, 'neutral');
  const k_ = put(KIDS[2], 2.2, 0, 6.6, PI - .6); act(k_, L, [[0, { headX: -.25, headY: .4 }]]); cara(k_, L.T, { expr: 'worried', mouth: 'o' });
  const e = easeInOut(L.k); cam([lerp(3, 1, e), 4.6, lerp(-6, -5, e)], [-.4, 4.2, 8.4], 52); },
  [[.1, 'pasos', .4], [.3, 'papel_arruga', .4]]);
// 9 «die man niemals brechen darf:»: el cartel de cerca: una mano lo clava (martillazos)
shot(9.74, 'F', null, L => { stadt_(); show(TAFEL, -2, 0, 9.6, PI); const h = put(EX[7], -4.6, 0, 8, PI - .5); const k = (L.lt * 3.2) % 1; act(h, L, [[0, { aRx: lerp(2.6, 1.6, k < .3 ? k / .3 : 1), aRe: .3, lean: .05 }]]); cara(h, L.T, { expr: 'determined', mouth: 'flat' });
  attach(HAMMER, h.aR.hand, [0, -.6, .2], [-PI / 2, 0, 0], 1); NB('NIEMALS', L, .3, 'red', .2, .9); const e = easeOut(L.k); cam([-2 + lerp(.6, 0, e), 6.4, 9.6 - lerp(13, 11.5, e)], [-2, 6, 9.6], 46); },
  [[.05, 'hammer', .8], [.36, 'hammer', .8], [.68, 'hammer', .8]]);
// 10 «Geh nie in die Nähe eines Tiers.»: zoom lento: un niño se acerca a un lobo dormido… y su madre tira de él
shot(11.41, 'I', 'slow', L => { stadt_(); const w = put(WOLF[4], 2.4, 0, -1.4, -PI / 2 + .5); act(w, L, [[0, { lean: .1, headX: .3, aLx: .2, aRx: .2 }]]); cara(w, L.T, { eyes: at(L, .6) ? 'angry' : 'closed', mouth: 'flat' });
  const k = easeOut(kk(L, .55, .85)); const kd = put(KIDS[3], lerp(-1.2, -1.2, k) + (1 - k) * L.k * 1.6 - k * 2.4, 0, .4, PI / 2 - k * PI); act(kd, L, [[0, walkP(L.T, 1)], [.55, { aRx: 2.2, aRz: .1, lean: -.2 }]]); cara(kd, L.T, { expr: at(L, .6) ? 'shock' : 'happy', mouth: at(L, .6) ? 'o' : 'smile' });
  const m = put(EX[4], -5 - k * 2, 0, .8, PI / 2); act(m, L, [[0, { aRx: 1.6 + k * .3 }]]); cara(m, L.T, { expr: 'shock', mouth: 'o' });
  NB('NIE!', L, .6, 'red', .2, 1.2); const e = easeIn(L.k); cam([-.6, 4.4, lerp(7, 6, e)], [-.6, 3.2, 0], 58); },
  [[.2, 'pasos', .4], [.6, 'growl', .8], [.65, 'tela', .6]]);
// 11 «Denn früher»: RECUERDO dorado: la plaza llena; un oso le da un pastel de miel a una niña
shot(13.39, 'P', null, L => { recuerdo(); use('D'); show(HSTAND, 0, 0, 9.4, PI); const b = put(BAER[0], 0, 0, 11.6, PI); act(b, L, [[0, { aRx: 1.4, aRe: .3, aLx: .3 }]]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); attach(HK[0], b.aR.hand, [0, -.8, .5], [0, 0, 0], 1);
  const g = put(KIDS[0], 3, -40, 8.4, -PI / 2 - .5); act(g, L, [[0, { aLx: 1.5, aRx: 1.5, aLe: .5, aRe: .5 }]]); cara(g, L.T, { expr: 'joy', mouth: 'open_smile' });
  crowdBox(L, 6, 14, 3, 7, 5, 13, { list: [EX[8], SCHAF[1], EX[9], BIBER[1], EX[10]], mode: 'talk' }); const e = easeInOut(L.k); cam([lerp(-3, .5, e), 5.4, .5], [0, 4.6, 10], 48); },
  [[0, 'pajaros', .6], [.2, 'risa', .5]]);
// 12 «lebten Menschen und Tiere friedlich zusammen.»: humanos y animales bailan en corro en la plaza (corazones)
shot(14.40, 'R', null, L => { recuerdo(); use('D'); const ring = [EX[11], SCHAF[0], EX[12], BAER[1], KIDS[1], BIBER[0], EX[13], SCHAF[2]];
  ring.forEach((c, i) => { const a = i / ring.length * PI * 2 + L.lt * .9, r = 4.6; put(c, -30 + Math.cos(a) * r, Math.abs(Math.sin(L.T * 7 + i)) * .3, Math.sin(a) * r, a + PI); act(c, L, [[0, { aLx: .4, aRx: .4, aLz: 1.1, aRz: 1.1, aLe: .2, aRe: .2, lLx: Math.max(0, Math.sin(L.T * 7 + i)) * .6 }]]); laughF(c, L.T + i); });
  for (let i = 0; i < 3; i++) badge3('heart', '', V(-30 + Math.sin(i * 2.1) * 3, 8 + ((L.lt * .9 + i / 3) % 1) * 4, Math.cos(i * 2.1) * 3), 1, .35); NB('FRIEDLICH', L, .1, 'gold', .2, .85);
  const e = easeInOut(L.k); cam([lerp(-54, -51, e), 12, lerp(3, 1.5, e)], [-30, 2.6, 0], 52); },
  [[0, 'risa', .6], [.2, 'crowd_cheer_small', .5], [.5, 'pajaros', .4]]);
// 13 «Biber bauten unsere Brücken,»: el puente: dos castores llevan un tronco al hombro por el andamio
shot(16.46, 'W', null, L => { recuerdo(); use('BR'); const x0 = BRX + 9 + L.lt * 2.2; const b1 = put(BIBER[0], x0, 5.8, -1, PI / 2), b2 = put(BIBER[1], x0 - 4, 5.8, -1, PI / 2);
  for (const [b, i] of [[b1, 0], [b2, 2]]) { act(b, L, [[0, { ...walkP(L.T, i), aLx: 2.8, aRx: 2.8, aLe: .3, aRe: .3 }]]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); }
  show(LOG[0], x0 - 2, 5.8 + 6.1, -1, 0); const e = easeInOut(L.k); cam([BRX + lerp(5, 8, e), 9, 19], [x0 - 2, 8, -1], 50); },
  [[0, 'obra', .6], [.2, 'pasos_madera', .6]]);
// 14 «Brücken,»: un castor encaja la última piedra del arco con un golpe de mazo
shot(17.36, 'C', 'punch', L => { recuerdo(); use('BR'); const b = put(BIBER[2], BRX + 11, 3.05, 3.6, -PI / 2 + .3); const k = clamp(L.lt / .3); act(b, L, [[0, { aRx: lerp(2.8, 1.2, k), aLx: lerp(2.6, 1.2, k), aRe: .2, aLe: .2, lean: .15 * k }]]); cara(b, L.T, { expr: 'determined', mouth: 'grin' }); attach(HAMMER, b.aR.hand, [0, -.6, .2], [-PI / 2, 0, 0], 1.3);
  if (at(L, .3)) dust(V(BRX + 9.4, 3, 3.6), L.t0 + .3, L.T, 10, .5); NB('BRÜCKEN', L, .15, 'gold', .2, .85); cam([BRX + 5, 7, 16], [BRX + 10, 5, 3], 46); },
  [[.3, 'hammer', 1], [.35, 'piedras', .6]]);
// 15 «Bären backten Honigkuchen»: el oso panadero saca una bandeja de pasteles de miel; letrero BÄCKEREI
shot(18.06, 'S', null, L => { recuerdo(); use('D'); show(SCHILD.baeck, -32, 7.8, -9.2, 0); show(HSTAND, -32, 0, -7.2, 0); const b = put(BAER[0], -32, 0, -9.4 + kk(L, 0, .5) * .4, 0);
  act(b, L, [[0, { aLx: 1.5, aRx: 1.5, aLe: .9, aRe: .9, aLz: -.2, aRz: -.2 }]]); cara(b, L.T, { expr: 'joy', mouth: 'open_smile' }); attach(HK[1], b.aR.hand, [-.3, -.9, .6], [0, 0, 0], .7); attach(HK[2], b.aL.hand, [.3, -.9, .6], [0, 0, 0], .7);
  NB('HONIGKUCHEN', L, .3, 'gold', .2, .75); const e = easeOut(L.k); cam([-32 + lerp(3, 1, e), 6.4, lerp(6.5, 5, e)], [-32, 5, -8], 50); },
  [[0, 'campana', .5], [.2, 'platos', .6]]);
// 16 «in der Bäckerei,»: un niño muerde el pastel y sonríe con la boca llena; migas
shot(19.26, 'C', null, L => { recuerdo(); use('D'); show(SCHILD.baeck, -32, 7.8, -9.2, 0); show(HSTAND, -32, 0, -7.2, 0); const k_ = put(KIDS[0], -31, 0, -2.2, .3); act(k_, L, [[0, { aRx: 2.0, aRe: 1.6, aRz: -.3, headX: .1 }]]); attach(HK[0], k_.aR.hand, [0, -.7, .5], [0, 0, 0], .9);
  cara(k_, L.T, { eyes: 'happy', mouth: Math.sin(L.T * 14) > 0 ? 'grin' : 'o' }); const b = put(BAER[1], -33.4, 0, -9.4, .2); act(b, L, [[0, 'wave']]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); onFace(k_, 4.6, -.2, 0, 44); },
  [[.1, 'munch', .8]]);
// 17 «und Schafe strickten jeden Pullover,»: la Strickstube: tres ovejas tejen a toda prisa
shot(19.92, 'R', null, L => { recuerdo(); use('D'); show(SCHILD.strick, 32, 7.8, -9.2, 0); SCHAF.forEach((s, i) => { const c = sit(s, 28.5 + i * 3.5, 1.4, -6.6, 0, L, { aLx: 1.3, aRx: 1.3, aLe: 1.5 + Math.sin(L.T * 18 + i) * .3, aRe: 1.5 - Math.sin(L.T * 18 + i) * .3, aLz: -.3, aRz: -.3, headX: .25 }); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); if (i < 2) attach(STRICK[i], c.aR.hand, [-.6, -.8, .6], [0, 0, 0], .9); });
  for (const i of [0, 1, 2]) show(STUHL[i], 28.5 + i * 3.5, 0, -6.6 - .6, 0); NB('PULLOVER', L, .3, 'gold', .2, .8); const e = easeInOut(L.k); cam([lerp(29, 35, e), 6, 6.5], [32, 4.4, -6.4], 54); },
  [[0, 'tela', .6], [.1, 'lapiz', .4], [.5, 'tela', .5]]);
// 18 «den wir trugen.»: una niña se prueba el jersey de rayas y da una vuelta; la oveja aplaude
shot(21.42, 'Z', null, L => { recuerdo(); use('D'); const g = put(KIDS[1], 31, 0, -2.4, PI + L.lt * 3.5); act(g, L, [[0, { aLx: .5, aRx: .5, aLz: .9, aRz: .9 }]]); laughF(g, L.T); show(PULLI, 0, 0, 0); attach(PULLI, g.spine, [0, 1.02, 0], [0, 0, 0], 1.04);
  const s = put(SCHAF[0], 34, 0, -4.4, -.8); crowdGuy(s, 34, -4.4, L, 1, { mode: 'clap', ry: -.8 }); const e = easeOut(L.k); cam([31 + lerp(-1, 1, e), 4, 6], [32, 3.4, -3], 46); },
  [[0, 'tela', .7], [.3, 'crowd_cheer_small', .6]]);
// 19 «Aber eines Tages»: se nubla; el gran lobo sube al pozo de la plaza; los animales le miran (zoom lento)
shot(22.76, 'I', 'slow', L => { stadt_(); setSky('storm', 1.6); hemi.intensity = .5; show(KISTE, 2, 0, 15.4 - 9, 0); const b = put(boss, 2, 2.4, 15.4 - 9, PI / 2); act(b, L, [[0, { aRx: 2.4, aRz: .3, aLx: .4, headX: -.1 }]]); talk(b, L.T, 22.76, 23.6, 'angry'); knurr(b, L, 22.76, 23.6);
  [WOLF[0], ADLER[1], SNAKE[2], BAER[0], SCHAF[1]].forEach((c, i) => { const a = -1.1 + i * .55; put(c, 7 + i * 1.8, 0, 1.6 - (i % 2) * 2, -PI / 2 + .4); act(c, L, [[0, { headX: -.15 }]]); cara(c, L.T, { expr: 'sus' }); });
  const e = easeIn(L.k); cam([lerp(21, 13, e), lerp(8.5, 7.8, e), lerp(7.8, 7.2, e)], [2, 6.6, 5.4], lerp(50, 44, e)); },
  [[0, 'trueno', .7], [.2, 'viento', .5]]);
// 20 «beschlossen die Tiere,»: votación: todos los animales levantan la pata; un mazo golpea
shot(23.60, 'F', null, L => { stadt_(); setSky('storm', 1.6); hemi.intensity = .5; const L_ = [WOLF[1], BAER[1], ADLER[0], SCHAF[2], BIBER[2], SNAKE[3], WOLF[2]];
  L_.forEach((c, i) => { const x = -6 + i * 2, k = easeOut(kk(L, .05 + i * .05, .3 + i * .05)); put(c, x, 0, -4 + (i % 2) * 2.4, 0); act(c, L, [[0, { aRx: lerp(.1, 2.9, k), aRz: .25, headX: -.1 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); });
  NB('JA!', L, .4, 'red', .2, 1); const e = easeOut(L.k); cam([lerp(-2, 1, e), 6, 7], [0, 4.6, -1.5], 60); },
  [[.1, 'tela', .5], [.45, 'gong', .7]]);
// 21 «dass sie zu gut für uns Menschen sind.»: el águila le quita el jersey a un hombre y la oveja le cierra la puerta en la cara
shot(24.86, 'W', null, L => { stadt_(); const a = put(ADLER[3], 2.2, 0, 2, -PI / 2 + .5); act(a, L, [[0, { headX: -.35, aRx: 1.5, aRe: .4 }]]); cara(a, L.T, { expr: 'smug', mouth: 'flat' });
  const m = put(EX[6], -2.2, 0, 2, PI / 2 - .5); act(m, L, [[0, 'shrug']]); cara(m, L.T, { expr: 'shock', mouth: 'o' }); const k = kk(L, .1, .5); show(PULLI, lerp(-1.6, 1.4, k), 4.4 + Math.sin(k * PI) * .8, 2.6, 0, 1);
  NB('ZU GUT FÜR UNS', L, .3, 'red', .2, .8); const e = easeInOut(L.k); cam([0, 5, 7 + lerp(5, 4, e)], [0, 4.2, 2], 50); },
  [[.1, 'tela', .8], [.4, 'risa', .4]]);
// 22 «Deshalb jagten sie»: los lobos persiguen a la gente calle abajo (la cámara corre con ellos)
shot(26.46, 'S', null, L => { stadt_(); [EX[0], EX[2], KIDS[2], EX[5], EX[9]].forEach((c, i) => corre(c, L, -6 + i * 2.2 - (i % 2) * 1.5, -3 + i * 1.5, PI / 2, 10, i, { expr: 'shock', mouth: 'o' }));
  [boss, WOLF[0], WOLF[3]].forEach((c, i) => { corre(c, L, -16 - i * 2, -2 + i * 2.6, PI / 2, 10.4, i + 7, { expr: 'angry', mouth: 'grimace' }); c.jaw && c.jaw(.8); }); const px = L.lt * 10; cam([px - 26, 5, 9], [px - 6, 3.4, 0], 54); },
  [[0, 'correr', .8], [.1, 'grito', .5], [.3, 'growl', .6]]);
// 23 «jeden Menschen aus der Stadt.»: vista alta: una riada de gente sale del pueblo por la carretera, los animales detrás
shot(27.33, 'Z', null, L => { stadt_(); [EX[1], EX[3], EX[4], EX[6], EX[7], EX[8], EX[10], EX[11], KIDS[0], KIDS[3], EX[12], EX[13]].forEach((c, i) => corre(c, L, 10 + (i % 6) * 3.5 + L.lt * 0, -3.5 + Math.floor(i / 6) * 3.5 + (i % 2), PI / 2, 9, i, { expr: 'shock', mouth: 'o' }));
  [RHINO[0], WOLF[1], WOLF[2], ADLER[1]].forEach((c, i) => corre(c, L, -2 - i * 2.5, -3 + i * 2, PI / 2, 9, i + 20, { expr: 'angry', mouth: 'grimace' }));
  NB('RAUS!', L, .2, 'red', .2, 1); const px = 14 + L.lt * 9; cam([px - 26, 13, 3], [px + 6, 1, 0], 52); },
  [[0, 'correr', .8], [.2, 'gente', .6]]);
// 24 «Wer nicht gehen wollte,»: un señor terco sentado en su banco, brazos cruzados; detrás se acerca el rinoceronte
shot(28.92, 'R', null, L => { stadt_(); const m = sit(EX[14], -6, 1.3, 12.5, PI, L, CROSS); cara(m, L.T, { expr: 'angry', mouth: 'flat' }); const r = put(RHINO[1], -6 + 9 - L.lt * 3, 0, 7, -PI / 2); act(r, L, [[0, walkP(L.T, 1)]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' });
  NB('NEIN!', L, .3, 'num', .18, .7); const e = easeInOut(L.k); cam([-6 + lerp(-4, -2, e), 5.4, 2], [-4, 3, 10.5], 54); },
  [[0, 'pasos', .7], [.4, 'growl', .4]]);
// 25 «wurde sofort zertrampelt.»: ¡PLAF! el rinoceronte pasa por encima: polvo y el señor aplanado como un cromo
shot(30.08, 'C', 'punch', L => { stadt_(); const k = kk(L, 0, .25); const r = put(RHINO[1], lerp(-1, -9, kk(L, 0, .6)), lerp(0, 1.4, Math.sin(k * PI)), 9.8, -PI / 2); act(r, L, [[0, runP(L.T, 2)]]); cara(r, L.T, { expr: 'angry', mouth: 'grimace' });
  const m = put(EX[14], -6, 0, 10.4, PI); m.root.scale.set(1.1, at(L, .25) ? .12 : 1, 1.1); act(m, L, [[0, { aLz: 1.4, aRz: 1.4, lLx: .1 }]]); cara(m, L.T, { eyes: 'closed', mouth: 'wavy', noBlink: true }); m.root.rotation.x = at(L, .25) ? -PI / 2 + .05 : 0; m.root.position.y = .1;
  dust(V(-6, 0, 10.4), L.t0 + .25, L.T, 16, .9); NB('PLATT', L, .3, 'big', .2, 1.1); cam([-2.5, 4.6, 5], [-6, 1.4, 10.4], 50); },
  [[.22, 'thud_heavy', 1], [.25, 'cae_objeto', .8], [.4, 'dust', .5]]);
// 26 «Also zogen wir in den Krieg,»: la muralla: los soldados desfilan con espadas y estandartes
shot(31.51, 'W', null, L => { lager_(); const [x, z] = MW(0, 0); [EX[0], EX[1], EX[3], EX[5], EX[7], EX[8], EX[10], EX[12]].forEach((c, i) => { const cx = x - 14 + (i % 4) * 3.4 + L.lt * 2.4, cz = z + 4 + Math.floor(i / 4) * 3.4; put(c, cx, Math.abs(Math.sin(L.T * 9 + i)) * .1, cz, PI / 2); act(c, L, [[0, { ...walkP(L.T, i), aRx: 1.0, aRe: .9 }]]); attach(SWX[i % 4], c.aR.hand, [0, -.5, .15], [-PI / 2 + .9, 0, 0], .9); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); });
  NB('KRIEG', L, .3, 'red', .18, 1); const e = easeInOut(L.k); cam([x + lerp(-4, 2, e), 6, z + 30], [x - 4, 4.4, z + 5], 50); },
  [[0, 'footsteps_group', .8], [.1, 'drum_hit', .6]]);
// 27 «mit der Hoffnung,»: encima de la muralla al atardecer, un soldado mira la ciudad lejana
shot(33.13, 'P', null, L => { lager_(); gold(); use('MA'); const [x, z] = MW(-8, -24); const c = put(EX[2], x, MA.WH + .25, z + 1, PI); act(c, L, [[0, { headX: -.1, aLx: .2 }]]); cara(c, L.T, { expr: 'sad', mouth: 'flat' });
  const e = easeInOut(L.k); cam([x + lerp(4, 2.6, e), MA.WH + 4.4, z - lerp(7, 5.5, e)], [x, MA.WH + 3.4, z + 1], 46); },
  [[0, 'viento', .6]]);
// 28 «uns unsere Stadt eines Tages zurückzuholen.»: zoom lento: los soldados levantan las espadas al cielo
shot(34.29, 'I', 'slow', L => { lager_(); gold(); use('MA'); const [x, z] = MW(0, 8); [EX[0], EX[3], EX[5], EX[8], EX[11]].forEach((c, i) => { put(c, x - 6 + i * 3, 0, z + (i % 2) * 1.6, PI); const k = easeOut(kk(L, .1 + i * .05, .5)); act(c, L, [[0, { aRx: lerp(.3, 3.0, k), aRz: .2, headX: -.25 * k }]]); attach(SWX[i % 4], c.aR.hand, [0, -.5, .15], [-PI / 2 + .3, 0, 0], .9); cara(c, L.T, { expr: k > .5 ? 'determined' : 'neutral', mouth: k > .5 ? 'o' : 'flat' }); });
  NB('UNSERE STADT', L, .4, 'gold', .2, .85); const e = easeIn(L.k); cam([x, lerp(4, 6, e), z - lerp(16, 11, e)], [x, 5, z], 50); },
  [[.15, 'golpe_metal', .8], [.3, 'grito', .5]]);
