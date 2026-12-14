// ---------- c: el secreto de cada noche, la confesión, la Seifenkiste y el tejado (59,7 – 101,3 s) ----------
const KPB = V(ZPX - 4.4, 4.0, -4);   // nudo entre la cama y el colchón
const lieCam = (c, d = 9, side = 1.6, k = 0, d2 = null) => POST.push(() => { const h = hp(c); const dd = lerp(d, d2 ?? d * .86, easeInOut(k)); cam([h.x + side, Math.min(14.5, h.y + dd), h.z + dd * .4], [h.x, h.y, h.z - .4], 40); });
function noche(L, kk = 1, o = {}) { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L, o.pp || {}); lie(ronja, ZPX - 1.2, 1.9, -1.2, 0, L, o.rp || {}); paar(paul, ronja, L.T, { k: kk, kp: o.kp || KPB, up: 7.5, ks: o.ks ?? .8 }); }
// 43 «Deshalb griff ich jede Nacht, sobald sie schlief,» noche: Ronja duerme; Paul abre los ojos y la mira
shot(wt('Deshalb', 1, 59.6) - .02, 'B', null, L => { noche(L); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'sus', eyes: 'side_r' });
  cm([ZPX - 4.4, 10, 8, ZPX - 4.4, 3, -4, 48], [ZPX - 5, 9, 7, ZPX - 5, 3, -4.5, 48], L.k); }, [[.1, 'crickets', .4]]);
// 44 «im Dunkeln nach dem Knoten» la mano de Paul avanza a oscuras hacia el nudo
shot(wt('im', 1, 61.2) - .02, 'S', null, L => { noche(L, 1, { pp: { aLx: .2, aLz: -1.2 - L.k * .4 } }); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'determined' });
  cm([ZPX - 2, 7.5, 4, ZPX - 4.4, 4, -4, 40], [ZPX - 2.4, 7, 3, ZPX - 4.4, 4, -4, 38], L.k); }, [[.2, 'sheets', .5]]);
// 45 «und löste eine Schlinge.» primer plano: los dedos sacan un lazo del nudo
shot(wt('und', 1, 62.6) - .02, 'Z', null, L => { noche(L, 1 - L.k * .08, { pp: { aLx: .2, aLz: -1.6 }, ks: 1 }); sleepF(ronja, L.T);
  POST.push(() => { const s = SEG[2]; s.visible = true; s.set(KPB.clone().add(V(.4, .2, .3)), KPB.clone().add(V(.9 + L.k * .6, .9 + L.k * .4, .5)), .1, 0, .05); });
  cm([ZPX - 3.4, 5.4, -1.4, ZPX - 4.4, 4, -4, 32], [ZPX - 3.6, 5.2, -1.9, ZPX - 4.4, 4, -4, 30], L.k); }, [[.2, 'rope_slip', .6]]);
// 46 «Nur eine oder zwei pro Nacht.» la casa por fuera bajo la luna; «1» … «2»
shot(wt('Nur', 1, 63.8) - .02, 'I', null, L => { haus(L, { night: 1 });
  badge('num', L.lt < .7 ? '1' : '2', W * .5, H * .2, 1, 1, 1.4); badge('tag', 'pro Nacht', W * .5, H * .29, (L.lt - .1) / .2);
  orb(L.k, V(PHX - 6, 10, -8), null, [52, .2, .16, 46], [46, .1, .14, 46]); sh(V(PHX, 0, -6), 40); }, [[.1, 'owl', .4], [.7, 'pop', .4]]);
// 47 «Damit sie nichts merkt.» Ronja duerme tranquila (primer plano)
shot(wt('Damit', 1, 65.3) - .02, 'F', null, L => { noche(L); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'sus' });
  lieCam(ronja, 8.6, 1.4, L.k); }, [[.1, 'snore', .4]]);
// 48 «Ich wollte allen Erwachsenen beweisen,» Paul decidido, de día en su cuarto (los dos atados haciendo los deberes)
shot(wt('Ich', 1, 66.3) - .02, 'W', null, L => { zimmer(L); sit(paul, ZPX + 6.4, 2.6, -5.4, PI, L, { aLx: 1.2, aRx: 1.0, aLe: 1.0 }); sit(ronja, ZPX + 10.4, 2.6, -5.4, PI, L, { aLx: 1.2, aRx: 1.2 }); cara(paul, L.T, { expr: 'determined' }); cara(ronja, L.T, { expr: 'bored' });
  paar(paul, ronja, L.T, { k: .85, kp: V(ZPX + 8.4, 3.8, -6.4) });
  cm([ZPX + 8.4, 7.4, -11.6, ZPX + 8.4, 5.6, -5, 52], [ZPX + 8, 7.2, -11.4, ZPX + 8, 5.8, -4, 52], L.k); }, [[.1, 'pencil', .5]]);
// 49 «dass sie falsch lagen.» los adultos en la cocina negando; «FALSCH!»
shot(wt('dass', 1, 67.4) - .02, 'C', null, L => { kueche(L); [[mama, -3], [papa, 0], [opa, 3]].forEach(([c, x], i) => { put(c, KUX + x, 0, 0, 0); actuar(c, 0, [[0, { ...GEST.cross, headY: Math.sin(L.T * 7 + i) * .3 }]], { T: L.T }); cara(c, L.T, { expr: 'smug' }); });
  badge('red', 'FALSCH!', W * .5, H * .2, (L.lt - .2) / .2, 1, 1.1);
  cm([KUX, 7.5, 11, KUX, 6.5, 0, 50], [KUX, 7.3, 10.4, KUX, 6.5, 0, 50], L.k); }, [[.2, 'buzzer', .5]]);
// 50 «Aber manchmal, wenn ich mich umdrehte,» Paul se da la vuelta en la cama
shot(wt('Aber', 1, 68.6) - .02, 'B', null, L => { const k = easeInOut(clamp(L.lt / 1.0)); noche(L); POST.unshift(() => {}); paul.root.rotation.z = -k * .9; sleepF(ronja, L.T); cara(paul, L.T, { expr: 'tired' });
  cm([ZPX - 6, 10, 7, ZPX - 6, 3.6, -4, 46], [ZPX - 6, 9.6, 6.4, ZPX - 6, 3.6, -4, 46], L.k); }, [[.2, 'sheets', .6]]);
// 51 «schlief Ronja gar nicht.» Ronja tiene los ojos abiertos (zoom lento)
shot(wt('schlief', 1, 69.9) - .02, 'Z', 'slow', L => { noche(L); paul.root.rotation.z = -.9; cara(ronja, L.T, { eyes: 'side_l', mouth: 'flat', noBlink: true }); cara(paul, L.T, { expr: 'shock' });
  lieCam(ronja, 10.4, 1.2, L.k, 7.4); }, []);
// 52 «Sie lag einfach da. Und sah mich an.» desde el lado de Paul: Ronja lo mira a la luz de la luna
shot(wt('Sie', 1, 71.3) - .02, 'F', null, L => { noche(L, 1, { rp: { aRx: .2 } }); paul.root.rotation.z = -.9; ronja.root.rotation.z = .5; cara(ronja, L.T, { eyes: 'normal', mouth: 'flat' }); cara(paul, L.T, { expr: 'shock' });
  lieCam(ronja, 8.4, -2.6, L.k); }, [[.2, 'heartbeat', .5]]);
// 53 «In einer dieser Nächte flüsterte sie:» plano cenital de los dos tumbados
shot(wt('In', 1, 73.2) - .02, 'B', null, L => { noche(L); paul.root.rotation.z = -.6; ronja.root.rotation.z = .5; cara(ronja, L.T, { expr: 'sad' }); cara(paul, L.T, { expr: 'neutral' });
  cm([ZPX - 4.6, 14.6, 2, ZPX - 4.6, 2, -5.4, 56], [ZPX - 4.6, 14.4, 1.2, ZPX - 4.6, 2, -5.4, 54], L.k); }, [[.1, 'crickets', .4]]);
// 54 «Noch nie ist jemand so lange bei mir geblieben,» Ronja susurra, triste
shot(wt('Noch', 1, 74.8) - .02, 'F', null, L => { noche(L); ronja.root.rotation.z = .5; paul.root.rotation.z = -.6; talk(ronja, L.T, L.t0, L.t1, 'sad');
  lieCam(ronja, 7.6, -2.2, L.k); }, []);
// 55 «ohne dass er musste.» Paul la escucha, sorprendido
shot(wt('ohne', 1, 76) - .02, 'S', null, L => { noche(L); ronja.root.rotation.z = .5; paul.root.rotation.z = -.6; talk(ronja, L.T, L.t0, L.t1, 'sad'); cara(paul, L.T, { expr: 'worried' });
  lieCam(paul, 7.6, 2.2, L.k); }, []);
// 56 «Ich wusste nicht, was ich sagen sollte.» Paul se sonroja, mira al techo
shot(wt('Ich', 1, 77.4) - .02, 'W', null, L => { noche(L); ronja.root.rotation.z = .5; paul.root.rotation.z = -.3; cara(paul, L.T, { expr: 'confused', eyes: 'up' }); cara(ronja, L.T, { expr: 'sad' });
  lieCam(paul, 8.4, 1, L.k); }, [[.2, 'gulp', .5]]);
// 57 «Also sagte ich: Bei mir auch nicht.» los dos se miran y sonríen
shot(wt('Also', 1, 78.7) - .02, 'I', null, L => { noche(L); ronja.root.rotation.z = .5; paul.root.rotation.z = -.6; if (L.T > 79.7) talk(paul, L.T, 79.7, 80.6, 'warm'); else cara(paul, L.T, { expr: 'warm' }); cara(ronja, L.T, { expr: L.T > 80.3 ? 'smile' : 'sad', eyes: L.T > 80.3 ? 'happy' : undefined });
  cm([ZPX - 4.6, 9.4, 3.6, ZPX - 4.6, 3, -4.6, 44], [ZPX - 4.6, 8.8, 2.8, ZPX - 4.6, 3, -4.6, 42], L.k); }, [[.9, 'sparkle', .4]]);
// 58 «Wir bauten zusammen eine Seifenkiste» de día delante del garaje: martillazos, la Seifenkiste a medio hacer
shot(wt('Wir', 1, 80.5) - .02, 'W', null, L => { haus(L); show(KISTE, PHX + 20, 0, 12, PI / 2); put(paul, PHX + 17, 0, 14.2, .9); put(ronja, PHX + 23, 0, 14.2, -.9);
  actuar(paul, 0, [[0, { aRx: 1.2 + Math.max(0, Math.sin(L.T * 9)) * 1.2, aRe: .6, lean: .25, crouch: .2 }]], { T: L.T }); grin(paul, L.T); actuar(ronja, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: .6, aRe: .6, lean: .3, crouch: .2 }]], { T: L.T }); laughF(ronja, L.T);
  paar(paul, ronja, L.T, { k: .7, kh: 3.2 }); POST.push(() => { const h = handP(paul, 'R'); show(HAMMER, h.x, h.y, h.z, 0, 1.2); HAMMER.rotation.x = -1.2; });
  orb(L.k, V(PHX + 20, 5, 13), null, [24, .3, .14, 46], [21, .2, .12, 46]); sh(V(PHX + 20, 0, 12), 30); }, [[.1, 'hammer', .6], [.4, 'hammer', .5], [.8, 'saw', .4], [1.2, 'hammer', .5]]);
// 59 «und blieben viel zu lange wach.» la misma Seifenkiste terminada, de noche, bajo la lámpara del garaje; bostezos
shot(wt('und', 1, 81.8) - .02, 'B', null, L => { haus(L, { night: 1 }); show(KISTE, PHX + 20, 0, 12, PI / 2); show(LAMPE, PHX + 26, 0, 10); sit(paul, PHX + 18.4, 2.4, 12.4, 0, L, { aLx: .4 }); sit(ronja, PHX + 21.4, 2.4, 12.4, 0, L, { aRx: .4 });
  cara(paul, L.T, { expr: 'yawn' }); cara(ronja, L.T, { expr: 'sleepy' }); paar(paul, ronja, L.T, { k: .7 }); FILL.intensity = 60; FILL.color.setRGB(1, .85, .6);
  orb(L.k, V(PHX + 20, 5, 12), null, [22, .1, .12, 46], [19, 0, .1, 46]); sh(V(PHX + 20, 0, 12), 30); }, [[.2, 'yawn', .6], [.6, 'crickets', .4]]);
// 60 «In der Nacht der Sternschnuppen» cielo nocturno sobre el pueblo con estrellas fugaces
shot(wt('In', 1, 83.4) - .02, 'Z', null, L => { haus(L, { night: 1 }); TINT = null; sterne(L.T, 5, 2, .05, .35);
  cm([PHX - 20, 6, 60, PHX + 10, 40, -40, 56], [PHX - 18, 8, 56, PHX + 10, 46, -40, 56], L.k); }, [[.2, 'sparkle', .5], [.9, 'whoosh_soft', .3]]);
// 61 «kletterten wir auf unser Garagendach.» suben por la escalera al tejado del garaje
shot(wt('kletterten', 1, 84.5) - .02, 'S', null, L => { haus(L, { night: 1 }); show(LEITER, PHX + 14.6, 0, 2.6, 0); const k = clamp(L.lt / 1.4);
  put(paul, PHX + 14.6, 4 + k * 5.4, 3.6, PI); actuar(paul, 0, [[0, { aLx: 2.6 + Math.sin(L.T * 8) * .3, aRx: 2.6 - Math.sin(L.T * 8) * .3, lLx: .8 + Math.sin(L.T * 8) * .4, lRx: .8 - Math.sin(L.T * 8) * .4, lLk: .8, lRk: .8 }]], { T: L.T, weight: false }); paul.blob.visible = false;
  put(ronja, PHX + 14.6, Math.max(0, -1.4 + k * 5.4), 3.6, PI); actuar(ronja, 0, [[0, { aLx: 2.6 - Math.sin(L.T * 8) * .3, aRx: 2.6 + Math.sin(L.T * 8) * .3, lLx: .8, lRx: .8, lLk: .8, lRk: .8 }]], { T: L.T, weight: false }); ronja.blob.visible = false;
  cara(paul, L.T, { expr: 'happy' }); cara(ronja, L.T, { expr: 'happy' }); sterne(L.T, 2, 4, .04, .15);
  cm([PHX + 24, 6, 18, PHX + 14.6, 7, 3, 50], [PHX + 22, 9, 17, PHX + 14.6, 9, 3, 50], L.k); }, [[.1, 'ladder', .6], [.7, 'ladder', .5]]);
// 62 «Sie legte ihren Kopf auf meine Schulter.» sentados en el borde del tejado; ella apoya la cabeza en su hombro
shot(wt('Sie', 1, 86) - .02, 'B', null, L => { haus(L, { night: 1 }); const k = easeInOut(clamp(L.lt / .9)); sit(paul, PHX + 18.4, 9.6, 1.4, 0, L, { aLx: .3 }); sit(ronja, PHX + 20.6, 9.6, 1.4, 0, L, { aRx: .3, lean: .1 * k, headZ: .55 * k }); ronja.root.position.x -= .5 * k; ronja.root.rotation.z = .2 * k;
  cara(paul, L.T, { expr: 'shock', eyes: 'side_r' }); cara(ronja, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true }); paar(paul, ronja, L.T, { k: .6, up: 6.6 }); sterne(L.T, 2, 6, .04, .16);
  cm([PHX + 19.5, 13, 16, PHX + 19.5, 11.4, 1.4, 42], [PHX + 19.5, 12.6, 13.6, PHX + 19.5, 11.6, 1.4, 40], L.k); }, [[.3, 'cloth', .4]]);
// 63 «Und über uns lehnten sich unsere Ballons aneinander.» la cámara sube a los dos globos que se tocan; estrellas detrás (zoom lento)
shot(wt('Und', 1, 87.5) - .02, 'I', 'slow', L => { haus(L, { night: 1 }); sit(paul, PHX + 18.4, 9.6, 1.4, 0, L, { aLx: .3 }); sit(ronja, PHX + 20.1, 9.6, 1.4, 0, L, { aRx: .3, lean: .1, headZ: .55 }); ronja.root.rotation.z = .2; cara(paul, L.T, { expr: 'warm' }); sleepF(ronja, L.T);
  paar(paul, ronja, L.T, { k: .6, up: 6.6, gap: 2.9, sway: .2 }); sterne(L.T, 3, 7, .04, .3);
  cm([PHX + 19.3, 14, 13, PHX + 19.3, 13, 1.4, 44], [PHX + 19.3, 18, 12, PHX + 19.3, 20, 1.6, 44], L.k); }, [[.2, 'squeak', .3], [.6, 'music_box', .5]]);
// 64 «Dreiundzwanzig Sternschnuppen lang blieb sie so.» el cielo con estrellas fugaces; contador hasta «23»
shot(wt('Dreiundzwanzig', 1, 90) - .02, 'F', null, L => { haus(L, { night: 1 }); sit(paul, PHX + 18.4, 9.6, 1.4, 0, L, { aLx: .3 }); sit(ronja, PHX + 20.1, 9.6, 1.4, 0, L, { aRx: .3, lean: .1, headZ: .55 }); ronja.root.rotation.z = .2; cara(paul, L.T, { expr: 'happy', eyes: 'up' }); sleepF(ronja, L.T); paar(paul, ronja, L.T, { k: .6, up: 6.6 });
  sterne(L.T, 7, 9, .03, .3); badge('num', String(Math.min(23, 1 + Math.floor(L.k * 24))), W * .5, H * .44, 1, 1, 1.3);
  cm([PHX + 19.3, 4, 22, PHX + 19.3, 26, -20, 56], [PHX + 19.3, 4.4, 21, PHX + 19.3, 28, -20, 56], L.k); }, [[.1, 'sparkle', .4], [.8, 'sparkle', .4], [1.5, 'sparkle', .4]]);
// 65 «Und ich wollte nicht, dass sie sich bewegt.» primer plano de Paul sonriendo, ella en su hombro
shot(wt('Und', 1, 92.3) - .02, 'B', null, L => { haus(L, { night: 1 }); sit(paul, PHX + 18.4, 9.6, 1.4, 0, L, { aLx: .3 }); sit(ronja, PHX + 20.1, 9.6, 1.4, 0, L, { aRx: .3, lean: .1, headZ: .55 }); ronja.root.rotation.z = .2; cara(paul, L.T, { eyes: 'happy', mouth: 'smile', noBlink: true }); sleepF(ronja, L.T); paar(paul, ronja, L.T, { k: .6, up: 6.6 });
  sterne(L.T, 2, 11, .03, .12); cm([PHX + 19.2, 12.8, 13, PHX + 19.2, 11.8, 1.4, 40], [PHX + 19.2, 12.6, 11.6, PHX + 19.2, 11.9, 1.4, 38], L.k); }, [[.1, 'heartbeat', .4]]);
// 66 «In dieser Nacht griff ich nach dem Knoten.» otra vez en la cama; la mano hacia el nudo (ya más pequeño)
shot(wt('In', 1, 94) - .02, 'B', null, L => { noche(L, .3, { pp: { aLx: .2, aLz: -1.4 } }); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'determined' });
  cm([ZPX - 2.4, 7.4, 3.4, ZPX - 4.4, 4, -4, 40], [ZPX - 2.6, 7, 2.6, ZPX - 4.4, 4, -4, 38], L.k); }, [[.2, 'sheets', .5]]);
// 67 «Er war fast weg.» primer plano: queda un nudito
shot(wt('Er', 1, 95.5) - .02, 'Z', null, L => { noche(L, .12, { pp: { aLx: .2, aLz: -1.6 }, ks: .9 }); sleepF(ronja, L.T);
  cm([ZPX - 3.4, 5.4, -1.6, ZPX - 4.4, 4, -4, 30], [ZPX - 3.6, 5.2, -2.1, ZPX - 4.4, 4, -4, 28], L.k); }, [[.1, 'ding_soft', .5]]);
// 68 «Noch ein paar Nächte, und wir wären frei.» Paul mira a Ronja dormida, dudando
shot(wt('Noch', 1, 96.5) - .02, 'S', null, L => { noche(L, .12); paul.root.rotation.z = -.6; sleepF(ronja, L.T); cara(paul, L.T, { expr: 'worried' });
  lieCam(paul, 8, 2.4, L.k); }, []);
// 69 «Also hörte ich auf.» retira la mano (zoom lento)
shot(wt('Also', 1, 98.1) - .02, 'F', 'slow', L => { noche(L, .12, { pp: { aLx: .2, aLz: -1.4 + L.k * 1.4 } }); sleepF(ronja, L.T); cara(paul, L.T, { expr: 'warm' });
  cm([ZPX - 3, 8, 3, ZPX - 5.6, 3.8, -4.4, 42], [ZPX - 3.4, 7.2, 1.4, ZPX - 5.6, 3.8, -4.4, 40], L.k); }, []);
// 70 «Ich zog die Schlingen wieder fest.» el nudo vuelve a crecer
shot(wt('Ich', 1, 99.1) - .02, 'Z', null, L => { noche(L, .12 + L.k * .7, { pp: { aLx: .2, aLz: -1.6 }, ks: .9 }); sleepF(ronja, L.T);
  cm([ZPX - 3.4, 5.4, -1.6, ZPX - 4.4, 4, -4, 30], [ZPX - 3.6, 5.2, -2.1, ZPX - 4.4, 4, -4, 28], L.k); }, [[.1, 'rope_tight', .5]]);
// 71 «Und ließ sie so.» Paul se tumba sonriendo; los dos duermen
shot(wt('Und', 1, 100.2) - .02, 'B', null, L => { noche(L, .85); sleepF(ronja, L.T); cara(paul, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true });
  cm([ZPX + 6, 12, 10, ZPX - 4.5, 3.6, -4.5, 50], [ZPX + 6.6, 12.6, 10.6, ZPX - 4.5, 3.6, -4.5, 52], L.k); }, [[.2, 'music_box', .4]]);
