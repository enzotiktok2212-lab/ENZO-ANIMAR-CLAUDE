// prueba de los bailes: cada personaje baila su coreografía (ventanas de tiempo seguidas)
import { THREE, W, H, FPS, makeRenderer, makeComposer, V, mat, box, outline, RNG } from './engine.js';
import { skyDome, applySky } from './ebwelt.js';
import { townhouse } from './gort.js';
import { loadKitFaces, kitFace } from './vivo.js';
import { makeLeo, makeOpa, makeSchiri, makeZahnarzt, makeDackel, makeMetzger, makeLeute } from './tvolk.js';
import { makeMonster } from './tmonster.js';
import { tanzen, DANCE_LEN } from './tbaile.js';
await document.fonts.load('700 40px Cap'); await loadKitFaces();
const stage = document.getElementById('stage'); const renderer = makeRenderer(stage);
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xcfe0f0, .002);
const camera = new THREE.PerspectiveCamera(40, W / H, .3, 30000); const { composer, ao } = makeComposer(renderer, scene, camera); ao.enabled = false;
const SKY = skyDome(); applySky(SKY.material, 'day'); scene.add(SKY);
scene.add(new THREE.HemisphereLight(0xdfeeff, 0xb89a70, 1.1)); const sun = new THREE.DirectionalLight(0xfff2e0, 3); sun.position.set(-30, 60, 40); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40 }); scene.add(sun);
const g = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), mat(0x6ab84a, { roughness: 1 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g);
const town = new THREE.Group(); scene.add(town); for (let i = 0; i < 10; i++) townhouse(town, -60 + i * 13, -40, 12, 3 + (i % 3), i);
const L = [["savage", makeSchiri(scene)], ['zahnarzt', makeZahnarzt(scene)], ['dackel', makeDackel(scene)], ['rightfoot', makeLeo(scene)], ['savage', makeOpa(scene)]];
L.forEach(([, c]) => { kitFace(c, c.kit); outline(c.root, 3); });
const X = Array.from({ length: 4 }, (_, i) => { const c = makeLeute(scene, i); kitFace(c, c.kit); outline(c.root, 3); c.root.position.set(-8 + i * 5, 0, -12); return c; });
const M = makeMonster(scene, { scale: 1 }); outline(M.root, 2);
const SEG = [...L.map(([n, c]) => [n, c, DANCE_LEN[n]]), ['gigante', M, DANCE_LEN.gigante], ['savage', M, DANCE_LEN.savage]];
let acc = 0; const WIN = SEG.map(s => { const a = acc; acc += s[2]; return [a, acc]; }); window.DUR = acc;
function renderAt(T) {
  let i = WIN.findIndex(w => T < w[1]); if (i < 0) i = SEG.length - 1; const [n, c] = SEG[i], lt = T - WIN[i][0];
  SEG.forEach(s => s[1].root.visible = false); X.forEach(x => x.root.visible = false); c.root.visible = true;
  c.root.position.set(0, 0, 0); c.root.rotation.y = 0;
  if (c.monster) { tanzen(c, n, lt, { tempo: n === 'savage' ? .8 : 1, loop: n !== 'gigante' }); M.face({ jaw: .3, tongue: n === 'savage', pupil: 1.2 }); M.root.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(M.root), cc = bb.getCenter(new THREE.Vector3()); camera.position.set(cc.x, cc.y + 2, 42 - lt * .6); camera.lookAt(cc.x, cc.y, 0); camera.fov = 40; }
  else { tanzen(c, n, lt); X.forEach(x => x.root.visible = true); camera.position.set(Math.sin(lt * .4) * 2, 3.4, 13 - lt * .4); camera.lookAt(0, 2.6, 0); camera.fov = 40; }
  camera.updateProjectionMatrix(); SKY.position.copy(camera.position); composer.render();
}
window.renderAt = renderAt; window.FPS = FPS; window.__ready = true; console.log('ready', acc);
