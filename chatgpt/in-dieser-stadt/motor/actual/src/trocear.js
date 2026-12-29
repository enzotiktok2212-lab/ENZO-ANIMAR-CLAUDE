// trocear.js — parte las mallas gigantes del decorado en celdas para que three.js descarte lo que queda fuera de cámara y de la sombra. La imagen no cambia: son los mismos triángulos.
import { THREE } from './engine.js';
export function trocear(scene, { min = 12000, celda = 26 } = {}) {
  const L = []; scene.traverse(o => { if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !o.userData.entero && o.frustumCulled && !o.material?.transparent && !Array.isArray(o.material) && !o.geometry.morphAttributes?.position && o.geometry.groups.length < 2 && o.geometry.drawRange.count === Infinity) { const g = o.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3; if (n > min) L.push(o); } });
  const hecho = new Map(); let trozos = 0;
  for (const o of L) { let P = hecho.get(o.geometry); if (!P) { const g = o.geometry, p = g.attributes.position, ix = g.index, n = (ix ? ix.count : p.count) / 3, at = i => ix ? ix.getX(i) : i, C = new Map();
      for (let t = 0; t < n; t++) { const a = at(t * 3), b = at(t * 3 + 1), c = at(t * 3 + 2), k = Math.floor((p.getX(a) + p.getX(b) + p.getX(c)) / 3 / celda) + '|' + Math.floor((p.getY(a) + p.getY(b) + p.getY(c)) / 3 / celda) + '|' + Math.floor((p.getZ(a) + p.getZ(b) + p.getZ(c)) / 3 / celda); let l = C.get(k); if (!l) C.set(k, l = []); l.push(a, b, c); }
      P = []; if (C.size > 1) for (const l of C.values()) { const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(new THREE.BufferAttribute(p.count > 65535 ? new Uint32Array(l) : new Uint16Array(l), 1)); const bx = new THREE.Box3(), v = new THREE.Vector3(); for (const i of l) bx.expandByPoint(v.fromBufferAttribute(p, i)); q.boundingBox = bx; q.boundingSphere = bx.getBoundingSphere(new THREE.Sphere()); P.push(q); }
      hecho.set(g, P); }
    if (!P.length) continue; o.geometry = P[0]; trozos += P.length;
    for (const q of P.slice(1)) { const h = new THREE.Mesh(q); for (const k of ['material', 'castShadow', 'receiveShadow', 'customDepthMaterial', 'renderOrder', 'onBeforeRender', 'userData', 'layers']) Object.defineProperty(h, k, { get: () => o[k], set() { }, configurable: true }); h.name = o.name; h.matrixAutoUpdate = false; o.add(h); } }
  return [L.length, trozos]; }
