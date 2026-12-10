shot(0, 'Z', null, L => { markt(L); const cs = [tim, lena, brandt, tw1, tw2, enzo]; cs.forEach((c, i) => { put(c, -7.5 + i * 3, 0, 30, 0); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); }); cam([0, 5, 46], [0, 4, 30], 40); sh(V(0, 0, 30), 30); });
shot(1, 'Z', null, L => { markt(L); const cs = [murat, oma, mats, kruger, mama, post]; cs.forEach((c, i) => { put(c, -7.5 + i * 3, 0, 30, 0); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); }); cam([0, 5, 46], [0, 4, 30], 40); sh(V(0, 0, 30), 30); });
shot(2, 'Z', null, L => { friseurS(L); cam([FRX, 9, 12], [FRX, 5, -6], 60); sh(V(FRX, 0, 0), 30); });
shot(3, 'Z', null, L => { markt(L, { night: true, stage: true }); cam([0, 16, 80], [0, 12, -30], 55); sh(V(0, 0, 0), 60); });
