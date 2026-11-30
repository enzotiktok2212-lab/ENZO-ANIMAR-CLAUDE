// ---------- c: dentro de casa: escalera, pasillo y la puerta de Mama & Papa (38,96 – 56,21 s) ----------
// Treppe (TRX): escalones del k = 0 (arriba, y ≈ 26.3, z = 0) al k = 13 (abajo, y ≈ 1.6, z = -31.2); se sube mirando a +z.
const stepY = k => 26 - k * 1.9 + .3, stepZ = k => -k * 2.4, ysz = z => 26.3 + z * .79;   // altura de la escalera en z
// Flur (FLX): pasillo a lo largo de -z; la puerta de los padres en z = -29.7 (x ∈ [-3, 3]); la lámpara FL.LAMP en z = -16.
const DOORZ = -29.7;
// cámara entre la puerta y Mika, mirándole a la cara (nunca detrás de la puerta): d0→d1 distancia, side desplazamiento lateral
function doorCam(m, d0, d1, side, k, dy = .3, fov = 40) { const h = hp(m); const d = Math.min(lerp(d0, d1, easeInOut(clamp(k))), h.z - DOORZ - .9); cam([h.x + side, h.y + dy, h.z - d], [h.x, h.y - .35, h.z], fov); }
function flurShake(L, amt = 1) { FL.LAMP.rotation.z = Math.sin(L.T * 9) * .12 * amt; FL.LAMP.rotation.x = Math.sin(L.T * 7) * .06 * amt; FL.PICS.forEach((p, i) => p.rotation.z = Math.sin(L.T * 30 + i) * .05 * amt + (i % 2 ? .08 : -.06) * amt); FL.VASE.position.y = 4 + Math.abs(Math.sin(L.T * 26)) * .25 * amt; FL.DOOR.rotation.y = Math.sin(L.T * 40) * .01 * amt; }
// 34 «KLATSCH! KLATSCH! KLATSCH!»: abajo de la escalera: el plafón se balancea, el cuadro tiembla, Mika mira arriba con cada golpe
shot(38.96, 'C', 'punch', L => { treppeS(L); const j = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] <= L.T).pop(); const d = j ? L.T - j[0] : 9;
  const m = pose(mika, TRX, stepY(13), stepZ(13), 0, L, [[0, { aRx: 1.2, aRe: .3, headX: -.4 }], [.2, { ...GEST.recoil, aRx: 1.2, aRe: .3, headX: -.5 }]], 'shock', { mouth: d < .25 ? 'o' : 'grimace', eyes: 'wide' }); torch(m, 1, -.6);
  m.root.position.y += d < .15 ? (1 - d / .15) * .2 : 0; klatschFX(L, 38.9, 40.7, { pos: [[.3, .16], [.7, .24], [.5, .1]] }); klatschHit(L, 38.9, 40.7);
  const h = hp(m); cm([h.x + 1.6, ysz(h.z + 7) + 3.4, h.z + 7, h.x, h.y - .8, h.z, 50], [h.x + 1.2, ysz(h.z + 6) + 3.2, h.z + 6, h.x, h.y - .8, h.z, 48], L.k); sh(V(TRX, 0, -28), 20); }, [[.05, 'shake', .5]]);
// 35 «Es kam von oben.»: contrapicado escalera arriba: luz cálida al final, Mika de espaldas apuntando la linterna arriba
shot(40.73, 'S', null, L => { treppeS(L); const m = pose(mika, TRX + .6, stepY(13), stepZ(13), .1, L, { aRx: 2.2, aRe: .1, headX: -.5 }, 'worried'); torch(m, 1);
  const h = hp(m); cm([TRX + 2, h.y - .6, -35, TRX, 20, -4, 50], [TRX + 1.8, h.y - .4, -34.4, TRX, 21, -4, 48], L.k); sh(V(TRX, 0, -20), 26); }, [[0, 'whoosh_up', .4], [.3, 'creepy_ting', .4]]);
// 36 «Ich hatte Angst, es meinen Eltern zu sagen.»: subiendo despacio, escalón a escalón, sudando; cámara delante bajando
shot(41.76, 'R', null, L => { treppeS(L); const k = lerp(11, 8, L.k); const kk = Math.floor(k); const fr = k - kk; const y = lerp(stepY(kk), stepY(kk + 1), 1 - fr), z = lerp(stepZ(kk), stepZ(kk + 1), 1 - fr);
  const m = put(mika, TRX, y, z, 0); actuar(m, 0, [[0, { ...climbP(L.T * .6, 0), aRx: 1.4, aRe: .2, aLx: .4, lean: .15 }]], { T: L.T }); cara(m, L.T, { expr: 'worried', mouth: 'grimace' }); sweat(m, L.T, 2); torch(m, 1, -.2);
  const h = hp(m); cm([h.x + 1.6, ysz(h.z + 8) + 3.4, h.z + 8, h.x, h.y - .8, h.z, 46], [h.x + 1.2, ysz(h.z + 7) + 3.2, h.z + 7, h.x, h.y - .8, h.z, 44], L.k); sh(V(TRX, 0, -14), 20); }, [[0, 'wood_creak', .6], [.7, 'wood_creak', .5], [1.3, 'gulp', .5]]);
// 37 «Aber je näher ich ihrem Zimmer kam,»: pasillo de arriba: Mika avanza de puntillas hacia la puerta del fondo, travelling detrás-lateral
shot(43.68, 'W', null, L => { flurS(L, { door: 30 }); const z = lerp(2, -12, L.k); const m = put(mika, FLX + .6, 0, z, PI); actuar(m, 0, [[0, { ...tipP(L.T), aRx: 1.2, aRe: .3 }]], { T: L.T }); cara(m, L.T, { expr: 'worried', mouth: 'flat' }); torch(m, 1, -.15);
  flurShake(L, .2); cm([FLX - .8, 6.6, z + 9, FLX + .4, 3.4, z - 4, 46], [FLX - .8, 6.6, z + 9, FLX + .4, 3.4, z - 4, 46], 0); sh(V(FLX, 0, z - 8), 24); }, [[0, 'steps', .3], [.6, 'wood_creak', .4]]);
// 38 «desto lauter wurde es.»: la puerta MAMA & PAPA de frente: vibra, la luz de debajo late, ondas cada vez más grandes
shot(45.48, 'Z', 'slow', L => { flurS(L, { door: 40 + Math.abs(Math.sin(L.T * 12)) * 40 }); flurShake(L, .5 + L.k * .5); rings(V(FLX, 5, DOORZ + .5), L.T, 4, .5 + L.k * .9);
  cm([FLX + .4, 5.4, -14, FLX, 5.2, DOORZ, 46], [FLX + .3, 5.4, -19, FLX, 5.4, DOORZ, 44], L.k); sh(V(FLX, 0, -24), 16); }, [[0, 'hum_low', .5]]);
// 39 «KLATSCH! KLATSCH!»: plano del pasillo: cuadros torcidos, la lámpara se balancea, el jarrón salta; Mika da un salto atrás
shot(46.81, 'C', 'punch', L => { flurS(L, { door: 90 }); flurShake(L, 1.6); const m = pose(mika, FLX - .4, 0, -14, PI + .2, L, [[0, GEST.recoil]], 'shock', { mouth: 'o', eyes: 'wide' }); torch(m, 1, .1); saltar(m, L.lt, 0, { h: 1, dur: .3 });
  klatschFX(L, 46.8, 48, { pos: [[.32, .16], [.68, .24]] }); klatschHit(L, 46.8, 48);
  cm([FLX + 3.6, 7, -4, FLX - .4, 4.6, -18, 50], [FLX + 3.2, 6.8, -5.4, FLX - .4, 4.6, -18, 48], L.k); sh(V(FLX, 0, -16), 22); }, [[0, 'shake', .5], [.3, 'glass_rattle', .4]]);
// 40 «Es kam aus dem Schlafzimmer»: primer plano del cartel MAMA & PAPA (corazón), la puerta tiembla
shot(48.00, 'F', null, L => { flurS(L, { door: 60 }); flurShake(L, .4); const s = hW(FL.sign);
  cm([s.x + .6, s.y - .2, s.z + 6, s.x, s.y, s.z, 40], [s.x + .4, s.y - .1, s.z + 4.6, s.x, s.y, s.z, 38], L.k); sh(s, 10); }, [[0, 'flash', .4], [.2, 'heartbeat', .5]]);
// 41 «von Mama und Papa.»: Mika traga saliva, sudando, la luz cálida de la rendija le ilumina la cara desde abajo
shot(49.12, 'S', null, L => { flurS(L, { door: 70 }); const m = pose(mika, FLX + .4, 0, DOORZ + 7, PI, L, { aRx: 1.2, aRe: .3, headX: .05 }, 'worried', { mouth: L.lt > .5 ? 'grimace' : 'o' }); torch(m, 1, .3); sweat(m, L.T, 2);
  doorCam(m, 5.6, 4.8, 1, L.k, .2, 44); }, [[.45, 'gulp', .7]]);
// 42 «Ich drückte mein Ohr an die Tür.»: de perfil: pega la oreja a la puerta, ojos cerrados para escuchar
shot(50.25, 'I', null, L => { flurS(L, { door: 60 }); const m = pose(mika, FLX + .6, 0, DOORZ + 1.4 - (1 - easeOut(clamp(L.lt / .5))) * 1.2, PI - 1.35, L, [[0, { aRx: .6, aRe: .8 }], [.5, { aLx: 1.1, aLz: -.5, aLe: .5, lean: .1, headZ: -.25, aRx: .4 }]], 'worried', { eyes: L.lt > .5 ? 'closed' : 'normal', mouth: 'flat' }); torch(m, 0);
  const h = hp(m); cm([FLX + 5, h.y + .6, h.z + 2.6, h.x, h.y - .5, h.z - .4, 46], [FLX + 4.6, h.y + .5, h.z + 2, h.x, h.y - .5, h.z - .4, 44], L.k); sh(V(FLX, 0, DOORZ + 2), 12); }, [[.3, 'cloth', .5], [.5, 'silence_tick', .4]]);
// 43 «KLATSCH! KLATSCH!»: primerísimo plano: con cada golpe la cara rebota contra la puerta y abre los ojos de par en par
shot(51.88, 'G', 'punch', L => { flurS(L, { door: 90 }); flurShake(L, .8); const j = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] <= L.T).pop(); const d = j ? L.T - j[0] : 9;
  const m = pose(mika, FLX + .6 + (d < .15 ? (1 - d / .15) * .5 : 0), 0, DOORZ + 1.4, PI - 1.35, L, { aLx: 1.1, aLz: -.5, aLe: .5, headZ: -.2 }, 'shock', { eyes: 'wide', mouth: 'o' });
  klatschFX(L, 51.8, 53, { pos: [[.3, .18], [.7, .26]] }); klatschHit(L, 51.8, 53);
  const h = hp(m); cm([FLX + 4.8, h.y + .4, h.z + 2.2, h.x, h.y - .4, h.z - .4, 44], [FLX + 4.4, h.y + .4, h.z + 1.8, h.x, h.y - .4, h.z - .4, 42], L.k); sh(V(FLX, 0, DOORZ + 2), 12); }, []);
// 44 «Ich klopfte.»: llama con los nudillos: TOK TOK
shot(53.03, 'W', null, L => { flurS(L, { door: 60 }); const kn = Math.abs(Math.sin(L.lt * 10)); const m = pose(mika, FLX + 1, 0, DOORZ + 2.4, PI + .15, L, { aRx: 1.7 + kn * .25, aRe: 1.2 - kn * .3, aRz: .3, lean: .05, headY: -.3 }, 'worried', { mouth: 'flat' }); torch(m, 0);
  if (L.lt > .1) badge('big', 'TOK TOK', W / 2, H * .2, (L.lt - .1) / .25, 1, .8);
  cm([FLX + 4.4, 7.4, DOORZ + 8.4, FLX + .4, 4.6, DOORZ + .6, 46], [FLX + 4, 7.2, DOORZ + 7.6, FLX + .4, 4.6, DOORZ + .6, 44], L.k); sh(V(FLX, 0, DOORZ + 3), 14); }, [[.08, 'knock', .8], [.38, 'knock', .8]]);
// 45 «Es hörte auf.»: la puerta, quieta; la luz de debajo se apaga poco a poco
shot(53.80, 'B', null, L => { flurS(L, { door: lerp(60, 8, easeOut(L.k)) }); FL.glow.material.color.setRGB(2.4 * (1 - L.k * .7), 1.9 * (1 - L.k * .7), 1.3 * (1 - L.k * .7));
  const m = pose(mika, FLX + 1, 0, DOORZ + 2.6, PI + .15, L, { aRx: .4, headX: .1 }, 'worried'); torch(m, 0);
  cm([FLX - 3, 7, DOORZ + 9, FLX + .4, 4.4, DOORZ + .6, 46], [FLX - 2.6, 6.8, DOORZ + 8.2, FLX + .4, 4.4, DOORZ + .6, 44], L.k); sh(V(FLX, 0, DOORZ + 3), 14); }, [[.1, 'silence_tick', .5]]);
// 46 «Stille.»: cara de Mika en silencio, solo parpadea; viñeta
shot(54.42, 'F', null, L => { flurS(L, { door: 6 }); grade.uniforms.vig.value = .6; const m = pose(mika, FLX + .4, 0, DOORZ + 6.4, PI, L, { aRx: .3 }, 'worried', { mouth: 'flat', eyes: L.lt > .3 && L.lt < .38 ? 'closed' : 'side_l' }); torch(m, 0);
  doorCam(m, 4.8, 4.2, -.8, L.k, .3, 44); }, [[0, 'heartbeat', .4]]);
// 47 «Dann ging es wieder los.»: FUERA: la casa entera tiembla en la noche, ventanas parpadeando, tejas que saltan; ondas
shot(54.96, 'Z', null, L => { mondS(L); const p = DP(); shakeHouse(MH, L.T, 1); MT.NIGHTW.forEach((w, i) => w.material.emissiveIntensity = (i % 3 ? .1 : .6 + Math.abs(Math.sin(L.T * 14 + i)) * 1.6));
  TILES.forEach((t, i) => { const k = ((L.lt * 1.6) + i / TILES.length) % 1; t.visible = true; t.position.set(p.x - 6 + (i % 4) * 1.4, 18 + 6 * k - 9 * k * k, p.z - 4 + (i * 2.3) % 8); t.rotation.set(k * 6, i, k * 4); });
  rings(V(p.x - 6, 12, p.z), L.T, 3, 1.4);
  cm([p.x + 22, 8, p.z + 12, p.x - 6, 9, p.z, 52], [p.x + 20, 7.6, p.z + 10, p.x - 6, 9, p.z, 50], L.k); sh(V(p.x - 4, 0, p.z), 34); }, [[0, 'shake', .6], [.3, 'wood_creak', .6], [.6, 'rubble', .4]]);
