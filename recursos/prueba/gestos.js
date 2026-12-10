// ?i=0 → 3 gestos desde el índice i, en su punto álgido
import * as THREE from 'three';
import { makeRenderer, makeComposer, character, applyPose, box, mat, outline } from '/pieces/spuren/src/engine.js';
import { usarMotor, ponGesto, NOMBRES_GESTOS, GESTOS } from '../anim.js';
usarMotor({ applyPose });
const Q = new URLSearchParams(location.search), i0 = +(Q.get('i') ?? 0);
const renderer = makeRenderer(document.getElementById('stage'));
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9cc8ee);
const camera = new THREE.PerspectiveCamera(40, 1080 / 1920, .5, 4000); camera.position.set(0, 12.5, 52); camera.lookAt(0, 12.5, 0);
scene.add(new THREE.HemisphereLight(0xdfeeff, 0xb89a70, 1.1)); const sun = new THREE.DirectionalLight(0xfff2e0, 2.6); sun.position.set(20, 40, 30); sun.castShadow = true; scene.add(sun);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), mat(0xb8ad9e)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
const { composer } = makeComposer(renderer, scene, camera);
const names = NOMBRES_GESTOS.slice(i0, i0 + 9), cols = [0xe63946, 0x2a9d8f, 0xf4a261];
const lab = document.createElement('canvas'); lab.width = 1080; lab.height = 1920; lab.style.cssText = 'position:absolute;left:0;top:0'; document.getElementById('stage').appendChild(lab);
const cx = lab.getContext('2d'); cx.font = 'bold 44px sans-serif'; cx.fillStyle = '#000'; cx.textAlign = 'center';
names.forEach((n, j) => { const c = character(scene, { shirt: cols[j], pants: 0x2b3a67, hair: 0x4a2c1a, face: { mouth: 'grin' } }); const col = j % 3, row = Math.floor(j / 3); c.root.position.set((col - 1) * 6.2, 18 - row * 9.5, 0); c.root.rotation.y = .5; c.aL.sh.rotation.order = c.aR.sh.rotation.order = 'XYZ';
  if (row < 2) box(5.6, .4, 4, mat(0xb8ad9e), 0, scene, c.root.position.x, c.root.position.y - .2, 0); outline(c.root, 3);
  const E = GESTOS[n]; ponGesto(c, n, E.loop ? .9 : E.dur * .45, {}); { const v = c.root.position.clone(); v.y += 7.3; v.project(camera); cx.fillText(n, (v.x + 1) * 540, (1 - v.y) * 960); } });
composer.render(); window.READY = true;
