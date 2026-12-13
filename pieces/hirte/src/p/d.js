// ---------- d: Mats lucha, la pluma vuelve, salta al negro y se convierte en el Hirte (138 – 202,3 s) ----------
const dia = (L, pose = 'idle', ex = {}) => platz(L, { fest: 1, pose: hirtP(L.T, pose, ex) });
// dos puntos amarillos (los ojos del Pastor) en una ventana lejana
const ojosLejos = (p3, a = 1) => FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.globalAlpha = a; for (const s of [-1, 1]) { const g = c.createRadialGradient(x + s * 22, y, 0, x + s * 22, y, 26); g.addColorStop(0, 'rgba(255,240,170,1)'); g.addColorStop(.4, 'rgba(255,210,80,.8)'); g.addColorStop(1, 'rgba(255,200,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(x + s * 22, y, 26, 0, 7); c.fill(); } c.restore(); });

// 106 «Ich packte Jonas am Fuß und»: Mats salta y agarra a Jonas por el tobillo mientras pasa volando
shot(137.97, 'W', null, L => { nacht(L); const x = lerp(30, 24, L.k), jy = 9.5; fly(jonas, L, x, jy, 22, -PI / 2, { amp: 1, bob: 0 }); cara(jonas, L.T, { mouth: 'grin', noBlink: true }); const k = clamp(L.lt / .35); put(ich, x + .3, lerp(0, jy - 4.6, easeOut(k)), 22, -PI / 2 + .2); ich.blob.visible = k < .2; actuar(ich, L.lt, [[0, { aLx: 2.9, aRx: 2.9, aLz: .1, aRz: -.05, lLx: .4, lRx: -.2, lLk: .6 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'determined' });
  orbit(V(x, 8, 22), lerp(24, 22, L.k), .3, .1, 50); sh(V(x, 0, 22), 20); }, [[0, 'jump', .55], [.35, 'grab', .5], [.4, 'feathers', .45]]);
// 107 «zog mit aller Kraft. Es war,»: Mats en el suelo, echado hacia atrás, tira con todo; Jonas sigue tirando hacia el Pastor
shot(139.31, 'R', null, L => { nacht(L); fly(jonas, L, 18, 6.5, 22, -PI / 2 - .3, { amp: 1.4, speed: 12, lean: .3 }); cara(jonas, L.T, { mouth: 'grin', noBlink: true }); put(ich, 21.6, Math.sin(L.T * 20) * .05, 22, -PI / 2 - .2); actuar(ich, L.lt, [[0, { aLx: 2.0, aRx: 2.0, aLz: -.1, aRz: -.1, lean: -.45, lLx: -.6, lRx: .4, lLk: .3, crouch: .25 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'furious' }); sweat(ich, L.T, 3);
  orbit(V(19.5, 6, 22), lerp(17, 16, L.k), -1.3, .05, 48); sh(V(19, 0, 22), 16); }, [[0, 'tug', .6], [.3, 'shout_m', .35], [.6, 'feathers', .4]]);
// 108 «als würde ich einen Berg festhalten.»: gran general: Mats diminuto tira de Jonas; detrás, el Pastor enorme y las montañas
shot(140.61, 'S', null, L => { nacht(L, 'look', { headX: .5, headY: .45 }); fly(jonas, L, 18, 6.5, 22, -PI / 2 - .3, { amp: 1.4, speed: 12, lean: .3 }); put(ich, 21.6, 0, 22, -PI / 2 - .2); actuar(ich, L.lt, [[0, { aLx: 2.0, aRx: 2.0, lean: -.45, lLx: -.6, lRx: .4, crouch: .25 }]], { T: L.T, weight: false }); SW(L, { n: 14 }); SHAKE = .3;
  orb(L.k, V(10, 22, 4), null, [62, .95, .02, 54], [58, .85, .04, 54]); sh(V(10, 0, 10), 60); }, [[0, 'rumble', .5], [.4, 'tug', .4]]);
// 109 «Ich rannte nach Hause und riss Mama»: Mats corre de noche hacia su casa
shot(142.14, 'Z', null, L => { use('MH'); setEnv('night', .32); night(30); TINT = 'rgba(10,14,60,.24)'; setLights(1.6); caminar(ich, L.lt, { x: MHX - 4, z: 18, ry: PI + .2, run: 1, speed: 7.5, T: L.T }); cara(ich, L.T, { expr: 'panic' });
  orbit(V(MHX - 4.5, 3, 12), lerp(19, 16, L.k), -.6, .1, 48); sh(V(MHX, 0, 10), 24); }, [[0, 'run_cobble', .6], [.8, 'door_open', .5]]);
// 110 «die Feder vom Handgelenk. Am»: en la habitación, Mats arranca la pluma de la muñeca de Mama dormida
shot(143.45, 'C', 'punch', L => { drinnen('EZ', L, { night: 1 }); tumbado(mama, EZX - 8, 3.6, -2.5); actuar(mama, L.lt, [[0, { aRx: .6, aRz: .7, aRe: .2 }]], { T: L.T, weight: false }); cara(mama, L.T, { eyes: 'closed', mouth: 'smile' }); const k = clamp((L.lt - .25) / .2); mama.feder.visible = k < 1;
  put(ich, EZX - 2.8, 0, -1, -1.6); actuar(ich, L.lt, [[0, { aRx: 1.4, aRe: .3, lean: .25 }], [.25, { aRx: 1.2, aRz: .6, aRe: 1.0, lean: -.15 }, { dur: .15 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined' });
  if (k >= 1) POST.push(() => { const p = wpos(ich.aR.hand); const f = FEDERN[0]; f.visible = true; f.position.set(p.x, p.y + .4, p.z); f.rotation.set(0, 0, PI + .4); f.scale.setScalar(1.6); });
  cm([EZX - 14, 10, 6, EZX - 5, 3.5, -2, 46], [EZX - 13.5, 9.5, 5, EZX - 5, 3.5, -2, 46], L.k); sh(V(EZX - 6, 0, -2), 14); }, [[.25, 'rip', .7], [.4, 'gasp', .35]]);
// 111 «nächsten Morgen war sie wieder da.»: por la mañana: la pluma está otra vez en la muñeca de Mama
shot(144.65, 'F', null, L => { drinnen('EZ', L); put(mama, EZX - 4, 0, 0, .6); mama.feder.visible = true; actuar(mama, L.lt, [[0, { aLx: 1.2, aLz: .2, aLe: 1.0 }]], { T: L.T }); cara(mama, L.T, { mouth: 'grin', noBlink: true }); put(ich, EZX + 1.5, 0, 2, -2); actuar(ich, L.lt, [[0, 'shock']], { T: L.T }); cara(ich, L.T, { expr: 'shock' });
  const f = federP(mama); rings(f, 1 - clamp(L.lt / .8), '255,255,255'); orbit(f, lerp(8, 6.5, L.k), .8, .15, 42); sh(V(EZX - 2, 0, 1), 14); }, [[0, 'birds', .4], [.2, 'braam_short', .45]]);
// 112 «Spring in den goldenen, Mats.»: Mama se inclina hacia Mats con una sonrisa enorme
shot(146.12, 'W', null, L => { drinnen('EZ', L); put(mama, EZX - 4, 0, 0, .9); actuar(mama, L.lt, [[0, { lean: .3, headX: .2, aRx: .9, aRz: .2, aRe: .6 }]], { T: L.T }); talk(mama, L.T, L.t0, L.t1, 'talk', { eyes: 'wide', noBlink: true }); put(ich, EZX, 0, 1.5, -1.7); cara(ich, L.T, { expr: 'scared' });
  bubble(mama, 'Spring in den goldenen.', clamp((L.lt - .2) / .3)); orbit(V(EZX - 2, 4, .8), lerp(13, 11.5, L.k), -.9, .1, 44); sh(V(EZX - 2, 0, 1), 14); }, [[0, 'whisper', .4], [.2, 'pop', .3]]);
// 113 «Alle springen in den goldenen.»: primer plano de Mama, la misma sonrisa que todos
shot(147.53, 'S', null, L => { drinnen('EZ', L); put(mama, EZX - 4, 0, 0, .9); actuar(mama, L.lt, [[0, { lean: .3, headX: .15 }]], { T: L.T }); talk(mama, L.T, L.t0, L.t1, 'talk', { eyes: 'wide', noBlink: true }); onFace(mama, 4.4, 0, -.2, 40, L.k); sh(V(EZX - 4, 0, 0), 12); }, [[0, 'creepy_ting', .45]]);
// 114 «Sie sagte es mit einem breiten»: más cerca: los ojos abiertos sin parpadear
shot(148.80, 'R', null, L => { drinnen('EZ', L); put(mama, EZX - 4, 0, 0, .9); actuar(mama, L.lt, [[0, { lean: .3, headX: .15, headZ: .15 }]], { T: L.T, breathe: false }); cara(mama, L.T, { eyes: 'wide', mouth: 'grin', noBlink: true }); onFace(mama, 2.9, 0, .3, 38, L.k); sh(V(EZX - 4, 0, 0), 12); }, [[0, 'heartbeat', .5]]);
// 115 «Lächeln, und ihre Feder zitterte.»: la pluma de la muñeca tiembla sola
shot(149.98, 'I', null, L => { drinnen('EZ', L); put(mama, EZX - 4, 0, 0, .9); actuar(mama, L.lt, [[0, { aLx: 1.0, aLz: .2, aLe: .9 }]], { T: L.T }); cara(mama, L.T, { mouth: 'grin', noBlink: true }); mama.feder.rotation.set(Math.sin(L.T * 46) * .12, 0, Math.sin(L.T * 38) * .18);
  const f = federP(mama); orbit(f, lerp(5.4, 4.6, L.k), 1.1, .25, 40); sh(f, 10); }, [[0, 'shiver', .5], [.3, 'feathers', .3]]);
// 116 «Draußen auf dem Platz glänzten»: noche: el Pastor en la plaza, los ojos encendidos desde lejos
shot(151.49, 'W', null, L => { nacht(L, 'look', { headY: .35, headX: .1, glow: 9 }); cm([-30, 18, 52, 0, 34, -8, 46], [-27, 19, 48, 0, 34, -8, 46], L.k); sh(V(0, 0, 0), 60); }, [[0, 'wind', .5], [.3, 'owl', .3]]);
// 117 «die Nesteraugen des Hirten genau»: los dos nidos brillan muy fuerte
shot(152.70, 'Z', 'punch', L => { nacht(L, 'look', { headY: .35, headX: .1, glow: 12 }); const h = HEADP(); orbit(h.clone().add(V(0, 1.6, 0)), lerp(19, 16, L.k), .55, .02, 40); sh(h, 20); }, [[0, 'hum_glow', .6], [.2, 'creepy_ting', .45]]);
// 118 «in mein Fenster. Da stand»: desde el cuarto de Mats: en la ventana, a lo lejos, dos puntos amarillos le miran
shot(153.98, 'F', null, L => { drinnen('ZM', L, { night: 1 }); put(ich, ZMX - 2, 0, -6, PI); actuar(ich, L.lt, [[0, { headX: -.05, aLx: .2 }]], { T: L.T }); cara(ich, L.T, { expr: 'scared' }); ojosLejos(V(ZMX - 4, 9.6, -11.6), .6 + Math.sin(L.T * 5) * .3);
  cm([ZMX + 3, 6, 4, ZMX - 3.5, 7, -11, 46], [ZMX + 2, 6.2, 2, ZMX - 3.5, 7.4, -11, 46], L.k); sh(V(ZMX - 2, 0, -6), 14); }, [[0, 'heartbeat', .5], [.4, 'creepy_ting', .35]]);
// 119 «mein Entschluss fest. Ich»: Mats se vuelve: cara decidida, aprieta los puños
shot(155.15, 'C', null, L => { drinnen('ZM', L, { night: 1 }); put(ich, ZMX - 2, 0, -6, lerp(PI, .2, easeOut(clamp(L.lt / .3)))); actuar(ich, L.lt, [[0, 'idle'], [.3, 'fists']], { T: L.T }); cara(ich, L.T, { expr: 'determined' });
  onFace(ich, 4.6, 0, -.2, 42, L.k); sh(V(ZMX - 2, 0, -6), 12); }, [[.3, 'cloth', .4], [.3, 'impact', .35]]);
// 120 «würde in den schwarzen springen. Auch»: zoom lento al pozo negro de noche
shot(156.35, 'S', 'slow', L => { nacht(L, 'look', { headY: -.3, glow: 6 }); orbit(V(BWX, 2, WZ), lerp(20, 9, easeIn(L.k)), -.25, .8, 46); sh(V(BWX, 0, WZ), 20); }, [[0, 'drone', .5]]);
// 121 «wenn mich nie wieder jemand sehen würde.»: Mats sentado en la cama, solo, con la foto de su familia
shot(157.68, 'B', null, L => { drinnen('ZM', L, { night: 1 }); sit(ich, ZMX - 6, 3.2, -2, .5, L, { aLx: .9, aRx: .9, aLz: -.2, aRz: -.2, aLe: 1.2, aRe: 1.2, headX: .45 }); cara(ich, L.T, { expr: 'sad' }); tears(ich, L.T);
  orbit(V(ZMX - 6, 4.5, -2), lerp(14, 16, L.k), .9, .25, 44); sh(V(ZMX - 6, 0, -2), 16); }, [[0, 'sad_tone', .5], [.5, 'sob', .3]]);
// 122 «An meinem Geburtstag kam die»: el día: la plaza adornada, la tarta con el «12» de Mats
shot(159.18, 'Z', null, L => { dia(L); fiesta(L); badge3('gold', '12', V(-14, 9, 24), clamp(L.lt / .3), 1.2); orb(L.k, V(-14, 5, 24), null, [14, -.6, .25, 46], [12, -.2, .2, 46]); sh(V(-14, 0, 24), 18); }, [[0, 'party_horn', .5], [.2, 'bells', .4]]);
// 123 «ganze Stadt zum Zuschauen.»: toda la gente alrededor de los pozos, con alas, aplaude
shot(160.36, 'R', null, L => { dia(L, 'look', { headX: .5 }); crowdAt(L, 0, 22, 24, 10, 26, 21, { mode: i => i % 2 ? 'clap' : 'cheer', face: V(0, 3, 8), full: true }); alasOn(); orb(L.k, V(0, 6, 12), null, [52, .6, .3, 54], [50, .35, .32, 54]); sh(V(0, 0, 14), 50); }, [[0, 'cheer', .55], [.3, 'clap', .4]]);
// 124 «Jonas hielt meine Hand.»: Jonas y Mats de la mano caminan hacia los pozos; Jonas sonríe sin mirarlo
shot(161.58, 'I', null, L => { dia(L); const r = caminar(ich, L.lt, { x: -1.6, z: 24, ry: PI, speed: 2, T: L.T, extra: { aLx: .3, aLz: -.25 } }); caminar(jonas, L.lt, { x: 1.6, z: 24, ry: PI, speed: 2, T: L.T, extra: { aRx: .3, aRz: -.25 } }); winged(jonas, 1); cara(ich, L.T, { expr: 'worried' }); cara(jonas, L.T, { mouth: 'grin', noBlink: true });
  cm([3, 4, r.z - 10, 0, 3.4, r.z, 46], [2, 4, r.z - 8.5, 0, 3.4, r.z, 46], L.k); sh(V(0, 0, r.z), 16); }, [[0, 'steps', .5], [.4, 'heartbeat', .35]]);
// 125 «Der Hirte stellte mich an den Rand»: la mano de paja lleva a Mats en el aire
shot(163.23, 'W', null, L => { dia(L, 'hold', { aRz: lerp(-.15, -.4, L.k) }); enMano(ich, L, { expr: 'scared' }); const h = handR(); orbit(h.clone().add(V(0, -4, 0)), lerp(20, 18, L.k), .9, -.1, 48); sh(h, 20); }, [[0, 'rustle', .5], [.3, 'whoosh', .4]]);
// 126 «der Brunnen. Der goldene spielte»: Mats de pie entre los dos pozos; a cada lado, uno brilla y otro calla
shot(164.55, 'C', null, L => { dia(L, 'reach', { grabR: .1 }); put(ich, 0, 0, 9, 0); actuar(ich, L.lt, [[0, { headY: -.4 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried' }); notes(V(GWX, 5, WZ), L.T, 5, .8);
  orb(L.k, V(0, 4, 9), null, [34, .02, .12, 54], [32, -.05, .1, 54]); sh(V(0, 0, 8), 30); }, [[0, 'music_box', .55], [.3, 'cheer', .3]]);
// 127 «seine fröhliche Musik. Der»: la banda toca, el pozo dorado lanza notas y luz
shot(165.85, 'F', null, L => { dia(L); const B = [EX[5], EX[6], EX[7]]; B.forEach((c, i) => { put(c, GWX - 4 + i * 4, 0, WZ + 12, PI + .1 - i * .1); actuar(c, L.lt, [[0, { aLx: 1.6, aRx: 1.6, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3 }]], { T: L.T }); cara(c, L.T, { eyes: 'closed', mouth: 'o' }); }); alasOn();
  POST.push(() => { const p0 = wpos(B[0].aR.hand); show(TUBA, p0.x, p0.y + .2, p0.z - .6, PI, 1); [1, 2].forEach(i => { const p = wpos(B[i].aR.hand); show(TROMP[i - 1], p.x, p.y + .5, p.z - .6, PI - i * .1, 1); }); });
  notes(V(GWX, 5, WZ), L.T, 8, 1.1); orbit(V(GWX, 4, WZ + 5), lerp(24, 21, L.k), -.4, .2, 48); sh(V(GWX, 0, WZ + 5), 26); }, [[0, 'party_horn', .45], [.3, 'music_box', .4]]);
// 128 «schwarze war nur still.»: el pozo negro, ni un sonido; Mats lo mira
shot(167.05, 'S', null, L => { dia(L); put(ich, 0, 0, 9, 1.2); actuar(ich, L.lt, [[0, { headY: .2 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined' }); orbit(V(BWX - 4, 3.5, WZ), lerp(18, 16, L.k), -1.1, .2, 46); sh(V(BWX, 0, WZ), 24); }, [[0, 'silence_tick', .5], [.4, 'wind', .3]]);
// 129 «Spring. Ich sprang in den schwarzen.»: golpe: Mats salta al pozo negro; la gente ahoga un grito
shot(168.43, 'C', 'punch', L => { dia(L, 'look', { headX: .6, headY: -.3 }); sprungRein(ich, 'b', -.9, L, .45, { expr0: 'determined', expr: 'determined' }); crowdAt(L, BWX, WZ, 10, 9, 16, 23, { mode: 'shock', face: V(BWX, 2, WZ), gap: 1.8 }); alasOn();
  orbit(V(BWX, 4, WZ), lerp(20, 17, L.k), .25, .3, 48); sh(V(BWX, 0, WZ), 24); }, [[.45, 'jump', .6], [.6, 'gasp', .55], [1.1, 'whoosh_down', .55]]);
// 130 «Ich fiel durch die Dunkelheit, und»: cae por el túnel de piedra oscuro (la cámara cae con él)
shot(170.06, 'R', null, L => { use('SC'); setEnv('night', .2); night(10); TINT = 'rgba(0,0,10,.35)'; const y = -20 - L.lt * 34; put(ich, SCX, y, 0, L.lt * 2); ich.blob.visible = false; actuar(ich, L.lt, [[0, { aLx: 2.6, aRx: 2.6, aLz: .8, aRz: .8, lLx: .6, lRx: -.4, lLk: .5 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'scream' });
  cam([SCX + 2.5, y + 12, 2.5], [SCX, y, 0], 60); sh(V(SCX, y, 0), 14); }, [[0, 'whoosh_down', .7], [.4, 'wind', .5]]);
// 131 «plötzlich war ich im Hirten drin.»: cae sobre un montón de paja dorada, entre vigas y luz
shot(171.29, 'W', 'punch', L => { use('SK'); setEnv('room', .4); inside(.9, 40); const k = clamp(L.lt / .3); put(ich, SKX + 4, lerp(8, 0, easeIn(k)), 6, -.4); ich.blob.visible = k >= 1; actuar(ich, L.lt, [[0, { aLx: 2.6, aRx: 2.6 }], [.3, 'brace', { dur: .2 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock' }); strohStaub(V(SKX + 4, 0, 6), .3, L.lt, 50, 1.2);
  orbit(V(SKX + 4, 3, 6), lerp(13, 11, L.k), .3, .15, 50); sh(V(SKX + 4, 0, 6), 16); }, [[.28, 'land', .7], [.3, 'leaves', .5]]);
// 132 «Ich kletterte durch das Stroh nach oben,»: trepa por una viga entre paredes de paja
shot(172.59, 'S', null, L => { use('SK'); setEnv('room', .4); inside(.9, 40); const y = 1 + L.lt * 3.2; put(ich, SKX + 3.9, y, 11.8, 1.26 + PI); ich.blob.visible = false; actuar(ich, L.lt, [[0, { aLx: 2.6 + Math.sin(L.T * 8) * .3, aRx: 2.6 - Math.sin(L.T * 8) * .3, aLe: .6, aRe: .6, lLx: .9 + Math.sin(L.T * 8) * .4, lRx: .3 - Math.sin(L.T * 8) * .4, lLk: 1.1, lRk: .6, lean: .15 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'determined' });
  cam([SKX + 1, y + 6, 4], [SKX + 3.9, y + 3, 11.8], 50); sh(V(SKX + 4, 0, 10), 16); }, [[0, 'leaves', .55], [.4, 'wood_creak', .45]]);
// 133 «bis in einen kleinen Raum hinter zwei»: asoma la cabeza por el suelo de un cuartito; al fondo, dos ventanas redondas
shot(174.03, 'Z', null, L => { use('SK'); setEnv('room', .4); inside(.9, 40); const k = easeOut(clamp(L.lt / .6)); put(ich, SKX + 2, lerp(-4.4, -2.6, k), 8, PI); ich.blob.visible = false; actuar(ich, L.lt, [[0, { aLx: 2.4, aRx: 2.4, aLe: 1.2, aRe: 1.2 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'gasp' });
  cam([SKX + 4, 3.5, 12.5], [SKX, 6.5, -10], 54); sh(V(SKX, 0, 0), 20); }, [[0, 'wood_creak', .5], [.4, 'gasp_f', .35]]);
// 134 «Krähennestern. Seine Augen.»: las dos ventanas redondas de ramitas: por ellas se ve la plaza
shot(175.54, 'I', null, L => { use('SK'); setEnv('room', .4); inside(.9, 40); cm([SKX, 10.5, 2, SKX, 10, -13, 44], [SKX, 10.4, -1.5, SKX, 10, -13, 44], L.k); sh(V(SKX, 0, -8), 16); }, [[0, 'wind', .4], [.4, 'creepy_ting', .45]]);
// 135 «Und auf einem Stuhl saß ein Junge.»: zoom lento: en una silla de mimbre, de espaldas, un chico; se gira
shot(176.87, 'C', 'slow', L => { use('SK'); setEnv('room', .4); inside(.8, 36); sit(alt, SKX, 3.25, -4, lerp(PI, PI * .55, easeInOut(clamp((L.lt - .5) / .6))), L, { aLx: .9, aRx: .9, aLz: -.3, aRz: -.3, aLe: 1.1, aRe: 1.1 }); cara(alt, L.T, { expr: 'neutral', eyes: 'half' }); pfeifeIn(alt, 'R', .8);
  cam([SKX + 1.5, 6, lerp(9, 3, easeIn(L.k))], [SKX, 5.4, -4], 46); sh(V(SKX, 0, -4), 14); }, [[0, 'wood_creak', .5], [.8, 'chair_roll', .3]]);
// 136 «In seinen Händen lag die Knochenpfeife,»: sus manos huesudas sostienen el silbato de hueso
shot(178.13, 'F', null, L => { use('SK'); setEnv('room', .4); inside(.8, 36); sit(alt, SKX, 3.25, -4, 0, L, { aLx: .9, aRx: .9, aLz: -.3, aRz: -.3, aLe: 1.1, aRe: 1.1, headX: .4 }); cara(alt, L.T, { eyes: 'half', mouth: 'flat' }); pfeifeIn(alt, 'R', .9);
  POST.push(() => { const p = wpos(PFEIFE); orbit(p, lerp(4.6, 3.8, L.k), .5, .35, 40); }); sh(V(SKX, 0, -4), 12); }, [[0, 'tick_hollow', .45], [.3, 'feathers', .3]]);
// 137 «und an ihr hingen tausend schwarze»: travelling entre cientos de plumas negras colgando del techo
shot(179.59, 'S', null, L => { use('SK'); setEnv('room', .4); inside(.8, 36); sit(alt, SKX, 3.25, -4, 0, L, { aLx: .9, aRx: .9, aLe: 1.1, aRe: 1.1, headX: .4 }); pfeifeIn(alt, 'R', .9); badge('num', '1000', W / 2, H * .3, clamp((L.lt - .3) / .3));
  SK.FE.rotation.y = Math.sin(L.T * .5) * .02; cm([SKX - 8, 12, 6, SKX, 11, -4, 50], [SKX + 6, 12.5, 6, SKX, 11, -4, 50], L.k); sh(V(SKX, 0, -2), 18); }, [[0, 'feathers', .55], [.3, 'wind', .35]]);
// 138 «Federn. Er war uralt»: la cara del chico: pálida, arrugada, viejísima
shot(180.87, 'C', 'punch', L => { use('SK'); setEnv('room', .4); inside(.8, 36); sit(alt, SKX, 3.25, -4, 0, L, { aLx: .9, aRx: .9, aLe: 1.1, aRe: 1.1, headX: -.05 }); cara(alt, L.T, { eyes: 'half', mouth: 'flat' }); pfeifeIn(alt, 'R', .9); onFace(alt, 3.4, 0, .15, 40, L.k); sh(V(SKX, 0, -4), 12); }, [[0, 'gasp_old', .5], [.2, 'braam_short', .4]]);
// 139 «und ganz dünn. Er war das letzte»: cuerpo entero: brazos y piernas finísimos, ropa de arpillera
shot(182.05, 'W', null, L => { use('SK'); setEnv('room', .4); inside(.8, 36); sit(alt, SKX, 3.25, -4, 0, L, { aLx: .9, aRx: .9, aLe: 1.1, aRe: 1.1, headX: .1 }); cara(alt, L.T, { eyes: 'half', mouth: 'flat' }); pfeifeIn(alt, 'R', .9); orbit(V(SKX, 4.4, -4), lerp(12, 11, L.k), -.5, .1, 46); sh(V(SKX, 0, -4), 14); }, [[0, 'wood_creak', .4], [.4, 'breath', .35]]);
// 140 «Kind, das jemals in den schwarzen»: recuerdo en sepia: hace muchos años, un niño salta al pozo negro
shot(183.32, 'F', null, L => { platz(L, { pose: hirtP(L.T, 'look', { headX: .5, headY: -.3 }) }); grade.uniforms.sepia.value = 1; sprungRein(EX[23], 'b', -.7, L, .35, { kid: 1, expr0: 'determined', expr: 'determined' }); crowdAt(L, BWX, WZ, 8, 9, 15, 25, { mode: 'shock', face: V(BWX, 2, WZ), gap: 2 }); alasOn();
  orbit(V(BWX, 4, WZ), lerp(18, 16, L.k), .4, .28, 48); sh(V(BWX, 0, WZ), 24); }, [[0, 'film_roll', .45], [.35, 'jump', .45]]);
// 141 «Brunnen gesprungen war. Jetzt bist»: (sepia) el pozo negro se traga al niño; solo queda la niebla
shot(184.64, 'S', null, L => { platz(L, { pose: hirtP(L.T, 'look', { headX: .5, headY: -.3 }) }); grade.uniforms.sepia.value = 1; orbit(V(BWX, 1.5, WZ), lerp(13, 10, L.k), -.3, .9, 46); sh(V(BWX, 0, WZ), 20); }, [[0, 'film_roll', .35], [.3, 'whoosh_down', .4]]);
// 142 «du dran, sagte er und legte»: el chico viejo mira a Mats: «Jetzt bist du dran.»
shot(185.87, 'C', 'punch', L => { use('SK'); setEnv('room', .4); inside(.8, 36); sit(alt, SKX, 3.25, -4, .3, L, { aLx: .9, aRx: .9, aLe: 1.1, aRe: 1.1, headX: -.05 }); talk(alt, L.T, L.t0, L.t1, 'talk', { eyes: 'half' }); pfeifeIn(alt, 'R', .9); bubble(alt, 'Jetzt bist du dran.', clamp((L.lt - .1) / .3));
  onFace(alt, 4.2, 0, .45, 42, L.k); sh(V(SKX, 0, -4), 12); }, [[0, 'whisper', .55], [.2, 'pop', .3]]);
// 143 «mir die Pfeife in die Hand. Dann»: el silbato pasa de sus manos a las de Mats
shot(187.25, 'R', null, L => { use('SK'); setEnv('room', .4); inside(.8, 36); sit(alt, SKX, 3.25, -4, .3, L, { aRx: lerp(.9, 1.5, L.k), aRe: lerp(1.1, .4, L.k), aLx: .6, headX: .2 }); cara(alt, L.T, { eyes: 'half', mouth: 'smile' }); put(ich, SKX + 1.6, 0, .8, -2.6); actuar(ich, L.lt, [[0, { aRx: 1.4, aRe: .5, lean: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'scared' }); pfeifeIn(L.k > .6 ? ich : alt, 'R', .9);
  orbit(V(SKX + .8, 4.2, -1.6), lerp(10, 9, L.k), .7, .2, 44); sh(V(SKX, 0, -2), 12); }, [[0, 'cloth', .4], [.6, 'tick_hollow', .45]]);
// 144 «zerfiel er zu Stroh. Jetzt»: el chico se deshace en paja; la silla queda vacía
shot(188.44, 'W', null, L => { use('SK'); setEnv('room', .4); inside(.8, 36); const k = clamp(L.lt / .45); if (k < 1) { sit(alt, SKX, 3.25, -4, .3, L, { aLx: .6, aRx: .6, headX: .3 }); cara(alt, L.T, { eyes: 'closed', mouth: 'smile' }); alt.root.scale.set(.84 + k * .3, .84 * (1 - k * .6), .84 + k * .3); } strohStaub(V(SKX, 3.5, -4), .3, L.lt, 70, 1.3);
  put(ich, SKX + 1.6, 0, .8, -2.6); actuar(ich, L.lt, [[0, 'recoil']], { T: L.T }); cara(ich, L.T, { expr: 'shock' }); pfeifeIn(ich, 'R', .9); orbit(V(SKX, 4, -3), lerp(15, 13, L.k), .6, .15, 46); sh(V(SKX, 0, -3), 14); }, [[.3, 'crash_wood', .45], [.35, 'leaves', .65]]);
// 145 «weiß ich, was im schwarzen Brunnen ist.»: zoom lento: Mats se sienta en la silla, el silbato en las manos; detrás, las ventanas-ojos
shot(189.68, 'I', 'slow', L => { use('SK'); setEnv('room', .4); inside(.75, 34); sit(ich, SKX, 3.25, -4, 0, L, { aLx: .9, aRx: .9, aLz: -.3, aRz: -.3, aLe: 1.1, aRe: 1.1, headX: .1 }); cara(ich, L.T, { expr: 'neutral', eyes: 'half' }); pfeifeIn(ich, 'R', .9);
  cam([SKX, 6, lerp(14, 5, easeIn(L.k))], [SKX, 6.5, -6], 46); sh(V(SKX, 0, -4), 16); }, [[0, 'drone', .45]]);
// 146 «Wer hineinspringt, wird nie wieder gesehen.»: fuera, de noche: el Pastor en la plaza, inmóvil; sus ojos se encienden
shot(191.15, 'S', null, L => { nacht(L, 'idle', { glow: 3 + clamp(L.lt / .6) * 9 }); orb(L.k, V(0, 26, -8), null, [64, .5, .05, 52], [60, .35, .07, 52]); sh(V(0, 0, 0), 60); }, [[0, 'wind', .5], [.5, 'hum_glow', .5]]);
// 147 «Denn er wird selbst zum Hirten.»: golpe: contrapicado del Pastor entero, la cabeza gira hacia la cámara
shot(192.70, 'C', 'punch', L => { nacht(L, 'look', { headX: .35, headY: lerp(-.5, 0, easeOut(clamp(L.lt / .4))), glow: 12 }); cam([6, 3, 34], [0, 30, -8], 58); sh(V(0, 20, -8), 60); }, [[0, 'braam', .7], [.2, 'wood_creak', .45]]);
// 148 «Jetzt spüre ich jede einzelne»: Mats en la silla, ojos cerrados; todas las plumas del techo tiemblan
shot(193.87, 'R', null, L => { use('SK'); setEnv('room', .4); inside(.7, 30); sit(ich, SKX, 3.25, -4, 0, L, { aLx: .9, aRx: .9, aLz: -.3, aRz: -.3, aLe: 1.1, aRe: 1.1, headX: -.2 }); cara(ich, L.T, { eyes: 'closed', mouth: 'flat' }); pfeifeIn(ich, 'R', .9); SK.FE.position.x = Math.sin(L.T * 30) * .06;
  orbit(V(SKX, 7, -4), lerp(10, 9, L.k), -.4, .2, 50); sh(V(SKX, 0, -4), 14); }, [[0, 'feathers', .55], [.3, 'heartbeat', .45]]);
// 149 «Feder. Mamas.»: Mama dormida; su pluma tiembla
shot(195.03, 'W', null, L => { drinnen('EZ', L, { night: 1 }); tumbado(mama, EZX - 8, 3.6, -2.5); actuar(mama, L.lt, [[0, { aLx: .4, aLz: -.3, aLe: 1.2 }]], { T: L.T, weight: false }); mama.feder.visible = true; mama.feder.rotation.z = Math.sin(L.T * 40) * .2; cara(mama, L.T, { eyes: 'closed', mouth: 'smile' });
  const f = federP(mama); orbit(f.clone().add(V(0, 1, -1)), lerp(9, 8, L.k), .4, .55, 44); sh(V(EZX - 8, 0, -4), 14); }, [[0, 'snore', .4], [.4, 'shiver', .35]]);
// 150 «Jonas'.»: Jonas en su ventana, de noche; su pluma tiembla
shot(196.18, 'Z', null, L => { drinnen('ZJ', L, { night: 1 }); put(jonas, ZJX - 3, 0, -9, .3); winged(jonas, 1); actuar(jonas, L.lt, [[0, { aLx: .6, aLe: 1.2 }]], { T: L.T }); jonas.feder.rotation.z = Math.sin(L.T * 40) * .2; cara(jonas, L.T, { mouth: 'grin', noBlink: true });
  onFace(jonas, 5, -.4, .3, 42, L.k); sh(V(ZJX - 3, 0, -8), 12); }, [[0, 'feathers', .35]]);
// 151 «Die der ganzen Stadt.»: vista aérea de la plaza de noche: todas las ventanas encendidas alrededor del Pastor
shot(196.93, 'F', null, L => { nacht(L, 'idle', { glow: 9 }); orb(L.k, V(0, 10, 0), null, [120, -.3, .75, 54], [116, .0, .78, 54]); sh(V(0, 0, 0), 80); }, [[0, 'wind', .5], [.3, 'bells', .3]]);
// 152 «Und ich habe solchen Hunger. Morgen»: zoom lento: la cabeza del Pastor, la boca cosida se abre despacio; las tripas rugen
shot(197.68, 'S', 'slow', L => { const k = easeIn(L.k); nacht(L, 'look', { headX: .45, headY: .25, jaw: k * 1.0, glow: 8 + k * 6 }); const h = HEADP(); orbit(h.clone().add(V(0, -2.5, 0)), lerp(30, 15, k), -.5, -.15, 46); sh(h, 30); }, [[0, 'stomach', .65], [.5, 'growl', .5]]);
// 153 «wird Emma von nebenan zwölf.»: la casa de al lado: Emma en la puerta con globos y su tarta del «12»
shot(198.97, 'W', null, L => { use('MH'); setEnv('eve', .42); dusk(); put(emma, MHX + 2, 0, 4, -.25); actuar(emma, L.lt, [[0, 'wave']], { T: L.T }); cara(emma, L.T, { expr: 'joy' }); show(TABLE, MHX - 3.5, 0, 5, 0); torteAt(MHX - 3.5, 3.2, 5, 0, .7); BALL.slice(0, 3).forEach((b, i) => { show(b, MHX + 5 + i * 1.5, 0, 2 + i); b.userData.upd?.(L.T); });
  badge3('gold', '12', V(MHX - 3.5, 8.5, 5), clamp((L.lt - .4) / .3), 1.1); badge3('tag', 'EMMA', V(MHX + 2, 7.5, 4), clamp((L.lt - .1) / .25)); orbit(V(MHX, 4, 4), lerp(17, 15, L.k), .2, .1, 46); sh(V(MHX, 0, 4), 18); }, [[0, 'kids_laugh', .4], [.3, 'pop', .4], [.6, 'party_horn', .35]]);
// 154 «Und der goldene Brunnen spielt schon seine Musik.»: el pozo dorado de noche brilla y suena; dentro, un destello de dientes
shot(200.30, 'I', null, L => { nacht(L, 'look', { headX: .5, headY: -.4, glow: 8 }); GW.open(.08 + Math.max(0, Math.sin(L.lt * 3)) * .06); notes(V(GWX, 5, WZ), L.T, 8, 1.1); orbit(V(GWX, 4, WZ), lerp(22, 15, easeIn(L.k)), .3, .35, 46); sh(V(GWX, 0, WZ), 24); }, [[0, 'music_box', .7], [1.2, 'creepy_ting', .5]]);
