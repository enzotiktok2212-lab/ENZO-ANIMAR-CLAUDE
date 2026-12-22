// ===== B: rueda de prensa y llegada (25,9 – 69,4 s) =====
const NEU = { expr: 'neutral' };
// 28 «Am Abend vor dem Finale» la sala de prensa llena, flashes
shot(25.93, 'Z', null, L => { presse(L); journ(L); kam(L, PP, [-15, 13, 33, 0, 4.4, 0, 54], [-10, 11, 29, 0, 4.6, 0, 54]); if ((L.lt * 6 | 0) % 3 === 1 && L.lt % .17 < .05) grade.uniforms.flash.value = .22; }, [[.05, 'crowd_murmur', .7], [.25, 'camera_flash', .8], [.7, 'camera_flash', .8]]);
// 29 «saßen beide am selben Tisch.» los dos en la misma mesa
shot(26.95, 'W', null, L => { presse(L, { headY: .3 }, { expr: 'bored' }, { ...GEST.cross, aLx: 1.2, aRx: 1.2, headY: -.25 }, { expr: 'angry' }); kam(L, PP, [3, 6.4, 19, 0, 4.0, -3, 52], [-1, 5.8, 17, 0, 4.0, -3, 52]); }, [[.2, 'camera_flash', .8], [.6, 'camera_flash', .7]]);
const frage = (L, c, m, o = {}) => { presse(L); PRE.g.visible = true; journ(L, [13, 14, 12], 22); steh(L, c, X.PRESSE + (o.x ?? 2), 0, 17.2, PI, { aRx: 1.25, aRz: -.3, aRe: 1.5, aLx: .2, ...(o.pose || {}) }, o.f ?? { talk: 'happy' }); inHand(m, c, 'R', [0, .5, -.5], [-.35, 0, 0], 1.05); sh(V(X.PRESSE, 4, 18), 16); };
// 30 «Eine Reporterin fragte:» se levanta entre las sillas con el micrófono
shot(28.35, 'S', null, L => { frage(L, rep, MIK, { f: { expr: 'happy' } }); kam(L, V(X.PRESSE + 2, 0, 17.2), [-7, 5.6, -15, 0, 4.2, 0, 48], [-3.4, 5.0, -12, 0, 4.2, 0, 46]); }, [[.1, 'chair_creak', .7], [.4, 'megaphone_on', .5]]);
// 31 «Was fühlen Sie, wenn Sie»
shot(29.42, 'C', null, L => { frage(L, rep, MIK); ges(L, rep, [9.5, -.4, .2, 38], [8, -.1, .1, 38]); }, [[.2, 'camera_flash', .6]]);
// 32 «an dieses Spiel denken?» los dos miran el tablero de la mesa de prensa
shot(30.38, 'Z', null, L => { presse(L, { headX: .3, headY: .55 }, { expr: 'bored' }, { headX: .3, headY: -.55 }, { expr: 'angry' }); const p = V(X.PRESSE, 4.62, .2); TI.g.visible = false; const s = show(SPB, p.x, p.y, p.z, L.T * .5); kam(L, PP, [0, 7.4, 13.5, 0, 4.4, -2.4, 50], [0, 6.6, 11.5, 0, 4.4, -2.4, 50]); }, [[.1, 'suspense_sting', .6]]);
// 33 «Magnus sagte:» todos los micrófonos hacia él
shot(31.4, 'W', null, L => { presse(L, { headX: .1 }, { expr: 'bored' }); ges(L, magnus, [13, .5, .6, 40, -1.2], [11, .3, .4, 40, -1.1]); }, [[.1, 'camera_flash', .8], [.4, 'camera_flash', .6]]);
// 34 «Ehrlich gesagt macht mir Schach» se encoge de hombros
shot(32.17, 'C', null, L => { presse(L, { ...GEST.shrug, aLx: .9, aRx: .9 }, { talk: 'talk', x: { eyes: 'half' } }); ges(L, magnus, [9.2, -.3, .2, 38], [8.2, -.1, .1, 38]); }, [[.1, 'cloth', .6]]);
// 35 «keinen Spaß mehr.» tira un peón de un capirotazo, aburrido
shot(33.18, 'S', null, L => { presse(L, { aRx: 1.3, aRe: .5, aLx: 1.5, aLe: 2.0, aLz: -.35, headZ: .16, headX: .12 }, { talk: 'talk', x: { eyes: 'half' } }); const t = clamp(L.lt - .25, 0, 9); const b = BAUER; show(b, X.PRESSE - 4.4 + t * 6, 4.62 + t * 7 - t * t * 13, -1.4 + t * 5, 0, 1.2); b.rotation.set(t * 9, 0, t * 12); ges(L, magnus, [10, .32, .3, 40, -1.1], [9, .2, .2, 40, -1.1]); }, [[.25, 'flick', .9], [.55, 'wood_tap', .7]]);
// 36 «Fischer sagte:»
shot(34.05, 'W', null, L => { presse(L, {}, NEU, { ...GEST.cross, aLx: 1.2, aRx: 1.2, headX: .12 }, { expr: 'angry' }); ges(L, fischer, [13, -.5, .6, 40, -1.2], [10.6, -.3, .4, 40, -1.1]); }, [[.1, 'camera_flash', .8]]);
// 37 «Ich hasse Schach.» golpe en la mesa: saltan los micrófonos
shot(34.8, 'C', 'punch', L => { const h = clamp(L.lt / .16); presse(L, {}, NEU, { aRx: lerp(2.6, 1.0, easeIn(h)), aLx: 1.0, aRe: .5, lean: .16, headX: .06 }, { talk: 'angry', x: { eyes: 'angry' } }); const j = L.lt > .16 ? Math.max(0, Math.sin((L.lt - .16) * 16)) * Math.exp(-(L.lt - .16) * 6) : 0; PRE.mics.forEach((m, i) => { m.position.y = 3.4 + j * (.7 + i * .06); m.rotation.z = j * .25 * (i % 2 ? 1 : -1); }); ges(L, fischer, [9, .3, .2, 38], [7.8, .15, .1, 38]); SHAKE = L.lt > .14 && L.lt < .3 ? 1 : 0; }, [[.15, 'table_bang', 1], [.3, 'crowd_ohh', .6]]);
// 38 «Denn ich weiß genau,» se inclina, dedo en la sien
shot(35.67, 'Z', null, L => { presse(L, {}, NEU, { aRx: 1.95, aRz: -.12, aRe: 2.2, lean: .2, aLx: 1.0 }, { talk: 'angry' }); ges(L, fischer, [9, -.35, .1, 36], [7.4, -.1, 0, 36]); }, [[.1, 'whoosh_soft', .5]]);
// 39 «was dahintersteckt.» un instante de otro mundo: Fischer en una tierra roja (anticipo)
shot(36.33, 'F', null, L => { mesa('FLUCH', 'rot', {}, L); TI.g.visible = false; steh(L, fischer, X.FLUCH, 0, 0, 0, { headX: .22, aLx: .2, aRx: .2, aLz: .3, aRz: .3 }, { expr: 'smug' }); augen(fischer, [2.4, .5, .1], 1, 1.4); kam(L, V(X.FLUCH, 0, 0), [-5, 2.4, 17, 0, 6.6, -4, 54], [2, 2.8, 14, 0, 6.2, -4, 52]); }, [[0, 'braam_short', 1], [.1, 'fire_whoosh', .8]]);
// 40 «Und für einen kurzen Moment» se miran de reojo
shot(37.18, 'F', null, L => { presse(L, { headY: .62 }, { expr: 'neutral', eyes: 'side_r' }, { headY: -.62 }, { expr: 'neutral', eyes: 'side_l' }); kam(L, PP, [0, 5.6, 18, 0, 4.2, -3, 50], [0, 5.2, 15.4, 0, 4.2, -3, 50]); }, [[.1, 'slowmo_whoosh', .6]]);
// 41 «waren sich die beiden fast ähnlich.» el mismo gesto a la vez
shot(38.06, 'S', null, L => { const q = { ...kinn, headZ: .1 * Math.sin(L.T * 3) }; presse(L, q, { expr: 'bored' }, q, { expr: 'bored' }); kam(L, PP, [2.5, 6.8, 15.6, 0, 4.5, -3, 49], [-1, 6.2, 14.6, 0, 4.5, -3, 49]); badge('cyan', '=', W / 2, H * .3, clamp((L.lt - .5) / .3)); }, [[.5, 'ding_good', .7]]);
// 42 «Dann fragte ein anderer Reporter:»
shot(39.34, 'W', null, L => { frage(L, rep2, MIK2, { f: { expr: 'smug' }, pose: { aLx: 2.6, aLz: .2, aLe: .2 } }); kam(L, V(X.PRESSE + 2, 0, 17.2), [8, 5.8, -14, 0, 4.4, 0, 50], [4, 5.2, -12, 0, 4.4, 0, 47]); }, [[.1, 'chair_creak', .7], [.6, 'camera_flash', .7]]);
// 43 «Magnus, wie ist es, gegen»
shot(40.83, 'C', null, L => { frage(L, rep2, MIK2); ges(L, rep2, [9.5, .4, .2, 38], [8.2, .15, .1, 38]); });
// 44 «Fischer zu spielen?» Fischer clava la mirada en Magnus
shot(41.9, 'S', null, L => { presse(L, {}, NEU, { headY: -.75, headX: .1, lean: .1 }, { expr: 'angry', eyes: 'side_l' }); ges(L, fischer, [9.6, -.55, .2, 38], [8, -.4, .1, 38]); }, [[.1, 'suspense_sting', .7]]);
// 45 «Magnus sagte:»
shot(42.78, 'W', null, L => { presse(L, { headY: .4, aRx: 1.2, aRe: .9 }, { expr: 'smile' }); ges(L, magnus, [12.5, .45, .6, 40, -1.2], [10.5, .3, .4, 40, -1.1]); }, [[.1, 'camera_flash', .7]]);
// 46 «Bobby Fischer.»
shot(43.7, 'C', null, L => { presse(L, { ...GEST.hold, aRe: 1.5 }, { talk: 'happy' }); ges(L, magnus, [9, -.25, .1, 38], [8, -.1, .1, 38]); }, [[.05, 'cloth', .5]]);
// 47 «Ein Genie.» Fischer pensando, las jugadas giran a su alrededor
shot(44.33, 'F', null, L => { archiv(L, { sepia: .1, fk: .7 }); steh(L, fischer, X.ARCHIV, 0, 2, 0, { ...GEST.think }, { expr: 'smug', eyes: 'up' }); sh(V(X.ARCHIV, 3, 2), 12); kam(L, V(X.ARCHIV, 0, 2), [0, 4.6, 14, 0, 4.6, 0, 46], [0, 4.6, 12.4, 0, 4.6, 0, 46]); FX2D.push(c => { ['Dxf7+', 'e4', 'Sf3', 'Lb5', '0-0', 'Txe8', 'Dh5#', 'Sg5'].forEach((t, i) => { const a = i / 8 * 6.283 + L.T * 1.6, x = W / 2 + Math.cos(a) * 400, y = H * .37 + Math.sin(a) * 330; c.save(); c.font = `700 ${66 + 12 * Math.sin(a)}px ${FONT}`; c.textAlign = 'center'; c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = '#2a1404'; c.strokeText(t, x, y); c.fillStyle = '#ffe28a'; c.fillText(t, x, y); c.restore(); }); }); }, [[.02, 'sparkle', .8]]);
// 48 «Ein Schachgott.» Fischer, gigante coronado, sostiene el planeta
shot(44.8, 'Z', 'punch', L => { erde(L, { krone: false, net: .85, pcs: false }); ERD.g.scale.setScalar(.3); put(fischer, X.ERDE, -11, -8, 0); fischer.root.scale.setScalar(5.2); actuar(fischer, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: .12, aRz: .12, aLe: .6, aRe: .6, headX: .2 }]], { T: L.T }); cara(fischer, L.T, { expr: 'determined' }); attach(KRONE, fischer.head, [0, 1.6, 0], [0, 0, 0], 1.05); augen(fischer, [2, 1.4, .4], 1, 1.1); k2(V(0, 10, 30), [1, .8, .4], 500); kam(L, EP, [-10, 8, 66, 0, 7, -6, 46], [4, 6, 58, 0, 7, -6, 46]); POST.push(() => {}); }, [[0, 'choir', .8], [.05, 'impact_big', .8]]);
// 49 «In der goldenen Zeit des Schachs»
shot(45.46, 'I', null, L => { archiv(L, { sepia: .3 }); sowj(L, { ...RUHE }, NEU); k1(V(X.ARCHIV, 16, 2), [1, .8, .3], 260); steh(L, fischer, X.ARCHIV, 0, 1, 0, GEST.cross, { expr: 'smug' }); sh(V(X.ARCHIV, 4, -4), 24); kam(L, AP, [-11, 11, 27, 0, 9.5, -8, 56], [-4, 9, 25, 0, 9.4, -8, 56]); top_('1972', L, .3, 'gold', .12); }, [[.1, 'music_box', .5], [.4, 'crowd_murmur', .5]]);
// 50 «haben die Sowjets ihre besten Köpfe» marchan en formación hacia cámara
shot(46.48, 'W', null, L => { archiv(L, { sepia: .1 }); SOW.forEach((c, i) => { const r = i < 3 ? 0 : i < 6 ? 1 : 2; const x = r === 2 ? (i - 6.5) * 4.4 : ((i % 3) - 1) * 4.2; put(c, X.ARCHIV + x, Math.abs(Math.sin(L.T * 8)) * .1, -5 - r * 4.4 + L.lt * 5, 0); actuar(c, 0, [[0, walkP(L.T * 1.1, 0)]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }); sh(V(X.ARCHIV, 3, -4), 18); kam(L, AP, [4, 5.4, 15.5, 0, 4.4, -3, 54], [-1, 5, 17, 0, 4.2, -1, 54]); }, [[.05, 'march', 1], [.5, 'march', .9], [.95, 'march', .9]]);
// 51 «gegen ihn geschickt.» Fischer los espera sentado, tranquilo
shot(47.9, 'S', null, L => { arcT(L, { fen: FEN.start }); sitz(L, fischer, -1, { ...GEST.cross, aLx: 1.2, aRx: 1.2, lean: -.06 }, { expr: 'smug' }); SOW.slice(0, 3).forEach((c, i) => { steh(L, c, TP.x + (i - 1) * 4.6, 0, TP.z + 8.4 + (i === 1 ? 1.6 : 0), PI, {}, NEU); c.root.visible = i !== 1; }); tk(L, [1.5, 7.8, 13.5, 0, 4.6, -4, 50], [-1, 7.0, 12, 0, 4.6, -4, 48]); }, [[.2, 'steps_wood', .8]]);
// 52 «Und alle sind gescheitert.» uno tras otro, sus reyes caen
shot(48.7, 'C', null, L => { archiv(L, { sepia: .1 }); sowj(L, i => (L.lt > i * .1 ? [GEST.hands_head, GEST.hands_face, GEST.facepalm][i % 3] : { ...RUHE, aLx: 1.2, aRx: 1.2 }), i => ({ expr: L.lt > i * .1 ? ['panic', 'cry', 'sad'][i % 3] : 'worried' })); sh(V(X.ARCHIV, 3, -11), 22); kam(L, AP, [-14, 6.6, 1.6, -11, 4.9, -12, 54], [7, 6.4, 1.6, 9, 4.9, -12, 54]); }, [[.05, 'king_fall', .9], [.35, 'king_fall', .9], [.65, 'king_fall', .9], [.2, 'crowd_groan', .7]]);
const throne = (L, k, f) => { use('THRON'); licht('thron'); const C = V(X.THRON, 3.1, -2); sit(fischer, C.x, C.y + 2.5, C.z + .5, 0, L, { aLx: 1.0, aRx: 1.0, aLz: .28, aRz: .28, aLe: .5, aRe: .5, headX: -.02 }); cara(fischer, L.T, f); if (k >= 0) { const q = easeIn(clamp(k)); attach(KRONE, fischer.head, [0, lerp(6, 1.55, q), 0], [0, L.T * (1 - q) * 6, 0], 1.05); } sh(V(X.THRON, 8, 0), 16); k1(V(X.THRON - 10, 16, 10), [1, .8, .4], 160); };
// 53 «Er ist ohne Zweifel» el trono de oro
shot(49.8, 'Z', null, L => { throne(L, -1, { expr: 'smug' }); kam(L, V(X.THRON, 0, 0), [-9, 6, 26, 0, 9.4, -2, 52], [-2, 6.4, 23, 0, 9.4, -2, 52]); }, [[.1, 'choir', .8]]);
// 54 «der König seiner Zeit.» la corona baja a su cabeza
shot(50.6, 'C', null, L => { throne(L, L.lt / .32, { expr: 'smug', eyes: L.lt < .3 ? 'up' : 'half' }); kam(L, V(X.THRON, 0, 0), [3.4, 11, 13.6, 0, 9.4, -2, 46], [1, 10.4, 12.4, 0, 9.4, -2, 46]); if (L.lt > .32) funke(hp(fischer).add(V(.6, 2.2, 1)), [1.6, 1.3, .6], 3.4 * Math.sin(clamp((L.lt - .32) / .4) * PI)); }, [[.3, 'crown_shine', 1], [.32, 'thud', .5]]);
// 55 «Der Reporter fragte:»
shot(51.47, 'W', null, L => { frage(L, rep2, MIK2, { f: { expr: 'smug' }, pose: { lean: .1 } }); kam(L, V(X.PRESSE + 2, 0, 17.2), [-7, 5.4, -13, 0, 4.4, 0, 48], [-4, 5, -11.6, 0, 4.4, 0, 46]); }, [[.1, 'camera_flash', .7]]);
// 56 «Also würden Sie verlieren?» la sala contiene el aliento
shot(52.76, 'C', null, L => { frage(L, rep2, MIK2, { pose: { lean: .22, headX: -.1 } }); ges(L, rep2, [8.6, .3, .1, 37], [7, .1, 0, 36]); }, [[.4, 'crowd_ohh', .6]]);
// 57 «Nö.»
shot(53.82, 'F', 'punch', L => { presse(L, { aLx: 1.1, aRx: 1.1 }, { talk: 'smug', x: { eyes: 'half' } }); ges(L, magnus, [6.6, .1, 0, 36], [6.2, .1, 0, 36]); }, [[.02, 'hit_deep', 1]]);
// 58 «Ich würde gewinnen.» zoom y destello en los ojos
shot(54.24, 'Z', null, L => { presse(L, { aLx: 1.1, aRx: 1.1, lean: .08, headX: .06 }, { talk: 'smug', x: { eyes: 'half' } }); augen(magnus, [.4, 1.5, 2], clamp((L.k - .45) * 3), 1.2); ges(L, magnus, [8.6, -.3, 0, 36], [5.6, -.05, 0, 34], easeInOut); }, [[.4, 'sparkle', .8], [.45, 'crowd_cheer', .5]]);
// 59 «Da beugte sich Fischer» 60 «ganz langsam zum Mikrofon.»
shot(55.05, 'W', null, L => { presse(L, {}, NEU, { lean: .06 + L.k * .1, aLx: 1.1, aRx: 1.1, headX: .16 }, { expr: 'angry' }); ges(L, fischer, [12, -.6, .6, 40, -1.1], [10, -.45, .3, 40, -1.1]); }, [[.1, 'chair_creak', .9]]);
shot(55.9, 'S', 'slow', L => { const p = { lean: .16 + easeInOut(L.k) * .22, aLx: 1.0, aRx: 1.0, headX: .1 - easeInOut(L.k) * .2 }; presse(L, {}, NEU, p, { expr: 'smug', eyes: 'squint' }); PRE.mics[3].position.set(5.6, 3.4, .2); PRE.mics[3].rotation.x = 0; ges(L, fischer, [9.4, .5, .2, 38], [6.6, .2, -.1, 36]); }, [[.1, 'heartbeat', .8], [.7, 'mic_feedback', .4]]);
// 61 «Ich heiße Fischer.»
shot(57.26, 'C', null, L => { presse(L, {}, NEU, { lean: .3, aLx: 1.0, aRx: 1.0, headX: -.08 }, { talk: 'angry', x: { eyes: 'squint' } }); ges(L, fischer, [7.2, -.2, 0, 36], [6.4, 0, 0, 36]); }, [[.02, 'hit_deep', .8]]);
// 62 «Und du, Magnus Carlsen,» lo señala
shot(58.01, 'Z', null, L => { presse(L, { headY: .7, lean: -.06 }, { expr: 'neutral', eyes: 'side_r' }, { aRx: 1.2, aLx: 1.3, aLz: .95, aLe: .05, headY: -.75, twist: -.3 }, { talk: 'angry' }); kam(L, PP, [3.4, 5.8, 15.4, 0, 4.4, -3, 50], [1, 5.6, 14.4, 0, 4.4, -3, 50]); }, [[.1, 'swoosh_up', .8]]);
const fmarkt = L => { use('MARKT'); licht('markt'); sh(V(X.MARKT, 5, 2), 16); };
// 63 «bist nur ein Fisch» un pez con el pelo y la corbata de Magnus da coletazos
shot(59.23, 'F', null, L => { fmarkt(L); const j = Math.abs(Math.sin(L.T * 11)); show(FI.g, X.MARKT, 5.9 + j * .8, 2.6, -.25, 1.25); FI.g.rotation.z = Math.sin(L.T * 22) * .16; FI.tail.rotation.y = Math.sin(L.T * 24) * .6; kam(L, V(X.MARKT, 0, 2.4), [3, 8.4, 11.6, 0, 6.2, 0, 46], [1, 7.6, 9.8, 0, 6.2, 0, 46]); }, [[.02, 'fish_slap', 1], [.25, 'fish_slap', .9], [.5, 'fish_slap', .8]]);
// 64 «auf meinem Schneidebrett.» Fischer pescadero levanta el cuchillo y corta
shot(59.95, 'C', null, L => { fmarkt(L); const cut = L.lt > .55 ? easeIn(clamp((L.lt - .55) / .12)) : 0; steh(L, koch, X.MARKT, 0, -2.6, 0, { aRx: lerp(2.5, 1.35, cut), aRz: .1, aRe: .25, aLx: 1.1, aLe: .6, headX: .2, lean: .1 * cut }, { expr: 'grin', eyes: 'angry', mouth: 'grin' }); koch.root.position.y = 1.5; POST.push(() => { koch.root.updateMatrixWorld(true); const h = koch.aR.hand.localToWorld(V(0, -.3, .3)); MESSER.visible = true; MESSER.position.copy(h).add(V(.4, -.5, .5)); MESSER.rotation.set(0, PI + .25, lerp(-.9, .02, cut)); MESSER.scale.setScalar(.95); }); const sc = cut >= 1 ? 1 : 0; show(FI.g, X.MARKT, 5.7 + Math.abs(Math.sin(L.T * 14)) * .3 * (1 - sc), 3.4, 0, .95); FI.g.rotation.z = Math.sin(L.T * 20) * .1 * (1 - sc); SHAKE = L.lt > .66 && L.lt < .8 ? 1.2 : 0; kam(L, V(X.MARKT, 0, 0), [-3, 8.4, 17, 0, 7.2, 0, 47], [-.6, 8, 14.6, 0, 7.2, 0, 47]); }, [[.4, 'sword_draw', .8], [.66, 'knife_chop', 1]]);
// 65 «Ich freue mich schon auf den Moment,»
shot(60.89, 'W', null, L => { presse(L, {}, NEU, { ...GEST.hold, lean: .12, aLe: 1.5, aRe: 1.5 }, { talk: 'smug' }); ges(L, fischer, [9, -.35, .1, 37], [7.4, -.1, 0, 37]); }, [[.2, 'laugh_deep', .5]]);
const egoS = (L, crack) => { buehne(L); ledNr('EGO', 'MAGNUS'); show(EGO, X.BUEHNE, 1, 0); sh(BP, 12); if (crack < 1) { steh(L, statue, X.BUEHNE, 3.2, 0, 0, { aRx: 2.9, aRz: .2, aLx: .3, aLz: .5, aLe: 1.9 }, { eyes: 'closed', mouth: 'smirk', noBlink: 1 }); statue.blob.visible = false; } };
// 66 «in dem dein Ego» estatua de oro de Magnus sobre el pedestal EGO
shot(62.09, 'Z', null, L => { egoS(L, 0); kam(L, BP, [5, 4, 17, 0, 6.2, 0, 48], [2, 4.6, 15, 0, 6.2, 0, 48]); risse(clamp((L.lt - .3) * 3), '255,240,200'); }, [[.1, 'crown_shine', .6], [.34, 'glass_crack', 1]]);
// 67 «zerbricht, Kleiner.» salta en mil pedazos
shot(62.62, 'C', 'punch', L => { egoS(L, 1); splitter(V(X.BUEHNE, 6.4, 0), L.lt + .05, 0, 70, 10, 1.15, 1); kam(L, BP, [-3, 4.6, 16, 0, 5.8, 0, 48], [0, 4.4, 14.6, 0, 5.4, 0, 48]); }, [[0, 'glass_break', 1], [.05, 'explosion', .6], [.4, 'glass_rain', .7]]);
const tun = (L, z, u) => { use('TUNNEL'); licht('tunnel'); TUN.uhr.visible = !!z; TUN.set(z || '19:59'); sh(V(X.TUNNEL, 3, u ?? 0), 18); };
// 68 «Neunzehn Uhr neunundfünfzig.» el reloj del túnel
shot(63.31, 'I', null, L => { tun(L, '19:59'); kam(L, TU, [-3.4, 8.8, 25, 0, 11.2, 6, 48], [0, 9.8, 18.4, 0, 11.6, 6, 48]); }, [[.05, 'clock_bell', .8], [.6, 'clock_tick', .9], [1.2, 'clock_tick', .9]]);
// 69 «Bobby Fischer kommt an.»
shot(65.15, 'S', null, L => { tun(L, null, 2); gehe(L, fischer, X.TUNNEL, -2, 0, 7, 0, { expr: 'determined' }); kam(L, TU, [2.6, 3.4, 15.5, 0, 4.4, 1, 46], [1.8, 3.8, 16, 0, 4.3, 5, 44]); }, [[.05, 'steps_echo', 1], [.4, 'steps_echo', 1]]);
// 70 «Zwanzig Uhr.» 71 «Magnus Carlsen kommt an.»
shot(65.92, 'C', null, L => { tun(L, L.lt < .12 ? '19:59' : '20:00'); kam(L, TU, [2.4, 9.6, 21, 0, 11.4, 6, 46], [1, 10, 18.6, 0, 11.5, 6, 46]); }, [[.12, 'clock_bell', 1]]);
shot(66.84, 'W', null, L => { tun(L, null, 2); caminar(magnus, L.lt + .4, { x: X.TUNNEL, z: -3, ry: 0, speed: 6, accel: .01, T: L.T, extra: { aLx: .5, aLe: 1.7, aLz: -.2, headX: -.02 } }); cara(magnus, L.T, { expr: 'bored' }); magnus.root.rotation.y = 0; kam(L, TU, [-2.6, 3.4, 15, 0, 4.4, 1, 46], [-1.8, 3.8, 16, 0, 4.3, 5, 44]); }, [[.05, 'steps_echo', 1], [.45, 'steps_echo', 1]]);
// 72 «Eine Minute zu spät.» Fischer, furioso, mira el reloj ante la silla vacía
shot(67.96, 'Z', null, L => { mesa('ARENA', 'arena', {}, L); const t = Math.sin(L.T * 22) > 0 ? .1 : 0; sitz(L, fischer, -1, { aRx: .9 + t, aLx: 1.0, aLz: -.3, aLe: 1.5, headX: .18, headY: .1 }, { expr: 'angry' }); tk(L, [3, 7, 6, 0, 4.7, -6, 48], [1.8, 6.6, 4.6, 0, 4.7, -6, 47]); badge('red', '+1 MIN', W / 2, H * .14, clamp((L.lt - .1) / .25)); }, [[.05, 'finger_tap', .9], [.4, 'finger_tap', .9], [.7, 'finger_tap', .9]]);
// 73 «Wie immer.» Magnus se sienta y se encoge de hombros
shot(68.98, 'S', null, L => { mesa('ARENA', 'arena', {}, L); sitz(L, fischer, -1); sitz(L, magnus, 1, { ...GEST.shrug, aLx: .7, aRx: .7 }, { expr: 'smug' }); magnus.root.position.y += .5 * (1 - easeOut(L.lt * 4)); ges(L, magnus, [11, -.3, .5, 40, -.9], [9.6, -.15, .4, 40, -.9]); }, [[.05, 'chair_creak', .8], [.15, 'crowd_laugh', .5]]);
