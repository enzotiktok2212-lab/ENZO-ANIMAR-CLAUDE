// lienzo que se redibuja solo cuando cambia su clave + móvil
import { THREE, box } from './engine.js';
import { G, shade } from './vshaus.js';
const ph = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, ...o });
export function schirm(w, h, pw, ph_, em = .4) { const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph_; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: em, roughness: .5 })); let key = null; m.set = (k, fn) => { if (k === key) return; key = k; const c = cv.getContext('2d'); c.save(); c.clearRect(0, 0, pw, ph_); fn(c, pw, ph_); c.restore(); t.needsUpdate = true; }; return m; }
export function handy(p) { const g = G(p); box(1.5, 2.7, .2, ph(0x14161e, { roughness: .2, clearcoat: 1 }), .1, g, 0, 0, 0); const S = schirm(1.32, 2.4, 264, 480, 1); S.position.z = .115; g.add(S); g.S = S; return shade(g); }
