// Recursos compartidos (CC0/MIT) para el motor three.js de «In dieser Stadt».
// En la pieza: `ln -s ../../recursos recursos` y en serve.mjs añade los tipos .exr/.hdr/.webp.
// Uso:
//   import { loadEnv, cloudLayer, relieve } from '../recursos/recursos.js';
//   const ENV = await loadEnv(renderer, ['apartment','sunset','city']);   // PMREM listos
//   scene.environment = ENV.apartment; scene.environmentIntensity = .6;
//   const n = await relieve('adoquin', 6);  m.normalMap = n; m.normalScale.set(.6,.6);
//   const nubes = await cloudLayer({ n: 26, y: 260, r: 900, color: 0xffffff }); scene.add(nubes.group); nubes.update(t, camera);
import * as THREE from 'three';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

const BASE = new URL('./', import.meta.url).href;

// HDRI de iluminación (512×256 EXR de pmndrs/assets y 1k HDR de three.js, origen Poly Haven, CC0)
export const HDRI = {
  // exteriores
  sky: 'hdri/sky.exr', park: 'hdri/park.exr', city: 'hdri/city.exr', forest: 'hdri/forest.exr',
  dawn: 'hdri/dawn.exr', sunrise: 'hdri/sunrise.exr', sunset: 'hdri/sunset.exr', night: 'hdri/night.exr',
  bridge: 'hdri/bridge.exr', esplanade: 'hdri/esplanade.exr', venice: 'hdri/venice.exr',
  // interiores
  apartment: 'hdri/apartment.exr', lobby: 'hdri/lobby.exr', hall: 'hdri/hall.exr', studio: 'hdri/studio.exr',
  warehouse: 'hdri/warehouse.exr', workshop: 'hdri/workshop.exr', lab: 'hdri/lab.exr',
  // 1k (más detalle en reflejos)
  venice_sunset: 'hdri/venice_sunset_1k.hdr', quarry: 'hdri/quarry_01_1k.hdr', moonless_golf: 'hdri/moonless_golf_1k.hdr',
  overpass: 'hdri/pedestrian_overpass_1k.hdr', spruit_sunrise: 'hdri/spruit_sunrise_1k.hdr', blouberg_sunrise: 'hdri/blouberg_sunrise_2_1k.hdr',
};

export async function loadHDR(name) {
  const f = HDRI[name] || name;
  const L = f.endsWith('.exr') ? new EXRLoader() : new RGBELoader();
  const t = await L.loadAsync(BASE + f); t.mapping = THREE.EquirectangularReflectionMapping; return t;
}
// Devuelve { nombre: texturaPMREM } para scene.environment (y la equirect original en .raw[nombre] para fondos).
export async function loadEnv(renderer, names) {
  const pm = new THREE.PMREMGenerator(renderer); pm.compileEquirectangularShader();
  const out = { raw: {} };
  for (const n of names) { const eq = await loadHDR(n); out.raw[n] = eq; out[n] = pm.fromEquirectangular(eq).texture; }
  pm.dispose(); return out;
}

// Relieves (normal maps tileables 512², pmndrs/assets, MIT). Nombre → archivo.
export const NORMALES = {
  yeso: '0000', corteza: '0001', piedra: '0002', roca: '0003', madera_h: '0004', acantilado: '0005', yeso_roto: '0006',
  pliegues: '0007', chapa: '0008', adoquin: '0009', grava: '0010', tablas: '0011', tablas2: '0012', escalones: '0013',
  arrugado: '0014', asfalto: '0015', ondulado: '0016', rugoso: '0017', cuero: '0018', corteza_v: '0019', puntos: '0020',
  tela: '0021', abedul: '0022', panel: '0023', barro_seco: '0024', baldosas: '0025', guijarros: '0026', escamas: '0027', aspero: '0028',
};
const TL = new THREE.TextureLoader(), NC = new Map();
export async function relieve(name, rep = 4) {
  const k = name + ':' + rep; if (NC.has(k)) return NC.get(k);
  const t = await TL.loadAsync(BASE + 'texturas/normales/' + (NORMALES[name] || name) + '.webp');
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; NC.set(k, t); return t;
}
// Aplica relieve a todos los MeshStandardMaterial de un grupo cuyo color/nombre cumpla `filtro`.
export function conRelieve(root, tex, fuerza = .5, filtro = () => true) {
  const seen = new Set();
  root.traverse(o => { const m = o.material; if (!o.isMesh || !m || !m.isMeshStandardMaterial || seen.has(m) || !filtro(o, m)) return;
    seen.add(m); m.normalMap = tex; m.normalScale.set(fuerza, fuerza); m.needsUpdate = true; });
}

// Nubes volumétricas falsas: sprites de nube suave (pmndrs cloud.webp) en capas, con deriva lenta.
// Deterministas (seed) → cada fotograma igual en cada render.
export async function cloudLayer(o = {}) {
  const { n = 24, y = 240, r = 900, spread = 120, size = [160, 320], color = 0xffffff, opacity = .85, seed = 7, drift = 4, shade = 0xc9d3e0 } = o;
  const tex = await TL.loadAsync(BASE + 'texturas/nube.webp'); tex.colorSpace = THREE.SRGBColorSpace;
  let s = seed >>> 0; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const group = new THREE.Group(); const items = [];
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, d = r * (.35 + .65 * Math.sqrt(rnd()));
    const puffs = 3 + Math.floor(rnd() * 4), cl = new THREE.Group();
    cl.position.set(Math.cos(a) * d, y + (rnd() - .5) * spread, Math.sin(a) * d);
    for (let k = 0; k < puffs; k++) {
      const top = k < puffs / 2;  // la parte de arriba más clara, la de abajo en sombra
      const m = new THREE.SpriteMaterial({ map: tex, color: top ? color : shade, transparent: true, opacity: opacity * (.6 + .4 * rnd()), depthWrite: false, fog: false });
      const sp = new THREE.Sprite(m); const sz = size[0] + rnd() * (size[1] - size[0]);
      sp.scale.set(sz * (1.2 + rnd() * .6), sz * (.55 + rnd() * .25), 1);
      sp.position.set((rnd() - .5) * sz * 1.4, (top ? .18 : -.12) * sz + (rnd() - .5) * sz * .15, (rnd() - .5) * sz * .6);
      sp.material.rotation = (rnd() - .5) * .5; sp.renderOrder = -1; sp.userData.noOutline = true; cl.add(sp);
    }
    group.add(cl); items.push({ cl, x0: cl.position.x, v: drift * (.6 + rnd() * .8) });
  }
  const sprites = []; group.traverse(o => o.isSprite && sprites.push(o));
  return { group, sprites, update(t) { for (const it of items) it.cl.position.x = it.x0 + it.v * t; } };
}
// El GTAO pinta los sprites de negro (los dibuja en su pase de normales): se esconden solo durante ese pase.
// ocultarEnAO(ao, () => [...nubes.sprites, ...humo]);
export function ocultarEnAO(ao, lista) {
  const r0 = ao.render.bind(ao);
  ao.render = (...a) => { const vis = []; for (const s of lista()) if (s.visible) { vis.push(s); s.visible = false; } const r = r0(...a); for (const s of vis) s.visible = true; return r; };
}

// ---------- Pelo 3D de verdad (mallas de pelo tipo Roblox del plugin roblox-shorts: recursos/roblox/hair) ----------
// const P = await loadPelos(['12401269941', '15394571184']);
// const ch = character(scene, { ..., hairBuild: () => {} });   // sin el pelo de bloques
// ponPelo(ch, '12401269941', { tint: 0x8a4a22 });               // tint opcional (multiplica la textura)
// Nombres: PELOS (id → nombre) tras loadPelos.
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
export const PELOS = {}; let HIDX = null; const HC = {};
const HEAD_ATT = { LegacyHat: [0, .5, 0], HairAttachment: [0, .6, 0], HatAttachment: [0, .6, 0], FaceCenterAttachment: [0, 0, 0], FaceFrontAttachment: [0, 0, -.6] };
export async function loadPelos(ids = null) {
  HIDX ??= await fetch(BASE + 'roblox/hair/index.json').then(r => r.json());
  for (const [k, v] of Object.entries(HIDX)) PELOS[k] = v.name;
  ids ??= Object.keys(HIDX); const L = new GLTFLoader();
  await Promise.all(ids.filter(id => HIDX[id] && !HC[id]).map(async id => {
    const g = (await L.loadAsync(BASE + 'roblox/hair/' + HIDX[id].file)).scene; const fill = [];
    g.traverse(o => { if (!o.isMesh) return; const m = o.material;
      o.material = new THREE.MeshStandardMaterial({ map: m.map ?? null, color: m.map ? 0xffffff : 0x5b3a26, roughness: .55, alphaTest: .08, side: THREE.DoubleSide });
      if (o.material.map) o.material.map.colorSpace = THREE.SRGBColorSpace; o.castShadow = true; o.userData.noOutline = true;
      // capa interior maciza del color medio de la textura (tapa los huecos entre mechones)
      let col = '#4a3020'; const img = o.material.map?.image;
      if (img) { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'); x.drawImage(img, 0, 0, 64, 64); const d = x.getImageData(0, 0, 64, 64).data; let r = 0, gg = 0, b = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 160) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; } if (n) col = `rgb(${Math.round(r / n * .85)},${Math.round(gg / n * .85)},${Math.round(b / n * .85)})`; }
      const inner = new THREE.Mesh(o.geometry, new THREE.MeshStandardMaterial({ color: col, roughness: .8 })); inner.userData.noOutline = true; inner.userData.hairFill = true; fill.push([o, inner]); });
    for (const [o, inner] of fill) { o.geometry.computeBoundingBox(); const c = o.geometry.boundingBox.getCenter(new THREE.Vector3()); inner.position.copy(o.position).add(c.multiplyScalar(.035)); inner.scale.copy(o.scale).multiplyScalar(.965); inner.rotation.copy(o.rotation); o.parent.add(inner); }
    HC[id] = g; }));
  return PELOS;
}
export function ponPelo(ch, id, o = {}) {
  const info = HIDX?.[id], src = HC[id]; if (!info || !src) return null;
  const hs = ch.spec.headScale || 1, k = (o.scale ?? 1.1) * hs;          // nuestra cabeza (1,32) frente a la de Roblox (1,2)
  const g = src.clone(true), pivot = new THREE.Group();
  if (o.tint != null) g.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.multiply(new THREE.Color(o.tint)); } });
  const [mn, mx] = info.bbox, bx = mx.map((v, i) => v - mn[i] || 1);
  const sc = info.meshClass === 'MeshPart' && info.size ? info.size.map((v, i) => v / bx[i]) : info.scale ?? [1, 1, 1];
  g.scale.set(...sc); const ha = HEAD_ATT[info.attachName], off = info.offset ?? [0, 0, 0];
  let p = ha ? [ha[0] - info.attach[0] + off[0], ha[1] - info.attach[1] + off[1], ha[2] - info.attach[2] + off[2]]
             : [-(mn[0] + mx[0]) / 2 * sc[0], .35 - (mn[1] + mx[1]) / 2 * sc[1], -(mn[2] + mx[2]) / 2 * sc[2]];
  if (info.nudge) p = p.map((v, i) => v + info.nudge[i]);
  if (info.meshClass === 'MeshPart') p = p.map((v, i) => v - (mn[i] + mx[i]) / 2 * sc[i]);
  if (info.flip) { g.rotation.x = Math.PI; p[1] += (mn[1] + mx[1]) / 2 * sc[1] * 2; }
  p[1] += .12 + (o.y ?? 0); g.position.set(...p);
  pivot.add(g); pivot.rotation.y = Math.PI + (info.turn ?? 0) * Math.PI / 180;
  pivot.scale.setScalar(k); pivot.position.set(0, .64 * hs, 0); ch.head.add(pivot); ch.props.pelo = pivot; return pivot;
}
