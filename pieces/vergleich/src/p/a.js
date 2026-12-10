// prueba del mundo
shot(0, 'C', null, L => { town(L); crowdAt(L, -18, 10, 8, 4, 14, 2, { mode: 'talk', list: EX }); crowdAt(L, 18, 10, 8, 4, 14, 3, { mode: 'talk', list: TR });
  cam([0, 30, 95], [0, 8, 10], 50); sh(V(0, 0, 10), 60); });
shot(2, 'W', null, L => { town(L); put(max, 4, 0, 30, -.3); actuar(max, 0, [[0, 'wave']], { T: L.T }); cara(max, L.T, { expr: 'happy', mouth: 'open_smile' }); put(jonas, -5, 0, 30, .3); cara(jonas, L.T, { expr: 'happy' });
  cam([0, 6, 48], [0, 4.5, 28], 42); sh(V(0, 0, 30), 30); });
shot(4, 'Z', null, L => { autobahnS(L); show(P_(bmw(scene)), 0, 0, 0); cam([12, 7, 26], [0, 2, 0], 45); sh(V(0, 0, 0), 30); });
shot(6, 'F', null, L => { cafeS(L); cam([0, 9, 22], [0, 5, -4], 50); });
shot(8, 'R', null, L => { stadionS(L); cam([0, 14, 20], [0, 28, -100], 55); });
shot(10, 'I', null, L => { kontrollS(L); KR.MON.forEach(m => { const c = m.cv.getContext('2d'); c.fillStyle = '#123'; c.fillRect(0, 0, 240, 150); c.fillStyle = '#fff'; c.font = '20px sans-serif'; c.fillText('CAM ' + m.i, 10, 24); m.tx.needsUpdate = true; }); cam([KRX, 9, 16], [KRX, 9, -17], 55); });
shot(12, 'C', null, L => { zimmerS(L); cam([MZX + 6, 9, 12], [MZX - 2, 6, -8], 50); });
