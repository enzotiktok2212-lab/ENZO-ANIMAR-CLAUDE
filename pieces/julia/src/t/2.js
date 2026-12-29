tt(20, L => { cid('dia'); [zeca, vo, tonho].forEach((c, i) => { steht(c, -4 + i * 4, 14, 0, L, 'ruhe'); MI(c, L, 'froh'); c.pino(i ? 1 : 0); }); rahm([zeca, vo, tonho], { yaw: .12, pitch: .04, fov: 30, z: 1.0 }, L); sh([0, 2, 14], 9, 200); });
tt(21, L => { cid('dia'); steht(joao, 0, 14, 0, L, 'ruhe'); MI(joao, L, 'schock'); joao.tisne(1); rahm([[joao, 'bust']], { yaw: 0, pitch: .04, fov: 30 }, L); sh([0, 2, 14], 9, 200); });
tt(22, L => { cid('dia'); steht(julia, 0, 14, 2.6, L, 'schock'); MI(julia, L, 'schock'); rahm([julia], { yaw: 0, pitch: .04, fov: 30 }, L); sh([0, 2, 14], 9, 200); });
tt(23, L => { cid('dia'); cam([0, 9, 50], [-6, 60, -60], 60); sh([0, 6, 10], 50, 240); });
tt(24, L => { cid('noite'); [NB[0], NB[1], NB[2], NB[3]].forEach((c, i) => { steht(c, -6 + i * 4, 14, 0, L, 'ruhe'); MI(c, L, 'froh'); c.pino(1); }); rahm([NB[0], NB[1], NB[2], NB[3]], { yaw: -.1, pitch: .02, fov: 34 }, L); sh([0, 2, 14], 14, 200); });
tt(25, L => { cid('dia'); [4, 5, 6, 7, 8, 9, 10, 11].forEach((k, i) => { const c = NB[k]; steht(c, -6 + (i % 4) * 4, 14 - (i >> 2) * 4, 0, L, 'ruhe'); MI(c, L, 'froh'); }); rahm([NB[4], NB[5], NB[6], NB[7]], { yaw: -.1, pitch: .12, fov: 34 }, L); sh([0, 2, 14], 14, 200); });
tt(26, L => { mata('dia');  cam([0, 5, 16], [0, 7, 0], 40); sh([0, 4, 4], 30, 200); });
tt(27, L => { cid('dia'); ONDA.visible = true; ONDA.position.set(0, 0, -6); ONDA.userData.setz(L.T, { w: 60, h: 1.4 }); cam([0, 6, 50], [0, 9, 0], 50); sh([0, 6, 10], 50, 240); }); var PROVA;
