// Prueba de recursos: ?env=<hdri|none>&ei=.8&relieve=1&nubes=1
import * as THREE from 'three';
import { makeRenderer, makeComposer, character, applyPose, idlePose, box, mat, outline } from '/pieces/spuren/src/engine.js';
import { loadEnv, relieve, conRelieve, cloudLayer, ocultarEnAO, loadPelos, ponPelo, conPBR, pbr } from '../recursos.js';
const Q = new URLSearchParams(location.search), env = Q.get('env') || 'none';
const renderer = makeRenderer(document.getElementById('stage'));
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8cc4f0); scene.fog = new THREE.FogExp2(0xcfe0f0, .0012);
const camera = new THREE.PerspectiveCamera(38, 1080 / 1920, .5, 4000); camera.position.set(0, 7, 26); camera.lookAt(0, 4.5, 0);
const hemi = new THREE.HemisphereLight(0xdfeeff, 0xb89a70, env === 'none' ? 1.0 : .35); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 3); sun.position.set(30, 50, 25); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40 }); scene.add(sun);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat(0x9a8f84, { roughness: .9 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
const house = new THREE.Group(); scene.add(house); house.position.set(0, 0, -12);
box(16, 12, 8, mat(0xf2e2c4, { roughness: .85 }), .1, house, 0, 6, 0); box(17, 1, 9, mat(0x8a3b2a), .1, house, 0, 12.5, 0);
box(3, 5, .4, mat(0x5a3a22, { roughness: .6 }), .05, house, 0, 2.5, 4.1);
for (const x of [-5, 5]) box(3, 3, .3, mat(0x9fd0ff, { roughness: .1, metalness: .3 }), .05, house, x, 7, 4.1);
box(5, 2, 2.4, mat(0xd8262e, { roughness: .25, metalness: .5 }), .4, scene, 8, 1.4, 3);
const ch = character(scene, { shirt: 0xf5d70a, pants: 0x2b3a67, hair: 0x6a3b1e, face: { mouth: 'grin' } }); ch.root.position.set(-2, 0, 4); outline(ch.root, 3); applyPose(ch, idlePose(1));
const ch2 = character(scene, { shirt: 0x2fb36b, pants: 0x3a2b20, hair: 0x111111, skin: 0x8d5a3b, face: { mouth: 'smile' } }); ch2.root.position.set(3, 0, 5); ch2.root.rotation.y = -.4; outline(ch2.root, 3); applyPose(ch2, idlePose(2));
const { composer, ao } = makeComposer(renderer, scene, camera);
if (env !== 'none') { const E = await loadEnv(renderer, [env]); scene.environment = E[env]; scene.environmentIntensity = +(Q.get('ei') ?? .8); if (Q.get('bg') === '1') scene.background = E.raw[env]; }
if (Q.get('pbr') === '1') {   // texturas PBR de Poly Haven: ?pbr=1&suelo=cobblestone_floor_08&pared=grey_plaster&techo=clay_roof_tiles
  const t = await pbr(Q.get('suelo') || 'cobblestone_floor_08', 60); Object.assign(ground.material, { map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, roughness: 1 }); ground.material.color.set(0xffffff); ground.material.needsUpdate = true;
  await conPBR(house, Q.get('pared') || 'grey_plaster', 2, (o, m) => m.color.getHex() === 0xf2e2c4, { tinte: true });
  await conPBR(house, Q.get('techo') || 'clay_roof_tiles', 2, (o, m) => m.color.getHex() === 0x8a3b2a);
  await conPBR(house, 'rough_pine_door', 1, (o, m) => m.color.getHex() === 0x5a3a22);
}
if (Q.get('relieve') === '1') {
  ground.material.normalMap = await relieve('adoquin', 110); ground.material.normalScale.set(.9, .9);
  conRelieve(house, await relieve('yeso', 3), .6, (o, m) => m.color.getHex() === 0xf2e2c4);
  conRelieve(house, await relieve('tablas', 1), .8, (o, m) => m.color.getHex() === 0x5a3a22);
}
if (Q.get('nubes') === '1') { camera.position.set(0, 5, 26); camera.lookAt(0, 9, 0); const N = await cloudLayer({ n: 30, y: 180, r: 700 }); scene.add(N.group); N.update(0); ocultarEnAO(ao, () => N.sprites); }
if (Q.get('pelos')) { // ?pelos=0 → 6 pelos a partir del índice 0, primeros planos
  ch.root.visible = ch2.root.visible = false; const P = await loadPelos(); const ids = Object.keys(P).slice(+Q.get('pelos'), +Q.get('pelos') + 3);
  const skins = [0xf6cfb3, 0x8d5a3b, 0xe8b48f, 0x5a3825, 0xf2d0b8, 0xc68a5e], shirts = [0xe63946, 0x2a9d8f, 0xf4a261, 0x6a4c93, 0x1d3557, 0xffb703];
  ids.forEach((id, i) => { const c = character(scene, { skin: skins[i], shirt: shirts[i], pants: 0x2b3a67, hairBuild: () => {}, face: { mouth: i % 2 ? 'smile' : 'grin' } });
    c.root.position.set((i - 1) * 4.4, 0, 6); c.root.rotation.y = (i % 3 - 1) * -.25; outline(c.root, 3); applyPose(c, idlePose(i)); ponPelo(c, id); });
  camera.position.set(0, 6.6, 20); camera.fov = 34; camera.updateProjectionMatrix(); camera.lookAt(0, 5.6, 6); }
composer.render(); window.READY = true;
