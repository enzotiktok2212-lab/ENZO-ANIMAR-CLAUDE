// ---------- d: la cuenta atrás, la lona azul, el sótano, la sirena, el candado, el teléfono (153,7 – 202,6 s) ----------
const KANISTER = P_(new THREE.Group()); { box(2, 2.6, 1.1, mat(0xc81a1a, { roughness: .45, metalness: .3 }), .2, KANISTER, 0, 1.3, 0); box(.9, .3, .3, mat(0x1a1a1a), .05, KANISTER, -.4, 2.75, 0); const t = textPlane(1.6, .5, 160, 50, (c, w, h) => { c.fillStyle = '#f4d000'; c.fillRect(0, 0, w, h); txt(c, 'BENZIN', w / 2, h / 2 + 2, 30, '#1a1a1a'); }); t.position.set(0, 1.4, .56); KANISTER.add(t); }
const DOSE = P_(new THREE.Group()); { const t = canvasTex(128, 96, (c, W, H) => { c.fillStyle = '#c8101e'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffd200'; c.fillRect(0, 26, W, 44); txt(c, 'MAGGI', W / 2, 48, 26, '#c8101e'); c.fillStyle = '#ffffff'; c.font = '700 13px sans-serif'; c.textAlign = 'center'; c.fillText('Ravioli', W / 2, 86); }, true); const d = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 1.3, 16), [new THREE.MeshStandardMaterial({ map: t, roughness: .4, metalness: .3 }), mat(0xc8ccd4, { metalness: .9 }), mat(0xc8ccd4, { metalness: .9 })]); DOSE.add(d); }
// el pick-up de Rudi delante de los Brandt (caja hacia -x, en x ≈ 0)
const RUDI_AT = (L, tarp = true) => { show(RUDIPU, 4, 0, -3, PI / 2); RUDIPU.tarp.visible = tarp; };
// la familia tumbada en la caja del pick-up (cabeza hacia la cabina)
function bedLie(L, expr = 'fear') { [[papa, -4.7], [mama, -3.5], [emma, -2.3], [tim, -1.1]].forEach(([c, z], i) => { lie(c, -2.7, 3.75, z, -PI / 2, L, { aLx: .2, aRx: .2, aLz: .25, aRz: .25 }); c.root.scale.setScalar((c.spec.scale || 1) * .86); cara(c, L.T + i, { expr, mouth: 'grimace' }); }); }
// sótano: la familia sentada en las cuatro sillas plegables
function seated(L, o = {}) { const list = [[papa, 0], [mama, 1], [emma, 2], [tim, 3]]; list.forEach(([c, i]) => { if (o.skip === c) return; const C = KE.CH[i]; const p = wpos(C); sit(c, p.x, 2.5, p.z + .2, 0, L, { aLx: .5, aRx: .5, aLe: .8, aRe: .8, headX: o.up ? -.55 : .05, ...shiver(L.T + i, o.shiver ?? .5) }); cara(c, L.T + i, { expr: o.expr || 'fear', mouth: o.mouth || 'flat' }); breath(c, L.T + i, .7); }); }
// sombras que pasan por las rendijas del techo (pasos de Rudi)
const SLD = mat(0x050505);
function steps(L, x) { KE.g.slit.emissiveIntensity = 2.4; KE.SL.forEach((s, j) => { const d = Math.abs(wpos(s).x - x); s.material = d < 2.2 ? SLD : KE.g.slit; }); }

// 126 «Um halb vier» 15:30: el reloj rojo del estudio
shot(wt('Um', 1, 153.6) - .02, 'W', null, L => { funkS(L); badge('clock', '15:30', W / 2, H * .2, (L.lt - .05) / .3); cm([SFX_ + 3, 7.4, -2, SFX_ + 8, 7.2, -10, 40], [SFX_ + 4, 7.4, -3, SFX_ + 8, 7.2, -10, 38], L.k); }, [[0, 'clock_tick', .5]]);
// 127 «begann der Stadtfunk mit dem Countdown.» el locutor pulsa el botón: empieza la cuenta atrás
shot(wt('begann') - .02, 'Z', null, L => { funkS(L); const c = EX[25]; sit(c, SFX_, 3.2, -1.4, PI, L, { aRx: L.lt > .4 ? 1.6 : 1.1, aRe: .6, aLx: .8, aLe: 1.2, headX: .2 }); talk(c, L.T, L.t0, L.t1, 'smug');
  badge('tag', 'COUNTDOWN', W / 2, H * .17, (L.T - wt('Countdown')) / .3); cm([SFX_ - 4, 7.4, -7, SFX_, 6, -1.6, 44], [SFX_ - 3.4, 7.2, -6.4, SFX_, 6, -1.6, 44], L.k); }, [[.4, 'button', .5], [.5, 'radio', .4]]);
// 128 «Noch eine Stunde bis Sonnenuntergang.» la última luz roja tras los tejados; el contador baja
shot(wt('Noch', 1, 155.5) - .02, 'S', 'slow', L => { gasse(L); setSky([.02, .025, .06], [.12, .06, .12], [.55, .18, .12]); scene.fog.color.setRGB(.16, .08, .12);
  const s = Math.max(0, 3599 - Math.floor(L.lt * 7)); badge('clock', `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`, W / 2, H * .2, (L.lt - .05) / .3);
  cm([30, 3, 4, -40, 14, -60, 52], [30, 3.4, 4, -40, 16, -60, 48], L.k); sh(V(0, 0, -10), 60); }, [[0, 'tick_down', .5]]);
// 129 «Autos fuhren langsam vorbei» pick-ups con barras de focos pasan despacio frente a la casa
shot(wt('Autos') - .02, 'W', null, L => { gasse(L); show(RG2, -18 + L.lt * 4, 0, 3.4, PI / 2); show(RG3, -40 + L.lt * 4, 0, 3.4, PI / 2); POST.push(() => { for (const R of [RG2, RG3]) for (const h of R.head) { const q = wpos(h); beam(q, q.clone().add(V(40, -3, 0)), .3, .45); } });
  cm([14, 4.2, 12, -10, 3.6, 0, 48], [13, 4.2, 11, -8, 3.6, 0, 48], L.k); sh(V(-10, 0, 2), 35); }, [[0, 'car', .6], [.3, 'wheels', .3]]);
// 130 «und starrten in unsere Fenster.» un cazador de pie en la caja apunta la linterna a las ventanas de los Brandt; Tim se aparta de la cortina
shot(wt('und', 1, 158.4) - .02, 'Z', null, L => { gasse(L); show(RG2, -2 + L.lt * 2, 0, 3.4, PI / 2); const c = EX[26]; put(c, -6 + L.lt * 2, 3.1, 3.4, PI + .1); act(c, L, { aRx: 1.4, aRe: .2 }, 'sus'); torch(c, L, 'R', PT(-3.6, 5, -19.5));
  cm([4, 6.4, 15, -4, 7.4, 2, 48], [3, 6.6, 14, -4, 7.4, 2, 48], L.k); sh(V(-4, 0, 2), 25); }, [[0, 'car', .4], [.2, 'tension_str', .4]]);
// 131 «Emma fragte, ob wir die Torte mitnehmen dürfen.» Emma, con la tarta en brazos, mira a Mama
shot(wt('Emma', 1, 159.8) - .02, 'S', null, L => { stubeS(L, { h: .5, fill: 22 }); put(emma, STX + 4, 0, 6, -.4); act(emma, L, { aLx: 1.4, aRx: 1.4, aLz: -.25, aRz: -.25, aLe: .6, aRe: .6, headX: -.15 }, 'sad'); talk(emma, L.T, L.t0, L.t1, 'sad'); inHand(TORTE, emma, 'R', [-.9, -2.0, 1.3], [0, 0, 0], .5);
  onBody(emma, 12, .5, .16, 42, L.k, 10.5); }, []);
// 132 «Mama sagte ja.» Mama asiente y le acaricia la cabeza
shot(wt('Mama', 1, 161.5) - .02, 'C', null, L => { stubeS(L, { h: .5, fill: 22 }); put(mama, STX + 7.4, 0, 4.8, -PI / 2 - .6); put(emma, STX + 4.6, 0, 6, PI / 2 - .4); act(mama, L, { aRx: 1.6, aRe: .7, headX: .1 + Math.sin(L.T * 8) * .08 }, 'warm', { mouth: 'smile' }); act(emma, L, { aLx: 1.4, aRx: 1.4, aLz: -.25, aRz: -.25, aLe: .6, aRe: .6, headX: -.3 }, 'happy');
  onFace(mama, 5.4, -.2, -.6, 40, L.k, 4.8); }, [[.1, 'cloth', .3]]);
// 133 «Um zehn nach vier» 16:10: Rudi levanta la lona azul de la caja de su pick-up; la familia sube
shot(wt('Um', 1, 162.4) - .02, 'W', null, L => { gasse(L); RUDI_AT(L, false); badge('clock', '16:10', W / 2, H * .2, (L.lt - .05) / .3); put(rudi, -1.6, 0, -6.8, PI / 2 + .3); act(rudi, L, { aLx: 2.2, aRx: 2.2, aLe: .4, aRe: .4 }, 'warm');
  put(tim, -4, 0, -2.2, PI / 2); act(tim, L, { aLx: 1.6, aRx: 1.6, lLx: .8, lLk: .9, lean: .2 }, 'worried'); put(emma, -5, 0, -4, PI / 2); act(emma, L, {}, 'fear');
  cm([-12, 7, 8, -1, 3.6, -3, 46], [-11, 7.4, 7, -1, 3.6, -3, 46], L.k); sh(V(-1, 0, -3), 25); }, [[0, 'clock_tick', .4], [.2, 'cloth', .5]]);
// 134 «lagen wir hinten in Rudis Pick-up,» desde arriba: los cuatro tumbados en la caja, muy juntos
shot(wt('lagen') - .02, 'Z', null, L => { gasse(L); RUDI_AT(L, false); bedLie(L); cm([.4, 16, -1.2, .4, 3, -3, 42], [.4, 14.5, -1.6, .4, 3, -3, 42], L.k); sh(V(0, 0, -3), 20); }, [[0, 'heartbeat', .5]]);
// 135 «unter einer blauen Plane,» Rudi extiende la lona azul por encima de ellos
shot(wt('unter', 1, 164.4) - .02, 'S', null, L => { gasse(L); RUDI_AT(L, true); const k = easeOut(clamp(L.lt / .7)); RUDIPU.tarp.scale.set(1, k, 1); RUDIPU.tarp.position.set(0, 4.55, -3.9 + (1 - k) * 3.3); put(rudi, -4.8, 0, -3, PI / 2); act(rudi, L, { aLx: 1.8, aRx: 1.8, aLe: .3, aRe: .3, lean: .25 }, 'warm'); bedLie(L);
  badge('blue', 'PLANE', W / 2, H * .2, (L.T - wt('Plane', 1, 164.5)) / .3, 1, .8); cm([-9, 8.6, -12, 0, 3.8, -3, 46], [-8.4, 8.8, -12.4, 0, 3.8, -3, 46], L.k); sh(V(-1, 0, -3), 20); }, [[0, 'cloth', .7], [.3, 'tela', .5]]);
// 136 «die nach Benzin roch.» bajo la lona: luz azul, un bidón rojo de gasolina; Emma se tapa la nariz
shot(wt('die', 1, 165.6) - .02, 'Z', null, L => { gasse(L); RUDI_AT(L, true); RUDIPU.tarp.visible = false; bedLie(L); TINT = 'rgba(20,70,200,.28)'; DARK = .25; show(KANISTER, -3.3, 3.2, -4.6, .3, .55);
  cara(emma, L.T, { expr: 'sad', mouth: 'grimace', eyes: 'closed' }); badge('red', 'BENZIN', W / 2, H * .2, (L.T - wt('Benzin')) / .3, 1, .8); xl(2, PT(-1, 6, -3), 0x2a6aff, 22, 14);
  show(KANISTER, -3.2, 3.2, -1.4, .3, .55); POST.push(() => { const h = hp(emma); cam([h.x - 1.2, h.y + 4.2, h.z + .4], [h.x - .6, h.y, h.z], 46); }); sh(V(0, 0, -3), 15); }, [[.1, 'sniff', .5], [.2, 'pour', .2]]);
// 137 «Ich hielt Emmas Hand.» las manos entrelazadas bajo la lona azul
shot(wt('Ich', 1, 166.4) - .02, 'C', null, L => { gasse(L); RUDI_AT(L, false); bedLie(L); TINT = 'rgba(20,70,200,.3)'; DARK = .2; xl(2, PT(-1, 6, -3), 0x2a6aff, 22, 14);
  actuar(tim, 0, [[0, { aLx: .2, aRx: .2, aRz: -.5, aLz: .25 }]], { T: L.T, weight: false }); actuar(emma, 0, [[0, { aLx: .2, aRx: .2, aLz: -.5, aRz: .25 }]], { T: L.T, weight: false }); POST.push(() => { const a = tim.aR.hand.getWorldPosition(V(0, 0, 0)), b = emma.aL.hand.getWorldPosition(V(0, 0, 0)); const m = a.clone().lerp(b, .5); cam([m.x + .2, m.y + 4.6, m.z + .4], [m.x, m.y, m.z], 42 - L.k * 3); }); sh(V(0, 0, -3), 12); }, [[.1, 'heartbeat', .6]]);
// 138 «Durch ein Loch in der Plane» por un agujero de la lona: la calle nevada de noche
shot(wt('Durch', 1, 167.4) - .02, 'I', null, L => { gasse(L, { fog: .01 }); show(RG2, 20, 0, 3.4, PI / 2); show(RG3, 34, 0, -3, PI / 2);
  FX2D.push(c => { c.save(); c.fillStyle = 'rgba(14,40,120,.97)'; c.beginPath(); c.rect(0, 0, W, H); const r = W * (.3 + L.k * .04); c.moveTo(W / 2 + r, H * .42); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, rr = r * (1 + Math.sin(i * 5.3) * .07); c.lineTo(W / 2 + Math.cos(a) * rr, H * .42 + Math.sin(a) * rr * 1.1); } c.fill('evenodd'); c.restore(); });
  cm([0, 5, -2, 26, 4, 0, 56], [0, 5, -2, 24, 4, 1, 52], L.k); sh(V(20, 0, 0), 30); }, [[0, 'cloth', .4]]);
// 139 «sah ich die Suchscheinwerfer angehen.» se encienden las barras de focos, ¡clac!, haces blancos en la nieve que cae
shot(wt('sah', 1, 168.4) - .02, 'F', null, L => { gasse(L, { fog: .01 }); show(RG2, 20, 0, 3.4, PI / 2); show(RG3, 34, 0, -3, PI / 2); const on = L.lt > .25; for (const R of [RG2, RG3]) R.spots.forEach(s => s.material.emissiveIntensity = on ? 3.4 : 0);
  POST.push(() => { if (on) for (const R of [RG2, RG3]) R.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-40, -6, (j - 1.5) * 7)), .4, .9); }); }); xl(2, PT(14, 6, 0), 0xe8f0ff, on ? 50 : 0, 40);
  FX2D.push(c => { c.save(); c.fillStyle = 'rgba(14,40,120,.97)'; c.beginPath(); c.rect(0, 0, W, H); const r = W * .34; c.moveTo(W / 2 + r, H * .42); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, rr = r * (1 + Math.sin(i * 5.3) * .07); c.lineTo(W / 2 + Math.cos(a) * rr, H * .42 + Math.sin(a) * rr * 1.1); } c.fill('evenodd'); c.restore(); });
  badge('tag', 'SUCHSCHEINWERFER', W / 2, H * .72 - 120, (L.T - wt('Suchscheinwerfer')) / .3, 1, .8); cm([0, 5, -2, 26, 4, 1, 52], [0, 5, -2, 26, 4, 1, 50], L.k); sh(V(20, 0, 0), 30); }, [[.25, 'switch', .8], [.3, 'power_on', .5]]);
// 140 «Ein Pick-up nach dem anderen.» una fila de pick-ups que encienden sus focos uno tras otro
shot(wt('Ein', 1, 169.9) - .02, 'W', null, L => { gasse(L, { fog: .009 }); const R_ = [RG2, RG3, MG.RG]; R_.forEach((R, i) => { show(R, 16 + i * 14, 0, (i % 2 ? -3 : 3.4), PI / 2 + PI); }); [RG2, RG3].forEach((R, i) => { const on = L.lt > .15 + i * .35; R.spots.forEach(s => s.material.emissiveIntensity = on ? 3.4 : 0); });
  POST.push(() => { [RG2, RG3].forEach((R, i) => { if (L.lt > .15 + i * .35) R.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-40, -6, (j - 1.5) * 7)), .35, .8); }); }); });
  cm([-6, 6, 12, 26, 4, 0, 50], [-5, 6.4, 11, 26, 4, 0, 50], L.k); sh(V(24, 0, 0), 40); }, [[.15, 'switch', .6], [.5, 'switch', .6], [.6, 'power_on', .4]]);
// 141 «Rudis Keller war kalt,» el sótano: piedra, vaho, la familia baja la escalera
shot(wt('Rudis', 1, 171) - .02, 'B', null, L => { kellerS(L); [[papa, 0], [mama, 1], [tim, 2]].forEach(([c, i]) => { const k = clamp(L.lt / 1.6 - i * .15); const z = 6 - i * 2.2 - k * 3; put(c, KEX + 9.5, Math.max(0, 1.2 + (z + 2) * 1.15 * .8), z, PI); act(c, L, walkP(L.T, i), 'fear'); breath(c, L.T + i); });
  badge('cyan', 'KALT', W / 2, H * .2, (L.T - wt('kalt', 1, 171)) / .3, 1, .8); cm([KEX - 6, 7, 10, KEX + 6, 6, -2, 52], [KEX - 5, 7, 9, KEX + 6, 6, -2, 52], L.k); sh(V(KEX, 0, 0), 25); }, [[0, 'pasos_madera', .6], [.2, 'wind', .3]]);
// 142 «mit einer einzigen Glühbirne an einer Schnur.» la bombilla se balancea; su sombra recorre las paredes
shot(wt('mit', 1, 172.1) - .02, 'Z', null, L => { kellerS(L); KE.bulb.rotation.z = Math.sin(L.T * 2) * .12; BULBL.position.copy(wpos(KE.bulb).add(V(0, -4.8, 0))); const p = BULBL.position;
  badge('tag', 'GLÜHBIRNE', W / 2, H * .17, (L.T - wt('Glühbirne')) / .3); cm([p.x + 3, p.y - 1.8, p.z + 5, p.x, p.y + .6, p.z, 42], [p.x + 2.6, p.y - 1.6, p.z + 4.4, p.x, p.y + .6, p.z, 40], L.k); sh(V(KEX, 0, 0), 20); }, [[0, 'hum_low', .5], [.3, 'wood_creak', .3]]);
// 143 «In den Regalen standen Dosen Maggi-Ravioli,» barrido por las estanterías llenas de latas rojas y amarillas
shot(wt('In', 1, 173.9) - .02, 'W', null, L => { kellerS(L, { bulb: 150 }); badge('gold', 'MAGGI RAVIOLI', W / 2, H * .2, (L.T - wt('Maggi')) / .3, 1, .8);
  cm([KEX - 7, 6, -10, KEX - 14, 5.6, -6, 42], [KEX - 7, 6, -1, KEX - 14, 5.6, 0, 42], L.k, x => x); sh(V(KEX - 12, 0, -3), 20); }, [[.1, 'golpe_metal', .3], [.3, 'can_open', .3]]);
// 144 «die einzigen, die Emma ohne Meckern isst.» Emma coge una lata y sonríe un poco
shot(wt('die', 1, 175.8) - .02, 'S', null, L => { kellerS(L, { bulb: 150 }); put(emma, KEX - 10, 0, -2, PI / 2 + .3); act(emma, L, { aRx: 1.6, aRe: .8, aLx: .8, aLe: 1.2 }, 'happy', { mouth: 'smile' }); inHand(DOSE, emma, 'R', [0, -1.2, .3], [0, 0, 0], 1); breath(emma, L.T);
  onBody(emma, 12, .3, .12, 42, L.k, 10.5); sh(V(KEX - 10, 0, -2), 15); }, [[.2, 'golpe_metal', .3], [.4, 'kids_laugh', .2]]);
// 145 «Hinten ein alter Heizkessel.» la caldera vieja con la portezuela al rojo
shot(wt('Hinten', 1, 177.5) - .02, 'Z', null, L => { kellerS(L); xl(2, PT(KEX - 8, 2.4, -6.6), 0xff6a1a, 18 + Math.sin(L.T * 13) * 4, 12); cm([KEX + 2, 6, 3, KEX - 8, 4.4, -10, 44], [KEX + 1.4, 6, 2, KEX - 8, 4.4, -10, 44], L.k); sh(V(KEX - 8, 0, -10), 15); }, [[0, 'fire_crackle', .4], [.1, 'metal_creak', .3]]);
// 146 «Und vier Klappstühle,» cuatro sillas plegables, vacías, en fila; «4»
shot(wt('Und', 1, 178.8) - .02, 'C', null, L => { kellerS(L); badge('big', '4', W / 2, H * .2, (L.T - wt('vier', 1, 178.9)) / .3); cm([KEX, 7, 12, KEX, 3.4, 5, 50], [KEX, 6.6, 11.4, KEX, 3.4, 5, 50], L.k); sh(V(KEX, 0, 5), 20); }, [[.1, 'chair_roll', .3], [.2, 'ding_soft', .4]]);
// 147 «schon in einer Reihe aufgestellt.» travelling lateral a lo largo de las cuatro sillas perfectamente alineadas
shot(wt('schon', 1, 179.7) - .02, 'W', null, L => { kellerS(L, { bulb: 160 }); cm([KEX - 9, 5, 11.5, KEX - 5, 3, 5, 44], [KEX + 9, 5, 11.5, KEX + 5, 3, 5, 44], L.k, x => x); sh(V(KEX, 0, 5), 20); }, [[0, 'tension_str', .4]]);
// 148 «Als hätte er gewusst, dass wir kommen.» Tim mira las sillas y entiende algo; zoom lento
shot(wt('Als', 1, 180.9) - .02, 'B', 'slow', L => { kellerS(L); put(tim, KEX + 2, 0, 12, PI); act(tim, L, { headX: .15 }, 'sus', { mouth: 'flat' }); breath(tim, L.T); onFace(tim, 5.4, 0, .6, 40, L.k, 4.4); sh(V(KEX + 2, 0, 11), 15); }, []);
// 149 «„Seid leise“, sagte Rudi» Rudi en lo alto de la escalera, a contraluz, con el dedo en los labios
shot(wt('Seid') - .02, 'S', null, L => { kellerS(L, { bulb: 80 }); put(rudi, KEX + 9.5, 4.65, 4.1, 0); rudi.blob.visible = false; act(rudi, L, { aRx: 2.3, aRz: -.6, aRe: 2.5, headX: .3 }, 'neutral', { mouth: 'o' }); KE.hatch.rotation.x = -1.4; xl(2, PT(KEX + 9.5, 16, -6), 0xffd8a0, 40, 20);
  badge('tag', 'LEISE', W / 2, H * .17, (L.lt - .1) / .3); cm([KEX + 3, 4, 12, KEX + 9.5, 9.4, 4, 48], [KEX + 3.4, 4.2, 11.6, KEX + 9.5, 9.6, 4, 46], L.k); sh(V(KEX + 9, 0, 3), 20); }, [[.05, 'chist', .5]]);
// 150 «und schloss die Kellertür.» la trampilla baja y corta la luz de golpe
shot(wt('und', 1, 183.4) - .02, 'C', 'punch', L => { kellerS(L, { bulb: 80 }); const k = easeIn(clamp(L.lt / .3)); KE.hatch.rotation.x = -1.4 * (1 - k); xl(2, PT(KEX + 9.5, 16, -6), 0xffd8a0, 40 * (1 - k), 20); seated(L, { up: true });
  cm([KEX + 1, 4.2, 12, KEX, 6.4, 4, 50], [KEX + 1, 4.2, 11.6, KEX, 6.4, 4, 50], L.k); sh(V(KEX, 0, 3), 25); }, [[.28, 'door_slam', .8]]);
// 151 «Dann heulte die Sirene über die ganze Stadt.» el pueblo entero bajo la nieve; la sirena aúlla; todas las luces de búsqueda
shot(wt('Dann', 1, 184.3) - .02, 'Z', null, L => { gasse(L, { fog: .006 }); MG.SI.head.rotation.y = L.T * 3; POST.push(() => { for (let j = 0; j < 5; j++) beam(PT(-80 + j * 40, 26, 40), PT(-60 + j * 30 + Math.sin(L.T + j) * 20, 0, -10), .35, 1.2); });
  cm([0, 46, 30, 0, 4, -24, 56], [0, 50, 32, 0, 4, -24, 56], L.k); sh(V(0, 0, -10), 90); }, [[0, 'siren', 1]]);
// 152 «Lang und tief.» la sirena en el poste, girando, el sonido hace temblar la nieve
shot(wt('Lang', 1, 185.9) - .02, 'S', null, L => { gasse(L); MG.SI.head.rotation.y = L.T * 3; SHAKE = .25; cm([-25, 9, 6, -30, 18, 12.5, 44], [-26, 9.6, 6, -30, 18.4, 12.5, 42], L.k); sh(V(-30, 0, 12), 25); }, [[0, 'boom_grave', .5]]);
// 153 «Die Sonne war weg.» la última línea roja del horizonte se apaga: solo tinieblas
shot(wt('Die', 1, 186.7) - .02, 'B', null, L => { gasse(L, { fog: .009 }); const k = clamp(L.lt / .8); setSky([.012, .016, .04], [lerp(.12, .03, k), lerp(.06, .04, k), lerp(.12, .09, k)], [lerp(.5, .1, k), lerp(.16, .1, k), lerp(.1, .15, k)]); DARK = k * .25;
  cm([30, 4, 4, -40, 12, -60, 50], [30, 4, 4, -40, 12, -60, 50], L.k); sh(V(0, 0, -10), 60); }, [[0, 'wind_howl', .5]]);
// 154 «Direkt über uns hörte ich ein Schloss zuschnappen.» la familia mira hacia la trampilla, aterrada
shot(wt('Direkt') - .02, 'W', null, L => { kellerS(L, { bulb: 110 }); seated(L, { up: true }); cm([KEX + 1, 3.4, 12, KEX, 6, 4, 50], [KEX + 1, 3.6, 11.5, KEX, 6.2, 4, 50], L.k); sh(V(KEX, 0, 5), 20); }, [[.6, 'metal_creak', .4]]);
// 155 «Klick.» el candado se cierra en primer plano
shot(wt('Klick') - .02, 'C', 'punch', L => { kellerS(L, { bulb: 60 }); KE.hatch.updateMatrixWorld(true); const p = KE.hatch.localToWorld(V(0, .4, 1.6)); show(SCHLOSS, p.x, p.y + .5, p.z, 0, 1.4); SCHLOSS.shackle.position.y = L.lt > .05 ? .2 : .38; TINT = 'rgba(10,10,30,.3)'; xl(2, p.clone().add(V(1, 3, 2)), 0xffd8a0, 20, 10);
  cam([p.x + 1.6, p.y + 1.6, p.z + 2.6], [p.x, p.y + .5, p.z], 36); sh(V(KEX + 9, 0, -6), 10); }, [[.03, 'cerrojo', 1]]);
// 156 «Papa stand auf.» Papa se levanta de la silla de golpe
shot(wt('Papa', 1, 189.7) - .02, 'S', null, L => { kellerS(L, { bulb: 110 }); seated(L, { skip: papa, up: false }); const p = wpos(KE.CH[0]); const k = easeOut(clamp(L.lt / .4)); put(papa, p.x, lerp(sitY(papa, 2.5), 0, k), p.z + .2, 0); actuar(papa, 0, [[0, k < 1 ? sitPose({ lLx: 1.5 * (1 - k), rLx: 1.5 * (1 - k), lLk: 1.5 * (1 - k), lRk: 1.5 * (1 - k) }) : { headX: -.4, aLz: .1 }]], { T: L.T }); cara(papa, L.T, { expr: 'fear', mouth: 'o' });
  cm([KEX - 2, 5.6, 12, KEX - 5, 5.4, 5, 48], [KEX - 2.4, 5.6, 11.5, KEX - 5, 5.4, 5, 48], L.k); sh(V(KEX, 0, 5), 20); }, [[.05, 'chair_roll', .5]]);
// 157 «Keiner sagte ein Wort.» los cuatro inmóviles, solo el vaho y el zumbido de la bombilla
shot(wt('Keiner', 1, 190.5) - .02, 'B', null, L => { kellerS(L, { bulb: 110 }); seated(L, { expr: 'fear', shiver: .8 }); cm([KEX, 5, 12, KEX, 4.4, 5, 52], [KEX, 5, 11.4, KEX, 4.4, 5, 50], L.k); sh(V(KEX, 0, 5), 20); }, [[0, 'hum_low', .5]]);
// 158 «Durch die Dielen hörten wir Rudi hin und her laufen.» la luz entra por las rendijas del techo; una sombra pasa de un lado a otro
shot(wt('Durch', 1, 191.7) - .02, 'W', null, L => { kellerS(L, { bulb: 60 }); steps(L, KEX + Math.sin(L.T * 1.8) * 9); DARK = .1; cm([KEX, 4, 10, KEX, 13, 0, 56], [KEX + 1, 4, 10, KEX + 1, 13, 0, 56], L.k); sh(V(KEX, 0, 0), 20); }, [[0, 'pasos_madera', .7], [.6, 'pasos_madera', .6], [1.2, 'wood_creak', .5]]);
// 159 «Dann blieb er genau über unseren Köpfen stehen,» la sombra se para justo encima; caen motas de polvo
shot(wt('Dann', 1, 194.1) - .02, 'Z', 'slow', L => { kellerS(L, { bulb: 60 }); steps(L, KEX + lerp(6, 0, easeOut(clamp(L.lt / .6)))); seated(L, { up: true, shiver: 1 }); cm([KEX, 3, 12, KEX, 9, 3, 50], [KEX, 3.2, 11.4, KEX, 9.4, 3, 46], L.k); sh(V(KEX, 0, 5), 20); }, [[0, 'pasos_madera', .6], [.6, 'wood_creak', .6]]);
// 160 «und wir hörten es.» primer plano de Tim mirando al techo
shot(wt('und', 1, 196) - .02, 'C', null, L => { kellerS(L, { bulb: 90 }); seated(L, { up: true }); POST.push(() => onFace(tim, 4.2, -1.2, .4, 40, L.k, 3.8)); sh(V(KEX, 0, 5), 15); }, [[0, 'heartbeat', .7]]);
// 161 «Das Piepen einer Telefonnummer.» arriba, en la cocina a oscuras: el pulgar de Rudi marca en el móvil
shot(wt('Das', 1, 196.7) - .02, 'S', null, L => { stubeS(L, { h: .12, fill: 4 }); TINT = 'rgba(10,16,40,.35)'; put(rudi, STX, 0, 2, PI); act(rudi, L, { aRx: 1.5, aRz: -.3, aRe: 1.4, headX: .35 }, 'neutral'); inHand(HANDY, rudi, 'R', [0, -1.15, .4], [-.6, 0, 0], 1.1);
  POST.push(() => { const p = wpos(HANDY); xl(2, p.clone().add(V(0, 1, -1)), 0xa8c8ff, 20, 10); cam([p.x + 1.6, p.y + 3.4, p.z + 3.2], [p.x, p.y + .2, p.z], 40); }); sh(V(STX, 0, 2), 15); }, [[.05, 'dial', .8], [.4, 'dial', .7], [.7, 'dial', .7]]);
// 162 «Dann seine Stimme, ganz leise:» la cara de Rudi iluminada desde abajo por la pantalla, el móvil en la oreja
shot(wt('Dann', 1, 198) - .02, 'Z', 'slow', L => { stubeS(L, { h: .1, fill: 3 }); TINT = 'rgba(10,16,40,.35)'; put(rudi, STX, 0, 2, PI); act(rudi, L, { aRx: 2.35, aRz: -.6, aRe: 2.55, headZ: .14 }, 'sus', { mouth: 'flat' }); inHand(HANDY, rudi, 'R', [0, -1.15, .3], [0, PI / 2, 0], 1.1);
  POST.push(() => xl(2, wpos(HANDY).add(V(0, -.6, -1)), 0xa8c8ff, 18, 10)); onFace(rudi, 5, -1.4, .3, 40, L.k, 4.2); sh(V(STX, 0, 2), 15); }, [[.1, 'whisper', .4]]);
// 163 «„Ich hab sie.» Rudi sonríe, ojos entornados
shot(wt('Ich', 1, 199.4) - .02, 'C', null, L => { stubeS(L, { h: .1, fill: 3 }); TINT = 'rgba(10,16,40,.35)'; put(rudi, STX, 0, 2, PI); act(rudi, L, { aRx: 2.35, aRz: -.6, aRe: 2.55, headZ: .14 }, 'smug'); talk(rudi, L.T, L.t0, L.t1, 'smug'); inHand(HANDY, rudi, 'R', [0, -1.15, .3], [0, PI / 2, 0], 1.1);
  POST.push(() => xl(2, wpos(HANDY).add(V(0, -.6, -1)), 0xa8c8ff, 18, 10)); onFace(rudi, 3.9, -.8, .1, 38, L.k, 3.6); sh(V(STX, 0, 2), 15); }, [[0, 'braam_short', .5]]);
// 164 «Im Keller.» abajo: Emma abraza a Tim; los cuatro miran hacia arriba
shot(wt('Im', 1, 200) - .02, 'S', null, L => { kellerS(L, { bulb: 90 }); seated(L, { up: true, shiver: 1.2 }); const pe = wpos(KE.CH[2]), pt = wpos(KE.CH[3]); cm([(pe.x + pt.x) / 2, 5.2, 11.8, (pe.x + pt.x) / 2, 5.6, 5, 40], [(pe.x + pt.x) / 2, 5.2, 11.2, (pe.x + pt.x) / 2, 5.8, 5, 38], L.k); sh(V(KEX, 0, 5), 15); }, [[0, 'gasp', .6]]);
// 165 «Bringt die Hunde.“» fuera: perros y cazadores corren en la nieve bajo los focos hacia la casa de Rudi; zoom lento y negro
shot(wt('Bringt') - .02, 'B', 'slow', L => { gasse(L, { fog: .011 }); HUNDE.forEach((h, i) => { show(h, 22 - L.lt * 8 + Math.sin(i) * 2, 0, -2 + i * 2.6, -PI / 2); h.legs.forEach((l, j) => l.rotation.x = Math.sin(L.T * 16 + j * 1.6 + i) * .7); h.headG.rotation.x = .1; });
  hunters(L, 32, 0, 10, 171, { ry: -PI / 2, r0: 2, r1: 8, face: PT(-60, 0, 0), beams: 6, gap: 0 }); show(RG2, 46, 0, 3.4, -PI / 2); RG2.spots.forEach(s => s.material.emissiveIntensity = 3.4); POST.push(() => RG2.spots.forEach((s, j) => { const p = wpos(s); beam(p, p.clone().add(V(-40, -6, (j - 1.5) * 7)), .35, .9); }));
  DARK = clamp((L.lt - 1.2) / .6) * .9; cm([-8, 3, 4, 20, 4, 0, 52], [-6, 3, 3.6, 20, 4, 0, 48], L.k); sh(V(16, 0, 0), 35); }, [[0, 'bark', .9], [.3, 'growl', .7], [.5, 'crowd_run', .5], [.8, 'bark', .7]]);
