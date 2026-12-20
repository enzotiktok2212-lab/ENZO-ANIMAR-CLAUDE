// ===== A: gancho, pruebas del 1 %, la torre, Falk (0 – 45,7 s) =====
// 1 «In dieser Stadt habe ich immer nur» golpe de zoom sobre el Marktplatz al sol: un balón viene rodando, yo lo paro con UN dedo y sale disparado al cielo
shot(0, 'Z', null, L => { stSet({ c: V(STX, 0, 10) }); put(ich, STX, 0, 6, .15); const k = clamp((L.lt - .95) / .12);
  actuar(ich, L.lt, [[0, lazyP], [.85, flickP(0)], [1.0, flickP(1)]], { T: L.T }); sleepy(ich, L.T); const bx = lerp(STX + 16, STX + .9, clamp(L.lt / 1.0)), by = k > 0 ? 1.1 + k * 40 : 1.1 + Math.abs(Math.sin(L.lt * 9)) * .8;
  show(BALLF, bx, by, 8.4, L.T * 8); for (let i = 0; i < 3; i++) { const c = SCH[i]; put(c, STX + 9 + i * 3.4, 0, 12 - i * 2, -1.9); actuar(c, 0, [[0, i === 0 ? { aRx: 1.2, aRe: .2, lRx: -.6 } : { aLx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: k > 0 ? 'shock' : 'happy', mouth: k > 0 ? 'o' : 'open_smile' }); }
  crowdAt(L, STX, 0, 8, 16, 30, 3, { mode: 'walk', from: 3 }); orb(L.k, V(STX + 2, 3.2, 7), null, [24, .35, .1, 50], [17, .3, .12, 46], easeOut); }, [[.05, 'ball_bounce', .7], [.5, 'ball_bounce', .5], [1.0, 'kick', .9], [1.05, 'whoosh_up', .7]]);
// 2 «1 % meiner Kraft benutzt.» el balón sube por encima de los tejados y se pierde como una estrella; los niños miran arriba. 1 %
shot(1.37, 'W', null, L => { stSet({ c: V(STX, 0, 10) }); const by = 12 + L.lt * 34; show(BALLF, STX + 2, by, -6, L.T * 8); sparks(V(STX + 2, by, -6), L, 0, 24, .6);
  for (let i = 0; i < 4; i++) { const c = SCH[i]; put(c, STX - 4 + i * 3, 0, 14 + (i % 2) * 2, PI + (i - 1.5) * .2); actuar(c, 0, [[0, { headX: -.6, aRx: i % 2 ? 1.8 : .3, aRe: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }
  put(ich, STX + 3, 0, 10, PI - .3); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); cm([STX + 1, 6, 30, STX + 1, 14, 0, 56], [STX + 1, 6, 29, STX + 1, 22, -4, 56], L.k); pct('1 %', (L.T - 1.37) / .25, H * .2); }, [[.1, 'whoosh_far', .6], [.4, 'twinkle', .6]]);
// 3 «Heute hat mich jemand gezwungen,» la arena al anochecer, focos encendidos: una silueta enorme (el director) de espaldas entre el humo, el suelo agrietado
shot(2.91, 'F', 'slow', L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -4, PI); actuar(dir, 0, [[0, { aLx: .1, aRx: .1, aLz: .15, aRz: .15 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry' }); stands(L, { mode: 'shock', n: 26, ang: -PI / 2 });
  DOF = 0; SMOKE.userData.set(V(ARX, 1.2, -8), .6, L.T, { r: 7, h: 3, a: .3 }); cm([ARX + 3, 4, 14, ARX, 7, -4, 46], [ARX + 2, 4.5, 10, ARX, 7.5, -4, 44], L.k, easeIn); }, [[.1, 'wind_dark', .7], [.6, 'crowd_murmur', .4]]);
// 4 «2 %.» golpe: mi cara de cerca, los ojos se abren, estalla el aura dorada. 2 %
shot(3.95, 'C', 'punch', L => { arSet({ dusk: true, c: V(ARX, 0, 0) }); put(ich, ARX, 1.2, 0, 0); actuar(ich, 0, [[0, { aLx: .3, aRx: .3, aLz: .3, aRz: .3, aLe: .4, aRe: .4, crouch: .05 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined', mouth: 'flat' });
  onFace(ich, 3.6, .2, .4, 40, L.k, 3.2); AURA.userData.set(V(ARX, 1.2, 0), L.T, clamp(L.lt / .15), { cam: camera.position }); TL.color.setRGB(1, .8, .4); TL.intensity = 18; TL.position.copy(hp(ich)).add(V(-2, 3, -3)); pct('2 %', L.lt / .2, H * .2); }, [[0, 'power_up', 1], [.1, 'whoosh_up', .6]]);
// 5 «zu benutzen.» onda expansiva dorada barre la arena: arena levantada, el público se agacha
shot(4.63, 'W', null, L => { arSet({ dusk: true }); put(ich, ARX, 1.2, 0, 0); actuar(ich, 0, [[0, { aLx: .3, aRx: .3, aLz: .5, aRz: .5, aLe: .3, aRe: .3, crouch: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined' });
  AURA.userData.set(V(ARX, 1.2, 0), L.T, 1, { big: true, wave: 12 }); stands(L, { mode: 'cover', n: 30 }); cm([ARX - 14, 5, 22, ARX, 5, 0, 52], [ARX - 16, 6, 26, ARX, 5, 0, 54], L.k); }, [[.05, 'boom_deep', .8], [.3, 'wind_gust', .6]]);
// 6 «Mit 1 % habe ich» la arena de día: yo en el centro con las manos en los bolsillos y cuatro rivales tirados a mi alrededor. 1 %
shot(5.29, 'Z', null, L => { arSet(); put(ich, ARX, 1.2, 0, .1); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  [[-4.5, 3, 1.2], [4.2, 4, -1.4], [-3, -4.5, .4], [4.4, -3.5, -2.2]].forEach(([x, z, r], i) => { const c = SCH[10 + i]; lie(c, ARX + x, 1.6, z, r, L, { aLx: .3 + i * .2, aRx: 2.4, lLx: .2, lRx: -.3 }, i % 2 ? .3 : -.3); cara(c, L.T + i, { eyes: 'closed', mouth: 'o', noBlink: true }); });
  stands(L, { mode: 'cheer', n: 28, ang: PI / 2 }); orb(L.k, V(ARX, 3, 0), null, [24, .1, .3, 50], [20, .25, .28, 48]); pct('1 %', (L.T - 5.43) / .25, H * .2); }, [[.1, 'crowd_cheer', .5], [.3, 'groan', .6]]);
// 7 «noch nie einen Kampf verloren.» marcador de la arena: SIEGE 147 · NIEDERLAGEN 0
shot(6.47, 'S', null, L => { arSet(); show(TAFEL, ARX + 16, 16, -24, -.6, 1.4); tafel(['GLÜCKSPILZ', 'SIEGE 147', 'NIEDERLAGEN 0'], '#ffd23f'); const p = V(ARX + 16, 16, -24);
  cm([p.x - 14, p.y - 2, p.z + 28, p.x, p.y, p.z, 46], [p.x - 11, p.y - 1, p.z + 24, p.x, p.y, p.z, 44], L.k); }, [[.1, 'beep', .6], [.5, 'ding_good', .5]]);
// 8 «Aber ich sehe nie so aus, als» patio: un alumno me pega un puñetazo en la cara; yo ni me muevo, manos en los bolsillos, aburrido
shot(7.72, 'W', null, L => { hoSet({ c: V(HOX - 6, 0, 10) }); put(ich, HOX - 6, 0, 10, .6); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); const c = SCH[4]; put(c, HOX - 8.8, 0, 11.8, 2.14);
  const hit = clamp((L.lt - .35) / .12); actuar(c, L.lt, [[0, { aRx: 1, aRe: 1.6, lean: -.1 }], [.35, { aRx: 1.6, aRe: .05, lean: .2 }], [.6, { aRx: .3, aRe: 1.8, lean: -.15, aLx: .6 }]], { T: L.T }); cara(c, L.T, { expr: hit >= 1 ? 'shock' : 'angry', mouth: hit >= 1 ? 'grimace' : 'shout' });
  if (hit >= 1) { sweat(c, L.T); } cm([HOX - 2, 5, 25, HOX - 7.2, 4.6, 10.9, 44], [HOX - 2.6, 5, 23, HOX - 7.2, 4.6, 10.9, 42], L.k); }, [[.47, 'punch', .9], [.6, 'ouch', .6]]);
// 9 «würde ich mich anstrengen.» primer plano: mi cara de sueño, bostezo pequeño; la mano del otro sacudiéndose el dolor detrás
shot(8.98, 'C', null, L => { hoSet({ c: V(HOX - 6, 0, 10) }); put(ich, HOX - 6, 0, 10, .6); actuar(ich, 0, [[0, { ...lazyP, headX: -.08 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired', mouth: L.lt > .4 && L.lt < .8 ? 'o' : 'flat' });
  const c = SCH[4]; put(c, HOX - 9.4, 0, 12.6, 2.3); actuar(c, 0, [[0, { aRx: 1.2 + Math.sin(L.T * 20) * .3, aRe: 1.2, lean: -.1 }]], { T: L.T }); cara(c, L.T, { expr: 'cry', mouth: 'grimace' }); onFace(ich, 3.4, .1, .6, 40, L.k, 3.0); }, [[.4, 'yawn', .7], [.8, 'whimper', .4]]);
// 10 «Deshalb nennt mich die ganze Akademie» el castillo de la academia en la colina al atardecer dorado, estandartes, ventanas encendidas
shot(10.02, 'R', null, L => { bgSet({ gold: true }); cm([BGX - 30, 18, 150, BGX, 48, -50, 50], [BGX - 18, 24, 126, BGX, 50, -50, 48], L.k); }, [[.1, 'bells_far', .6], [.5, 'birds', .4]]);
// 11 «nur Glückspilz.» patio: un corro de alumnos me señala riéndose: «GLÜCKSPILZ!»
shot(11.24, 'I', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(ich, HOX, 0, 20, 0); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T, { eyes: 'half' });
  for (let i = 0; i < 6; i++) { const c = SCH[20 + i], a = -1.1 + i * .44; const a2 = PI - 1.0 + i * .4; put(c, HOX + Math.sin(a2) * 8, 0, 20 + Math.cos(a2) * 8, a2 + PI); actuar(c, 0, [[0, i % 2 ? { aRx: 1.6, aRe: .1, lean: .1 } : { aLx: .7, aRx: .7, aLe: 1.6, aRe: 1.6, lean: .12 + Math.sin(L.T * 12 + i) * .05 }]], { T: L.T }); laughF(c, L.T + i); }
  orb(L.k, V(HOX, 3.4, 18), null, [24, .25, .22, 48], [21, .15, .2, 46]); bubble(SCH[22], 'GLÜCKSPILZ!', (L.lt - .1) / .2); }, [[.1, 'kids_laugh', .7]]);
// 12 «Im Trainingskampf musste ich niesen.» gimnasio: combate en el tapiz verde; mi rival ataca, a mí me pica la nariz
shot(12.12, 'W', null, L => { haSet(); put(ich, HAX - 2, .3, 2, .9); const sn = clamp((L.lt - .9) / .2); actuar(ich, L.lt, [[0, { ...lazyP, headX: -.15 }], [.8, { aLx: .4, aRx: .4, headX: -.35, lean: -.1 }], [1.1, { aLx: .4, aRx: .4, headX: .25, lean: .15 }]], { T: L.T }); cara(ich, L.T, { expr: sn > 0 ? 'tired' : 'confused', eyes: L.lt > .6 ? 'closed' : undefined, mouth: L.lt > .6 && L.lt < 1.05 ? 'o' : 'flat' });
  const c = riese; put(c, HAX + 5, .3, 4.5, -2.1); c.root.scale.setScalar(1.0); actuar(c, 0, [[0, { aLx: 1.3, aRx: 1.5, aLe: 1.8, aRe: 1.8, crouch: .1, lean: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'angry', mouth: 'shout' });
  for (let i = 0; i < 6; i++) { const s = SCH[30 + i]; sit(s, HAX - 14 + i * 4.4, 2.1, 22, PI, L, { aLx: .4, aRx: .4 }); cara(s, L.T + i, { expr: 'neutral' }); }
  cm([HAX + 2, 6, 22, HAX + 1.5, 4.5, 3, 46], [HAX + 2, 6, 19, HAX + 1.5, 4.5, 3, 44], L.k); }, [[.1, 'gym_squeak', .6], [.9, 'sniff', .8]]);
// 13 «Mein Gegner flog aus dem Ring.» ¡ACHÍS! la onda del estornudo lanza al rival por encima de los bancos
shot(13.65, 'C', 'punch', L => { haSet(); put(ich, HAX - 2, .3, 2, .9); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, headX: .3, lean: .18 }]], { T: L.T }); cara(ich, L.T, { eyes: 'closed', mouth: 'o', noBlink: true });
  const t = L.lt, c = riese; c.root.scale.setScalar(1.0); put(c, HAX + 5 + t * 14, .3 + 9 * t - 7 * t * t * 1.4, 4.5 + t * 4, -2.1); c.root.rotation.z = -t * 6; actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .6, aRz: .6, lLx: .6, lRx: -.4 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'grimace' });
  dust(V(HAX + 4, 4, 4), L.t0, L.T, 8, .7); for (let i = 0; i < 5; i++) { const s = SCH[30 + i]; sit(s, HAX + 2 + i * 4.4, 2.1, -22, 0, L, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.12 }); cara(s, L.T + i, { expr: 'shock', mouth: 'o' }); }
  const rp = riese.root.position; cam([rp.x - 4, 7, rp.z + 24], [rp.x - 3, 4.5, rp.z], 54); }, [[0, 'sneeze', 1], [.1, 'whoosh', .7], [.7, 'crash_wood', .7]]);
// 14 «Glückspilz.» dos alumnos en el banco se miran: «Glückspilz…»
shot(15.22, 'F', null, L => { haSet(); for (let i = 0; i < 2; i++) { const s = SCH[36 + i]; sit(s, HAX - 2 + i * 4, 2.1, 22, PI + (i ? .4 : -.4), L, { aLx: .4, aRx: i ? 1 : .4, aRe: i ? 1.5 : .6 }); cara(s, L.T + i, { expr: 'sus', mouth: i ? 'talk' : 'flat' }); }
  cm([HAX, 6, 13, HAX, 4.5, 22, 42], [HAX + 1, 6, 12, HAX, 4.5, 22, 40], L.k); bubble(SCH[37], 'Glückspilz…', (L.lt - .05) / .2); }, [[.05, 'whisper', .7]]);
// 15 «Ein Feuerball flog auf» un alumno lanza una bola de fuego desde la otra punta del tapiz
shot(15.77, 'W', null, L => { haSet(); const c = SCH[6]; put(c, HAX + 8, .3, -3, -1.3); actuar(c, 0, [[0, { aRx: 1.6, aLx: 1.6, aRe: .1, aLe: .1, lean: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'determined', mouth: 'shout' });
  put(ich, HAX - 6, .3, 1, 1.6); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); const t = clamp(L.lt / 1.1); POST.push(() => FIRE.userData.ball(V(lerp(HAX + 6, HAX - 1, t), 5.2, lerp(-2.5, .4, t)), 1.3, L.T));
  cm([HAX + 14, 5, 10, HAX + 2, 5, -1, 48], [HAX + 12, 5, 9, HAX, 5, 0, 46], L.k); }, [[0, 'fire_whoosh', .8], [.3, 'fire_crackle', .6]]);
// 16 «mein Gesicht zu.» la bola de fuego a un palmo de mi cara; yo ni parpadeo
shot(16.89, 'C', null, L => { haSet(); put(ich, HAX - 6, .3, 1, 1.6); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); const h = hp(ich); POST.push(() => FIRE.userData.ball(V(h.x + 2.6 - L.lt * .8, h.y, h.z), 1.1, L.T, { light: 60 }));
  onFace(ich, 4.6, .2, -3.6, 44, L.k, 4.2); }, [[0, 'fire_crackle', .8]]);
// 17 «Ich habe ihn ausgepustet» soplo: la bola se encoge hasta un hilito de humo
shot(17.65, 'Z', null, L => { haSet(); put(ich, HAX - 6, .3, 1, 1.6); actuar(ich, 0, [[0, { ...lazyP, headX: .05 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired', mouth: L.lt > .3 && L.lt < .9 ? 'o' : 'flat' }); const h = hp(ich), k = clamp((L.lt - .35) / .5);
  if (k < 1) POST.push(() => FIRE.userData.ball(V(h.x + 2.2, h.y, h.z), 1.1 * (1 - k), L.T, { light: 60 * (1 - k) })); if (k > 0) SMOKE.userData.set(V(h.x + 2.4, h.y - 1, h.z), .2 + k * .2, L.T, { r: .6, h: 3, s: .08, a: .5 });
  onFace(ich, 4.8, .2, -3.8, 44, L.k, 4.4); }, [[.35, 'blow', .9], [.7, 'fizzle', .7]]);
// 18 «wie eine Geburtstagskerze.» inserto: tarta con una vela que se apaga de un soplo (pequeño humo)
shot(18.69, 'I', null, L => { meSet(); show(CAKE, MEX - 18, 4.5, -10, 0, 1); KERZE.visible = true; KERZE.position.set(MEX - 18, 6.1, -10); KERZE.scale.setScalar(1); const off = L.lt > .45; KERZE.userData.flame.visible = !off; TL.intensity = off ? 0 : 30; TL.position.set(MEX - 18, 8.4, -9);
  if (off) SMOKE.userData.set(V(MEX - 18, 7, -10), .3, L.T, { r: .2, h: 2, s: .05, a: .4 }); cm([MEX - 18, 8.4, -2, MEX - 18, 6.4, -10, 40], [MEX - 18, 8, -3, MEX - 18, 6.4, -10, 38], L.k); }, [[.45, 'blow', .7], [.6, 'party_horn', .4]]);
// 19 «So ein Glückspilz.» los alumnos en las espalderas boquiabiertos
shot(19.98, 'W', null, L => { haSet(); for (let i = 0; i < 5; i++) { const s = SCH[38 + i]; put(s, HAX - 34, 0, -6 + i * 3.2, PI / 2 + (i - 2) * .1); actuar(s, 0, [[0, i % 2 ? GEST.shock : { aRx: 2.2, aRe: 1.5, aLx: .3 }]], { T: L.T }); cara(s, L.T + i, { expr: 'shock', mouth: 'o' }); }
  cm([HAX - 22, 6, 10, HAX - 34, 4.5, 0, 46], [HAX - 21, 6, 8, HAX - 34, 4.5, 0, 44], L.k); bubble(SCH[40], 'So ein Glückspilz!', (L.lt - .1) / .2); }, [[.1, 'crowd_gasp', .6]]);
// 20 «Beim Kraftmesser» el Kraftmesser rojo con su pantalla; fila de alumnos, yo el último bostezando
shot(20.93, 'S', null, L => { haSet({ c: V(HAX + 22, 0, -6) }); HA.km.userData.set(Math.min(312, L.lt * 400)); for (let i = 0; i < 3; i++) { const s = SCH[43 + i]; put(s, HAX + 16 - i * 4, 0, -2 + i * 1.6, 1.2); actuar(s, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(s, L.T + i, { expr: 'happy' }); }
  put(riese, HAX + 21, 0, -5.4, PI); riese.root.scale.setScalar(1); actuar(riese, L.lt, [[0, { aRx: 2.4, aRe: 1.4 }], [.3, { aRx: 1.6, aRe: .1, lean: .2 }]], { T: L.T }); cara(riese, L.T, { expr: 'angry', mouth: 'shout' });
  put(ich, HAX + 4, 0, 4, 1); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); cm([HAX + 8, 9, 22, HAX + 18, 8, -8, 46], [HAX + 10, 9, 20, HAX + 19, 8, -8, 44], L.k); }, [[.3, 'punch', .7], [.4, 'arcade_bell', .7]]);
// 21 «habe ich nur draufgetippt.» primer plano: mi índice toca la almohadilla, apenas
shot(22.04, 'C', null, L => { haSet({ c: V(HAX + 22, 0, -6) }); HA.km.userData.set(0); put(ich, HAX + 22, 0, -4.6, PI); const k = clamp((L.lt - .25) / .2); actuar(ich, L.lt, [[0, flickP(0)], [.25, flickP(.7)], [.45, flickP(.75)]], { T: L.T }); sleepy(ich, L.T);
  cm([HAX + 31, 6.6, -5.6, HAX + 21.6, 6, -6.2, 42], [HAX + 30, 6.5, -5.7, HAX + 21.6, 6, -6.2, 40], L.k); }, [[.4, 'tap', .9]]);
// 22 «Die Anzeige ist explodiert.» los números suben a toda velocidad: 999 → ERR, la pantalla revienta en chispas
shot(22.98, 'F', 'punch', L => { haSet({ c: V(HAX + 22, 0, -6) }); const b = clamp((L.lt - .55) / .9); HA.km.userData.set(Math.min(999, L.lt * 2200), b, L.T); sparks(V(HAX + 22, 11, -7.5), L, .55, 70, 1);
  put(ich, HAX + 22, 0, -3.6, PI); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); cm([HAX + 22, 8.5, 10, HAX + 22, 9.5, -8, 46], [HAX + 22, 9, 8, HAX + 22, 10, -8, 44], L.k); }, [[.1, 'counter_fast', .8], [.55, 'explosion_small', 1], [.7, 'glass_break', .6]]);
// 23 «Der Lehrer meinte:» el profesor de deportes, silbato al cuello, rascándose la cabeza delante de la máquina humeante
shot(24.5, 'W', null, L => { haSet({ c: V(HAX + 22, 0, -6) }); HA.km.userData.set(0, 1.2, L.T); SMOKE.userData.set(V(HAX + 22, 10, -7), .35, L.T, { r: 2, h: 6, s: .3, a: .6 }); put(lehrer, HAX + 18, 0, -3, .5);
  actuar(lehrer, 0, [[0, { aRx: 2.6, aRe: 2, aRz: .3, headZ: .15, aLx: .3 }]], { T: L.T }); cara(lehrer, L.T, { expr: 'confused', mouth: 'flat' }); onBody(lehrer, 13, .4, .1, 42, L.k, 11.5); }, [[.1, 'hmm', .7]]);
// 24 «Wackelkontakt.» encoge los hombros: «WACKELKONTAKT.»
shot(25.32, 'C', null, L => { haSet({ c: V(HAX + 22, 0, -6) }); put(lehrer, HAX + 18, 0, -3, .5); actuar(lehrer, 0, [[0, { aLx: .5, aRx: .5, aLz: .6, aRz: .6, aLe: 1.4, aRe: 1.4, headZ: .1 }]], { T: L.T }); talk(lehrer, L.T, L.t0, L.t1, 'confused');
  onFace(lehrer, 4.4, 0, .5, 42, L.k, 4); bubble(lehrer, 'WACKELKONTAKT.', (L.lt - .05) / .2, 1.6); }, [[.05, 'shrug', .6]]);
// 25 «Wenn 1 % das schafft,» yo me voy con las manos en los bolsillos, detrás la máquina echando humo. 1 %
shot(25.94, 'S', null, L => { haSet({ c: V(HAX + 14, 0, 0) }); HA.km.userData.set(0, 1.2, L.T); SMOKE.userData.set(V(HAX + 22, 10, -7), .4, L.T, { r: 2, h: 6, s: .3, a: .6 }); walk(ich, L, HAX + 18, -2, 2.4, 2.6, 0, 'tired'); ich.root.rotation.y = 2.4; cara(ich, L.T, { expr: 'tired' });
  cm([HAX + 4, 6, 12, HAX + 18, 6, -4, 46], [HAX + 5, 6, 11, HAX + 16, 6, -2, 44], L.k); pct('1 %', (L.T - 26.0) / .25, H * .2); }, [[.1, 'footsteps', .6], [.5, 'smoke_hiss', .4]]);
// 26 «stell dir 100 vor.» zoom lento a mis ojos; 100 % en rojo dorado
shot(27.04, 'Z', 'slow', L => { haSet(); put(ich, HAX, .3, 0, 0); actuar(ich, 0, [[0, lazyP]], { T: L.T }); cara(ich, L.T, { expr: 'determined', mouth: 'flat' }); onFace(ich, 3.6, .2, 0, 40, L.k, 2.6); pct('100 %', (L.T - 27.22) / .25, H * .13, 'red', 1.6); }, [[.1, 'heartbeat', .7]]);
// 27 «Und es gibt einen Grund, warum ich nie mehr benutze.» la plaza de la ciudad: la cámara sube hacia la torre de la iglesia, torcida
shot(27.7, 'R', 'slow', L => { stSet({ gold: true, c: V(STX - 30, 0, -60) }); crowdAt(L, STX - 10, -40, 10, 6, 22, 7, { mode: 'walk' }); cm([STX + 30, 5, -20, STX - 46, 36, -58, 50], [STX + 18, 10, -34, STX - 46, 56, -58, 46], L.k); }, [[.2, 'bells_far', .5]]);
// 28 «Mit 5 Jahren war ich einmal richtig wütend.» recuerdo (sepia): yo con 5 años en la plaza, mi helado en el suelo, rabia
shot(29.84, 'B', null, L => { stSet({ c: V(STX, 0, 0) }); grade.uniforms.sepia.value = .7; put(klein, STX, 0, 0, .2); actuar(klein, 0, [[0, { aLx: .4, aRx: .4, aLz: .3, aRz: .3, aLe: 1.6, aRe: 1.6, crouch: .05, headX: .1 }]], { T: L.T }); cara(klein, L.T, { expr: 'angry', mouth: 'shout' }); tears(klein, L.T);
  show(ICE, STX + 2.2, .25, .6, .4, .8); onBody(klein, 14, .35, .08, 42, L.k, 13, null, 3.2); badge('tag', '5 JAHRE', W / 2, H * .15, (L.lt - .1) / .25); }, [[.1, 'kid_cry', .6]]);
// 29 «Ich habe mit dem Fuß aufgestampft.» el piececito pisa fuerte: los adoquines se rajan en círculo, polvo
shot(32.16, 'C', 'punch', L => { stSet({ c: V(STX, 0, 0) }); grade.uniforms.sepia.value = .7; put(klein, STX, 0, 0, .2); const k = clamp((L.lt - .6) / .1); actuar(klein, L.lt, [[0, { lRx: -1.2, lRk: 1.4, aLx: .6, aRx: .6, lean: -.05 }], [.6, { lRx: 0, lRk: 0, aLx: .3, aRx: .3, crouch: .12 }]], { T: L.T }); cara(klein, L.T, { expr: 'angry', mouth: 'shout' });
  if (k > 0) { AURA.userData.set(V(STX, 0, 0), L.T, .25, { wave: 8, s: .5, cam: camera.position }); dust(V(STX, 0, 0), L.t0 + .6, L.T, 8, .5); } cm([STX + 4, 2, 6, STX, 1, 0, 44], [STX + 3.5, 1.8, 5.4, STX, 1, 0, 42], L.k); }, [[.6, 'stomp', 1], [.65, 'rumble', .8]]);
// 30 «Mit 3 %.» toda la plaza tiembla: gente que cae, palomas que salen volando. 3 %
shot(33.78, 'W', null, L => { stSet(); grade.uniforms.sepia.value = .7; SHAKE = .8; crowdAt(L, STX, 0, 12, 8, 26, 9, { mode: 'shock' }); put(klein, STX, 0, 0, .2); actuar(klein, 0, [[0, { aLx: .3, aRx: .3, crouch: .1 }]], { T: L.T }); cara(klein, L.T, { expr: 'shock', mouth: 'o' });
  cm([STX + 18, 14, 34, STX, 4, -6, 52], [STX + 20, 15, 38, STX, 4, -6, 54], L.k); pct('3 %', (L.T - 33.88) / .25, H * .2); }, [[0, 'earthquake', .9], [.3, 'crowd_scream', .5]]);
// 31 «Seitdem steht der Kirchturm» la torre de la iglesia se inclina crujiendo (sepia que se va)
shot(34.69, 'Z', null, L => { stSet({ c: V(STX - 46, 0, -58) }); grade.uniforms.sepia.value = .7 * (1 - L.k); KIRCHE.userData.tilt(lerp(0, .12, easeOut(clamp(L.lt / .6)))); cm([STX + 24, 8, -40, STX - 46, 44, -58, 52], [STX + 22, 8, -42, STX - 46, 44, -58, 50], L.k); }, [[0, 'creak_big', 1], [.4, 'rubble', .6]]);
// 32 «unserer Stadt schief.» hoy: turistas haciendo fotos a la torre torcida; yo paso por delante mirando al suelo
shot(35.85, 'S', null, L => { stSet({ c: V(STX - 30, 0, -70) }); for (let i = 0; i < 4; i++) { const c = SCH[46 + i]; put(c, STX - 14, 0, -66 + i * 3.4 + (i % 2), -PI / 2 + (i - 1.5) * .15); actuar(c, 0, [[0, { aLx: 1.6, aRx: 1.6, aLe: 1.3, aRe: 1.3, headX: -.3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  walk(ich, L, STX - 6, -50, PI, 2, 0, 'worried'); cm([STX + 10, 5, -48, STX - 30, 22, -58, 50], [STX + 9, 5, -49, STX - 32, 24, -58, 50], L.k); }, [[.1, 'camera_shutter', .7], [.6, 'camera_shutter', .5]]);
// 33 «Deshalb will ich nur eins:» yo ante la puerta del castillo, mirando arriba
shot(36.76, 'W', null, L => { bgSet({ c: V(BGX, 25, -30) }); put(ich, BGX + 2, 25.8, -26, PI + .2); actuar(ich, 0, [[0, { aLx: .2, aRx: .2, headX: -.35 }]], { T: L.T }); cara(ich, L.T, { expr: 'warm' }); cm([BGX + 8, 30, -12, BGX, 36, -40, 50], [BGX + 7, 31, -13, BGX, 37, -40, 48], L.k); }, [[.1, 'birds', .5]]);
// 34 «meinen Abschluss machen,» en el patio, con toga imaginada: me sueño con el diploma en la mano y confeti
shot(37.69, 'I', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(ich, HOX, 0, 20, 0); actuar(ich, 0, [[0, { aRx: 2.4, aRe: .4, aLx: .3 }]], { T: L.T }); grin(ich, L.T); inHand(ROLLE, ich, 'R', [0, .2, 0], 1.3); confetti(V(HOX, 4, 20), L.t0, L.T, 60, .8); onBody(ich, 18, .2, .04, 42, L.k, 16.5); badge('gold', 'ABSCHLUSS', W / 2, H * .15, (L.lt - .1) / .25); }, [[.1, 'fanfare_small', .6], [.3, 'confetti', .5]]);
// 35 «ohne etwas kaputt zu machen.» choco la mano con un compañero muy suave… y él da tres vueltas
shot(38.67, 'C', null, L => { hoSet({ c: V(HOX + 4, 0, 20) }); put(ich, HOX + 2, 0, 20, 1.3); actuar(ich, L.lt, [[0, { aRx: 1.8, aRe: .5 }], [.2, { aRx: 1.6, aRe: .3, aRz: -.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace' }); const c = SCH[24]; const sp = clamp((L.lt - .2) / .7);
  put(c, HOX + 6.4, 0, 20.4, -1.6 + easeOut(sp) * 18.8); actuar(c, 0, [[0, { aLx: 2, aLe: .4, aRx: .9, aRz: .8, lean: -.05 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); cm([HOX + 4.2, 5, 36, HOX + 4.2, 4.2, 20, 44], [HOX + 4.2, 5, 34, HOX + 4.2, 4.2, 20, 42], L.k); }, [[.2, 'clap_hand', .8], [.3, 'spin', .7]]);
// 36 «Aber Falk,» Falk entra en el patio a cámara lenta con su chaqueta de campeón, dos seguidores detrás
shot(39.73, 'F', 'punch', L => { hoSet({ gold: true, c: V(HOX, 0, 0) }); walk(falk, L, HOX, -10, 0, 2.4, 0, 'smug'); grin(falk, L.T); for (let i = 0; i < 2; i++) { walk(SCH[26 + i], L, HOX + (i ? 4 : -4), -14, 0, 2.4, i + 1, 'smug'); }
  cm([HOX + 2, 3.5, 6, HOX, 5, -8, 44], [HOX + 1.5, 3.6, 7.5, HOX, 5.2, -6, 44], L.k); badge('tag', 'FALK', W / 2, H * .2, (L.lt - .1) / .25); }, [[0, 'impact', .6], [.1, 'bass_drop', .6]]);
// 37 «der Sohn des Direktors,» el director en su palco, quieto, mirando hacia abajo
shot(40.38, 'S', null, L => { arSet(); const p = AR.VIPP; FILL.intensity = 40; sit(dir, p.x, p.y + 1.4, p.z, 0, L, { aLx: .7, aRx: .7, aLe: 1.3, aRe: 1.3 }); cara(dir, L.T, { expr: 'neutral' }); cm([p.x + 3, p.y + 5, p.z + 22, p.x, p.y + 5.5, p.z, 42], [p.x + 2.4, p.y + 5.2, p.z + 19, p.x, p.y + 5.5, p.z, 40], L.k); }, [[.1, 'low_drone', .6]]);
// 38 «will mich rauswerfen lassen.» Falk me señala la salida del castillo; yo con la mochila
shot(41.28, 'W', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(falk, HOX + 3, 0, 19, -.9); actuar(falk, 0, [[0, { aRx: 1.6, aRz: -.5, aRe: .1, aLx: .3 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'smug'); put(ich, HOX - 2.5, 0, 22, 1.1); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  orb(L.k, V(HOX, 3.4, 20.5), null, [20, .1, .14, 44], [17.5, .05, .14, 42]); bubble(falk, 'RAUS!', (L.lt - .2) / .2); }, [[.2, 'scoff', .7]]);
// 39 «Er ist ungeschlagen.» Falk levanta un trofeo dorado en la arena; vítores. UNGESCHLAGEN
shot(42.32, 'Z', null, L => { arSet(); put(falk, ARX, 1.2, 0, 0); actuar(falk, 0, [[0, { aRx: 2.9, aRe: .2, aRz: .1, aLx: .3, aLz: .2 }]], { T: L.T }); grin(falk, L.T); inHand(POKAL, falk, 'R', [0, .6, 0], 1); confetti(V(ARX, 4, 0), L.t0, L.T, 60, .8);
  stands(L, { mode: 'cheer', n: 30 }); onBody(falk, 16, .2, .2, 44, L.k, 14); badge('gold', 'UNGESCHLAGEN', W / 2, H * .2, (L.lt - .1) / .25); }, [[.1, 'crowd_cheer', .6], [.3, 'confetti', .5]]);
// 40 «Seine Kraft ist ein Feuerdrache,» el Feuerdrache surge detrás de Falk entre llamas, abre las alas: zoom lento
shot(43.28, 'C', 'slow', L => { arSet({ dusk: false }); const r = easeOut(clamp(L.lt / 1.1)); dra(ARX, 1.2, -10, 0, L, { s: .55, rise: -6 + r * 6, jaw: .5, pitch: 0, spread: .4 + r * .6, flap: .3 }); put(falk, ARX, 1.2, 6, 0); actuar(falk, 0, [[0, { aLx: .5, aRx: .5, aLz: .6, aRz: .6, aLe: .3, aRe: .3 }]], { T: L.T }); grin(falk, L.T);
  stands(L, { mode: 'shock', n: 24, ang: PI / 2 }); cm([ARX - 26, 7, 18, ARX - 2, 11, -4, 56], [ARX - 23, 7, 16, ARX - 2, 11.5, -4, 54], L.k, easeIn); }, [[.1, 'dragon_roar', 1], [.4, 'fire_whoosh', .7]]);
// 41 «so groß wie ein Bus.» el dragón junto al autobús escolar amarillo: más grande que él
shot(44.6, 'W', null, L => { stSet({ gold: true, c: V(STX, 0, 0) }); show(BUS, STX - 14, 0, 4, .05, 1); dra(STX + 14, 0, 0, -.25, L, { s: .55, jaw: .3, pitch: .2 }); crowdAt(L, STX, 20, 8, 4, 12, 11, { mode: 'shock' }); cm([STX + 2, 9, 54, STX + 4, 11, 0, 64], [STX + 3, 9, 52, STX + 4, 11, 0, 62], L.k); }, [[.1, 'bus_horn', .6], [.4, 'dragon_growl', .7]]);
