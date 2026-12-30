// hojas de prueba
const Lp = (z, f) => shot(z, '', '', f);
Lp(0, L => { strasse(); cam([0, 5, 62], [0, 100, -160], 74); sh([0, 60, -40], 170, 400); });
Lp(2, L => { strasse(); cam([0, 180, 0], [0, 245, -380], 48); sh(HI.g.position, 150, 500); });
Lp(4, L => { dach(); JA.slice(0, 3).forEach((c, i) => { steht(c, (i - 1) * 5.4, -12, PI, L); SW.faecher(c, [11, 13, 9][i], { T: L.T, col: RO.JCOL[i] }); }); cam([0, 5, 12], [0, 24, -60], 62); sh([0, 0, -8], 30, 200); });
Lp(6, L => { strasse(); HI.A.visible = true; HI.A.position.set(0, -20, 60); HI.A.rotation.set(-1.0, 0, 0); cam([-90, 110, 60], [0, 200, -300], 60); sh([0, 160, -330], 170, 400); NEB.k.value = 1; NEB.z.value = -389; });
Lp(8, L => { tempel(); TE.HO.userData.setz({ auge: 1, T: L.T }); augen(TE.KO, 1); cam([0, 26, 100], [0, 60, -100], 66); sh([0, 60, -60], 170, 400); });
Lp(10, L => { tempel(); TE.HO.userData.setz({ auge: 1, knie: 1, farbe: GOLD }); setP(TE.KO, KNIE); augen(TE.KO, 1, GOLD); TE.KO.root.position.z = -80; TE.BE.visible = true; TE.SP.visible = true; cam([60, 150, 230], [0, 80, -40], 62); sh([0, 60, -20], 230, 400); });
