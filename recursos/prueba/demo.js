// Demo de fluidez: 6 s, 3 planos. window.renderAt(t)
import * as THREE from 'three';
import { makeRenderer, makeComposer, character, applyPose, idlePose, box, mat, outline } from '/pieces/spuren/src/engine.js';
import { usarMotor, ponGesto, reaccionEn, pop, movCam, curva, impacto, desenfoqueMov, suavizar, burstAt, resetBursts, quitarEstorbos } from '../anim.js';
import { loadEnv, relieve, cloudLayer, ocultarEnAO, loadPelos, ponPelo } from '../recursos.js';
usarMotor({ applyPose });
const renderer = makeRenderer(document.getElementById('stage'));
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8cc4f0); scene.fog = new THREE.FogExp2(0xcfe0f0, .004);
const camera = new THREE.PerspectiveCamera(40, 1080 / 1920, .3, 4000);
scene.add(new THREE.HemisphereLight(0xdfeeff, 0xb89a70, .4)); const sun = new THREE.DirectionalLight(0xfff2e0, 3); sun.position.set(30, 50, 25); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 }); scene.add(sun);
const { composer, ao, grade } = makeComposer(renderer, scene, camera);
const E = await loadEnv(renderer, ['park']); scene.environment = E.park; scene.environmentIntensity = .45;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat(0x9a8f84, { roughness: .9 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.userData.terrain = true; scene.add(ground);
ground.material.normalMap = await relieve('adoquin', 110); ground.material.normalScale.set(.9, .9);
const yeso = await relieve('yeso', 3);
for (const [x, z, c] of [[-10, -14, 0xf2e2c4], [8, -16, 0xc9e2f2], [24, -10, 0xf2c9c4], [-26, -8, 0xd8f2c4]]) { const h = new THREE.Group(); h.position.set(x, 0, z); scene.add(h);
  const m = mat(c, { roughness: .85 }); m.normalMap = yeso; m.normalScale.set(.5, .5); box(12, 11, 8, m, .1, h, 0, 5.5, 0); box(13, 1, 9, mat(0x8a3b2a), .1, h, 0, 11.5, 0); box(3, 5, .4, mat(0x5a3a22), .05, h, 0, 2.5, 4.1); }
const arbol = new THREE.Group(); arbol.position.set(2.5, 0, 9); scene.add(arbol); box(.8, 6, .8, mat(0x6b4423), 0, arbol, 0, 3, 0); box(5, 4, 5, mat(0x3f8f3a), .8, arbol, 0, 7.5, 0);   // estorbo a propósito
const N = await cloudLayer({ n: 30, y: 180, r: 700 }); scene.add(N.group);
await loadPelos(['12401269941', '15394571184']);
const A = character(scene, { shirt: 0xe63946, pants: 0x2b3a67, hairBuild: () => {}, face: { mouth: 'grin' } }); A.root.position.set(-2.4, 0, 0); outline(A.root, 3); ponPelo(A, '12401269941');
const B = character(scene, { shirt: 0x2a9d8f, pants: 0x3a2b20, skin: 0x8d5a3b, hairBuild: () => {}, face: { mouth: 'smile' } }); B.root.position.set(2.4, 0, 0); outline(B.root, 3); ponPelo(B, '15394571184');
ocultarEnAO(ao, () => [...N.sprites, ...scene.children.filter(o => o.isSprite)]);
window.renderAt = (t) => {
  resetBursts(scene); N.update(t); grade.uniforms.blurAmt.value = 0; A.root.scale.setScalar(1); B.root.scale.setScalar(1);
  const shot = t < 2 ? 0 : t < 4 ? 1 : 2, t0 = shot * 2, lt = t - t0, k = lt / 2, corte = lt < 1 / 30;
  let mc, objs;
  if (shot === 0) {       // arco + saludo con pop
    A.root.rotation.y = .25; B.root.rotation.y = -.35;
    ponGesto(A, 'saludar', lt - .2, idlePose(t)); applyPose(B, idlePose(t, 1)); B.setFace({ mouth: 'smile' }); pop(A, lt);
    mc = movCam('arco', { x: 0, y: 4.6, z: 0 }, k, { d: 17, yaw: 0, pitch: .1, fov: 40, amt: 1.6, curva: curva.lenta });
  } else if (shot === 1) { // vértigo hacia B, que se asusta; golpe al 1 s
    B.root.rotation.y = 0; ponGesto(A, 'senalar', lt, idlePose(t), {}); B.setFace({ eyes: 'wide', mouth: 'o' });
    const r = reaccionEn('shock', lt - .9); applyPose(B, { ...idlePose(t, 1), ...(lt > .9 ? r : {}) }); pop(B, lt - .9, 1.4);
    mc = movCam('vertigo', { x: 2.4, y: 5.4, z: 0 }, k, { d: 13, yaw: -.15, pitch: .05, fov: 34, amt: 1 });
  } else {                 // grúa que sube mientras celebran, confeti
    A.root.rotation.y = .3; B.root.rotation.y = -.3; ponGesto(A, 'celebrar', lt - .1, idlePose(t)); ponGesto(B, 'saltar', lt - .25, idlePose(t, 1));
    A.setFace({ eyes: 'happy', mouth: 'grin' }); B.setFace({ eyes: 'happy', mouth: 'grin' });
    burstAt(scene, 'confetti', lt - .3, [0, 6, 1], { size: 2.2, spread: 2.4 });
    mc = movCam('grua', { x: 0, y: 4.2, z: 0 }, k, { d: 18, yaw: .2, pitch: -.02, fov: 42, amt: 1.2, curva: curva.muelle });
  }
  suavizar(A, t, corte); suavizar(B, t, corte);
  camera.position.copy(mc.pos); camera.fov = mc.fov; camera.updateProjectionMatrix(); camera.lookAt(mc.mira);
  if (shot === 1) impacto(camera, t, lt - .9, 3);
  desenfoqueMov(camera, grade, t);
  const restaurar = quitarEstorbos(scene, camera, [A.head.getWorldPosition(new THREE.Vector3()), B.head.getWorldPosition(new THREE.Vector3())]);
  composer.render(); restaurar();
};
window.renderAt(0); window.READY = true;
