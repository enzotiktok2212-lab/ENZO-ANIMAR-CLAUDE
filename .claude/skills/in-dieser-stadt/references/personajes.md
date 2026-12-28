# Personajes

Siguen siendo **bloques estilo Roblox**, muy bien hechos: el usuario no quiere humanos realistas ni que cambien las caras de siempre. Modelos para copiar: `../motor/actual/src/besetzung.js` (Vito, Svea, Marit, yo) y `leute.js` (familia, abuelos, tenderos, perro, vecinos).

## 1. Diseña antes de programar
Una línea por personaje en la cabecera del archivo: nombre, edad, papel, **color propio**, prenda, accesorio que lo identifica, pelo y mirada. Por ejemplo:
> Marit, 14: piel morena, pelo rizado oscuro, chaqueta violeta abierta, peto vaquero, bufanda turquesa, botas ámbar; mirada directa.

- Se tienen que distinguir en silueta y en pequeño. Nadie repetido ni parecido al del original.
- **Protagonista** con carácter (rebelde, competitivo), color fuerte y una marca: ceja partida, tirita, mochila rara.
- Villano con un objeto grande. Vecinos con ropa de oficio.
- Cara bonita, ojos grandes y abiertos, sobre todo si va a salir en la portada.

## 2. Constrúyelo
```js
export function macheJonte(sc) {
  const t = stoff(0x2f6be0, 'jersey'), h = stoff(0x2a3350, 'denim');
  const f = figur(sc, { seed: 311, scale: .9, hs: 1.1,              // semilla única · tamaño · tamaño de la cabeza
    haut: 0xf3c7a4, hautCss: '#f3c7a4',                              // piel: los dos, iguales
    oben: t, unten: h, paspel: stoff(0xffffff), kragen: 0,          // telas de arriba y abajo, ribete, cuello
    schuh: ['turn', 0xffc21c, 0xffffff],                             // turn haus schuh flip bar hase tatze
    gesicht: { iris: '#4a7ab8', braue: '#6b4426', sommer: 4 },      // sommer: pecas · wimpern: pestañas · lippen
    pelo: ['8169113830', { scale: 1.1 }], kappe: 0x7a4a2a });       // malla de pelo (kits/pelos-index.json)
  haarStil(f, 0x7a4a2a, { spitze: 0xb07a45 });                       // mechones, puntas claras, inercia
  kapuze(f, t); return f; }
```
Alta en `main.js`: `const jonte = rolle('Jonte', macheJonte);`

- **Telas** `stoff(color, tipo)`: `jersey strick denim fleece samt`; estampado propio con `muster`. Brillo: `lack`, `leder`.
- **Prendas y accesorios** (`leute.js`): `kapuze latzhose schuerze traeger fliege rock weste bart dutt brille schnurrbart zopf winter`; gorro de lana con pompón `wollmuetze` (`blume.js`); bufanda `schal` (`besetzung.js`).
- **Piezas sueltas**: `teil(padre, ancho, alto, fondo, material, x, y, z)`, `kugel`, `rohr`, `dreh`. Costuras, botones, cremalleras y parches son lo que más sube la calidad.
- **Que se mueva**: `haeng(ch, pieza, retraso)` da inercia a pelo, bufanda, mochila, pendientes.
- Falda o delantal: `rock` / `schuerze` + `decken`, para que las piernas no atraviesen la tela.
- Tallas: niño .6–.92, adulto 1. Persona adulta ≈ 4,7 unidades.

## 3. Que actúe
- Todo el cuerpo: la cadera manda, el pecho la sigue y la cabeza llega la última. `koerper()` lo hace solo; no lo apagues salvo en portadas.
- Preparación → acción → reacción dentro del mismo plano, y la cara cambia con la emoción de la frase.
- Coherente con lo que se dice y con lo que tiene en la mano. Quien habla mueve los labios (`rede: true`).
- Desfasa a los vecinos: nunca todos con el mismo gesto a la vez.

- Coger aire (`atem`) infla el pecho y tapa chalecos y camisas abiertas: con ropa encima, `atem` ≤ .6 (`enzo`).

## 4. Compruébalo
Hoja de frente, perfil y espalda, y otra solo con las caras de todo el reparto. Mira que nada atraviese cabeza o torso, que el pelo asiente, que la cara se lea en pequeño y que los colores no se pierdan de noche.

Multitudes: siempre personajes de verdad (`volk`, `masse`), nunca bloques simples.

Evita tiritas, palitos o piezas finas junto a la boca de un niño: en miniatura parecen un cigarrillo (`sonnen`). Bajo un bigote, sube el bigote y amplía la boca con `ges.sp.mundG` para que un grito se lea.
