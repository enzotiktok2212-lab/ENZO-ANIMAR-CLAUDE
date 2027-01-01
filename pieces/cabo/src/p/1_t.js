const TT = (t, f) => shot(t, '', '', f);
const SW = (L, cb, x, y, z, art, rz = 0) => { cb.visible = true; scene.add(cb); cb.position.set(x, y, z); cb.rotation.set(0, 0, rz); zeigHoja(cb, art, L.T, {}); };
const TC = Array.from({ length: 3 }, () => ding(macheCabo(null)));
TT(0, L => { praca('tag', { ru: [0x9ad0ff, .9], g: { jubel: .5 } }); cam([5, 26, 34], [0, 3, -6], 42); sh([0, 0, 0], 40); feixe(0x7ac0ff, .9); });
TT(1, L => { praca('tag', { ru: [0xffb020, .9], g: { jubel: .5, frei: (x, z) => z > 4 && Math.abs(x) < 6 } }); steht(eu, 0, -2.3, 0, L, 'jubel', { y: 1.5 }); cam([2, 3.2, 12], [0, 4.6, 0], 40); sh([0, 2, 0], 14); });
TT(2, L => { praca('nacht', { g: 0 }); cam([-6, 3, 20], [4, 6, -12], 50); sh([0, 0, -5], 34); regen(1); });
TT(3, L => { innen({ sky: 'nacht', env: .4, sun: .4, hemi: .3 }); cam([0, 3, 13], [0, 2.6, 0], 42); sh([0, 0, 0], 12); DARK = 0; SW(L, TC[0], -2.6, .9, 0, 'fogo'); SW(L, TC[1], 0, .9, 0, 'agua'); SW(L, TC[2], 2.6, .9, 0, 'gelo'); });
TT(4, L => { innen({ sky: 'nacht', env: .4, sun: .4, hemi: .3 }); cam([0, 3, 13], [0, 2.6, 0], 42); sh([0, 0, 0], 12); SW(L, TC[0], -2.6, .9, 0, 'raio'); SW(L, TC[1], 0, .9, 0, 'vento'); SW(L, TC[2], 2.6, .9, 0, 'lenda'); });
TT(5, L => { innen({ sky: 'nacht', env: .4, sun: .4, hemi: .3 }); cam([0, 3, 13], [0, 2.6, 0], 42); sh([0, 0, 0], 12); SW(L, TC[0], -2.6, .9, 0, 'neve'); SW(L, TC[1], 0, .9, 0, 'feijao'); SW(L, TC[2], 2.6, .9, 0, 'final'); });
