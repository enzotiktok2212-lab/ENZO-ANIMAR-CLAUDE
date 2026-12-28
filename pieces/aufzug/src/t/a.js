//@@TEST
const TS = (n, sky, l) => { innen({ sky, ...l }); use(n); AO(1.4); };
shot(0, '', '', L => { zwei(L, L => { licht('morgen', .5, {}); use('STR24'); rahm({ x: 0, y: 10, z: 0, w: 24, h: 22, d: 4 }, { yaw: .15, pitch: -.02, fov: 34 }, L); sh([0, 6, 0], 30); jahr(2024); }, L => { licht('abend', .5, {}); use('STR27'); rahm({ x: 0, y: 10, z: 0, w: 24, h: 22, d: 4 }, { yaw: .15, pitch: -.02, fov: 34 }, L); sh([0, 6, 0], 30); jahr(2027); }); });
shot(1, '', '', L => { licht('abend', .4, {}); use('STR27'); steht(ich, 2.5, 9, .5, L, 'ruhe'); cam([-2, 5, 22], [3, 5, 2], 50); sh([3, 3, 4], 22); });
shot(2, '', '', L => { licht('morgen', .5, {}); use('STR24'); steht(marie, 2.6, 2.6, .2, L, 'zeig'); cam([-2, 4, 15], [-.5, 4, 1], 46); sh([0, 3, 2], 18); });
shot(3, '', '', L => { TS('HAUS', 'morgen', { fill: 26 }); HAU.K.rotation.y = -1.5; steht(ich, 1, -2.4, 2.6, L, 'ruhe'); steht(krause, 3.6, -5.2, -.3, L, 'ruhe'); cam([-1, 5, 14], [1, 4, -4], 46); sh([2, 3, -3], 14); });
shot(4, '', '', L => { TS('HAUS', 'morgen', { fill: 26 }); HAU.D.rotation.y = 1.7; steht(marie7, -3.6, -4.4, PI, L, 'ruhe'); cam([-2.6, 4.6, -17], [-3.6, 4, -5], 44); sh([-3, 3, -5], 14); });
shot(5, '', '', L => { TS('PRX', 'morgen', { fill: 26 }); PRX.setz(0); steht(arztA, -3.4, -.5, .5, L, 'ruhe'); sitz(marie, { x: 2.4, y: 2.45, z: .3, ry: -.1 }, L, 'ruhe'); cam([-1, 5, 14], [0, 4, -2], 46); sh([0, 3, -1], 14); });
shot(6, '', '', L => { TS('PRX', 'morgen', { fill: 26 }); PRX.setz(2); steht(arztC, -3.4, -.5, .5, L, 'ruhe'); sitz(marie, { x: 2.4, y: 2.45, z: .3, ry: -.1 }, L, 'ruhe'); cam([-1, 5, 14], [0, 4, -2], 46); sh([0, 3, -1], 14); });
shot(7, '', '', L => { TS('KLI', 'morgen', { fill: 26 }); steht(dok, 1.5, -.4, -.4, L, 'ruhe'); steht(ich, -2.2, .8, 1.6, L, 'ruhe'); cam([-2, 5, 16], [0, 4.6, -4], 48); sh([0, 3, -1], 16); });
shot(8, '', '', L => { TS('SCHA', 'nacht', { fill: 26 }); SCHA.setz(9); cam([1, 9, 16], [0, 11, -1], 46); sh([0, 11, 0], 14); });
shot(9, '', '', L => { TS('SCHA', 'nacht', { fill: 26 }); SCHA.setz(9, 2); cam([1, 16, 12], [0, 11, -1], 46); sh([0, 11, 0], 14); });
