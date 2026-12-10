// ---------- c: arruinado, Mats y la Nochevieja (44,9 – 70,0 s) ----------
const LOCH = P_(new THREE.Mesh(new THREE.CircleGeometry(3, 28), new THREE.MeshBasicMaterial({ color: 0x0a0806 }))); LOCH.rotation.x = -PI / 2;
const scrDraw = (key, fn) => { const B = MP.BU; if (B.key === key) return; B.key = key; const c = B.cv.getContext('2d'); c.fillStyle = '#0a1030'; c.fillRect(0, 0, 800, 450); fn(c, 800, 450); B.tx.needsUpdate = true; };
// 40 «Im Mai war ich pleite.»: en mi cuarto, pongo la cartera boca abajo: sale una polilla; MAI y 0 €
shot(44.91, 'Z', 'punch', L => { zimmerT(L); put(tim, ZTX + 2, 0, -1, -.2); actuar(tim, 0, [[0, { aRx: 1.0, aRe: .5, aRz: -.1, aLx: 1.0, aLe: .5, aLz: -.1, headX: .25 }]], { T: L.T }); cara(tim, L.T, { expr: 'sad', mouth: 'frown' });
  POST.push(() => { tim.root.updateMatrixWorld(true); const a = wpos(tim.aL.hand), b = wpos(tim.aR.hand); show(WALLET, (a.x + b.x) / 2, (a.y + b.y) / 2 - .2, (a.z + b.z) / 2 + .6, 0, .8); WALLET.rotation.x = PI * .85; const m = clamp(L.lt / L.d); show(MOTH, (a.x + b.x) / 2 + Math.sin(L.T * 9) * .6 + m * 1.5, (a.y + b.y) / 2 + m * 3, (a.z + b.z) / 2 + 1, 0, .9); MOTH.children.forEach((w, i) => w.rotation.y = Math.sin(L.T * 40) * .8 * (i ? -1 : 1)); });
  badge('tag', 'MAI', W / 2, H * .15, clamp(L.lt / .15), 1, .9); badge('red', '0,00 €', W / 2, H * .62, clamp((L.lt - .3) / .15), 1, 1.1); onBody(tim, 13, -.1, .2, 42, L.k, 11, .1, 3.4); sh(V(ZTX, 0, -1), 14); }, [[0, 'wallet', .5], [.3, 'moth', .4], [.5, 'sad_trombone', .3]]);
// 41 «Ich habe mein Fahrrad verkauft,»: en la plaza le entrego mi bici azul a un chico; billetes; VERKAUFT
shot(46.16, 'S', null, L => { markt(L); const b = EX[16]; put(tim, -24, 0, 16, .9); put(b, -19.6, 0, 16.8, -1.3); const k = clamp(L.lt / .8); show(RAD, lerp(-22.6, -20.6, k), 0, 17.6, PI / 2, 1);
  actuar(tim, L.lt, [[0, { aRx: 1.2, aRe: .3 }], [.7, { aRx: .3, headX: .2 }, { dur: .3 }]], { T: L.T }); cara(tim, L.T, { expr: 'sad', mouth: 'frown' }); actuar(b, L.lt, [[0, { aLx: 1.3, aLe: .4 }], [.5, { aRx: 1.6, aRe: .3, aLx: 1.2 }, { dur: .2 }]], { T: L.T }); grin(b, L.T);
  billBurst(V(-21.8, 4.4, 16.6), 46.16 + .5, L.T, 10, .6); badge('green', 'VERKAUFT', W / 2, H * .17, clamp((L.lt - .4) / .15), 1, 1); orb(L.k, V(-21.8, 3.4, 16.6), null, [15, -.15, .1, 44], [13, .05, .1, 44]); sh(V(-22, 0, 16), 16); }, [[0, 'bike_bell', .5], [.5, 'cash_reg', .5], [.55, 'money_rain', .35]]);
// 42 «meine geliebte PlayStation»: abrazo la consola llorando a moco tendido en mi cuarto
shot(47.57, 'W', null, L => { zimmerT(L); put(tim, ZTX + 2, 0, -1, .1); actuar(tim, 0, [[0, { aLx: .9, aLz: .4, aLe: 1.5, aRx: .9, aRz: .4, aRe: 1.5, lean: .04, headZ: Math.sin(L.T * 6) * .08 }]], { T: L.T }); cara(tim, L.T, { expr: 'cry', mouth: 'wail' }); tears(tim, L.T);
  show(PS, ZTX + 2.1, .3, .9, PI / 2 - .2, .62); badge3('heart', '♥', hp(tim).add(V(1.6, 1.4 + (L.lt % .8), 0)), clamp(L.lt / .2), .6); onBody(tim, 11, .15, .14, 42, L.k, 9.4, -.05, 3.2); sh(V(ZTX + 2, 0, -1), 12); }, [[0, 'sob', .5], [.6, 'sniff', .4]]);
// 43 «und sogar meine signierte Fußballkarte,»: primer plano de la carta dorada firmada que brilla; dedos que no la quieren soltar
shot(48.91, 'F', 'slow', L => { zimmerT(L); put(tim, ZTX + 2, 0, -1, -.1); actuar(tim, 0, [[0, { aRx: 1.25, aRe: .9, aRz: -.4 }]], { T: L.T }); cara(tim, L.T, { expr: 'sad', mouth: 'frown' });
  POST.push(() => { tim.root.updateMatrixWorld(true); attach(KARTE, tim.aR.hand, [0, -.95, .35], [-PI / 2 + .1, PI, 0], 1.1); });
  const h = hp(tim); for (let i = 0; i < 3; i++) badge3('gold', '✦', h.clone().add(V(-1.4 + i * 1.4, -1 + Math.sin(L.T * 4 + i) * .3, 1.4)), clamp((L.lt - i * .12) / .2), .5);
  badge('gold', 'SIGNIERT', W / 2, H * .17, clamp((L.lt - .3) / .2), 1, .9); onBody(tim, 9, -.15, .08, 40, L.k, 7.6, -.05, 3.6); sh(V(ZTX + 2, 0, -1), 12); }, [[0, 'sparkle', .5], [.5, 'paper', .35]]);
// 44 «nur um das Glas weiter zu bezahlen.»: subido a una escalera meto un fajo de billetes por la ranura del tarro
shot(50.55, 'R', null, L => { markt(L); show(LEITER, 2.4, 0, 6.4, -.35, 1.05); put(tim, 2.6, 8.4, 6.9, PI - .2); actuar(tim, 0, [[0, { aRx: 2.6, aRe: .4, aLx: 2.0, aLe: .8, lean: .1 }]], { T: L.T }); cara(tim, L.T, { expr: 'sad', mouth: 'frown' });
  billFall(glasTop().add(V(0, 1.4, 0)), 50.55 + .2, L.T, 14, 2, 2, 2, 0); coinStream(V(1.6, 14, 4.6), glasTop(), L.lt * 1.3, 10, 1.5, 0, .4);
  badge('gold', '1 €', W / 2 - 180, H * .2, clamp((L.lt - .2) / .15), 1, .8); badge('gold', '1 €', W / 2 + 180, H * .24, clamp((L.lt - .5) / .15), 1, .8);
  orb(L.k, V(2.4, 12, 5.5), null, [20, 1.35, .12, 46], [17, 1.15, .16, 46]); sh(V(1, 0, 4), 22); }, [[0, 'ladder', .4], [.3, 'money_rain', .45], [.8, 'coin_drop', .45]]);
// 45 «Mein bester Freund Mats»: Mats saluda en la terraza del eiscafé con su chaleco naranja; MATS
shot(52.46, 'B', 'punch', L => { markt(L); put(mats, 35, 0, 12, -.4); actuar(mats, L.lt, [[0, {}], [.1, 'wave', { dur: .25 }]], { T: L.T }); grin(mats, L.T); nameTag(mats, 'MATS', clamp((L.lt - .2) / .2));
  badge('tag', 'BESTER FREUND', W / 2, H * .17, clamp((L.lt - .5) / .15), 1, .85); onBody(mats, 12, 0, .1, 42, L.k, 10, .2); sh(V(35, 0, 12), 14); ringFolk(L, 4, 10, 20, 45); }, [[0, 'hey', .45], [.2, 'cafe_ambience', .35]]);
// 46 «hat mir dann schon einen Euro abgeknöpft,»: Mats me tiende la mano, sonriendo; mi moneda vuela de mi mano a la suya
shot(53.62, 'C', null, L => { markt(L); put(mats, 35, 0, 12, -.75); put(tim, 31.4, 0, 12.6, .75); actuar(mats, 0, [[0, { aRx: 1.5, aRe: .2, aRz: .1 }]], { T: L.T }); grin(mats, L.T, { eyes: 'side_l' });
  actuar(tim, 0, [[0, { aLx: 1.3, aLe: .4 }]], { T: L.T }); cara(tim, L.T, { expr: 'sad', mouth: 'frown' });
  POST.push(() => { mats.root.updateMatrixWorld(true); tim.root.updateMatrixWorld(true); coinArc(BIGCOIN, wpos(tim.aL.hand), wpos(mats.aR.hand).add(V(0, .3, 0)), 1.5, clamp((L.lt - .4) / .5)); BIGCOIN.scale.setScalar(1); if (L.lt > .9) { BIGCOIN.visible = true; BIGCOIN.position.copy(wpos(mats.aR.hand).add(V(0, .3, 0))); } });
  badge('gold', '1 €', W / 2, H * .17, clamp((L.lt - .9) / .15), 1, 1); orb(L.k, V(33.2, 3.6, 12.3), null, [13, .1, .1, 44], [11, -.05, .1, 44]); sh(V(33, 0, 12), 14); }, [[.4, 'coin_flip', .5], [.95, 'cash_reg', .45], [1.0, 'money_rain', .3]]);
// 47 «wenn ich nur traurig geguckt habe.»: primer plano: pongo cara triste un segundo y Mats ya me señala: EIN EURO!
shot(55.52, 'I', null, L => { markt(L); put(mats, 35, 0, 12, -.75); put(tim, 31.4, 0, 12.6, .75); const s = L.lt > .2; cara(tim, L.T, { expr: s ? 'sad' : 'idle', mouth: s ? 'frown' : 'flat', eyes: s ? 'sad' : undefined });
  actuar(mats, L.lt, [[0, {}], [.45, 'point_l', { dur: .2, anti: 1 }]], { T: L.T }); cara(mats, L.T, { expr: 'grin', mouth: 'open_smile' }); bubble(mats, 'EIN EURO!', clamp((L.lt - .55) / .15), 2.4);
  orb(L.k, V(32.6, 4.4, 12.4), null, [9, .45, .05, 40], [7.8, .35, .04, 40]); sh(V(33, 0, 12), 12); }, [[.2, 'sigh', .4], [.5, 'hey', .45]]);
// 48 «Dann, an Silvester,»: de noche, el Rathaus con el reloj casi en las doce; la gente con bengalas; SILVESTER
shot(57.12, 'W', null, L => { markt(L, { night: true, min: 52 }); orb(L.k, V(0, 22, -60), V(0, 26, -60), [60, -.35, .08, 46], [52, -.25, .05, 44]); sh(V(0, 0, -40), 60); ringFolk(L, 16, 16, 34, 48, { mode: 'cheer' }); confRain(V(0, 0, -20), L.T, 30, 60, 40, 30);
  badge('big', 'SILVESTER', W / 2, H * .18, clamp(L.lt / .2), 1, 1); }, [[0, 'church_bell', .45], [.4, 'crowd_murmur', .4]]);
// 49 «hat sich die ganze Stadt»: gente llegando a la plaza desde todas las calles, nieve
shot(58.26, 'Z', null, L => { markt(L, { night: true, min: 54 }); crowdAt(L, 0, 0, 30, 10, 40, 49, { mode: 'walk' }); orb(L.k, V(0, 6, 0), null, [44, .5, .25, 48], [40, .3, .3, 48]); sh(V(0, 0, 0), 50); }, [[0, 'crowd_murmur', .5], [.4, 'footsteps_snow', .4]]);
// 50 «auf dem Marktplatz versammelt,»: grúa hacia arriba: la plaza llena, todos alrededor del tarro gigante
shot(59.28, 'R', 'slow', L => { markt(L, { night: true, min: 55 }); crowdAt(L, 0, 0, 40, 9, 36, 50, { mode: 'cheer' }); orb(L.k, V(0, 10, 0), null, [50, -.2, .3, 50], [62, -.1, .62, 50]); sh(V(0, 0, 0), 60); }, [[0, 'crowd_cheer', .4], [.3, 'riser', .4]]);
// 51 «um das Glas zu öffnen.»: dos operarios en la escalera desenroscan la tapa de latón; la tapa se levanta
shot(60.56, 'S', null, L => { markt(L, { night: true }); show(LEITER, 3, 0, 5.6, -.4, 1.05); const w1 = put(EX[17], 3.2, 8.4, 6.1, PI - .3); actuar(w1, 0, [[0, { aRx: 2.8, aRe: .3, aLx: 2.8, aLe: .3, lean: .05 }]], { T: L.T }); cara(w1, L.T, { expr: 'determined', mouth: 'grimace' });
  const k = clamp((L.lt - .2) / .7); GL.lid.rotation.y = k * 2.4; GL.lid.position.y = GL.lid.userData.y0 ?? (GL.lid.userData.y0 = GL.lid.position.y); GL.lid.position.y = GL.lid.userData.y0 + k * 2.4;
  ringFolk(L, 10, 12, 24, 51, { mode: 'cheer' }); orb(L.k, V(2.4, 14, 4.4), null, [21, 1.4, .14, 46], [18, 1.2, .18, 46]); sh(V(0, 0, 0), 24); }, [[0, 'metal_creak', .45], [.5, 'pop_cork', .45], [.6, 'crowd_cheer', .3]]);
// 52 «Der Bürgermeister hat einen ganzen»: el alcalde Krüger, con su cadena dorada, sube al escenario y abre los brazos
shot(61.63, 'B', null, L => { markt(L, { night: true, stage: true }); put(kruger, -4, 2.6, -51, .15); actuar(kruger, L.lt, [[0, {}], [.2, { aLx: 2.2, aLz: .7, aRx: 2.2, aRz: .7, aLe: .2, aRe: .2, headX: -.05 }, { dur: .3 }]], { T: L.T }); talk(kruger, L.T, 61.6, 62.9, 'happy');
  nameTag(kruger, 'BÜRGERMEISTER', clamp((L.lt - .2) / .2)); scrDraw('logo', (c, w, h) => { txt(c, 'SILVESTER', w / 2, h / 2 - 40, 90, '#ffd23f'); txt(c, 'EX-GLAS', w / 2, h / 2 + 70, 70, '#ffffff'); });
  ringFolk(L, 10, 4, 16, 52, { mode: 'cheer' }); onBody(kruger, 16, .1, .1, 44, L.k, 13, -.1); sh(V(0, 0, -50), 20); }, [[0, 'crowd_cheer', .4], [.3, 'mic_feedback', .25]]);
// 53 «Berg Geld rausgeholt»: ¡una montaña de monedas y lingotes en el escenario! lluvia de billetes
shot(62.87, 'Z', 'punch', L => { markt(L, { night: true, stage: true }); put(kruger, -6, 2.6, -50.5, .45); actuar(kruger, 0, [[0, { aRx: 1.8, aRz: -.6, aRe: .2, headY: .4 }]], { T: L.T }); grin(kruger, L.T); const s = .1 + easeOut(clamp(L.lt / .5)) * .32; show(GOLDM, 3, 2.6, -52, L.T * .2, s);
  billRain(V(0, 0, -48), L.T, 50, 30, 14, 22); scrDraw('logo', () => {}); onBody(kruger, 22, -.45, .14, 46, L.k, 19, -.3); sh(V(0, 0, -50), 24); }, [[0, 'cash_reg', .6], [.05, 'money_rain', .5], [.3, 'coins', .5]]);
// 54 «und gesagt: Das ist das größte»: el alcalde en el micro, la pantalla gigante detrás
shot(63.89, 'C', null, L => { markt(L, { night: true, stage: true }); put(kruger, -3.6, 2.6, -50.6, .25); actuar(kruger, 0, [[0, { aRx: 1.2, aRe: 1.4, aRz: -.2, aLx: .4 + Math.sin(L.T * 5) * .2 }]], { T: L.T }); talk(kruger, L.T, 63.8, 65.6, 'happy'); show(GOLDM, 9, 2.6, -53, 0, .42);
  scrDraw('rek', (c, w, h) => { txt(c, 'DAS GRÖSSTE', w / 2, h / 2 - 50, 80, '#ffffff'); txt(c, 'JAHR', w / 2, h / 2 + 60, 120, '#ffd23f'); });
  orb(L.k, V(-2, 9, -51), null, [24, .2, .1, 46], [20, .05, .08, 46]); sh(V(0, 0, -50), 22); ringFolk(L, 8, 4, 14, 54, { mode: 'cheer' }); }, [[0, 'mic_tap', .4], [.4, 'crowd_murmur', .35]]);
// 55 «Jahr in der Geschichte der Stadt.»: REKORDJAHR: la pantalla estalla en oro, confeti y la plaza aplaude
shot(65.56, 'F', 'punch', L => { markt(L, { night: true, stage: true }); put(kruger, -3.6, 2.6, -50.6, .25); actuar(kruger, 0, [[0, 'cheer']], { T: L.T }); grin(kruger, L.T); show(GOLDM, 9, 2.6, -53, 0, .42);
  scrDraw('rek2', (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#ffd23f'); g.addColorStop(1, '#e88a10'); c.fillStyle = g; c.fillRect(0, 0, w, h); txt(c, 'REKORD', w / 2, h / 2 + 10, 150, '#5a2a00'); });
  badge('big', 'REKORDJAHR!', W / 2, H * .17, clamp(L.lt / .15), 1, 1.1); confRain(V(0, 0, -44), L.T, 70, 40, 20, 26); ringFolk(L, 18, 6, 26, 55, { mode: 'cheer' });
  orb(L.k, V(-1, 9, -48), null, [32, -.15, .12, 48], [27, .1, .1, 48]); sh(V(0, 0, -44), 40); }, [[0, 'crowd_cheer', .6], [.05, 'fanfare', .45], [.3, 'confetti_pop', .4]]);
// 56 «Alle haben sich zu mir umgedreht.»: yo en medio de la multitud; uno a uno todos se giran a mirarme
shot(66.76, 'W', null, L => { markt(L, { night: true, stage: true }); put(tim, 0, 0, 22, 0); actuar(tim, 0, [[0, { aLx: .4, aRx: .4, lean: -.04 }]], { T: L.T }); cara(tim, L.T, { expr: 'shock', mouth: 'o', eyes: 'side_r' }); sweat(tim, L.T);
  const ppl = [[EX[18], -3.6, 19.6], [EX[19], 3.6, 19.4], [EX[20], -6.4, 16.6], [EX[21], 6.2, 16.4], [EX[22], -1.6, 15.2], [EX[23], 2.6, 14.6]];
  ppl.forEach(([c, x, z], i) => { const k = easeOut(clamp((L.lt - .15 - i * .12) / .25)); put(c, x, 0, z, lerp(PI, faceTo(V(x, 0, z), V(0, 0, 22)), k)); cara(c, L.T + i, { expr: k > .5 ? 'sus' : 'idle', mouth: 'flat' }); });
  orb(L.k, V(0, 3.4, 22), null, [13, 0, .14, 44], [11, 0, .1, 44]); sh(V(0, 0, 20), 16); }, [[.15, 'whoosh_soft', .3], [.4, 'cloth', .35], [.8, 'gasp_crowd', .35]]);
// 57 «Ich wäre am liebsten im Boden versunken.»: me hundo literalmente en el suelo, en un agujero negro, rojo de vergüenza
shot(68.34, 'I', 'slow', L => { markt(L, { night: true }); const sk = easeInOut(clamp((L.lt - .2) / 1.2)) * 3.2; put(tim, 0, -sk, 22, 0); actuar(tim, 0, [[0, { aLx: 2.4, aLz: .5, aLe: 2, aRx: 2.4, aRz: .5, aRe: 2, headX: .2 }]], { T: L.T }); cara(tim, L.T, { expr: 'shy', mouth: 'grimace', blush: 1 });
  show(LOCH, 0, .03, 22, 0, easeOut(clamp(L.lt / .3)) * .8); ringFolk(L, 8, 5, 12, 57, { mode: 'point' }); orb(L.k, V(0, 3, 22), null, [12, .2, .3, 44], [10, .1, .35, 44]); sh(V(0, 0, 22), 14); }, [[0, 'sad_trombone', .35], [.3, 'dig', .45], [.6, 'rumble', .35]]);
