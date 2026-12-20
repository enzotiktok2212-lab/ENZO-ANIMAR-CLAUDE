// ===== C: el secreto del rey, las lecciones en la arena y leer la ciudad (122,5 – 189,3 s) =====
// bajo la silla del socorrista (atardecer→anochecer): Leon sentado en la arena con el libro y la linterna; Emil a gatas delante
const LGX = FBX + 34, LGZ = 6;
// Leon sentado bajo la silla, en (LGX+.4, LGZ-.6) mirando a -x/+z; Emil a gatas/sentado en (LGX-2, LGZ+1.6) mirándole
const LRY = -.3, ERY = .35;
function underChair(L, o = {}) { fbSet({ dusk: true, c: V(LGX, 0, LGZ), sh: 20 }); renderer.toneMappingExposure *= .8; sun.intensity = 1.2;
  sit(leon, LGX + 1.2, .9, LGZ - .8, LRY, L, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3, aLz: -.25, aRz: -.25, headX: .3, lLx: 1.5, lRx: 1.5, lLk: 1.9, lRk: 1.9, ...(o.leonPose || {}) }); leon.props.crown.visible = false;
  if (o.book !== false) POST.push(() => { const a = handW(leon, 'L'), b = handW(leon, 'R'); const h = a.lerp(b, .5); show(BUCH, h.x, h.y + (o.bookUp ? .5 : -.1), h.z, LRY, .45); BUCH.rotation.x = -.7; });
  if (o.lamp !== false) POST.push(() => { const h = handW(leon, 'R'); show(LAMPE, h.x, h.y + .3, h.z, LRY, .7); TL.position.copy(h).add(V(0, 1.4, 0)); TL.intensity = 26; });
  if (o.emil !== false) { sit(emil, LGX - 1.4, .9, LGZ - .4, ERY, L, { aLx: .9, aRx: .9, aLe: 1.4, aRe: 1.4, headX: .1, ...(o.emilPose || {}) }); cara(emil, L.T, { expr: 'neutral', mouth: 'flat' }); }
  show(KRONE, LGX + 1.8, .32, LGZ + 2.4, .4, 1); }
// cámara frontal a la cara de c (fuera de la silla), a distancia d
const faceIn = (c, d, L, o = {}) => POST.push(() => { const h = hp(c), a = c.root.rotation.y + (o.yaw ?? 0); const dd = lerp(d, d * .9, L.k) * 1.35; cam([h.x + Math.sin(a) * dd, h.y + (o.dy ?? .4), h.z + Math.cos(a) * dd], [h.x, h.y - .1 + (o.ty ?? 0) * .3, h.z], o.fov ?? 40); });
const two = L => cam([LGX + lerp(-.6, .2, L.k), 3.0, LGZ + lerp(12.5, 11.5, L.k)], [LGX, 2.0, LGZ - .6], 44);
// 96 «Ich kroch hinterher.» Emil se mete a gatas detrás de él
shot(122.51, 'S', null, L => { fbSet({ dusk: true, c: V(LGX, 0, LGZ) }); const k = clamp(L.lt / .8); put(emil, LGX - 7 + k * 4, .9, LGZ + 1.5, PI / 2); pose(emil, L, { lean: 1.3, aLx: 1.6 + Math.sin(L.T * 8) * .4, aRx: 1.6 - Math.sin(L.T * 8) * .4, lLx: -1.1, lRx: -1.1, lLk: 1.6, lRk: 1.6, headX: -.9 }); emil.blob.visible = false; cara(emil, L.T, { expr: 'sus', mouth: 'flat' });
  show(KRONE, LGX + 1.8, .32, LGZ + 2.4, .4, 1); orb(L.k, V(LGX - 4, 1.8, LGZ + 1.5), null, [11, .3, .08, 42], [9.6, .4, .06, 40]); }, [[.1, 'crawl', .9]]);
// 97 «Und was ich da sah, hatte noch nie jemand gesehen.» zoom lento al hueco oscuro bajo la silla, un brillo dentro
shot(123.33, 'Z', 'slow', L => { underChair(L, { emil: false }); TL.intensity = 8 + L.k * 14; cam([LGX + .4, 2.2, LGZ + lerp(16, 6, easeIn(L.k))], [LGX + .6, 1.8, LGZ - .8], 40); DOF = 0; });
// 98 «Er hatte eine Taschenlampe.» clic: se enciende la linterna
shot(125.17, 'F', null, L => { underChair(L, { emil: false, book: false }); TL.intensity = L.lt < .3 ? 0 : 30; pose(leon, L, { aRx: 1.6, aRe: 1.0, aLx: .6, aLe: 1.4, headX: .1 });
  faceIn(leon, 4.2, L, { yaw: .3, ty: -1 }); }, [[.3, 'switch', 1]]);
// 99 «Und er las.» Leon leyendo con la linterna, concentrado
shot(126.49, 'C', null, L => { underChair(L, { bookUp: true, emil: false }); cara(leon, L.T, { expr: 'neutral', eyes: 'down', mouth: 'flat' }); faceIn(leon, 4.6, L, { yaw: -.2, ty: -.6 }); }, [[.1, 'pages', .9]]);
// 100 «Ein echtes Buch, dick wie ein Sandwich,» el libro gordo en sus manos
shot(127.23, 'C', null, L => { underChair(L, { bookUp: true, emil: false }); cara(leon, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' });
  POST.push(() => { const p = wpos(BUCH), a = LRY; cam([p.x + Math.sin(a) * 3.6 + .4, p.y + .9, p.z + Math.cos(a) * 3.6], [p.x, p.y, p.z], 38); }); lbl('SANDWICH-DICK', clamp((L.lt - .7) / .3), 'tag', .17); }, [[.2, 'book_thud', .7]]);
// 101 «der Umschlag von der Sonne ausgebleicht.» primer plano de la portada descolorida
shot(128.9, 'W', null, L => { underChair(L, { bookUp: true, emil: false }); POST.push(() => { const p = wpos(BUCH), a = LRY; cam([p.x + Math.sin(a) * 2.8 + lerp(-.3, .3, L.k), p.y + .6, p.z + Math.cos(a) * 2.8], [p.x, p.y + .05, p.z], 34); }); }, [[.2, 'paper', .6]]);
// 102 «„Du darfst nicht mit mir reden.“» Leon levanta la vista, molesto
shot(130.98, 'C', null, L => { underChair(L, {}); talk(leon, L.T, 130.98, 133, 'angry'); faceIn(leon, 4.8, L, { yaw: .5 }); }, [[.1, 'hmm', .5]]);
// 103 «Du bist nicht gesprungen.» señala a Emil
shot(132.04, 'C', null, L => { underChair(L, { book: false, leonPose: { aRx: 1.5, aRe: .1, aRz: .1 } }); talk(leon, L.T, 132.04, 133, 'angry'); two(L); }, [[.1, 'whoosh_soft', .3]]);
// 104 «Ich zeigte in den Sand.» Emil señala al suelo
shot(133.06, 'S', null, L => { underChair(L, { emilPose: { aRx: .9, aRe: .1, aRz: -.6, headX: .4 } }); cara(emil, L.T, { expr: 'smug', mouth: 'smile' }); faceIn(emil, 4.8, L, { yaw: -.4, ty: -.4 }); }, [[.2, 'sand_steps', .5]]);
// 105 «„Deine Krone liegt da unten.“» la corona tirada en la arena
shot(134.17, 'Z', 'punch', L => { underChair(L, {}); cam([LGX + 1.8 - 1.6, 1.8, LGZ + 2.4 + 2.4], [LGX + 1.8, .45, LGZ + 2.4], 36); talk(emil, L.T, 134.17, 135.2, 'smug'); }, [[0, 'sparkle', .8]]);
// 106 «Das Buch hieß „Tiere im Winter“.» la portada: TIERE IM WINTER
shot(135.48, 'C', null, L => { underChair(L, { bookUp: true, emil: false }); POST.push(() => { const p = wpos(BUCH), a = LRY; cam([p.x + Math.sin(a) * 2.6, p.y + .5, p.z + Math.cos(a) * 2.6], [p.x, p.y + .05, p.z], 34); }); lbl('TIERE IM WINTER', clamp((L.lt - .3) / .3), 'cyan', .17); }, [[.3, 'ding_soft', .8]]);
// 107 «Vor fünf Jahren hätte er es zurückgeben müssen.» ficha de préstamo: RÜCKGABE 1. SEPTEMBER (hace 5 años)
shot(136.94, 'I', null, L => { underChair(L, { emil: false }); faceIn(leon, 5, L, { yaw: .9, ty: -.8 }); lbl('RÜCKGABE: VOR 5 JAHREN', clamp((L.lt - .2) / .3), 'red', .17, .5, .8); }, [[.2, 'stamp', .9]]);
// 108 «Er hatte es dreihundert Mal gelesen.» Leon hojea el libro gastadísimo: 300×
shot(138.65, 'C', null, L => { underChair(L, { bookUp: true, emil: false }); cara(leon, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' }); faceIn(leon, 5, L, { yaw: -.5, ty: -.5 }); lbl('300×', clamp((L.lt - .3) / .3), 'num', .17); }, [[.1, 'pages', 1]]);
// 109 «Die anderen Wörter hatte er sich selbst beigebracht, von Sonnencremeflaschen» de día: Leon lee un bote de crema solar, moviendo los labios
shot(140.17, 'B', null, L => { fbSet({ c: fbp(-20, 0, 30) }); sit(leon, FBX - 20, 1.0, 31, PI * .9, L, { aLx: 1.3, aRx: 1.3, aLe: 1.5, aRe: 1.5, headX: .25 }); cara(leon, L.T, { expr: 'confused', eyes: 'down', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' });
  POST.push(() => { const h = handW(leon, 'R').lerp(handW(leon, 'L'), .5); show(CREME, h.x, h.y - .2, h.z, PI * .9 + PI, 1); }); orb(L.k, fbp(-20, 2.4, 31), null, [8, PI * .9, .12, 42], [7, PI * .9 + .1, .1, 40]); }, [[.2, 'bottle_open', .6]]);
// 110 «und der Eiskarte.» Leon en el kiosco leyendo la carta
shot(142.2, 'W', null, L => { fbSet({ c: fbp(-36, 0, 26) }); put(leon, FBX - 33.6, 0, 27.6, -2.6); pose(leon, L, { aRx: .9, aRe: 1.5, headX: -.15 }); cara(leon, L.T, { expr: 'confused', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' });
  orb(L.k, fbp(-35.4, 4.6, 25.8), null, [12, .4, .06, 44], [10.4, .3, .05, 42]); }, [[.2, 'shop_bell', .5]]);
// 111 «„Nicht schlucken.“» la etiqueta de la crema
shot(144.11, 'C', 'punch', L => { fbSet({ c: fbp(-20, 0, 30) }); show(CREME, FBX - 20, 0, 30, 0, 2); cam([FBX - 20, 1.7, 33.4], [FBX - 20, 1.6, 30], 34); }, [[0, 'pop', .6]]);
// 112 «„Wassereis, ein Euro fünfzig.“» la carta de helados: Wassereis 1,50 €
shot(144.59, 'Z', null, L => { fbSet({ c: fbp(-36, 0, 26) }); POST.push(() => { const p = wpos(FB.MENU); const n = new THREE.Vector3(0, 0, 1).applyQuaternion(FB.KI.quaternion); cam([p.x + n.x * 6, p.y + .4, p.z + n.z * 6], [p.x, p.y + .2, p.z], 34); }); lbl('1,50 €', clamp((L.lt - .6) / .3), 'gold', .18); }, [[.6, 'cash_reg', .6]]);
// 113 «„Warum stimmst du dann mit Nicht bereit?“» Emil pregunta bajo la silla
shot(146.37, 'C', null, L => { underChair(L, {}); talk(emil, L.T, 146.37, 147.7, 'confused'); faceIn(emil, 4.6, L, { yaw: -.3, ty: -.3 }); }, [[.1, 'hmm', .5]]);
// 114 «„Ich stimme jedes Jahr mit Bereit.“» Leon serio
shot(148.11, 'C', null, L => { underChair(L, { emil: false }); talk(leon, L.T, 148.11, 149.3, 'determined'); faceIn(leon, 4.4, L, { yaw: .2 }); }, [[.1, 'whoosh_soft', .3]]);
// 115 «Ich will das zweite Buch.» Leon sostiene el libro, ilusionado: 2
shot(149.46, 'C', null, L => { underChair(L, { bookUp: true, emil: false, leonPose: { aLx: 2.0, aRx: 2.0, aLe: .9, aRe: .9 } }); talk(leon, L.T, 149.46, 150.2, 'happy'); faceIn(leon, 5, L, { yaw: -.3, ty: -.3 }); lbl('BUCH 2', clamp((L.lt - .2) / .3), 'cyan', .17); }, [[.2, 'sparkle', .6]]);
// 116 «Aber das kriege ich erst, wenn ich dieses zurückgebe.» la bibliotecaria tras el mostrador niega con la cabeza
shot(150.34, 'S', null, L => { use('FL'); inside(1, 50, 'school'); put(biblio, FLX + 9, 0, -4.6, 0); pose(biblio, L, { aRx: 1.4, aRe: .2, headY: Math.sin(L.T * 7) * .35 }); cara(biblio, L.T, { expr: 'angry', mouth: 'frown' });
  orb(L.k, V(FLX + 9, 4.4, -3), null, [12, .2, .06, 42], [10, .1, .05, 40]); lbl('ERST ZURÜCKGEBEN!', clamp((L.lt - .3) / .3), 'red', .16, .5, .85); }, [[.2, 'tsk', .7]]);
// 117 «Und der Rückgabeschlitz ist in der Schule.» zoom lento al buzón RÜCKGABE dentro del colegio cerrado
shot(152.04, 'I', 'slow', L => { use('FL'); inside(.8, 30, 'school'); cam([FLX - 4 + .4, 5.6, lerp(6, -3.6, easeIn(L.k))], [FLX - 4, 5.6, -8.6], 40); DOF = 0; });
// 118 «Der König war es nicht.» Emil cae en la cuenta
shot(154.27, 'C', 'punch', L => { underChair(L, {}); cara(emil, L.T, { expr: 'shock', mouth: 'o' }); faceIn(emil, 4.2, L, {}); }, [[0, 'ding_reveal', .8]]);
// 119 «Er steckte genauso fest wie ich.» los dos bajo la silla, sentados, abatidos
shot(155.29, 'W', null, L => { underChair(L, { leonPose: { headX: .4 }, emilPose: { headX: .35 } }); cara(emil, L.T, { expr: 'sad', mouth: 'flat' }); cara(leon, L.T, { expr: 'sad', mouth: 'flat' }); two(L); }, [[.2, 'sigh_kid', .7]]);
// 120 «„Kannst du mir das Lesen beibringen?“» Emil pregunta, esperanzado
shot(156.69, 'C', null, L => { underChair(L, { emilPose: { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 } }); talk(emil, L.T, 156.69, 157.9, 'happy'); faceIn(emil, 4.4, L, { yaw: .3 }); }, [[.1, 'whoosh_soft', .3]]);
// 121 «Falls die Schule nie anfängt.» Leon sonríe por primera vez
shot(157.98, 'C', null, L => { underChair(L, {}); cara(leon, L.T, { expr: 'happy', eyes: 'happy', mouth: L.lt > .4 ? 'grin' : 'smile' }); faceIn(leon, 4.6, L, { yaw: .3 }); }, [[.5, 'pling', .7]]);
// lago de noche: la orilla con la arena mojada; Leon escribe con un palo; las olas borran
function shore(L, o = {}) { seSet({ c: sep(0, 0, 3), sh: 22 }); renderer.toneMappingExposure *= 1.05; SE.WV.visible = true; const wk = o.wave ?? ((L.T * .35) % 1); SE.g.wave(wk, L.T);
  if (o.text) { show(SANDT, SEX + (o.tx ?? 0), .14, o.tz ?? 3.2, 0, o.ts ?? 1); SANDT.rotation.x = -PI / 2; SANDT.write(o.text, o.size ?? 180); SANDT.material.opacity = o.op ?? 1; } }
const writer = (L, x, z, o = {}) => { put(leon, SEX + x, 0, z, o.ry ?? PI); pose(leon, L, { lean: .55, crouch: .25, aRx: 1.2 + Math.sin(L.T * 7) * .25, aRz: Math.sin(L.T * 5) * .3, aRe: .3, headX: .5, aLx: .3 }); leon.props.crown.visible = o.crown ?? false;
  POST.push(() => { const h = handW(leon); show(STOCK, h.x, h.y - 3.0, h.z, 0, 1); STOCK.rotation.x = -.5; }); cara(leon, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' }); };
// 122 «Er nahm einen Stock» Leon recoge un palo de la orilla (noche, luna)
shot(159.32, 'F', null, L => { shore(L, { wave: .2 }); put(leon, SEX + 2, 0, 9, PI); const k = clamp(L.lt / .8); pose(leon, L, { lean: lerp(.7, .1, k), crouch: lerp(.4, 0, k), aRx: lerp(.4, 1.7, k), aRe: .4 }); cara(leon, L.T, { expr: 'happy', mouth: 'smile' });
  POST.push(() => { const h = handW(leon); show(STOCK, h.x, h.y - 3 * (1 - k * .6), h.z, 0, 1); STOCK.rotation.x = lerp(-1.5, -.4, k); }); orb(L.k, sep(2, 2.4, 9), null, [9, -.4, .1, 42], [8, -.3, .08, 40]); }, [[.3, 'stick', .8]]);
// 123 «und ging runter zum See, wo der Sand nass ist.» los dos caminan hacia el agua bajo la luna
shot(160.7, 'W', null, L => { shore(L, { wave: .4 }); walk(leon, L, SEX + 2, 11, PI, 2.2, 0, 'happy'); walk(emil, L, SEX - 1.2, 12, PI, 2.2, 1, 'happy'); POST.push(() => { const h = handW(leon); show(STOCK, h.x, h.y - 1.6, h.z, 0, 1); STOCK.rotation.x = -1.2; });
  orb(L.k, sep(.5, 3, 8), null, [16, PI + .3, .14, 46], [14, PI + .2, .12, 44]); }, [[.1, 'sand_steps', .8], [.2, 'waves', .7]]);
// 124 «Er schrieb ein Wort,» la punta del palo traza letras en la arena
shot(162.19, 'C', null, L => { const n = Math.floor(clamp(L.lt / 1.0) * 4); shore(L, { wave: .05, text: 'SAND'.slice(0, n), tz: 3.4, tx: -1 }); writer(L, 3.6, 4.2, { ry: -PI / 2 }); cam([SEX - 1.2, 7.4, 9.4], [SEX - .8, .6, 3.4], 40); }, [[.1, 'scratch', .9]]);
// 125 «dann kam eine Welle und nahm es mit.» la ola sube y borra la palabra
shot(163.4, 'S', null, L => { const w = clamp(L.lt / 1.1); shore(L, { wave: w * .5, text: 'SAND', tz: 3.4, tx: -1, op: w < .45 ? 1 : 1 - (w - .45) * 3 }); cam([SEX - .4, 6.2, 9.6], [SEX - .6, .4, 3.0], 42); }, [[.1, 'wave_wash', 1]]);
// 126 «„Die Wellen sind mein Radiergummi.“» Leon sonríe a la luz de la luna
shot(164.71, 'C', null, L => { shore(L); writer(L, 1.2, 5.4, { ry: PI + .9 }); talk(leon, L.T, 164.71, 165.6, 'happy'); pose(leon, L, { aRx: .6, aLx: .3, headX: 0 }); face(leon, 7, L, { dy: -.8 }); lbl('RADIERGUMMI', clamp((L.lt - .4) / .3), 'tag', .17); }, [[.3, 'waves', .6]]);
// 127 «Wir gingen vier Nächte hintereinander hin.» la luna cambiando: 4 NÄCHTE (montaje rápido de noches)
shot(166.0, 'I', null, L => { const n = Math.min(3, Math.floor(L.lt / .4)); shore(L, { text: ['EIS', 'BALL', 'HUND', 'BOOT'][n], tz: 3.2 }); sky.moon.position.set(-500 + n * 300, 500 + n * 60, -1200);
  writer(L, 1.4 + n * .3, 5, {}); sit(emil, SEX - 2.4, .8, 5.6, PI * .8, L, { aLx: .9, aRx: .9, aLe: 1.4, aRe: 1.4, headX: .4 }); cara(emil, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' });
  orb(L.k, sep(0, 3.6, 4), null, [17, .1 + n * .25, .3, 46], [16, .15 + n * .25, .28, 46]); lbl('4 NÄCHTE', clamp((L.lt - .1) / .3), 'gold', .17); }, [[.4, 'swipe', .4], [.8, 'swipe', .4], [1.2, 'swipe', .4]]);
// 128 «Das erste Wort, das ich je gelesen habe,» Emil mira la arena con los ojos muy abiertos
shot(167.63, 'C', null, L => { shore(L, { wave: .02, text: 'EIS', tz: 3.2 }); sit(emil, SEX - 2.2, .8, 5.6, PI * .8, L, { aLx: .9, aRx: .9, aLe: 1.4, aRe: 1.4, headX: .45 }); cara(emil, L.T, { expr: 'shock', eyes: 'down', mouth: 'o' }); face(emil, 5, L, { dy: -.8, side: -.6 }); }, [[.2, 'breath', .6]]);
// 129 «war „Eis“.» EIS escrito en la arena (vista cenital), destello
shot(168.9, 'C', 'punch', L => { shore(L, { wave: .02, text: 'EIS', tz: 3.2, size: 200 }); cam([SEX, 9.4, 5.6], [SEX, 0, 3.2], 40); lbl('EIS', clamp(L.lt / .2), 'cyan', .2); }, [[0, 'magic_hit', .8]]);
// 130 «Das zweite war „Emil“.» EMIL en la arena; Emil sonríe orgulloso
shot(170.24, 'R', null, L => { shore(L, { wave: .02, text: 'EMIL', tz: 3.2, size: 190 }); sit(emil, SEX - 3.4, .8, 5.6, PI * .7, L, { aLx: 2.4, aRx: 2.4, aLz: .3, aRz: .3, aLe: .4, aRe: .4 }); laughF(emil, L.T);
  orb(L.k, sep(-1.2, 1.6, 4.4), null, [11, .4, .45, 44], [10, .3, .4, 42]); lbl('EMIL', clamp((L.lt - .1) / .2), 'gold', .17); }, [[.1, 'cheer_small', .7]]);
// 131 «In der letzten Nacht schrieb er ganz groß:» Leon escribe con el palo en grande, caminando hacia atrás
shot(171.34, 'W', null, L => { const n = Math.floor(clamp(L.lt / 1.6) * 6); shore(L, { wave: .02, text: 'BEREIT'.slice(0, n), tz: 3.4, ts: 2.2, size: 200 }); writer(L, -6 + n * 2.2, 6.4);
  orb(L.k, sep(0, 4, 4), null, [22, .0, .45, 48], [20, .1, .42, 46]); }, [[.1, 'scratch', .9], [.8, 'scratch', .8]]);
// 132 «BEREIT.» vista cenital: BEREIT enorme en la arena
shot(173.22, 'C', 'punch', L => { shore(L, { wave: .02, text: 'BEREIT', tz: 3.4, ts: 2.2, size: 200 }); cam([SEX, 26, 7.4], [SEX, 0, 3.4], 44); }, [[0, 'braam_short', .7]]);
// 133 «Ich schaute es an, so lange ich konnte.» Emil de pie mirando la palabra, acercamiento lento
shot(173.79, 'S', null, L => { shore(L, { wave: .05, text: 'BEREIT', tz: 3.4, ts: 2.2, size: 200 }); put(emil, SEX + .3, 0, 8.4, PI); pose(emil, L, { headX: .45, aLx: .1, aRx: .1 }); cara(emil, L.T, { expr: 'warm', eyes: 'down', mouth: 'smile' });
  cam([SEX + lerp(3.6, 2.6, L.k), lerp(6.4, 5.8, L.k), lerp(15.6, 13.6, L.k)], [SEX, 2.0, 5.6], 44); }, [[.2, 'waves', .5]]);
// 134 «Dann nahm es eine Welle mit.» la ola llega y la palabra desaparece
shot(175.67, 'C', null, L => { const w = clamp(L.lt / 1.0); shore(L, { wave: w * .55, text: 'BEREIT', tz: 3.4, ts: 2.2, size: 200, op: w < .4 ? 1 : 1 - (w - .4) * 2.6 }); cam([SEX, 13, 11], [SEX, 0, 3.0], 44); }, [[.1, 'wave_wash', 1]]);
// leer la ciudad de noche
// 135 «Auf dem Heimweg las ich zum ersten Mal meine eigene Stadt.» Emil camina por la plaza de noche mirando los carteles
shot(176.74, 'B', null, L => { stSet({ night: true, c: stp(10, 0, 20) }); walk(emil, L, STX + 14, 22, -2.2, 1.6, 0, 'happy'); pose(emil, L, { ...walkP(L.T, 0), headY: Math.sin(L.T * 1.5) * .6, headX: -.15 }); cara(emil, L.T, { expr: 'happy', mouth: 'o' });
  orb(L.k, stp(12, 3, 21), null, [16, -1.9, .1, 44], [14, -2.1, .08, 42]); }, [[.2, 'crickets', .6], [.1, 'steps', .5]]);
// 136 (cont.) Emil levanta la vista hacia los letreros de las tiendas: los lee por primera vez
shot(177.9, 'C', null, L => { stSet({ night: true, c: stp(30, 0, 20) }); put(emil, STX + 50, 0, 30, -PI / 2 - .3); pose(emil, L, { headX: -.45, headY: .3 }); cara(emil, L.T, { expr: 'shock', eyes: 'up', mouth: 'o' });
  cam([STX + 46, 2.2, 33], [STX + 62, 10, 26], 48); }, [[.2, 'sparkle', .6]]);
// 137 «Auf dem Eiswagen steht gar nicht „Eis“.» Emil ante el camión de helados aparcado de noche
shot(178.99, 'W', null, L => { stSet({ night: true, c: stp(-24, 0, 22) }); show(EISWAGEN, STX - 24, 0, 22, PI / 2 - .2); put(emil, STX - 16, 0, 30, -2.4); pose(emil, L, { headX: -.35 }); cara(emil, L.T, { expr: 'confused', mouth: 'flat' });
  orb(L.k, stp(-20, 5.4, 26), null, [20, 1.25, .06, 46], [18, 1.2, .05, 44]); }, [[.2, 'hum_low', .5]]);
// 138 «Da steht „Kühne und Söhne“.» el letrero del camión, legible
shot(180.73, 'C', 'punch', L => { stSet({ night: true, c: stp(-24, 0, 22) }); show(EISWAGEN, STX - 24, 0, 22, PI / 2 - .2); POST.push(() => { const n = new THREE.Vector3(0, 0, 1).applyQuaternion(EISWAGEN.quaternion); const p = EISWAGEN.position.clone().add(V(0, 9.1, 0)).addScaledVector(n, 3.3); cam([p.x + n.x * 12, p.y, p.z + n.z * 12], [p.x, p.y, p.z], 40); });
  lbl('KÜHNE UND SÖHNE', clamp((L.lt - .2) / .3), 'tag', .26); }, [[0, 'ding_reveal', .7]]);
// 139 «Er hat überhaupt keine Söhne.» Herr Kühne solo en la cubierta de su barco, con una sola taza
shot(181.86, 'S', null, L => { seSet({ c: sep(44, 0, -14) }); put(kuehne, SEX + 43, 2.6, -14, PI / 2 + .4); pose(kuehne, L, { aRx: 1.3, aRe: 1.4, headX: .2 }); cara(kuehne, L.T, { expr: 'sad', mouth: 'flat' }); POST.push(() => { const h = handW(kuehne); show(TASSE2, h.x, h.y - .1, h.z, 0, .8); });
  orb(L.k, sep(44, 4, -14), null, [16, 1.9, .1, 44], [14, 1.8, .08, 42]); }, [[.2, 'water_slosh', .6]]);
// 140 «Auf dem Schild am Freibad steht nicht „Willkommen“.» Emil ante el cartel de la piscina, de noche
shot(182.88, 'W', null, L => { fbSet({ night: true, c: fbp(20, 0, 18) }); put(emil, FBX + 20.3, 0, 14.2, 0); pose(emil, L, { headX: -.45 }); cara(emil, L.T, { expr: 'confused', eyes: 'up', mouth: 'flat' });
  orb(L.k, fbp(20, 6, 16), null, [14, PI + .2, .02, 46], [12, PI + .1, .02, 44]); lbl('WILLKOMMEN?', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.2, 'crickets', .5]]);
// 141 «Da steht „Springen verboten“.» el cartel, legible
shot(184.79, 'C', 'punch', L => { fbSet({ night: true, c: fbp(20, 0, 18) }); cam([FBX + 20, 8.4, 11.6], [FBX + 20, 8.4, 18], 40); }, [[0, 'ding_reveal', .7]]);
// 142 «Und auf meinen Schwimmflügeln steht nicht „meine Größe“.» Emil gira el brazo y mira su manguito
shot(185.93, 'C', null, L => { stSet({ night: true, c: stp(8, 0, 22) }); put(emil, STX + 8, 0, 22, .3); pose(emil, L, { aLx: 1.2, aLz: .7, aLe: .4, headX: .3, headY: .5 }); cara(emil, L.T, { expr: 'confused', eyes: 'side_l', mouth: 'flat' }); face(emil, 5.6, L, { dy: -.6, side: -1 }); }, [[.2, 'rubber_squeak', .7]]);
// 143 «Da steht: „Kein Rettungsgerät“.» primerísimo plano del manguito: KEIN RETTUNGSGERÄT; Emil se asusta
shot(187.78, 'F', 'punch', L => { stSet({ night: true, c: stp(8, 0, 22) }); put(emil, STX + 8, 0, 22, .3); pose(emil, L, { aLx: 1.2, aLz: .7, aLe: .4, headX: .3, headY: .5 }); cara(emil, L.T, { expr: 'shock', mouth: 'o' });
  POST.push(() => { emil.root.updateMatrixWorld(true); const p = emil.props.floats[0].getWorldPosition(V(0, 0, 0)); cam([p.x - 1.6, p.y + .6, p.z + 2.4], [p.x, p.y, p.z], 34); }); lbl('KEIN RETTUNGSGERÄT', clamp((L.lt - .2) / .3), 'red', .2, .5, .85); }, [[0, 'record_scratch', .8]]);
