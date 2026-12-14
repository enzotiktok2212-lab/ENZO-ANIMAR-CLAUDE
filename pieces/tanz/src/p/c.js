// ---------- c: Opa y los cuatro bailes, la promesa, el funeral, ES bosteza (44 – 67,6 s) ----------
// 38 «Opa hat mir»: el salón de Opa; él baila con su gorra y Leo lo mira con los ojos brillantes
shot(44.02, 'W', null, L => { stubeS(L); dput(opa, OSX - 1.5, 0, 2, .25, 'savage', L, 44.02, { expr: 'happy' }); pose(leo, OSX + 1.7, 0, 3.4, -.5, L, { aLx: .3, aRx: .3, headX: -.1 }, 'happy', { mouth: 'open_smile' });
  cm([OSX, 5.2, 17, OSX, 3.4, 2, 46], [OSX, 5, 15.5, OSX, 3.4, 2, 44], L.k); sh(V(OSX, 0, 0), 30); },
  [[0, 'room_tone', .4], [.3, 'laugh_old', .4]]);
// 39 «alle vier Tänze beigebracht.»: los dos bailan a la vez; aparecen 1, 2, 3, 4
shot(45.1, 'S', null, L => { stubeS(L); dput(opa, OSX - 1.6, 0, 2, .3, ['savage', 'zahnarzt', 'dackel', 'rightfoot'][Math.min(3, Math.floor(L.lt / .37))], L, 45.1, { expr: 'happy' });
  dput(leo, OSX + 1.6, 0, 2, -.3, ['savage', 'zahnarzt', 'dackel', 'rightfoot'][Math.min(3, Math.floor(L.lt / .37))], L, 45.1, { expr: 'happy', off: .1 });
  for (let i = 0; i < 4; i++) if (L.lt > i * .35) badge('num', String(i + 1), W * (.2 + i * .2), H * .2, (L.lt - i * .35) / .2, 1, .8);
  cm([OSX, 5.2, 17, OSX, 3.4, 2, 46], [OSX, 5, 15.5, OSX, 3.4, 2, 44], L.k); sh(V(OSX, 0, 0), 30); },
  [[0, 'pop', .5], [.35, 'pop', .5], [.7, 'pop', .5], [1.05, 'pop', .5]]);
// 40 «Und dazu einen fünften.»: Opa se agacha y se lo susurra al oído; un «5» dorado brilla entre los dos
shot(46.56, 'I', null, L => { stubeS(L); pose(opa, OSX - 1.6, 0, 3, .9, L, { lean: .25, aRx: 1.9, aRz: -.5, aRe: 2.0, headX: .1 }, 'warm', { mouth: 'o' }); pose(leo, OSX + 1.6, 0, 3, -.9, L, { headZ: -.15 }, 'shock', { mouth: 'o' });
  badge('gold', '5', W / 2, H * .3, L.lt / .3, 1, 1.4);
  cm([OSX, 5.8, 15, OSX, 4.4, 3, 46], [OSX, 5.6, 13.5, OSX, 4.4, 3, 44], L.k); sh(V(OSX, 0, 0), 24); },
  [[0, 'whisper', .6], [.2, 'sparkle', .5]]);
// 41 «Aber den durfte ES niemals sehen.»: al atardecer, sobre los tejados, ES gira la cabeza hacia cámara: el ojo brilla
shot(47.92, 'C', 'punch', L => { talS(L, 'dusk'); const k = clamp(L.lt / .8); giant(TX, 0, -10, 9, 0, null, L.T, { jaw: .1, pupil: lerp(1, .6, k), look: [lerp(-.6, 0, k), 0] }, { pose: { headY: lerp(.7, 0, easeOut(k)), aLx: .2, aRx: .2, aLz: .2, aRz: .2 } });
  ES.eye.children[0].material.emissiveIntensity = 1.2; POST.push(() => { ES.eye.children[0].material.emissiveIntensity = .35; });
  const e = eyeW(); cm([e.x + 6, e.y - 18, e.z + 120, e.x, e.y - 6, e.z, 40], [e.x + 4, e.y - 14, e.z + 96, e.x, e.y - 5, e.z, 38], L.k); sh(V(TX, 0, 40), 160); },
  [[0, 'braam_short', .6], [.3, 'creepy_ting', .5]]);
// 42 «sehen.»: Opa se lleva el dedo a los labios: «PSST!»
shot(49.0, 'F', null, L => { stubeS(L); pose(opa, OSX, 0, 3, 0, L, { aRx: 1.5, aRz: -.55, aRe: 2.05, headX: .05 }, 'sus', { mouth: 'o' }); bubble(opa, 'PSST!', L.lt / .3, 1.8);
  onFace(opa, 5.5, .3, .5, 42, L.k, 4.6); sh(V(OSX, 0, 0), 24); },
  [[0, 'shh', .6]]);
// 43 «Das musste ich ihm versprechen.»: primerísimo plano: el meñique de Leo engancha el de Opa
shot(50.14, 'Z', null, L => { stubeS(L); pose(opa, OSX - 1.7, 0, 3, PI / 2, L, { aRx: 1.25, aRz: -.15, aRe: .5, headX: .2 }, 'warm', { mouth: 'smile' }); pose(leo, OSX + 1.7, 0, 3, -PI / 2, L, { aLx: 1.35, aLz: -.1, aLe: .4, headX: -.2 }, 'determined', { mouth: 'flat' });
  const a = wpos(opa.aR.hand), b = wpos(leo.aL.hand), c = a.clone().lerp(b, .5); cm([c.x + .3, c.y + 1.4, c.z + 5.6, c.x, c.y + .2, c.z, 42], [c.x + .2, c.y + 1.2, c.z + 4.4, c.x, c.y + .2, c.z, 40], L.k); sh(c, 16); },
  [[.2, 'hug', .5], [.6, 'sparkle', .4]]);
// 44 «Doch dann, an einem Freitag,»: puerta del cementerio; gente de negro entra; cartel FREITAG
shot(51.49, 'B', null, L => { friedS(L, 'day'); const G0 = V(FHX, 0, 25); crowdBox(L, FHX - 8, FHX + 8, 30, 44, 6, 3, { list: EX.slice(0, 6), mode: 'walk', dir: PI, ry: PI, speed: 2, expr: 'sad' });
  badge('tag', 'FREITAG', W / 2, H * .18, L.lt / .3, 1, 1);
  cm([FHX + 4, 7, 60, FHX, 9, 22, 50], [FHX + 2, 7, 54, FHX, 9, 22, 48], L.k); sh(G0, 40); },
  [[0, 'bell_far', .6], [.4, 'gravel_steps', .4]]);
// 45 «ist Opa gestorben.»: Leo, solo, delante del ataúd con la gorra de Opa; cae una lágrima
shot(52.9, 'S', null, L => { friedS(L, 'day'); const l = pose(leo, FHX + .5, 0, 1, PI, L, { headX: .3, aLx: .1, aRx: .1 }, 'cry', { mouth: 'flat' }); tears(l, L.T, 0);
  cm([FHX + 1.2, 5.4, -6, FHX + .5, 4, 1, 44], [FHX + 1, 5.2, -4.8, FHX + .5, 4, 1, 42], L.k); sh(V(FHX, 0, -4), 24); },
  [[0, 'sad_tone', .6], [.5, 'sniff', .5]]);
// 46 «Die ganze Stadt kam.»: plano general: el cementerio lleno de gente con paraguas negros al sol
shot(54.51, 'W', null, L => { friedS(L, 'day'); pose(leo, FHX + .5, 0, 1, PI, L, { headX: .3 }, 'sad');
  crowdBox(L, FHX - 22, FHX + 22, 6, 26, 24, 5, { list: EX.slice(0, 24), mode: 'look', face: V(FHX, 3, -7), expr: 'sad', mouth: 'flat' });
  cm([FHX + 8, 22, -26, FHX, 2, 12, 52], [FHX + 5, 20, -22, FHX, 2, 12, 50], L.k); sh(V(FHX, 0, 10), 50); },
  [[0, 'crowd_murmur', .4], [.4, 'birds', .3]]);
// 47 «Sogar die Nachtschicht.»: los de la Nachtschicht, con casco en la mano y chaleco reflectante
shot(55.82, 'R', null, L => { friedS(L, 'day'); SCH.forEach((c, i) => pose(c, FHX - 6 + i * 4, 0, 14 + (i % 2), PI + (i - 1.5) * .1, L, { aRx: .9, aRz: -.5, aRe: 1.6, headX: .2 }, 'sad', { mouth: 'flat' }));
  cm([FHX - 1, 6, 2, FHX, 4.5, 15, 50], [FHX, 5.6, 4, FHX, 4.5, 15, 48], L.k); sh(V(FHX, 0, 14), 24); },
  [[0, 'radio_chatter', .3], [.5, 'sigh', .4]]);
// 48 «Das mit deinem Opa tut mir so leid.»: una vecina le pone la mano en el hombro a Leo
shot(56.96, 'S', null, L => { friedS(L, 'day'); const w = pose(EX[1], FHX - 1.4, 0, 2.6, PI - .35, L, { aLx: 1.4, aLz: -.6, aLe: .4, headX: .2 }, 'sad', { mouth: kitLips(L.T, spoken(56.9, 58.7)) || 'flat' });
  pose(leo, FHX + 1.2, 0, 1.6, PI + .3, L, { headX: .25 }, 'sad', { mouth: 'flat' });
  cm([FHX, 5.6, -10, FHX, 4.2, 2, 46], [FHX, 5.4, -8.5, FHX, 4.2, 2, 44], L.k); sh(V(FHX, 0, 2), 24); },
  [[0, 'cloth', .4]]);
// 49 «Moment mal.»: golpe: la cara de Leo se queda helada
shot(58.91, 'C', 'punch', L => { friedS(L, 'day'); pose(leo, FHX + .8, 0, 1.6, PI, L, { headX: -.05, aLx: .4, aRx: .4 }, 'shock', { eyes: 'wide', mouth: 'o' });
  const h = hp(leo); cm([h.x + .6, h.y + 1, h.z - 5.2, h.x, h.y + .5, h.z, 40], [h.x + .4, h.y + .9, h.z - 4.2, h.x, h.y + .5, h.z, 38], L.k); sh(V(FHX, 0, 2), 20); },
  [[0, 'freeze', .6], [.1, 'heartbeat', .5]]);
// 50 «Wer tanzt gerade?»: plano alto: NADIE baila; todos quietos, cabizbajos
shot(59.69, 'W', null, L => { friedS(L, 'day'); pose(leo, FHX + .5, 0, 1, PI + Math.sin(L.T * 4) * .6, L, { headX: -.1 }, 'shock', { mouth: 'o' });
  crowdBox(L, FHX - 22, FHX + 22, 6, 26, 24, 5, { list: EX.slice(0, 24), mode: 'still', face: V(FHX, 3, -7), expr: 'sad', mouth: 'flat' });
  cm([FHX, 30, -24, FHX, 0, 12, 52], [FHX, 28, -20, FHX, 0, 12, 50], L.k); sh(V(FHX, 0, 10), 50); },
  [[0, 'silence_tick', .6], [.5, 'wind_soft', .4]]);
// 51 «Niemand.»: zoom lento: detrás de la ciudad, ES se levanta. El ojo apunta al cementerio
shot(60.71, 'Z', 'slow', L => { friedS(L, 'day'); const k = easeOut(clamp(L.lt / .7)); giant(FHX, lerp(-80, 0, k), -470, 12, 0, null, L.T, { jaw: .15, pupil: .7 }, { pose: { aLx: .2, aRx: .2, aLz: .3, aRz: .3, headX: .15 } });
  cm([FHX, 6, 40, FHX, 60, -400, 50], [FHX, 5.5, 34, FHX, 66, -400, 46], L.k); sh(V(FHX, 0, 0), 60); },
  [[0, 'rumble_far', .6]]);
// 52 «Also haben wir sofort alle vier Tänze probiert.»: pánico: todo el cementerio baila a la vez, entre los bancos
shot(61.44, 'G', null, L => { friedS(L, 'day'); crowdDance(L, EX.slice(0, 20), grid(FHX - 16, FHX + 16, 8, 24, 5, 4, PI, 1, 13).map(([x, z, r]) => [x, z, PI + (r - PI) * .3]), { expr: 'shock', mouth: 'grimace' });
  dput(leo, FHX, 0, 3, PI, 'savage', L, 61.44, { expr: 'worried', mouth: 'o' });
  cm([FHX + 3, 9, -6, FHX, 3, 14, 52], [FHX - 1, 8.5, -3, FHX, 3, 14, 50], L.k); sh(V(FHX, 0, 12), 40); },
  [[0, 'footsteps_group', .5], [.3, 'crowd_gasp', .4]]);
// 53 «probiert.»: más cerca, la Nachtschicht y los vecinos bailando muertos de miedo; ES mira al fondo
shot(62.6, 'S', null, L => { friedS(L, 'day'); crowdDance(L, [...SCH, EX[1], EX[3]], [[FHX - 7, 12, PI], [FHX - 3, 13, PI], [FHX + 1, 12, PI], [FHX + 5, 13, PI], [FHX - 5, 17, PI], [FHX + 3, 17, PI]], { expr: 'worried', mouth: 'grimace' });
  giant(FHX - 40, 0, -470, 12, .1, null, L.T, { jaw: .1, pupil: .6, blink: .3 }, { pose: { aLx: .2, aRx: .2, aLz: .3, aRz: .3 } });
  cm([FHX, 4.5, 2, FHX - 6, 20, -200, 52], [FHX + 1, 4.8, 4, FHX - 6, 22, -200, 50], L.k); sh(V(FHX, 0, 12), 40); },
  [[0, 'boot_stomp', .4]]);
// 54 «Aber ES hat nur gegähnt.»: el gran bostezo de ES (boca abierta del todo, ojo medio cerrado)
shot(64.05, 'C', 'punch', L => { friedS(L, 'day'); const k = Math.sin(clamp(L.lt / 1.4) * PI); giant(FHX, 0, -470, 12, 0, null, L.T, { jaw: k, tongue: k > .5, pupil: .7, blink: .2 + k * .5 }, { pose: { aLx: 2.6 * k, aLz: .6, aLe: .6, aRx: .3, aRz: .3, headX: -.25 * k } });
  const e = eyeW(); cm([e.x, e.y - 40, e.z + 300, e.x, e.y - 14, e.z, 30], [e.x, e.y - 36, e.z + 260, e.x, e.y - 14, e.z, 28], L.k); sh(V(FHX, 0, -400), 200); },
  [[0, 'yawn_epic', .8]]);
// 55 «Deshalb habe ich mein Versprechen gebrochen.»: Leo, serio, coge la gorra de Opa del ataúd y se la pone
shot(65.66, 'I', null, L => { friedS(L, 'day'); const k = clamp(L.lt / .9); const l = pose(leo, FHX + .6, 0, -3, 0, L, [[0, { aRx: 2.6, aRz: .2, aRe: 1.4 }], [.9, { aRx: .3, headX: -.05 }]], 'determined', { mouth: 'flat' });
  attach(OCAP, l.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  onFace(leo, 5.2, .2, .3, 42, L.k, 4.4); sh(V(FHX, 0, -3), 20); },
  [[0, 'cloth', .5], [.6, 'braam_short', .5]]);
// 56 «gebrochen.»: Leo da un paso al frente en el camino; la gente se aparta
shot(66.5, 'F', null, L => { friedS(L, 'day'); walk(leo, L, FHX, 6, 0, 2.2, 0, { expr: 'determined' }); attach(OCAP, leo.head, [0, 1.15, .05], [.12, 0, 0], 1.05);
  crowdBox(L, FHX - 14, FHX - 3, 12, 22, 5, 7, { list: EX.slice(0, 5), mode: 'look', face: V(FHX, 3, 8), expr: 'worried' }); crowdBox(L, FHX + 3, FHX + 14, 12, 22, 5, 8, { list: EX.slice(5, 10), mode: 'look', face: V(FHX, 3, 8), expr: 'worried' });
  cm([FHX + 2, 5, 24, FHX, 4, 8, 46], [FHX + 1, 4.8, 21, FHX, 4, 9, 44], L.k); sh(V(FHX, 0, 10), 30); },
  [[0, 'steps', .5], [.3, 'tension_low', .5]]);
