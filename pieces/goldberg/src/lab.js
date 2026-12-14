// laboratorio: revisar modelos sueltos (node lab.mjs <escena> <salida.png> [t])
import { THREE, W, H, makeRenderer, V, mat } from './engine.js';
import { hase, kartoffel } from './lhasen.js';
const stage = document.getElementById('stage'); const R = makeRenderer(stage); R.toneMapping = THREE.NeutralToneMapping;
const sc = new THREE.Scene(); sc.background = new THREE.Color(0x9ccaf0); const cam = new THREE.PerspectiveCamera(40, W / H, .1, 2000);
sc.add(new THREE.HemisphereLight(0xdfeeff, 0x8aa070, 1.3)); const sun = new THREE.DirectionalLight(0xfff2e0, 2.6); sun.position.set(-20, 30, 25); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 }); sc.add(sun);
const gr = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), mat(0x6aa84a, { roughness: 1 })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; sc.add(gr);
const P = hase(sc, { look: 'smug', seed: 1 }); const Q = kartoffel(sc, { seed: 3, salt: 1 });
const h2 = hase(sc, { col: '#f4f0ea', belly: '#ffffff', seed: 5, hat: 'bow' }), h3 = hase(sc, { col: '#8a8a94', belly: '#e8e8ee', seed: 7, hat: 'glasses' }), h4 = hase(sc, { col: '#ff7ab0', belly: '#ffe8f0', seed: 9 });
const k2 = kartoffel(sc, { col: '#d8a058', seed: 4, hat: 'beret', sneak: [0xd82a2a, 0xffffff] }), k3 = kartoffel(sc, { col: '#f0c47a', seed: 6, hat: 'straw', cloth: false, sneak: [0x2a8ad8, 0xffffff] });
const ALL = [P, Q, h2, h3, h4, k2, k3];
window.LAB = (n, t = 1) => { ALL.forEach(c => c.root.visible = false); const show = (c, x, z, ry, p) => { c.root.visible = true; c.root.position.set(x, 0, z); c.root.rotation.y = ry; c.pose(t, p); };
  if (n === 'rows') { show(P, -7, 0, 0, { mode: 'clasp' }); show(Q, 7, 0, 0, { mode: 'idle' }); show(h2, -12, 6, .3, { mode: 'shout' }); show(h3, -3, 7, 0, { mode: 'dance' }); show(h4, -14, -2, .4, { mode: 'cheer' }); show(k2, 3, 7, 0, { mode: 'dance' }); show(k3, 12, 5, -.3, { mode: 'wave' });
    cam.position.set(0, 9, 52); cam.lookAt(0, 3.5, 0); cam.fov = 40; }
  if (n === 'petryk') { show(P, 0, 0, 0, { mode: 'clasp' }); cam.position.set(0, 6, 12); cam.lookAt(0, 4.6, 0); cam.fov = 40; }
  if (n === 'shout') { show(P, 0, 0, 0, { mode: 'shout' }); cam.position.set(2, 5.5, 13); cam.lookAt(0, 4.4, 0); cam.fov = 40; }
  if (n === 'frita') { show(Q, 0, 0, 0, { mode: 'idle' }); cam.position.set(0, 5, 12); cam.lookAt(0, 3.6, 0); cam.fov = 40; }
  if (n === 'fdance') { show(Q, 0, 0, 0, { mode: 'dance' }); cam.position.set(3, 5, 13); cam.lookAt(0, 3.4, 0); cam.fov = 40; }
  cam.aspect = W / H; cam.updateProjectionMatrix(); R.render(sc, cam); };
window.__ready = true;
