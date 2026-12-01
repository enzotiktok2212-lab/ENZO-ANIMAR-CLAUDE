// prueba del mundo
shot(0, 'W', 'hook', L => { sfS(L); const h = MY; const q = doorPt(h); atDoor(mama, h, L, 0, [[0, { aRx: 1.4, aLx: .3 }]], 'happy', { mouth: 'smile' }, false, 0); doorOpen(h, 1);
  atDoor(ich, h, L, 3, 'slump', 'sad', {}, false, 0);
  cm([q.x + 30, 14, q.z + 22, q.x, 4, q.z, 46], [q.x + 24, 10, q.z + 14, q.x, 4, q.z, 44], L.k); });
shot(2, 'Z', null, L => { sfS(L); cm([0, 70, 60, 0, 0, -80, 50], [0, 60, 40, 0, 0, -80, 50], L.k); });
shot(4, 'F', null, L => { sfS(L); const c = SP.c; pose(leon, c.x + 8, 3.2, c.z + 4, PI / 2, L, sitPose(), 'neutral'); cm([c.x + 30, 12, c.z + 24, c.x, 3, c.z, 46], [c.x + 26, 10, c.z + 20, c.x, 3, c.z, 46], L.k); });
shot(6, 'R', null, L => { sfS(L); const h = LEONH, q = doorPt(h); KIDS.slice(0, 8).forEach((c, i) => pose(c, (i - 4) * 2.5, 0, q.z + 6 + (i % 2) * 2, PI / 2, L, 'idle', 'sad')); show(KW[0], 4, 0, q.z - 4, 0); show(KATER, -4, 0, q.z - 6, 0);
  cm([-30, 8, q.z + 10, 0, 3, q.z, 44], [-26, 7, q.z + 8, 0, 3, q.z, 44], L.k); });
