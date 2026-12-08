// ---------- b: el Postbote y su Schwarm, Opa y Oma (11,33 – 24,21 s) ----------
// 11 «Der Postbote schreibt»: el cartero en un banco de la calle escribe una carta sobre la rodilla, corazones
shot(11.33, 'S', null, L => { stadt_(); clearNear(U_.g, -27, -8.6, 2); const c = sit(post, -27, 1.6, -8.4, 0, L, { aRx: 1.1, aRe: 1.3, aRz: -.3, aLx: .9, aLe: 1.2, aLz: .3, headX: .3 }); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  enMano(BR[0], c, [.2, -1.1, .4], [-1.2, 0, 0], 1, true); herz(c, L, .2, 3); tag(c, 'POSTBOTE', kk(L, .1, .4) * 1.3, 3.4); onBody(c, 15, .15, .12, 42, L.k, 13, -.05, 2.6); },
  [[0, 'pencil', .7], [.5, 'pencil', .6]]);
// 12 «seinem Schwarm»: ella en el porche de su casa de ladrillo, abrigo rojo, mirando el móvil; cartel SEIN SCHWARM y corazón
shot(12.55, 'I', null, L => { haus_(); const c = put(schwarm, 0, 0, -8.6, 0); act(c, L, [[0, 'phone_look']]); cara(c, L.T, { expr: 'neutral', mouth: 'flat' }); enMano(HANDY, c, [0, -1, .3], [-1.3, 0, 0], .55);
  tag(c, 'SEIN SCHWARM', kk(L, .05, .3) * 1.3, 3.2); badge3('heart', '', hp(c).add(V(1.6, 1, 0)), kk(L, .1, .3), .5); onBody(c, 14, -.15, .1, 42, L.k, 12, .1); },
  [[0, 'notif', .5], [.1, 'pop', .5]]);
// 13 «jeden Tag einen Brief»: el cartero mete una carta en el buzón azul de ella; cartel 1 BRIEF / TAG
shot(12.91, 'W', null, L => { haus_(); const k = kk(L, .1, .6); const c = put(post, 3.6, 0, -6.4, -PI / 2 - .3); act(c, L, [[0, { aRx: 1.4, aRe: .3, aRz: -.1 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  const b = show(BR[0], lerp(2.9, 2.3, k), 2.75, -7.3, 0, 1); b.rotation.set(0, PI / 2, 0); b.scale.setScalar(lerp(1, .6, k)); if (k >= 1) b.visible = false;
  NB('1 BRIEF', L, .2, 'gold', .17, .85); NB('JEDEN TAG', L, .55, 'num', .24, .65); orbit(V(2.6, 3.6, -7.4), lerp(17, 15, easeInOut(L.k)), .7, .12, 44); },
  [[.1, 'paper', .6], [.5, 'lid_click', .8]]);
// 14 «Sie zerreißt ihn»: ella saca la carta y la rompe en dos sin mirarla
shot(14.35, 'C', 'punch', L => { haus_(); const c = put(schwarm, 1.6, 0, -6.8, .4); const tear = kk(L, .15, .4); act(c, L, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.3, aRz: -.3, aLe: 1, aRe: 1 }], [.3, { aLx: 1.4, aRx: 1.4, aLz: .5, aRz: .5, aLe: .8, aRe: .8 }]]); cara(c, L.T, { expr: 'angry', mouth: 'grimace', eyes: 'half' });
  if (tear < 1) enMano(BR[1], c, [0, -1, .4], [-1.4, 0, 0], 1); else { enMano(BH[0], c, [0, -1, .4], [-1.4, 0, .3], 1); enMano(BH[1], c, [0, -1, .4], [-1.4, 0, -.3], 1, true); }
  onBody(c, 11, .1, .05, 42, L.k, 9.5); },
  [[.2, 'rip', 1]]);
// 15 «ungelesen»: los pedazos caen al cubo de basura; cartel UNGELESEN en rojo
shot(15.03, 'F', null, L => { haus_(); const t = L.lt; for (let i = 0; i < 2; i++) { const b = show(BH[i], -4.6 + i * .5 + Math.sin(t * 6 + i) * .3, Math.max(2.3, 6 - t * 6), -8.3, 0, 1); b.rotation.set(t * 4 + i, t * 3, 0); }
  const c = put(schwarm, -1.6, 0, -7.6, -.6); act(c, L, [[0, { aRx: .9, aRz: -.4, aRe: .3, aLx: .2 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' });
  NB('UNGELESEN', L, .1, 'red', .2, .9); cam([-3, 4.2, 4.5], [-3.6, 2.4, -8.3], 46); },
  [[0, 'paper', .5], [.5, 'trash_hit', .8]]);
// 16 «aber er denkt:»: el cartero asoma detrás del seto, ojos soñadores
shot(15.87, 'R', null, L => { haus_(); const c = put(post, -6.5, -.6, -8, .5); act(c, L, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1.2, aRe: 1.2, headZ: .2, lean: .1 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile', eyes: 'happy' }); herz(c, L, .1, 2);
  onFace(c, 8, .1, -1, 40, L.k, 7); },
  [[0, 'leaves', .6], [.2, 'sigh', .5]]);
// 17 «„Immerhin hat sie ihn angefasst.“»: se abraza a sí mismo, flotando de felicidad, lluvia de corazones (zoom lento)
shot(16.82, 'Z', 'slow', L => { haus_(); const c = put(post, -4, Math.sin(L.T * 3) * .25 + .3, -7, .3); act(c, L, [[0, 'hug_self']]); cara(c, L.T, { eyes: 'happy', mouth: 'open_smile' }); herz(c, L, 0, 5);
  frage(L, 'Sie hat ihn angefasst! ❤', .15, post, 2.4); onBody(c, 14, .1, .1, 44, L.k, 10); },
  [[0, 'happy_hum', .6], [.4, 'sparkle', .5]]);
// 18 «Mein Opa brachte»: en el salón, Opa avanza con una taza de café humeante, con cuidado; cartel OPA
shot(18.51, 'W', null, L => { stube_(); const c = anda(opa, L, STX - 8, 0, PI / 2 + .3, 1.6, 0, { expr: 'happy', mouth: 'smile' }); act(c, L, [[0, { ...walkP(L.T, 0), aRx: 1.3, aRe: 1.3, aRz: -.1 }]]); enMano(TASSE, c, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  tag(c, 'OPA', kk(L, .1, .4) * 1.3, 3.2); onBody(c, 14, .5, .12, 44, L.k, 12, .2); },
  [[0, 'footsteps_wood', .5], [.3, 'cup_rattle', .5]]);
// 19 «meiner Oma jeden Morgen einen Kaffee»: Opa le ofrece el café a Oma en el sofá; cartel OMA, sol de mañana por la ventana
shot(19.57, 'S', null, L => { stube_(1.1, 36); const o = sit(oma, STX + 2.6, 3.2, 6.2, PI, L, { aLx: .8, aRx: .8, aLe: 1.4, aRe: 1.4 }); cara(o, L.T, { expr: 'neutral', mouth: 'flat' });
  const c = put(opa, STX - .6, 0, 3.4, PI / 2 + .5); act(c, L, [[0, { ...OFFER, aRx: 1.6, lean: .08 }]]); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' }); enMano(TASSE, c, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  tag(o, 'OMA', kk(L, .05, .35) * (1 - kk(L, .36, .42)) * 1.3, 3.2); NB('JEDEN MORGEN', L, .4, 'gold', .17, .7); cam([STX + lerp(5, 6, easeInOut(L.k)), 5.4, lerp(-5, -4, L.k)], [STX + 1.2, 4.6, 5], 50); },
  [[0, 'birds_morning', .4], [.3, 'cup_marble', .5]]);
// 20 «und sie schaute ihn nicht mal an»: Oma mira la tele, Opa con la taza, sonrisa que se apaga
shot(21.25, 'C', null, L => { stube_(1.1, 36); const o = sit(oma, STX + 2.6, 3.2, 6.2, PI, L, { aLx: .8, aRx: .8, aLe: 1.4, aRe: 1.4, headY: .05 }); cara(o, L.T, { expr: 'happy', mouth: 'smile' });
  const c = put(opa, STX - .4, 0, 4, PI / 2 + .4); act(c, L, [[0, OFFER], [.6, { aRx: 1.0, aRe: .8, headX: .25 }]]); cara(c, L.T, { expr: at(L, .5) ? 'sad' : 'worried', mouth: 'wavy' }); enMano(TASSE, c, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  orbit(V(STX + 1.2, 3.6, 5.2), lerp(12, 10.5, L.k), PI + .6, .12, 44); },
  [[.5, 'sad_tone', .5]]);
// 21 «weil sie ihre Serie guckte»: por encima del hombro de Oma, la tele con «LIEBE IN VENEDIG»
shot(22.77, 'R', null, L => { stube_(.9, 20); tele(true); const o = sit(oma, STX, 3.2, 6.2, PI, L, { aLx: .8, aRx: .8, aLe: 1.4, aRe: 1.4 }); cara(o, L.T, { expr: 'happy', mouth: 'o' });
  const e = easeIn(L.k); cam([STX + lerp(1.6, .8, e), lerp(7.2, 6.4, e), lerp(9.8, 7.5, e)], [STX, 5, -10], 48); },
  [[0, 'tv_static', .2], [.1, 'piano_note', .4]]);
