if (QS.get('b')) { S.length = 0; ti = 0;
if (HF) tt(L => { hof('morgen'); cam([4, 8, 8], [0, 8, -19], 60); sh([0, 0, -8], 26, 200); });
if (BU) tt(L => { bus('regen', 0); st(L, 0, 31.5, PI / 2, .15); cam([6, 7, 50], [0, 4.6, 26], 46); sh([0, 0, 27], 18, 200); });
if (HS) tt(L => { haus('nacht'); HS.LE.visible = true; HS.FL[0].rotation.y = -1.2; HS.FL[1].rotation.y = 1.2; st(L, 5, 9, 0); cam([4, 7, 30], [0, 7.5, 0], 44); sh([0, 0, 0], 24, 200); });
if (ZI) tt(L => { raum('ZIM', { tag: 'nacht' }); st(L, 3, 1, 0); cam([4, 6, 14], [-1, 4, -4], 50); sh([0, 0, 0], 14); });
if (RD) for (const z of ['glut', 'klar']) tt(L => { rad(.1, z); cam([10, 6, 90], [0, 32, 0], 50); sh([0, 20, 0], 50, 260); });
if (FS) tt(L => { fest(); st(L, 0, -1, 0); cam([4, 7, 26], [0, 5, -4], 48); sh([0, 0, 0], 22, 200); });
if (KU) for (const t of ['tag', 'gold', 'nacht']) tt(L => { raum('KUE', { tag: t }); st(L, -4, -1, 0); cam([2, 6.4, 13], [0, 4.6, -4], 50); sh([0, 0, 0], 14); });
if (HE) { tt(L => { raum('HEIM'); st(L, 3, 1, -.5); cam([3, 6, 14], [-1, 4, -4], 50); sh([0, 0, 0], 14); }); tt(L => { raum('HEIM'); st(L, 12.5, -4, 0); cam([13, 5, 6], [10, 4, -8], 50); sh([10, 0, 0], 16); }); }
}
