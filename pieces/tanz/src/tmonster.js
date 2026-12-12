// TANZ — «ES»: gigante peludo de un solo ojo (como el del original, con cambios propios: pelo gris azulado con puntas más claras,
// cuernos curvos color hueso, boca ancha con dientes de sierra y lengua). Mismo esqueleto que los muñecos (hips/spine/neck/head, aL/aR sh-el-hand,
// lL/lR hp-kn) para poder bailar con las mismas poses. Medidas en unidades «de muñeco»: mide ~13 de alto con scale 1.
import { THREE, mat, box, cyl, sphere, applyPose, RNG, lerp } from './engine.js';

const furM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .92, metalness: 0, vertexColors: false });
const skinM = mat(0x24232e, { roughness: .9 });
// pelo: conos en InstancedMesh repartidos por la superficie de una caja (w,h,d), apuntando hacia fuera y hacia abajo
function fur(parent, w, h, d, y0, n, seed, len = 1, thick = .16) {
  const geo = new THREE.ConeGeometry(thick, 1.1 * len, 4, 1); geo.translate(0, .55 * len, 0);
  const im = new THREE.InstancedMesh(geo, furM, n); const r = RNG(seed); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const C = [new THREE.Color(0x2a2a38), new THREE.Color(0x3a3a4c), new THREE.Color(0x4a4c60), new THREE.Color(0x22222c)];
  for (let i = 0; i < n; i++) {
    const f = Math.floor(r() * 4); const u = r() - .5, v = r();
    if (f === 0) { pos.set(u * w, y0 - v * h, d / 2); dir.set(u * .6, -1.3, 1); }
    else if (f === 1) { pos.set(u * w, y0 - v * h, -d / 2); dir.set(u * .6, -1.3, -1); }
    else { const s = f === 2 ? 1 : -1; pos.set(s * w / 2, y0 - v * h, u * d); dir.set(s, -1.3, u * .6); }
    dir.x += (r() - .5) * .8; dir.z += (r() - .5) * .8; dir.normalize(); q.setFromUnitVectors(up, dir);
    const s_ = .7 + r() * .7; sc.set(s_, s_ * (.8 + r() * .6), s_); m4.compose(pos, q, sc); im.setMatrixAt(i, m4); im.setColorAt(i, C[Math.floor(r() * C.length)]);
  }
  im.castShadow = true; im.receiveShadow = true; parent.add(im); return im;
}

export function makeMonster(scene, o = {}) {
  const root = new THREE.Group(); scene.add(root);
  const hips = new THREE.Group(); root.add(hips);
  const LEG = 3.3, ARM = 3.0;
  const hipY = LEG * 2 + .35; hips.position.y = hipY;
  const spine = new THREE.Group(); hips.add(spine);
  box(2.3, 4.4, 1.5, skinM, .5, spine, 0, 2.1, 0); fur(spine, 2.4, 4.6, 1.6, 4.3, 260, 1, 1.15);
  box(2.1, .9, 1.4, skinM, .3, hips, 0, -.1, 0); fur(hips, 2.3, 1.2, 1.5, .4, 70, 2, 1.0);
  // cuello y cabeza
  const neck = new THREE.Group(); neck.position.y = 4.3; spine.add(neck);
  const head = new THREE.Group(); head.position.y = .2; neck.add(head);
  box(2.2, 2.2, 1.9, skinM, .7, head, 0, 1.1, 0); fur(head, 2.2, 1.6, 1.9, 2.1, 60, 3, .8, .13);
  // ojo enorme: blanco con brillo suave, iris gris, pupila negra, reflejo; párpado oscuro
  const eye = new THREE.Group(); eye.position.set(0, 1.35, .82); head.add(eye);
  const white = new THREE.Mesh(new THREE.SphereGeometry(.82, 32, 20), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdfe8ff, emissiveIntensity: .35, roughness: .25 })); white.scale.z = .55; eye.add(white);
  const iris = new THREE.Mesh(new THREE.CircleGeometry(.42, 32), new THREE.MeshStandardMaterial({ color: 0x5a6070, roughness: .3 })); iris.position.z = .46; eye.add(iris);
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(.26, 32), new THREE.MeshStandardMaterial({ color: 0x050508, roughness: .2 })); pupil.position.z = .465; eye.add(pupil);
  const hl = new THREE.Mesh(new THREE.CircleGeometry(.08, 16), new THREE.MeshBasicMaterial({ color: 0xffffff })); hl.position.set(.14, .14, .47); eye.add(hl);
  const lid = new THREE.Mesh(new THREE.TorusGeometry(.84, .12, 10, 32), skinM); lid.position.z = .05; lid.scale.z = .6; eye.add(lid);
  const lidTop = new THREE.Mesh(new THREE.SphereGeometry(.88, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), skinM); lidTop.scale.set(1, 1, .62); lidTop.position.z = .02; lidTop.rotation.x = -Math.PI / 2 - .05; eye.add(lidTop);
  // cuernos curvos color hueso
  const hornM = mat(0xe8dcc4, { roughness: .5 });
  for (const s of [-1, 1]) { const hg = new THREE.Group(); hg.position.set(s * .8, 2.05, -.1); hg.rotation.z = -s * .45; head.add(hg);
    for (let i = 0; i < 4; i++) { const c = cyl(.24 - i * .055, .3 - i * .055, .42, hornM, 8, hg, s * i * .06, .2 + i * .36, 0); c.rotation.z = -s * i * .12; } const tip = new THREE.Mesh(new THREE.ConeGeometry(.08, .35, 8), hornM); tip.position.set(s * .25, 1.7, 0); tip.rotation.z = -s * .4; hg.add(tip); }
  // boca: ranura ancha con dientes de sierra arriba y abajo (la mandíbula se abre), lengua
  const mouth = new THREE.Group(); mouth.position.set(0, .38, .9); head.add(mouth);
  box(1.75, .42, .2, mat(0x120a10, { roughness: .9 }), .08, mouth, 0, 0, -.02);
  const toothM = mat(0xf4f0e4, { roughness: .4 });
  const jaw = new THREE.Group(); mouth.add(jaw);
  for (let i = 0; i < 11; i++) { const x = -.75 + i * .15; const t1 = new THREE.Mesh(new THREE.ConeGeometry(.07, .2, 4), toothM); t1.position.set(x, .13, .06); t1.rotation.x = Math.PI; mouth.add(t1);
    const t2 = new THREE.Mesh(new THREE.ConeGeometry(.07, .2, 4), toothM); t2.position.set(x + .07, -.13, .06); jaw.add(t2); }
  const tongue = box(.55, .1, .9, mat(0xe0506a, { roughness: .35 }), .05, jaw, 0, -.18, .35); tongue.visible = false;
  // brazos larguísimos con manos de 4 dedos
  const arm = (s) => {
    const sh = new THREE.Group(); sh.position.set(s * 1.55, 3.95, 0); spine.add(sh);
    box(.75, ARM, .75, skinM, .3, sh, 0, -ARM / 2, 0); fur(sh, .85, ARM, .85, -.1, 70, 10 + s, 1.0, .13);
    const el = new THREE.Group(); el.position.y = -ARM; sh.add(el);
    box(.62, ARM, .62, skinM, .26, el, 0, -ARM / 2, 0); fur(el, .7, ARM * .8, .7, -.1, 50, 20 + s, .9, .12);
    const hand = new THREE.Group(); hand.position.y = -ARM; el.add(hand);
    box(.8, .6, .45, skinM, .18, hand, 0, -.25, 0);
    for (let i = 0; i < 4; i++) { const f = box(.14, 1.1, .16, skinM, .06, hand, -.3 + i * .2, -1.0, .05); f.rotation.x = .15; }
    const th = box(.14, .7, .16, skinM, .06, hand, -s * .45, -.55, .15); th.rotation.z = s * .5;
    return { sh, el, hand };
  };
  const leg = (s) => {
    const hp = new THREE.Group(); hp.position.set(s * .65, 0, 0); hips.add(hp);
    box(.85, LEG, .85, skinM, .3, hp, 0, -LEG / 2, 0); fur(hp, .95, LEG, .95, -.1, 70, 30 + s, 1.0, .14);
    const kn = new THREE.Group(); kn.position.y = -LEG; hp.add(kn);
    box(.7, LEG, .7, skinM, .26, kn, 0, -LEG / 2, 0); fur(kn, .78, LEG * .75, .78, -.1, 45, 40 + s, .9, .12);
    box(.9, .35, 1.6, skinM, .15, kn, 0, -LEG - .1, .35);
    for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.1, .4, 6), hornM); c.position.set(-.28 + i * .28, -LEG - .1, 1.2); c.rotation.x = Math.PI / 2; kn.add(c); }
    return { hp, kn };
  };
  const aL = arm(-1), aR = arm(1), lL = leg(-1), lR = leg(1);
  root.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  root.scale.setScalar(o.scale ?? 1);
  const M = { monster: true, root, hips, spine, neck, head, aL, aR, lL, lR, eye, pupil, iris, jaw, tongue, hipY, seed: 77 };
  // expresión: jaw (0..1), tongue, pupil (tamaño: 1 normal, 1.8 dilatada), look [x,y]
  M.face = ({ jaw: j = .15, tongue: tg = false, pupil: pu = 1, look = [0, 0], blink = 0 } = {}) => {
    M.jaw.rotation.x = j * .55; M.jaw.position.y = -j * .25; M.tongue.visible = tg;
    M.pupil.scale.setScalar(pu); M.iris.scale.setScalar(.85 + pu * .15);
    M.pupil.position.x = M.iris.position.x = look[0] * .2; M.pupil.position.y = M.iris.position.y = look[1] * .2;
    lidTop.rotation.x = -Math.PI / 2 - .05 + blink * 1.5; };
  // baile con las poses de tbaile (la sentadilla y la cadera se escalan a sus piernas largas)
  M.dance = (p, t) => {
    const c = p.crouch ?? 0, k = 1.9; applyPose(M, { ...p, hipY, crouch: c * k });
    M.spine.rotation.z = p.tilt ?? 0; M.hips.rotation.set(p.pelvis ?? 0, p.turn ?? 0, 0);
    M.lL.hp.rotation.z = -(p.lLz ?? 0); M.lR.hp.rotation.z = p.lRz ?? 0;
    M.hips.position.y += (p.jump ?? 0) * 2.4; M.hips.position.x = (p.sx ?? 0) * 1.6;
    return p; };
  // pelo que se sacude con el movimiento (cada mechón con su fase)
  const FUR = []; root.traverse(o => { if (o.isInstancedMesh) FUR.push(o); });
  M.jiggle = (t, p) => FUR.forEach((f, i) => { f.rotation.z = Math.sin(t * 11 + i * 1.7) * .035; f.rotation.x = Math.sin(t * 9 + i) * .03; });
  M.legLen = LEG;
  M.pose = (p) => M.dance(p, 0);
  M.face({});
  return M;
}
