// ===== E: el campanario, el agujero, la niña de arriba (160,1 – 178,6 s) =====
const TOP = V(-40, 79.6, -112.5), HOLEY = 88.6, HC = V(-40, 88.6, -116);
function towerSet(o = {}) { himSet(o); }
function matsTop(L, pose, expr = 'determined', dy = 0) { put(mats, TOP.x + (pose.dx ?? 0), TOP.y + dy, TOP.z + (pose.dz ?? 0), pose.ry ?? 0); actuar(mats, 0, [[0, pose]], { T: L.T }); cara(mats, L.T, { expr }); }
// la niña de arriba, tumbada boca abajo al borde del agujero, asomando la cabeza
function maedchenOben(L, o = {}) { const c = maedchen; put(c, HC.x, HOLEY + 1.7, HC.z - 6.4, 0); c.root.rotation.order = 'YXZ'; c.root.rotation.set(PI / 2, 0, 0); c.blob.visible = false;
  actuar(c, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: .3, aRz: -.1, aLe: .4, aRe: .4, headX: .4, ...(o.pose || {}) }]], { T: L.T }); cara(c, L.T, { expr: o.expr ?? 'confused', mouth: o.mouth }); if (o.angel !== false) inHand(ANGEL, c, 'R', [0, 0, 0], .7, [PI / 2, 0, 0]); }
// 132 «Also stieg ich auf den Kirchturm, so hoch es ging.» la torre altísima; Mats arriba, pequeño, bajo la tapa gris
shot(160.07, 'R', null, L => { towerSet(); snowUpTo(9, L); matsTop(L, { ry: .4 }, 'determined'); cm([10, 30, -40, -40, 60, -116, 54], [6, 44, -48, -40, 74, -116, 50], L.k); }, [[.1, 'wind_high', .8], [.4, 'footsteps_stairs', .7]]);
// 133 «so hoch es ging.» en la plataforma: viento, la ciudad blanca abajo, el techo a un palmo
shot(161.37, 'W', null, L => { towerSet(); snowUpTo(9, L); matsTop(L, { ry: .3, headX: -.5, ...shiver(L.T, 1) }, 'scared'); breath(mats, L); cm([TOP.x + 6, TOP.y + 4, TOP.z + 11, TOP.x, TOP.y + 4, TOP.z, 48], [TOP.x + 5, TOP.y + 4.2, TOP.z + 10, TOP.x, TOP.y + 4, TOP.z, 46], L.k); }, [[.1, 'wind_high', 1]]);
// 134 «Ich klopfte dreimal gegen den Himmel» estira el brazo y golpea el techo: 1× 2× 3×
shot(162.24, 'C', null, L => { towerSet(); const kt = [.4, .9, 1.4]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .25) d = Math.min(d, x / .25); }
  matsTop(L, { aRx: lerp(3.1, 2.7, d), aRz: .1, aRe: lerp(0, .5, d), headX: -.7, aLx: .3 }, 'determined', 1.2); knockFx(V(TOP.x, HOLEY - 1.5, TOP.z), L, kt); kt.forEach((t, i) => badge('cyan', `${i + 1}×`, W * (.32 + i * .18), H * .2, clamp((L.lt - t) / .15), 1, .7));
  cm([TOP.x + 6, TOP.y + 2.6, TOP.z + 8, TOP.x, TOP.y + 6.4, TOP.z, 52], [TOP.x + 5.4, TOP.y + 3, TOP.z + 7.4, TOP.x, TOP.y + 6.8, TOP.z, 50], L.k); }, [[.4, 'knock_ice', 1], [.9, 'knock_ice', 1], [1.4, 'knock_ice', 1]]);
// 135 «und rief, so laut ich konnte:» manos en la boca, gritando hacia arriba
shot(164.06, 'S', null, L => { towerSet(); matsTop(L, { aLx: 2.0, aRx: 2.0, aLz: -.3, aRz: -.3, aLe: 2.0, aRe: 2.0, headX: -.6 }, 'shout'); const h = hp(mats); cm([h.x + 1.6, h.y + .2, h.z + 4.6, h.x, h.y + 1.2, h.z, 46], [h.x + 1.4, h.y + .2, h.z + 4, h.x, h.y + 1.2, h.z, 44], L.k); }, [[.1, 'shout_echo', .7]]);
// 136 «Bitte.» primer plano con los brazos abiertos hacia arriba; golpe
shot(164.71, 'Z', 'punch', L => { towerSet(); matsTop(L, { aLx: 2.9, aRx: 2.9, aLz: .4, aRz: .4, headX: -.7 }, 'shout'); cara(mats, L.T, { eyes: 'up', mouth: 'talk_wide' }); const h = hp(mats); cm([h.x + 1, h.y + .9, h.z + 5.2, h.x, h.y + .5, h.z, 46], [h.x + 1, h.y + 1, h.z + 4.6, h.x, h.y + .6, h.z, 44], L.k); badge('cyan', 'BITTE', W / 2, H * .2, clamp((L.lt - .02) / .15)); }, [[0, 'echo_please', .6]]);
// 137 «Plötzlich bohrte sich von oben etwas durch das Grau.» una barrena de acero atraviesa el techo girando; caen esquirlas
shot(165.14, 'F', null, L => { towerSet(); const k = clamp(L.lt / 1.6); HIM.DR.visible = true; HIM.DR.position.y = lerp(3.5, -1.5, k); HIM.DR.rotation.y = L.T * 18; HIM.setHole(k > .7 ? 1.5 : 0); shards(V(HC.x, HOLEY - .5, HC.z), L, .8, 12, .4);
  matsTop(L, { ...GEST.recoil, headX: -.7 }, 'shock'); cm([TOP.x + 5, TOP.y + 1.5, TOP.z + 9, HC.x, HOLEY - 1, HC.z, 52], [TOP.x + 4.4, TOP.y + 1.8, TOP.z + 8, HC.x, HOLEY - 1, HC.z, 50], L.k); }, [[.05, 'drill_ice', 1], [.9, 'ice_crack', .9]]);
// 138 «Durch das Loch fiel Licht.» el agujero se abre y un rayo de luz cae sobre Mats
shot(167.18, 'Z', null, L => { towerSet(); HIM.setHole(lerp(1.5, 5, easeOut(clamp(L.lt / .5)))); HIM.rim.visible = true; HIM.beam.material.opacity = .35 * clamp(L.lt / .4); TL.intensity = 900; TL.position.set(TOP.x, TOP.y + 7, TOP.z + 2);
  matsTop(L, { aLx: .8, aRx: .8, aLz: .3, aRz: .3, headX: -.8 }, 'gasp'); grade.uniforms.flash.value = .3 * (1 - clamp(L.lt / .4)); cm([TOP.x + 10, TOP.y + .5, TOP.z + 14, TOP.x, TOP.y + 5, TOP.z - 2, 54], [TOP.x + 9, TOP.y + 1, TOP.z + 12, TOP.x, TOP.y + 5, TOP.z - 2, 52], L.k); }, [[.05, 'light_burst', 1], [.2, 'choir_ah', .5]]);
// 139 «Dahinter war alles blau.» contrapicado a través del agujero: cielo azul brillante
shot(168.34, 'F', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; HIM.beam.material.opacity = .3; cm([HC.x + .5, TOP.y + 5, HC.z + 2.6, HC.x, HOLEY + 40, HC.z, 50], [HC.x + .4, TOP.y + 5.6, HC.z + 2.2, HC.x, HOLEY + 40, HC.z, 44], L.k); badge('cyan', 'BLAU', W / 2, H * .62, clamp((L.lt - .2) / .25)); }, [[.1, 'birds_summer', .7]]);
// 140 «Ein kleines Mädchen mit einer Angel» por el borde del agujero asoma una niña con gorro y su caña de pescar
shot(169.32, 'S', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; HIM.beam.material.opacity = .28; maedchenOben(L, {}); cm([HC.x + 1, TOP.y + 4, HC.z + 4, HC.x, HOLEY + 2, HC.z - 3, 50], [HC.x + .8, TOP.y + 4.6, HC.z + 3.4, HC.x, HOLEY + 2.2, HC.z - 3.2, 44], L.k); }, [[.1, 'reel_click', .7]]);
// 141 «schaute zu mir runter.» primer plano de su cara mirando abajo, curiosa
shot(170.66, 'C', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; HIM.beam.material.opacity = .25; maedchenOben(L, { expr: 'confused' }); const h = hp(maedchen); cm([h.x + .6, h.y - 6, h.z + 1.6, h.x, h.y, h.z, 38], [h.x + .5, h.y - 5, h.z + 1.4, h.x, h.y, h.z, 36], L.k); }, [[.1, 'curious_hm', .5]]);
// 142 «Ich weiß, was sie gesehen hat.» su punto de vista: por el agujero, muy abajo, Mats en la torre
shot(171.71, 'R', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; matsTop(L, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, headX: -.8 }, 'sad'); maedchenOben(L, { expr: 'confused' }); cm([HC.x - .4, HOLEY + 6, HC.z - 3.2, TOP.x, TOP.y, TOP.z, 46], [HC.x - .3, HOLEY + 5, HC.z - 2.8, TOP.x, TOP.y, TOP.z, 40], L.k); }, [[.1, 'whoosh_down', .5]]);
// 143 «Etwas Blasses.» desde arriba Mats se ve pálido, gris-azul (lo que ve ella)
shot(173.06, 'F', null, L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; matsTop(L, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, headX: -.9 }, 'sad'); GRAY = .15; TINT = 'rgba(120,160,200,.22)'; const h = hp(mats); cm([h.x + .3, h.y + 7, h.z - 1.4, h.x, h.y, h.z, 40], [h.x + .3, h.y + 6, h.z - 1.2, h.x, h.y, h.z, 38], L.k); }, [[.1, 'moan', .5]]);
// 144 «Mit ausgestreckten Händen.» sus manos estiradas hacia arriba, igual que los de debajo del hielo
shot(173.87, 'S', null, L => { towerSet(); HIM.setHole(5); matsTop(L, { aLx: 3.0, aRx: 3.0, aLz: .45, aRz: .45, headX: -.9 }, 'sad'); GRAY = .15; TINT = 'rgba(120,160,200,.22)'; cm([HC.x + 1, HOLEY + 4, HC.z - 1, TOP.x, TOP.y + 3, TOP.z, 48], [HC.x + .8, HOLEY + 3, HC.z - .8, TOP.x, TOP.y + 3, TOP.z, 44], L.k); }, [[.1, 'moan', .6]]);
// 145 «Das stöhnt.» la boca de Mats abierta, el eco suena a gemido
shot(174.9, 'C', null, L => { towerSet(); HIM.setHole(5); matsTop(L, { aLx: 3.0, aRx: 3.0, aLz: .45, aRz: .45, headX: -.8 }, 'sad'); cara(mats, L.T, { eyes: 'worried', mouth: 'o' }); GRAY = .15; TINT = 'rgba(120,160,200,.22)'; const h = hp(mats); cm([h.x, h.y + 4.4, h.z + 1.8, h.x, h.y, h.z, 40], [h.x, h.y + 3.8, h.z + 1.6, h.x, h.y, h.z, 38], L.k); }, [[.05, 'moan_deep', 1]]);
// 146 «Sie schrie.» la niña grita; golpe
shot(175.45, 'Z', 'punch', L => { towerSet(); HIM.setHole(5); HIM.rim.visible = true; maedchenOben(L, { expr: 'scream', pose: { aLx: 2.2, aRx: 2.2, aLz: -.4, aRz: -.4, aLe: 2, aRe: 2 }, angel: false }); const h = hp(maedchen); cm([h.x + .4, h.y - 4.6, h.z + 1.2, h.x, h.y, h.z, 38], [h.x + .4, h.y - 4, h.z + 1.1, h.x, h.y, h.z, 36], L.k); }, [[0, 'scream_girl', 1]]);
// 147 «Und dann schippte sie Schnee auf das Loch.» cae nieve por el agujero; el agujero se cierra y la luz se va
shot(176.01, 'W', null, L => { towerSet(); const k = clamp(L.lt / 1.2); HIM.setHole(5 * (1 - k)); HIM.rim.visible = k < .9; HIM.beam.material.opacity = .3 * (1 - k); TL.intensity = 600 * (1 - k); TL.position.set(TOP.x, TOP.y + 7, TOP.z + 2);
  matsTop(L, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, headX: -.8 }, 'cry'); dust(V(HC.x, HOLEY - 1, HC.z), L.t0, L.T, 16, 1); cm([TOP.x + 6, TOP.y + 1.4, TOP.z + 10, HC.x, TOP.y + 6, HC.z, 52], [TOP.x + 5.4, TOP.y + 1.8, TOP.z + 9, HC.x, TOP.y + 6, HC.z, 50], L.k); }, [[.05, 'snow_shovel', 1], [.6, 'snow_pour', .9]]);
// 148 «Sie wird sich daran gewöhnen.» la cámara se aleja: Mats solo en la torre, bajo la tapa gris; fundido
shot(177.5, 'B', 'slow', L => { towerSet(); snowUpTo(9, L); matsTop(L, { aLx: .2, aRx: .2, headX: -.6 }, 'sad'); DARK = .6 * easeIn(L.k); cm([TOP.x + 14, TOP.y + 2, TOP.z + 16, TOP.x, TOP.y + 3, TOP.z, 50], [TOP.x + 40, TOP.y - 10, TOP.z + 50, TOP.x, TOP.y + 2, TOP.z, 54], L.k, easeOut); }, [[.05, 'wind_high', .8]]);
