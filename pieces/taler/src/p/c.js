// ---------- c: las bolas sin «Graf», la villa, el puente, el Stadtfunk, el bosque, Rudi y sus preguntas (92,8 – 153,7 s) ----------
// trombo del remolque en la entrada (aparcado tras el apretón de manos)
const DRIVE = () => show(TROMMEL, -6, 0, -4, PI / 2, .85);
const FAMG = [EX[23], EX[24]];   // familia del alcalde (mujer e hijo)
// foto antigua (flashback en sepia)
function sepia(L) { grade.uniforms.sepia.value = 1; grade.uniforms.vig.value = .7; FX2D.push(c => { c.save(); c.fillStyle = 'rgba(255,240,200,.06)'; for (let i = 0; i < 60; i++) { const r = RNG(Math.floor(L.T * 12) * 61 + i); c.fillRect(r() * W, r() * H, 2, 2 + r() * 40); } c.restore(); }); }

// 78 «Als er die Trommel zum Gehen umdrehte,» Graf da la vuelta al remolque con el bombo
shot(wt('Als', 1, 92.7) - .02, 'W', null, L => { gasse(L); const a = lerp(PI / 2, -PI / 2, easeInOut(clamp(L.lt / 1.2))); show(TROMMEL, -6, 0, -4, a, .85); put(graf, -6 + Math.sin(a) * 6, 0, -4 + Math.cos(a) * 6, a); act(graf, L, { aRx: .5, aRe: .3, lean: .18, ...walkP(L.T * .6, 0), aRx: .5 }, 'smug');
  cm([8, 9, 12, -5, 5, -4, 48], [7, 9, 11, -5, 5, -4, 48], L.k); sh(V(-6, 0, -4), 25); }, [[0, 'wheels', .5], [.2, 'metal_creak', .4]]);
// 79 «sah ich die Holzkugeln darin.» Tim se fija: entre los listones se ven las bolas de madera
shot(wt('sah', 1, 94.2) - .02, 'Z', null, L => { gasse(L); DRIVE(); put(tim, -.4, 0, 2, .3); act(tim, L, { headX: .1, headY: -1.0, lean: .05 }, 'confused'); breath(tim, L.T);
  cm([1.8, 6.6, 11, -3, 5.4, -1.5, 46], [1.6, 6.6, 10.2, -3, 5.4, -1.5, 44], L.k); sh(V(-4, 0, -4), 20); }, [[.1, 'hmm', .4]]);
// 80 «Jede Familie der Stadt hatte eine» primer plano entre los listones: decenas de bolas con apellidos
shot(wt('Jede', 1, 95.4) - .02, 'S', null, L => { gasse(L); KUG.forEach((b, i) => { const row = i < 4 ? 0 : 1; show(b, -2.4 + (i % 4) * 1.6 + row * .8, .9 + row * 1.35, 6 - row * .4, 0, 1.15); b.rotation.set(0, Math.sin(i * 3) * .5, 0); }); xl(2, PT(1, 7, 11), 0xffe0b0, 14, 16); orb(L.k, PT(0, 1.6, 5.8), null, [9, -.5, .25, 40], [8, -.25, .22, 40]); sh(V(0, 0, 6), 15); }, [[.1, 'golpe_madera', .3]]);
// 81 «mit ihrem Namen.» barrido por las bolas: BRANDT, KRAUSE, WINTER, KESSLER, HOFFMANN…
shot(wt('mit', 1, 96.9) - .02, 'W', null, L => { gasse(L); DRIVE(); KUG.forEach((b, i) => { show(b, -3.4 + i * 1.75, 4.6 + (i % 2) * .4, 6, 0, 1.15); b.rotation.set(0, -.2 + Math.sin(i) * .3, 0); }); xl(2, PT(2, 8, 10), 0xffe0b0, 14, 16);
  cm([-2.6, 5.4, 10.4, -1.6, 4.8, 6, 34], [4.4, 5.4, 10.4, 5.4, 4.8, 6, 34], L.k, x => x); sh(V(2, 0, 6), 15); }, [[0, 'golpe_madera', .3], [.4, 'golpe_madera', .3]]);
// 82 «Ich suchte die Kugel der Grafs.» Tim mira entre las bolas, buscando; «GRAF?»
shot(wt('Ich', 1, 97.6) - .02, 'C', null, L => { gasse(L); KUG.forEach((b, i) => { show(b, -3.4 + i * 1.75, 2.6 + (i % 2) * .4, 6, 0, 1.15); b.rotation.set(0, Math.sin(i) * .3, 0); }); put(tim, 1.2, 0, 0, 0); act(tim, L, { headX: .1, headY: Math.sin(L.T * 4) * .35, lean: .1, aRx: 1.3, aRe: .3 }, 'confused'); badge('q', 'GRAF?', W / 2, H * .2, (L.lt - .2) / .3, 1, .6); xl(2, PT(1, 8, 9), 0xffe0b0, 14, 16);
  cm([1.4, 7, 13.5, 1.2, 6.2, 0, 42], [1.3, 7, 12.6, 1.2, 6.2, 0, 42], L.k); sh(V(1, 0, 4), 15); }, [[.2, 'rummage', .4]]);
// 83 «Es gab keine.» ninguna bola con «GRAF»: tachado rojo
shot(wt('Es', 1, 99) - .02, 'F', 'punch', L => { gasse(L); KUG.forEach((b, i) => { show(b, -3.4 + i * 1.75, 4.6 + (i % 2) * .4, 6, 0, 1.15); b.rotation.set(0, Math.sin(i * 2) * .3, 0); }); xl(2, PT(2, 8, 10), 0xffe0b0, 14, 16);
  badge('red', 'GRAF  ✗', W / 2, H * .22, (L.lt - .05) / .25); cm([2, 6.4, 14, 2, 5, 6, 40], [2, 6.2, 13, 2, 5, 6, 40], L.k); sh(V(2, 0, 6), 15); }, [[0, 'impact', .5], [.05, 'buzzer', .4]]);
// 84 «Es gibt nie eine.» Graf se aleja por la nieve tirando del bombo y guiña un ojo por encima del hombro
shot(wt('Es', 1, 99.8) - .02, 'S', null, L => { gasse(L); put(graf, 6 + L.lt * 2.4, 0, -2, PI / 2 + .9); act(graf, L, { ...walkP(L.T * .7, 0), aRx: .5, aRe: .3, headY: -.9 }, 'smug', { eyes: L.lt > .3 && L.lt < .55 ? 'closed' : undefined, mouth: 'grin' }); show(TROMMEL, -1 + L.lt * 2.4, 0, -2, PI / 2, .85);
  onFace(graf, 5.6, -.2, 1.6, 42, L.k, 5); sh(V(6, 0, -2), 20); }, [[.35, 'creepy_ting', .5]]);
// 85 «Die Familie des Bürgermeisters» la familia Graf posa tras la verja dorada de la villa
shot(wt('Die', 1, 100.7) - .02, 'W', null, L => { villa(L); put(graf, VHX, 0, -16.5, 0); put(FAMG[0], VHX - 3.4, 0, -17, .1); put(FAMG[1], VHX + 3, 0, -17, -.1); FAMG[1].root.scale.setScalar(.8);
  act(graf, L, { aLx: .3 }, 'smug', { mouth: 'smile' }); act(FAMG[0], L, { aLx: 1.1, aLz: -.4, aLe: 1.2 }, 'smug', { mouth: 'smile' }); act(FAMG[1], L, {}, 'smug', { mouth: 'smile' }); xl(2, PT(VHX, 9, -8), 0xffd8a0, 10, 25);
  cm([VHX, 5.4, 2, VHX, 5.4, -17, 44], [VHX, 5.4, 0, VHX, 5.4, -17, 44], L.k); sh(V(VHX, 0, -24), 25); }, [[0, 'metal_creak', .3]]);
// 86 «kann nie gewinnen.» «NIE GEWINNEN»: el hijo de Graf hace girar una bola dorada sin nombre en el dedo
shot(wt('kann', 1, 101.7) - .02, 'Z', null, L => { villa(L); put(graf, VHX, 0, -16.5, 0); put(FAMG[0], VHX - 3.4, 0, -17, .1); put(FAMG[1], VHX + 3, 0, -17, -.1); FAMG[1].root.scale.setScalar(.8);
  for (const c of [graf, ...FAMG]) act(c, L, {}, 'smug', { mouth: 'grin' }); badge('red', 'NIE GEWINNEN', W / 2, H * .2, (L.lt - .1) / .3, 1, .8); xl(2, PT(VHX, 9, -8), 0xffd8a0, 10, 25);
  cm([VHX + 3, 5, -5, VHX, 5.6, -17, 42], [VHX + 2.4, 5, -6, VHX, 5.6, -17, 42], L.k); sh(V(VHX, 0, -24), 25); }, []);
// 87 «Also kann sie auch nie gejagt werden.» brindan detrás del muro, relajados; «NIE GEJAGT»
shot(wt('Also', 1, 102.5) - .02, 'C', null, L => { villa(L); put(graf, VHX - 1.6, 0, -15, .3); put(FAMG[0], VHX + 1.6, 0, -15, -.3); for (const c of [graf, FAMG[0]]) act(c, L, { aRx: 1.6 + Math.sin(L.T * 2) * .1, aRe: 1.2, aRz: -.2 }, 'happy'); laughF(graf, L.T); laughF(FAMG[0], L.T + 1);
  badge('green', 'NIE GEJAGT', W / 2, H * .2, (L.T - wt('gejagt')) / .3, 1, .8); xl(2, PT(VHX, 9, -6), 0xffd8a0, 10, 25); cm([VHX + 2, 6.2, -2, VHX, 5.4, -15, 44], [VHX + 1.4, 6.2, -3, VHX, 5.4, -15, 44], L.k); sh(V(VHX, 0, -28), 25); }, [[.1, 'laugh_deep', .4], [.3, 'hand_glass', .4]]);
// 88 «Ihre Villa steht oben auf dem Hügel,» grúa: la villa blanca con columnas, iluminada, en lo alto de la colina nevada
shot(wt('Ihre', 1, 103.8) - .02, 'Z', null, L => { villa(L); badge('tag', 'VILLA GRAF', W / 2, H * .17, (L.lt - .3) / .3);
  cm([VHX, 6, 70, VHX, 30, -110, 50], [VHX, 18, 60, VHX, 36, -110, 46], L.k); sh(V(VHX, 0, -40), 90); }, [[.1, 'wind_howl', .4], [.2, 'bell_far', .2]]);
// 89 «hinter einer Steinmauer,» travelling a lo largo del muro de piedra con nieve encima
shot(wt('hinter', 1, 105.4) - .02, 'W', null, L => { villa(L); cm([VHX - 30, 4, -14, VHX - 50, 5, -22, 46], [VHX - 18, 4.2, -14, VHX - 40, 5, -22, 46], L.k); sh(V(VHX - 30, 0, -22), 35); }, [[0, 'wind', .3]]);
// 90 «mit zwei Wachen am Tor,» dos guardias de negro ante la verja, con linternas; «2»
shot(wt('mit', 1, 106.3) - .02, 'S', null, L => { villa(L); WACH.forEach((c, i) => { put(c, VHX + (i ? 3.4 : -3.4), 0, -18.6, 0); act(c, L, { aRx: 1.2, aRe: .4, aLz: .1 }, 'angry'); torch(c, L, 'R', PT(VHX + (i ? 10 : -10) + Math.sin(L.T * 2 + i) * 6, 0, 10)); breath(c, L.T); });
  badge('big', '2', W / 2, H * .2, (L.T - wt('zwei', 1, 106)) / .3); cm([VHX, 6.4, 2, VHX, 5.6, -19, 46], [VHX, 6.4, 0, VHX, 5.6, -19, 46], L.k); sh(V(VHX, 0, -18), 25); }, [[.1, 'steps_heavy', .4]]);
// 91 «das ganze Jahr.» los guardias inmóviles mientras la nieve cae más fuerte; «365 TAGE»
shot(wt('das', 1, 107.7) - .02, 'B', null, L => { villa(L); SNOWK = 1.6; WACH.forEach((c, i) => { put(c, VHX + (i ? 3.4 : -3.4), 0, -18.6, 0); act(c, L, { aLz: .05 }, 'angry'); });
  badge('tag', '365 TAGE', W / 2, H * .17, (L.lt - .1) / .3); cm([VHX + 10, 3, -8, VHX, 6, -20, 48], [VHX + 9, 3.2, -9, VHX, 6, -20, 48], L.k); sh(V(VHX, 0, -18), 25); }, [[0, 'wind_howl', .4]]);
// 92 «Davor parkt ein schwarzer Mercedes,» la berlina negra brillante, la luna reflejada en la carrocería
shot(wt('Davor', 1, 108) - .02, 'R', null, L => { villa(L); POST.push(() => { const p = wpos(VH.MB); orbit(p.clone().add(V(0, 2.4, 0)), lerp(19, 16, L.k), .35 + .5 + L.k * .4, .12, 44); }); xl(2, PT(VHX - 8, 8, 0), 0xc8d8ff, 30, 25); sh(V(VHX - 14, 0, -6), 25); }, [[0, 'car', .4], [.2, 'sparkle', .3]]);
// 93 «der schönste Wagen der Stadt.» la estrella de Mercedes y los faros que se encienden
shot(wt('der', 1, 109.85) - .02, 'Z', null, L => { villa(L); POST.push(() => { VH.MB.updateMatrixWorld(true); const p = VH.MB.localToWorld(V(0, 2.25, 7.4)); const q = VH.MB.localToWorld(V(1.2, 3.0, 13.5)); cam([q.x, q.y, q.z], [p.x, p.y, p.z], 34 - L.k * 3); xl(2, q, 0xffffff, 12, 10); }); badge('gold', 'MERCEDES', W / 2, H * .2, (L.lt - .2) / .3, 1, .8); sh(V(VHX - 14, 0, -6), 15); }, [[.1, 'click_metal', .4], [.3, 'sparkle', .4]]);
// 94 «Um zwölf» 12:00: las patrullas llegan al puente con las luces azules
shot(wt('Um', 1, 111.5) - .02, 'W', null, L => { bridge(L); badge('clock', '12:00', W / 2, H * .2, (L.lt - .05) / .3); cm([BRX + 60, 14, 40, BRX - 10, 3, 0, 46], [BRX + 54, 12, 36, BRX - 10, 3, 0, 46], L.k); sh(V(BRX - 10, 0, 0), 50); }, [[0, 'siren', .5], [.1, 'car', .4]]);
// 95 «stellte die Polizei drei Streifenwagen» los tres coches atravesados; «3»
shot(wt('stellte') - .02, 'C', null, L => { bridge(L); POL.forEach((c, i) => { put(c, BRX - 6 + i * 1.2, 2.3, -7 + i * 7, -PI / 2 + .2); act(c, L, { aRx: .4, aLz: .1 }, 'determined'); });
  badge('big', '3', W / 2, H * .2, (L.T - wt('drei', 1, 112)) / .3); cm([BRX + 18, 10, 14, BRX - 8, 5, 0, 46], [BRX + 16, 10, 12, BRX - 8, 5, 0, 46], L.k); sh(V(BRX - 10, 0, 0), 35); }, [[0, 'door_close', .4], [.2, 'radio', .4]]);
// 96 «quer über die Brücke,» desde arriba: el puente de piedra cortado por las patrullas sobre el río helado
shot(wt('quer') - .02, 'Z', null, L => { bridge(L); POL.forEach((c, i) => { put(c, BRX - 6 + i * 1.2, 2.3, -7 + i * 7, -PI / 2 + .2); act(c, L, { aRx: 1.2, aRe: .3 }, 'determined'); torch(c, L, 'R', PT(BRX + 30, 2, (i - 1) * 6)); });
  cm([BRX + 2, 46, 30, BRX - 6, 0, 0, 46], [BRX + 2, 42, 26, BRX - 6, 0, 0, 46], L.k); sh(V(BRX, 0, 0), 60); }, [[.1, 'river', .4]]);
// 97 «die einzige Straße aus der Stadt.» el cartel de Kaltenbach tachado y la carretera vacía que se pierde en la niebla
shot(wt('die', 1, 114.7) - .02, 'S', null, L => { bridge(L, { fog: .011 }); badge('tag', 'EINZIGE STRASSE', W / 2, H * .17, (L.lt - .3) / .3); cm([BRX + 60, 5, 8, BRX + 48, 7, 11, 44], [BRX + 58, 5.2, 6, BRX + 40, 7, 11, 44], L.k); sh(V(BRX + 48, 0, 11), 25); }, [[.1, 'wind_howl', .4]]);
// 98 «Im Stadtfunk hieß es,» el locutor del Stadtfunk habla por el micro; «ON AIR»
shot(wt('Im', 1, 116) - .02, 'W', null, L => { funkS(L); const c = EX[25]; sit(c, SFX_, 3.2, -1.4, PI, L, { aRx: 1.1, aLx: .8, aRe: 1.2, aLe: 1.2, headX: .1 }); talk(c, L.T, L.t0, L.t1, 'talk');
  cm([SFX_ + 5, 7, -7, SFX_, 6.2, -1.5, 44], [SFX_ + 4, 7, -6.4, SFX_, 6.2, -1.5, 44], L.k); }, [[0, 'radio', .6], [.1, 'button', .3]]);
// 99 «der Sender bleibe die ganze Nacht an,» el cartel ON AIR en rojo; «DIE GANZE NACHT»
shot(wt('der', 1, 117.4) - .02, 'Z', null, L => { funkS(L); badge('red', 'DIE GANZE NACHT', W / 2, H * .2, (L.lt - .2) / .3, 1, .7); const c = EX[25]; sit(c, SFX_, 3.2, -1.4, PI, L, { aRx: 1.1, aLx: .8, aRe: 1.2, aLe: 1.2 }); talk(c, L.T, L.t0, L.t1, 'talk'); cm([SFX_ + 3, 7, 7, SFX_, 8.4, -8, 46], [SFX_ + 2.4, 7, 6, SFX_, 8.4, -8, 46], L.k); }, [[0, 'radio', .4], [.2, 'neon_buzz', .4]]);
// 100 «und wer uns sieht, soll sich melden.» Krause en la cabina de su pick-up descuelga el micro de la radio
shot(wt('wer', 1, 119) - .02, 'S', null, L => { gasse(L); const c = krause; put(c, -20.4, 0, 15.5, PI / 2 + .4); act(c, L, { aRx: 2.3, aRz: -.5, aRe: 2.4, headZ: .15 }, 'sus', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'flat' }); inHand(FUNK, c, 'R', [0, -1.2, .4], [0, 0, 0], .8);
  POST.push(() => { glowAt(wpos(FUNK), 30, 0x60ff90, 2); onFace(c, 5, 0, -1.4, 40, L.k, 4.4); }); badge('tag', 'MELDEN!', W / 2, H * .17, (L.T - wt('melden')) / .3); sh(V(-20, 0, 15), 20); }, [[0, 'radio', .5], [.3, 'click_metal', .4]]);
// 101 «In Kaltenbach hat jeder Pick-up ein Funkgerät.» fila de pick-ups con antenas y barras de focos; las radios crepitan
shot(wt('In', 1, 120.4) - .02, 'W', null, L => { gasse(L); show(RG2, 30, 0, -3, PI / 2); show(RG3, 46, 0, 3.4, PI / 2); show(MG.RG, -9, 0, 15.5, PI / 2); POST.push(() => { for (const R of [RG2, RG3]) R.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-40, -6, (j - 1.5) * 6)), .25, .8); }); });
  badge('tag', 'FUNKGERÄT', W / 2, H * .17, (L.T - wt('Funkgerät')) / .3); cm([10, 9, 10, 36, 4, 0, 50], [12, 8.4, 9, 38, 4, 0, 50], L.k); sh(V(36, 0, 0), 40); }, [[0, 'radio', .5], [.4, 'tv_static', .3]]);
// 102 «Ich wollte in den Wald rennen.» Tim en el borde del pueblo mira el bosque oscuro y da un paso
shot(wt('Ich', 1, 122.3) - .02, 'Z', null, L => { forest(L); put(tim, WAX, 0, 10 - L.lt * 2, PI); act(tim, L, [[0, { lean: .1 }], [.4, runP(L.T, 0)]], 'determined'); breath(tim, L.T);
  cm([WAX + 3, 5, 20, WAX, 5, -20, 48], [WAX + 2, 5, 18, WAX, 5, -20, 48], L.k); sh(V(WAX, 0, 6), 25); }, [[.3, 'steps_snow', .5]]);
// 103 «Papa schüttelte den Kopf.» Papa lo sujeta del hombro y niega con la cabeza
shot(wt('Papa', 1, 123.4) - .02, 'S', null, L => { gasse(L); put(papa, -2, 0, -6, .6); put(tim, 1, 0, -4.8, -PI / 2 - .4); act(papa, L, { aRx: 1.5, aRz: -.1, aRe: .2, headY: Math.sin(L.T * 9) * .35 }, 'sad'); act(tim, L, {}, 'worried'); breath(papa, L.T);
  onFace(papa, 5.6, -.2, -.8, 40, L.k, 5); sh(V(-1, 0, -5), 20); }, [[.1, 'cloth', .3]]);
// 104 «„Im Wald suchen sie zuerst.» el bosque cruzado por haces de focos; cazadores con perros entre los árboles
shot(wt('Im', 1, 124.5) - .02, 'C', null, L => { forest(L); hunters(L, WAX, -26, 8, 113, { ry: PI, r0: 2, r1: 12, face: PT(WAX, 0, -80), mode: 'walk', speed: 2, beams: 5 });
  HUNDE.forEach((h, i) => { show(h, WAX - 6 + i * 6, 0, -20 - L.lt * 2, PI); h.legs.forEach((l, j) => l.rotation.x = Math.sin(L.T * 10 + j * 1.6 + i) * .5); });
  POST.push(() => { for (let j = 0; j < 3; j++) beam(PT(WAX - 40 + j * 40, 30, -90), PT(WAX - 10 + j * 10 + Math.sin(L.T * 1.5 + j * 2) * 12, 0, -30), .45, 1.1); });
  badge('red', 'ZUERST', W / 2, H * .2, (L.T - wt('zuerst')) / .3, 1, .8); cm([WAX + 4, 6, 6, WAX, 4.6, -30, 50], [WAX + 3, 6, 4, WAX, 4.6, -30, 50], L.k); sh(V(WAX, 0, -24), 30); }, [[0, 'bark', .5], [.3, 'growl', .4], [.4, 'owl', .3]]);
// 105 «Jedes Jahr.“» primer plano de Papa, serio
shot(wt('Jedes', 1, 125.8) - .02, 'Z', null, L => { gasse(L); put(papa, -2, 0, -6, .6); act(papa, L, { aRx: 1.5, aRz: -.1, aRe: .2 }, 'sad'); talk(papa, L.T, L.t0, L.t1, 'sad'); breath(papa, L.T); onFace(papa, 4.4, 0, -.4, 38, L.k, 4); sh(V(-2, 0, -6), 15); }, []);
// 106 «Dann kam Rudi.» un pick-up verde llega con los faros por la nieve: es Rudi
shot(wt('Dann', 1, 126.4) - .02, 'W', null, L => { gasse(L); const x = lerp(-34, -16, easeOut(clamp(L.lt / .7))); show(RUDIPU, x, 0, 3.6, PI / 2); POST.push(() => { for (const h of RUDIPU.head) { const q = wpos(h); beam(q, q.clone().add(V(40, -3, 0)), .35, .5); } });
  put(rudi, x + 2, 0, 7.2, PI / 2); rudi.root.visible = L.lt > .8; act(rudi, L, [[0, {}], [.9, 'wave']], 'happy', { mouth: 'open_smile' });
  cm([6, 4.2, 12, -20, 3.8, 4, 46], [5, 4.4, 11, -18, 3.8, 4, 46], L.k); sh(V(-16, 0, 4), 30); }, [[0, 'car', .6], [.6, 'brake', .4], [.9, 'door_close', .4]]);
// 107 «Rudi Kessler ist Papas bester Freund,» Rudi, enorme, barba pelirroja, gorro de lana; «RUDI KESSLER»
shot(wt('Rudi', 2, 126.7) - .02, 'I', null, L => { gasse(L); put(rudi, -6, 0, 0, .4); act(rudi, L, [[0, { aRx: .4 }], [.4, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, aLe: .6, aRe: .6 }]], 'happy', { mouth: 'open_smile' }); breath(rudi, L.T);
  badge('tag', 'RUDI KESSLER', W / 2, H * .17, (L.lt - .1) / .3); onBody(rudi, 15, -.1, .1, 42, L.k, 13); sh(V(-6, 0, 0), 20); }, [[.4, 'laugh_deep', .5]]);
// 108 «seit sie so alt waren wie ich.» flashback en sepia: Papa y Rudi adolescentes, abrazados, con un balón
shot(wt('seit', 1, 128.7) - .02, 'F', null, L => { gasse(L); sepia(L); const p = put(papa, -2, 0, 0, .25), r = put(rudi, 2, 0, 0, -.25); p.root.scale.setScalar(.88); r.root.scale.setScalar(.9); act(papa, L, { aRx: .6, aRz: -1.2, aRe: .4 }, 'happy', { mouth: 'open_smile' }); act(rudi, L, { aLx: .6, aLz: -1.2, aLe: .4 }, 'happy', { mouth: 'open_smile' });
  badge('tag', 'VOR 25 JAHREN', W / 2, H * .17, (L.lt - .1) / .3); cm([0, 5, 13, 0, 4.4, 0, 44], [0, 5, 11.5, 0, 4.4, 0, 44], L.k); sh(V(0, 0, 0), 20); }, [[0, 'film_roll', .6], [.1, 'foto', .4]]);
// 109 «Er hat mir das Autofahren beigebracht.» (sepia) Tim al volante del pick-up de Rudi; Rudi le da indicaciones
shot(wt('Er', 1, 129.9) - .02, 'S', null, L => { gasse(L); sepia(L); show(RUDIPU, -8 + L.lt * 1.2, 0, 3.6, PI / 2); RUDIPU.tarp.visible = false; sit(tim, -8 + L.lt * 1.2 - .4, 3.6, 3.6 - 1.3, PI / 2, L, { aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 }); cara(tim, L.T, { expr: 'happy', mouth: 'open_smile' });
  put(rudi, -6 + L.lt * 1.2, 0, 7.8, PI / 2 + .6); act(rudi, L, { aRx: 1.6, aRz: -.1, aRe: .1 }, 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) ? 'talk' : 'smile' });
  cm([4, 5, 14, -6, 4.6, 4.4, 44], [3, 5, 13, -6, 4.6, 4.4, 44], L.k); sh(V(-6, 0, 5), 25); }, [[0, 'car', .5]]);
// 110 «Auf der Veranda umarmte er Papa sehr lange.» abrazo largo en el porche, bajo las lucecitas
shot(wt('Auf', 1, 131.2) - .02, 'B', null, L => { gasse(L); put(rudi, -.2, 1.75, -16.6, -.15); put(papa, 1.2, 1.75, -15.2, PI + .1); const hug = { aLx: 1.5, aRx: 1.5, aLz: -.9, aRz: -.9, aLe: .6, aRe: .6, headX: .1 }; act(rudi, L, hug, 'sad', { eyes: 'closed' }); act(papa, L, hug, 'sad', { eyes: 'closed' });
  cm([-4.4, 7, -9.6, -.2, 7.6, -16.6, 40], [-4, 7, -10.2, -.2, 7.6, -16.6, 38], L.k); sh(V(0, 0, -15), 20); }, [[0, 'hug', .5], [.1, 'cloth', .4]]);
// 111 «„Mein Keller“, sagte er.» Rudi, con la mano en el hombro de Papa, baja la voz
shot(wt('Mein', 1, 133.2) - .02, 'Z', null, L => { gasse(L); put(rudi, 2.4, 1.75, -16.8, -1.02); put(papa, -1.6, 1.75, -14.6, 2.1); act(rudi, L, { aLx: 1.5, aLz: -.1, aLe: .3, lean: .1 }, 'warm'); talk(rudi, L.T, L.t0, L.t1, 'warm'); act(papa, L, {}, 'worried');
  POST.push(() => { const h = hp(rudi); cam([h.x - 1.2, h.y + .2, h.z + 6.4], [h.x, h.y - 1, h.z], 42 - L.k * 2); }); sh(V(0, 0, -16), 20); }, []);
// 112 «„In meinem Keller sucht euch niemand.» imagen del sótano: escalera, bombilla, oscuridad
shot(wt('In', 1, 134.5) - .02, 'S', null, L => { kellerS(L); KE.bulb.rotation.z = Math.sin(L.T * 1.5) * .05; badge('tag', 'NIEMAND', W / 2, H * .17, (L.T - wt('niemand')) / .3); cm([KEX + 2, 6, 11, KEX + 6, 6, -6, 50], [KEX + 1, 6.4, 10, KEX + 6, 6.4, -6, 50], L.k); sh(V(KEX, 0, 0), 25); }, [[0, 'drip', .4], [.2, 'hum_low', .3]]);
// 113 «Ihr bleibt unten bis zur Morgensirene,» Rudi habla a toda la familia en el porche; Emma se esconde tras Mama
shot(wt('Ihr', 1, 135.9) - .02, 'W', null, L => { gasse(L); put(rudi, 3, 1.75, -15, -PI / 2 - .6); act(rudi, L, { aRx: 1.0 + Math.sin(L.T * 3) * .15, aRz: .2, aRe: 1 }, 'warm'); talk(rudi, L.T, L.t0, L.t1, 'warm');
  for (const [c, x, z] of [[papa, -2.6, -16.2], [mama, -1, -17], [tim, .4, -16.4], [emma, -1.6, -18.2]]) { put(c, x, 1.75, z, .9); act(c, L, c === emma ? { aLx: 1.2, aLz: -.4, aLe: 1 } : {}, 'worried'); }
  cm([9, 6.8, -10, -.8, 5, -16.8, 46], [8.4, 6.8, -10.6, -.8, 5, -16.8, 46], L.k); sh(V(0, 0, -16), 25); }, []);
// 114 «und ich schließe von oben ab,» un candado se cierra en la trampilla del sótano
shot(wt('und', 1, 137.4) - .02, 'Z', null, L => { kellerS(L, { bulb: 90 }); const s = KE.hatch; show(SCHLOSS, 0, 0, 0); s.updateMatrixWorld(true); const p = s.localToWorld(V(0, -.8, 2.0)); SCHLOSS.position.copy(p); SCHLOSS.rotation.set(0, 0, 0); SCHLOSS.shackle.position.y = L.lt > .5 ? .2 : .38;
  cam([p.x + 2.4, p.y - 2.8, p.z + 3.4], [p.x, p.y, p.z], 40 - L.k * 3); sh(V(KEX + 9, 0, -6), 15); }, [[.5, 'cerrojo', .7]]);
// 115 «damit keiner reinkommt.“» Rudi da una palmada en la espalda a Papa y sonríe
shot(wt('damit', 1, 138.5) - .02, 'C', null, L => { gasse(L); put(rudi, 2.4, 1.75, -16.8, -1.02); put(papa, -1.6, 1.75, -14.6, 2.1); act(rudi, L, { aLx: 1.5 + Math.max(0, Math.sin(L.T * 10)) * .2, aLz: -.1, aLe: .3 }, 'warm', { mouth: 'smile' }); talk(rudi, L.T, L.t0, L.t1, 'warm'); act(papa, L, {}, 'sad');
  cm([3.5, 6.4, -9, .4, 5.4, -15.7, 48], [3.2, 6.2, -9.6, .4, 5.4, -15.7, 48], L.k); sh(V(0, 0, -16), 20); }, [[.2, 'knock', .2]]);
// 116 «Papa hätte fast geweint.» primer plano de Papa con los ojos húmedos
shot(wt('Papa', 1, 139.5) - .02, 'B', 'slow', L => { gasse(L); put(papa, -1.8, 1.75, -16.2, PI / 2 + .3); act(papa, L, { headX: .15 }, 'sad', { mouth: 'frown' }); tears(papa, L.T); breath(papa, L.T); onFace(papa, 4.6, 0, .8, 38, L.k, 4); sh(V(-1.8, 0, -16), 15); }, [[.1, 'sniff', .4]]);
// 117 «Mama ging rein und fing an zu packen.» en el salón, Mama mete ropa a toda prisa en las maletas
shot(wt('Mama', 1, 140.6) - .02, 'W', null, L => { stubeS(L); put(mama, STX + 2, 0, 7, PI); act(mama, L, { aLx: 1.2 + Math.sin(L.T * 9) * .3, aRx: 1.2 + Math.cos(L.T * 9) * .3, aLe: .6, aRe: .6, lean: .15 }, 'worried'); KOF.forEach((k, i) => show(k, STX - 1.6 + i * 3.6, 0, 4.4, .1 * i, 1));
  cm([STX + 2.6, 6.4, -2, STX + 2, 4.6, 6, 48], [STX + 2.2, 6.4, -1.4, STX + 2, 4.6, 6, 48], L.k); }, [[0, 'zip', .5], [.4, 'cloth', .5]]);
// 118 «Aber während Papa das Auto belud,» Papa mete una maleta en el maletero del coche familiar
shot(wt('Aber', 1, 142.2) - .02, 'S', null, L => { gasse(L); MG.KO.trunk.rotation.x = -1.3; put(papa, -11, 0, -8.4, PI); act(papa, L, [[0, { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, crouch: .2 }], [.4, { aLx: 1.7, aRx: 1.7, lean: .3 }]], 'determined'); inHand(KOF[0], papa, 'R', [-.9, -1.6, 1.2], [0, PI / 2, 0], .75);
  cm([-4.5, 6.2, -14.5, -10.5, 4.4, -8.6, 46], [-4.8, 6.2, -14, -10.5, 4.4, -8.6, 46], L.k); sh(V(-11, 0, -10), 20); }, [[.4, 'thud', .4]]);
// 119 «fragte Rudi mich, wo Papa den Taler aufbewahrt.» Rudi se agacha hacia Tim y le pregunta en voz baja; «WO?»
shot(wt('fragte', 1, 143.9) - .02, 'Z', null, L => { gasse(L); put(rudi, 4.4, 0, -6.8, -PI / 2 - .2); put(tim, 1.2, 0, -7.2, PI / 2 + .1); act(rudi, L, { crouch: .35, lean: .3, aLx: .8, aLe: 1, headX: .2 }, 'sus', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' }); act(tim, L, { headX: -.1 }, 'confused');
  bubble(rudi, 'Wo ist der Taler?', (L.T - wt('wo', 1, 144.5)) / .3, 1.6); onBody(rudi, 13, -.9, .08, 42, L.k, 11.5); sh(V(3, 0, -7), 20); }, [[.2, 'whisper', .5], [.6, 'tension_str', .4]]);
// 120 «Zehn Minuten später» reloj: «+10 MIN»
shot(wt('Zehn', 1, 146) - .02, 'R', null, L => { stubeS(L); badge('clock', '+10 MIN', W / 2, H * .3, (L.lt - .05) / .25); cm([STX + 8, 9, 10, STX - 4, 5, -4, 50], [STX + 7, 9.2, 9, STX - 4, 5, -4, 50], L.k); }, [[0, 'clock_spin', .5]]);
// 121 «fragte er Mama genau dasselbe.» Rudi con Mama junto a las maletas; ella duda
shot(wt('fragte', 1, 146.8) - .02, 'C', null, L => { stubeS(L); put(rudi, STX + 6.2, 0, 5, -PI / 2 - .3); put(mama, STX + 3.6, 0, 4.6, PI / 2 + .2); act(rudi, L, { lean: .12, aLx: .9, aLe: 1, headX: .1 }, 'sus', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' }); act(mama, L, { aLx: 1.2, aLz: -.3, aLe: 1.3 }, 'confused');
  KOF.forEach((k, i) => show(k, STX - 8 + i * 4, 0, 3.4, .1 * i, 1)); bubble(rudi, 'Wo ist der Taler?', (L.lt - .2) / .3, 1.6); cm([STX + 5, 6, 11.4, STX + 5, 4.6, 4.8, 56], [STX + 4.6, 6, 11, STX + 5, 4.6, 4.8, 56], L.k); }, [[.2, 'whisper', .5]]);
// 122 «Ich sagte es Papa.» Tim se acerca a Papa junto al coche y le habla bajito
shot(wt('Ich', 1, 148.4) - .02, 'S', null, L => { gasse(L); put(papa, -8.6, 0, -9.2, PI / 2 - .2); put(tim, -5.6, 0, -8.6, -PI / 2 - .3); act(tim, L, { aRx: .8, aRe: 1.2, lean: .1 }, 'worried'); talk(tim, L.T, L.t0, L.t1, 'worried'); act(papa, L, {}, 'neutral');
  cm([-7, 5.8, -1.5, -7, 5, -9, 46], [-6.6, 5.8, -2.2, -7, 5, -9, 46], L.k); sh(V(-7, 0, -9), 20); }, [[.1, 'whisper', .4]]);
// 123 «Papa sagte:» Papa se vuelve hacia él, tranquilo
shot(wt('Papa', 1, 149.3) - .02, 'Z', null, L => { gasse(L); put(papa, -8.6, 0, -9.2, PI / 2 - .6); act(papa, L, { aRx: .6, aRe: .6 }, 'warm'); onFace(papa, 5, -.2, -.6, 40, L.k, 4.4); sh(V(-8, 0, -9), 15); }, []);
// 124 «„Tim, ich kenne den Mann seit fünfundzwanzig Jahren.“» Papa con la mano en el hombro de Tim; «25 JAHRE»
shot(wt('Tim', 1, 150) - .02, 'W', null, L => { gasse(L); put(papa, -8.6, 0, -9.2, PI / 2 - .2); put(tim, -5.6, 0, -8.6, -PI / 2 - .3); act(papa, L, { aLx: 1.5, aLz: -.1, aLe: .3 }, 'warm'); talk(papa, L.T, L.t0, L.t1, 'warm'); act(tim, L, {}, 'worried');
  badge('gold', '25 JAHRE', W / 2, H * .2, (L.T - wt('fünfundzwanzig')) / .3, 1, .9); cm([-7.4, 5.8, -1.5, -7, 5, -9, 46], [-7, 5.8, -2.2, -7, 5, -9, 46], L.k); sh(V(-7, 0, -9), 20); }, [[.9, 'ding_soft', .5]]);
// 125 «Und damit war das Thema erledigt.» Papa cierra el maletero de golpe y se va; Tim se queda solo en la nieve
shot(wt('Und', 1, 152.1) - .02, 'C', null, L => { gasse(L); MG.KO.trunk.rotation.x = lerp(-1.3, 0, easeIn(clamp(L.lt / .25))); put(papa, -8 + L.lt * 2.5, 0, -9.6 + L.lt * .6, PI / 2 + .3); act(papa, L, L.lt < .3 ? { aRx: 2.2, aRe: .3 } : walkP(L.T, 0), 'neutral'); put(tim, -5.6, 0, -6.6, PI); act(tim, L, {}, 'sad'); breath(tim, L.T);
  cm([-4, 4.8, -15, -6.5, 4.4, -6, 48], [-4.2, 4.8, -14.4, -6.5, 4.4, -6, 48], L.k); sh(V(-8, 0, -10), 25); }, [[.22, 'door_slam', .6], [.4, 'steps_snow', .4]]);
