const Lp = (z, f) => shot(z, '', '', f);
Lp(0, L => { tempel(); TE.HO.userData.setz({ auge: 1, T: L.T }); augen(TE.KO, 1); cam([0, 26, 60], [0, 58, -110], 66); sh([0, 60, -60], 170, 400); });
Lp(2, L => { tempel(); TE.HO.userData.setz({ auge: 1, T: L.T }); augen(TE.KO, 1); cam([0, 70, -30], [0, 82, -120], 54); sh([0, 60, -100], 90, 300); });
Lp(4, L => { tempel(); TE.HO.userData.setz({ auge: 1, T: L.T }); cam([20, 40, 40], [-110, 46, -60], 60); sh([-60, 60, -40], 170, 400); });
Lp(6, L => { tempel(); TE.FA.visible = true; TE.FA.position.set(0, 26, 0); steht(ich, 0, 10, 0, L); TE.HO.userData.setz({ auge: 1 }); augen(TE.KO, 1); cam([0, 4, 34], [0, 18, 0], 66); sh([0, 10, 5], 50, 300); });
Lp(8, L => { strasse(); HI.A.visible = true; HI.A.position.set(0, 30, 90); HI.A.rotation.set(1.0, 0, 0); cam([-90, 110, 60], [0, 200, -300], 60); sh([0, 160, -330], 170, 400); });
Lp(10, L => { strasse(); cam([0, 180, 0], [0, 262, -380], 50); sh(HI.g.position, 150, 500); });
