const BODEN = ding((() => { const e = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x9fb87a, roughness: .95 })); e.rotation.x = -PI / 2; e.receiveShadow = true; return e; })());
const boden = () => show(BODEN, 0, 0, 0).rotation.set(-PI / 2, 0, 0);
const BLU = [0, 1, 2].map(() => { const b = macheBlume(scene); b.root.userData.dyn = 1; ding(b.root); return b; });
const nahe = (c, ry = 0) => L => { licht('morgen', .5); boden(); const auf = L.lt > .5; steht(c, 0, 0, ry + (L.lt > 1 && L.lt < 1.5 ? 2.4 : 0), L, 'ruhe'); mimik(c, L.T, L.lt, 'lieb'); hut(c, auf); rahm([[c, 'halb']], { fov: 28, rect: { t: .12 } }, L); sh([0, 2, 0], 6); };
shot(0, '', '', nahe(emil)); shot(2, '', '', nahe(nele)); shot(4, '', '', nahe(mama)); shot(6, '', '', nahe(papa));
shot(8, '', '', L => { licht('glut', PI - .35); sonne(9, 5); boden(); const o = L.lt / 2; const i = 0; show(BLU[0].root, 0, 0, 0, 0); BLU[0].setz({ g: 1, o: [0, .35, .7, 1][Math.floor(o * 4)], T: L.T, gl: 0 }); rahm({ x: 0, y: .0, z: 0, w: 1.4, h: 1.7, d: 1.4 }, { fov: 26, yaw: .4, pitch: .12, miny: .2, rect: { t: .2 } }, L); sh([0, 1, 0], 4); });
shot(10, '', '', L => { licht('morgen', .5); boden(); show(BLU[0].root, 0, 0, 0, 0); BLU[0].setz({ g: [.35, .6, .8, 1][Math.floor(L.lt * 2)], o: L.lt > 1.5 ? 1 : 0, T: L.T, gl: 0 }); rahm({ x: 0, y: .0, z: 0, w: 1.4, h: 1.7, d: 1.4 }, { fov: 26, yaw: 1.2, pitch: .42, miny: .2, rect: { t: .2 } }, L); sh([0, 1, 0], 4); });
shot(12, '', '', L => 0);
