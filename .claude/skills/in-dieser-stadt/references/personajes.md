# Personajes — paso a paso para que queden bien

Código real: `pieces/weihnacht/src/wevolk.js` (reparto del último vídeo), `../motor/src/engine.js` (`character`, `faceTexture`), `../motor/src/props.js` (`mk`, `hairS`, accesorios), `../motor/src/vivo.js` (caras del kit), `../motor/recursos/recursos.js` (pelo 3D). Kits y caras: [../kits/README.md](../kits/README.md).

## 1. Diseñar antes de programar (en la cabecera del archivo `src/<x>volk.js`)
Por cada personaje, una línea: **nombre alemán, edad, papel, color dominante, prenda principal, accesorio que lo identifica, pelo, cara**. Ejemplo real:
> Theo (yo, 9): piel clara con mejillas rojas de frío, casco de bici ROSA con rejillas y visera, chaqueta acolchada azul petróleo con cremallera, bufanda de rayas, manoplas, pantalón de nieve gris, botas. Pelo castaño claro asomando bajo el casco.

Reglas: cada personaje **distinto** (silueta, color, accesorio) y distinto del vídeo de referencia; protagonista con color fuerte que se lea en pequeño; villano con accesorio grande (chistera, corona, gafas); niños con `scale` .6–.8, adultos 1, gigantes/Papá Noel 1,2+.

## 2. Construir con `mk(scene, spec, [accesorios])`
```js
export function makeTheo(scene) {
  const o = mk(scene, S({
    seed: 9601, scale: .8,                         // seed único (parpadeo y balanceo distintos); tamaño
    skin: 0xfadcc8,                                // piel (varía tonos en el reparto)
    shirt: 0x1a6a7a, shirt2: 0x1a6a7a, cuffs: 0x0e4a56,   // torso, mangas, puños
    pants: 0x6a6e78, shoes: 0x5a3a22, sole: 0x2a1a10, gloves: 0xd8202a,
    hair: 0xb07a4a, hairBuild: hairS(0xb07a4a, 'fringe'),  // pelo de bloques (o pelo 3D, §4)
    torsoDetail: puffer(0x1a7a8a),                 // ropa detallada encima del torso
    face: { iris: '#4a7aa8', browColor: '#9a6a3a', blush: 1, freckles: 1 } }),
    [o => { o.props.helmet = bikeHelmet(o.head); }]);   // accesorios (se guardan en o.props)
  scarf(o, 0xffd23f, 0x2a6ad8); return o; }
```
Campos del `spec`: `seed scale skin shirt shirt2 shirtMap cuffs sleeveShort pants shorts socks shoes sole belt noBelt gloves skirt apron apronBow hair hairBuild headScale torsoDetail face`.

## 3. Ropa con detalle (lo que más sube la calidad)
- **Texturas de tela por canvas** (`canvasTex`): rayas (`stripesT`), acolchado (`quiltT`), punto (`knitT`), cuadros, estampados. Con `M(textura)`.
- **`torsoDetail`** = piezas encima del torso: cremallera, solapas, abrigo abierto con camiseta (`openCoat`), botones, bolsillos, cinturón con hebilla, banda de alcalde, delantal, logos inventados.
- Prendas: bufanda con puntas (`scarf`), gorro con pompón (`beanie`), orejeras, falda/Dirndl (`skirt`, `apron`), pantalón corto + calcetines, guantes.
- Ropa estampada tipo Roblox: `recursos/roblox/outfits/*/shirt.webp|pants.webp` como `shirtMap`.
- Materiales: plástico satinado (roughness .5–.7); cascos/joyas con `MeshPhysicalMaterial` y clearcoat; piel/lana roughness 1.

## 4. Pelo
- De bloques: `hairS(color, estilo)` con `plain spiky fringe swoop curly long pony bun bald`; extras `pigtails`, `ponyTail`, `bun`.
- **3D de verdad (mejor)**: `await loadPelos()` y `ponPelo(ch, id, { tint, y, scale })` con 28 mallas (`recursos/roblox/hair/`: despeinado, liso, flequillo, punk, melena rubia, skater…). Pon `hairBuild: () => {}` para quitar el de bloques.
- Gorros/cascos tapan el pelo: deja asomar un mechón.

## 5. Caras
- **Cara dibujada** (`face`): `iris browColor brows browY eyes eyeY lid look mouth mouthY lips blush freckles bags skin`.
- **Caras del kit** (`kitFace(ch, estilo)`): `plain hero girl kid mustache villain hero_blood` (`src/caras/*_eyes.png`, `*_mouth.png`).
- **Decals Roblox** extra: `recursos/roblox/faces/` (Angry, Blush, TearDrop, AngryBlink…).
- En cada plano: `cara(ch, T, { expr })` con `happy sad shock angry smug worried tired determined sus cry scared warm grin talk`; ojos `normal wide half closed happy squint side_l side_r terror`; bocas `flat smile open_smile laugh frown o talk talk_wide grimace`. La emoción **cambia con la frase**.
- Hablar: `talk(ch, T, a, b)`. Parpadeo y miradas: automáticos (`eyesAlive`).

## 6. Accesorios
`props.js`: `glasses mustache cap shades headphones topHat` + los de cada pieza (`crown`, `bikeHelmet`, `santaHat`, `santaBeard`, cadena de alcalde, mochila, megáfono). Añádelos al grupo de la cabeza (`o.head`) o del tronco (`o.spine`) y guárdalos en `o.props` para mostrarlos u ocultarlos por plano.

## 7. Extras y multitudes
Solo personajes Roblox reales con variación aleatoria de ropa, piel, pelo y gorro (`makeKind`, `makeElter`, `makeExtra`) colocados con `crowdAt`/`treeCrowd` y un modo cada uno (`walk talk wave cheer idle`). Nunca bloques instanciados.

## 8. Comprobar antes de usarlo en planos
- Plano de prueba frontal, perfil y espalda (`onFace`, `onBody` con yaw 0, 1,5, 3,1) con luz de día y de noche.
- Mira: proporciones, que nada atraviese la cabeza o el torso, que el pelo asiente, que la cara se lea a tamaño de móvil, que los colores no se pierdan de noche, contornos (`outline` 3).
- Escala relativa: niño junto a adulto y al protagonista.
