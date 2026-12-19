// prueba del mundo
function stSet(o = {}) { use('ST'); if (o.night) night(); else if (o.day) day(); else dusk(); sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
shot(0, 'Z', null, L => { stSet(); crowdAt(L, 0, 26, 14, 6, 22, 1, { mode: 'walk' }); cm([0, 22, 110, 0, 14, 0, 50], [0, 20, 96, 0, 14, 0, 48], L.k); });
shot(1, 'W', null, L => { stSet({ night: true }); put(theo, -3, 0, 13, PI); actuar(theo, 0, [[0, { aRx: 1.6 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); onBody(theo, 14, PI, .2, 44, L.k); });
shot(2, 'F', null, L => { stSet({ night: true }); cm([-4, 6, 22, -2, 4, 8, 40], [-4, 5, 20, -2, 4, 8, 38], L.k); });
shot(3, 'S', null, L => { use('RB'); day(); sh(V(RBX, 20, -10), 80); put(jonte, RBX, RB.hgt(-58) + 4, -54, 0); cm([RBX + 30, 30, 90, RBX, 18, -20, 50], [RBX + 26, 30, 84, RBX, 18, -20, 48], L.k); });
shot(4, 'R', null, L => { stSet({ night: true }); TL.intensity = 30; TL.position.set(-34, 3, 22); cm([-14, 5, 24, -36, 3, 22, 44], [-15, 5, 23, -36, 3, 22, 42], L.k); });
shot(5, 'C', null, L => { use('KU'); inside(); sh(V(KUX, 0, 0), 26); put(mama, KUX, 0, 0, 0); put(oma, KUX - 4, 0, 1, .3); cm([KUX + 2, 7, 22, KUX, 5, 0, 44], [KUX + 2, 7, 20, KUX, 5, 0, 42], L.k); });
shot(6, 'I', null, L => { stSet({ day: true }); const L_ = [theo, jonte, lotta, santa, mayor, onkel, froehlich, baecker, fabrikant, biblio]; L_.forEach((c, i) => { put(c, -18 + i * 4, 0, 30, 0); cara(c, L.T, { expr: 'happy' }); }); cam([0, 6, 58, 0, 4, 30], [0, 4, 30], 44); });
shot(7, 'B', null, L => { use('FW'); dusk(); sh(V(FWX, 0, -10), 50); cm([FWX + 6, 8, 46, FWX, 10, -20, 48], [FWX + 4, 8, 40, FWX, 10, -20, 46], L.k); });
shot(8, 'W', null, L => { stSet({ day: true }); put(santa, BALKP.x, BALKP.y, BALKP.z, 0); cm([-14, 30, -30, -19, 28, -66, 44], [-14, 30, -34, -19, 28, -66, 42], L.k); });
shot(9, 'W', null, L => { use('ST'); summer(); season('s'); sh(V(0, 0, 0), 50); cm([0, 22, 110, 0, 14, 0, 50], [0, 20, 96, 0, 14, 0, 48], L.k); });
