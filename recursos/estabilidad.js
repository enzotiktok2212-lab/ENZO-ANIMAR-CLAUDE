// Sin fallos gráficos (técnicas de roblox-shorts v3.8, adaptadas):
//  antiParpadeo(scene)  — z-fighting: donde dos superficies comparten plano (cartel en fachada, alféizar, alfombra, marco),
//                         la pieza más fina/pequeña se dibuja siempre delante (polygonOffset por tamaño). Llamar cada fotograma
//                         (solo trabaja con mallas nuevas) o una vez tras construir el mundo.
//  cieloSigue(scene, camera) — la cúpula del cielo (userData.sky) se centra en la cámara: nunca corta casas ni calles lejanas.
//  estabilidad(scene, personajes, plano, t, camera) — revisión: avisa de lo que aparece/desaparece de golpe dentro de un plano
//                         (POP) y de saltos de personas o de cámara entre fotogramas (JUMP). Devuelve una lista de textos.
//  Cámara: near 0,3 como mínimo (más precisión de profundidad = menos temblor) → camara.near = .3 al crearla.
import * as THREE from 'three';

export const rangoParpadeo = sz => { const thin = Math.min(sz.x, sz.y, sz.z), big = Math.max(sz.x, sz.y, sz.z); if (big >= 2000) return 0;
  const t = thin < .03 ? 7 : thin < .06 ? 6 : thin < .12 ? 5 : thin < .2 ? 4 : thin < .35 ? 3 : thin < .6 ? 2 : thin < 1.2 ? 1 : 0,
    b = big < 1.5 ? 5 : big < 3 ? 4 : big < 6 ? 3 : big < 12.5 ? 2 : big < 30 ? 1 : 0;
  return 1 + t * 6 + b; };
function rangoDe(o, sz) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const e = o.matrixWorld.elements; o.geometry.boundingBox.getSize(sz);
  sz.set(sz.x * Math.hypot(e[0], e[1], e[2]), sz.y * Math.hypot(e[4], e[5], e[6]), sz.z * Math.hypot(e[8], e[9], e[10])); return rangoParpadeo(sz); }
const offsetMat = (m, r) => { if (!r || !m || (m.transparent && m.depthWrite === false)) return m; const c = m.clone(); c.polygonOffset = true; c.polygonOffsetFactor = -1; c.polygonOffsetUnits = -r; if (m.onBeforeCompile) c.onBeforeCompile = m.onBeforeCompile; return c; };
// esPersona(o): true para raíces de personaje (se saltan: se mueven y no comparten planos con el decorado)
export function antiParpadeo(scene, esPersona = o => !!(o.userData.castRoot || o.userData.person || o.userData.vehicle)) {
  const own = (scene.userData.afOwn ??= new Map()), sz = new THREE.Vector3(); let nuevo = false;
  scene.traverse(o => { if (o.isMesh && !o.userData.af) nuevo = true; }); if (!nuevo) return; scene.updateMatrixWorld(true);
  scene.traverse(o => { if (!o.isMesh || o.userData.af) return; o.userData.af = true;
    if (!o.material || o.userData.sky || o.userData.isOutline || o.isInstancedMesh) return;
    for (let q = o; q; q = q.parent) if (esPersona(q)) return;
    let r = rangoDe(o, sz); if (!r) return;
    const p = o.getWorldPosition(new THREE.Vector3()); r = r * 8 + (Math.abs(Math.round(p.x * 7.31 + p.y * 3.17 + p.z * 5.93 + sz.x * 1.7 + sz.z * 2.3)) % 8);   // desempate por sitio
    const one = m => { if (!m || m.polygonOffset) return m; const k = m.uuid + ':' + r; if (!own.has(k)) own.set(k, offsetMat(m, r)); return own.get(k); };
    o.material = Array.isArray(o.material) ? o.material.map(one) : one(o.material); });
}
export function cieloSigue(scene, camera) {
  if (!scene.userData.skies) { const a = []; scene.traverse(o => { if (o.userData.sky) a.push(o); }); scene.userData.skies = a; }
  const p = camera.getWorldPosition(new THREE.Vector3());
  for (const d of scene.userData.skies) { if (!d.parent) continue; const l = d.parent.worldToLocal(p.clone()); d.position.x = l.x; d.position.z = l.z; d.updateMatrixWorld(true); }
}
const visible = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
let PREV = null;
// personajes: [{ name, root }] (o los ch del motor); vigilar: objetos extra (props, coches). Úsalo en la revisión (mids/rv).
export function estabilidad(scene, personajes, plano, t, camera, vigilar = [], fps = 30) {
  const now = { t, plano, vis: new Map(), pos: new Map(), cam: [camera.position.x, camera.position.y, camera.position.z, camera.fov] }, out = [];
  for (const c of personajes) { const v = visible(c.root); now.vis.set(c.root, [v, c.name || 'personaje']); if (v) now.pos.set(c.root, [c.root.position.x, c.root.position.y, c.root.position.z, c.root.rotation.y, c.name || 'personaje']); }
  for (const o of vigilar) now.vis.set(o, [visible(o), o.name || 'objeto']);
  if (PREV && PREV.plano === plano && Math.abs(t - PREV.t - 1 / fps) < .25 / fps) {
    for (const [o, [v, n]] of now.vis) { const pv = PREV.vis.get(o); if (pv && pv[0] !== v) out.push(`POP: ${n} ${v ? 'aparece' : 'desaparece'} de golpe`); }
    for (const [o, p] of now.pos) { const q = PREV.pos.get(o); if (!q) continue; const d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), giro = Math.abs((((p[3] - q[3]) * 180 / Math.PI) % 360 + 540) % 360 - 180);
      if (d > .9 * (30 / fps)) out.push(`JUMP: ${p[4]} se mueve ${d.toFixed(2)} en un fotograma`);
      if (giro > 25) out.push(`JUMP: ${p[4]} gira ${Math.round(giro)}° en un fotograma`); }
    const d = Math.hypot(now.cam[0] - PREV.cam[0], now.cam[1] - PREV.cam[1], now.cam[2] - PREV.cam[2]);
    if (d > 1.2) out.push(`JUMP: la cámara salta ${d.toFixed(2)} en un fotograma`);
    if (Math.abs(now.cam[3] - PREV.cam[3]) > 3) out.push(`JUMP: el zoom salta ${Math.abs(now.cam[3] - PREV.cam[3]).toFixed(1)}° en un fotograma`);
  }
  PREV = now; return out;
}
