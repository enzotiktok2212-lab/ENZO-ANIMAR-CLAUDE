// portada 3: de noche, Bernd-Hase en la calle gritando hacia la cámara; detrás, la casa tapiada con la ventana encendida y una silueta tras la cortina
{ const SIL = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: 0x080406, side: THREE.DoubleSide }); const hd = new THREE.Mesh(new THREE.SphereGeometry(.34, 20, 16), m); hd.position.y = .55; hd.scale.set(1, 1.15, .4); SIL.add(hd);
    const to = new THREE.Mesh(new THREE.CylinderGeometry(.42, .78, 1.5, 24), m); to.position.y = -.62; to.scale.z = .15; SIL.add(to); const ne = new THREE.Mesh(new THREE.CylinderGeometry(.13, .16, .3, 12), m); ne.position.y = .18; ne.scale.z = .3; SIL.add(ne); }
  SIL.position.set(.2, -.2, .1); SIL.scale.setScalar(1.25); ST.SPUK.WG.add(SIL); SIL.visible = false; window.__SIL = SIL;
  const P = window.__CP = { b: [4.2, 0, -1.5, PI + .25], c: [5.6, 2.2, -7.6], t: [4.3, 6.6, 6], fov: 52, cur: .32, boca: 1 };
  shot(190, null, null, L => { strasse_(true); spukFill(true); spukLicht(ST.SPUK, true, P.cur); SIL.visible = true; const f = FENSTER(); lp(1, f.x, f.y, f.z - 1.2, 40, 0xffa040, 22);
    const c = hase(bernd, L, P.b[0], P.b[1], P.b[2], P.b[3], { ears: 'up', boca: P.boca }); grita(c, L); lp(0, P.b[0] + .5, 3.2, P.b[2] - 3, 14, 0xffc890, 10);
    cam(P.c, P.t, P.fov); });
  S[S.length - 1].t1 = 1e9; S[S.length - 2].t1 = 190; }
