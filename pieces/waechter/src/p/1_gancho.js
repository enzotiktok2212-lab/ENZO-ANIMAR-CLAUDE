const pt = (c, art, L, y = .2) => { stadt('grau', { leben: 0 }); steht(c, -3, 13, 0, L, 'ruhe'); if (!c.augen) MI(c, L, 'froh'); else guck(c, L.T); rahm([[c, art]], { yaw: y, pitch: .06, fov: 32, z: 1.08 }, L); sh([-3, 0, 13], 10, 100); };
[ich, lotte, mama, papa, holm, leon, feuer, eis, er].forEach((c, i) => shot(i, '', '', L => pt(c, 'halb', L)));
WA.slice(0, 6).forEach((c, i) => shot(9 + i, '', '', L => pt(c, 'halb', L)));
shot(15, '', '', L => { stadt('blau'); N.LF.visible = true; steht(feuer, 6, 9.6, .3, L, 'ruhe'); anLampe(L); cam([-12, 5, 21.5], [2, 4, 12], 52); sh([0, 0, 14], 24, 200); });
shot(16, '', '', L => { zimmer('THEO', { tag: 'sturm' }); steht(ich, 1.5, 0, .2, L, 'ruhe'); cam([-3, 5.2, 9], [1.5, 4.2, -5], 52); sh([0, 0, 0], 16, 100); });
shot(17, '', '', L => { zimmer('STUBE', { feuer: 1 }); steht(papa, -3, 0, .3, L, 'ruhe'); cam([-1, 5.5, 9], [-2, 4.2, -5], 56); sh([0, 0, 0], 16, 100); });
