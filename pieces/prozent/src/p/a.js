shot(0, 'Z', null, L => { arSet(); dra(ARX, 1.2, -8, 0, L, { s: .55, jaw: .3, pitch: 0 }); cm([ARX + 22, 8, 24, ARX, 9, -6, 50], [ARX + 22, 8, 24, ARX, 9, -6, 50], L.k); });
shot(1, 'W', null, L => { arSet(); dra(ARX, 1.2, -8, .5, L, { s: .55, jaw: .9, pitch: -.2 }); breath(L, 0, { reach: 26 }); cm([ARX - 10, 6, 28, ARX + 6, 8, 4, 50], [ARX - 10, 6, 28, ARX + 6, 8, 4, 50], L.k); });
shot(2, 'W', null, L => { arSet(); dra(ARX, 1.2, -8, 0, L, { s: .55, jaw: .5, pitch: .4 }); const m = DRA.userData.headW(); cm([m.x + 4, m.y + 1, m.z + 11, m.x, m.y - .5, m.z, 42], [m.x + 4, m.y + 1, m.z + 11, m.x, m.y - .5, m.z, 42], L.k); });
shot(3, 'W', null, L => { stSet(); cm([STX + 20, 10, 40, STX - 40, 40, -110, 50], [STX + 20, 10, 40, STX - 40, 40, -110, 50], L.k); });
