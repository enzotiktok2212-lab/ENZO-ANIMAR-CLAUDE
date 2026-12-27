import { THREE, clamp, lerp, V, canvasTex, RNG } from './engine.js';
import { G } from './figur.js';
const leer = n => sc => { const g = G(sc); g.name = n; return { g }; };
export const baueDraussen = sc => ({ ...leer('D')(sc), zeit() {} }), baueStrasse = sc => ({ ...leer('S')(sc), efeuAuto: { userData: {} }, efeuHaus: { userData: {} } }), baueHausflur = sc => ({ ...leer('H')(sc), D: new THREE.Group(), K: new THREE.Group() }), bauePraxis = leer('P'), baueKlinik = leer('K'), baueSchacht = sc => ({ ...leer('X')(sc), C: new THREE.Group() });
