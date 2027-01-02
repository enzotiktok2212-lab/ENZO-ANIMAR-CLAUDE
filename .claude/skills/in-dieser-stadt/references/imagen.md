# Imagen

## Acabado
- 1080×1920, supermuestreo ×1,5, AO, sombras de 4096, etalonaje: saturación ≈1,14, nitidez .6, viñeta ≈.28. **Bloom apagado.**
- **Lo principal, nítido siempre.** El usuario lo ha pedido muchas veces: sin halos, sin brillos que laven la imagen, sin desenfoque. El desenfoque de zoom dura solo los fotogramas del golpe.
- La luz cuenta la historia: que cambie de la mañana a la noche con la trama. Cada vídeo, otro lugar y otra hora.
- Sombras visibles y coherentes con el sol del cielo. Si una sombra (farola, guirnalda, visera) cae en la cara y parece barba, mueve `az` en ese plano.
- Fondos llenos y con vida: casas, colinas, gente lejana, hojas, humo, pájaros. Nunca horizonte vacío ni «puro monte».
- Materiales: PBR en suelos, tejados, paredes y ropa. Repetición orientativa: calle 40–60, tejado 2–6, fachada 1–3. Con tinte, usa texturas claras.

## Fallos que solo se ven en calidad final (AO encendido)
Antes de repartir el render, saca 3 fotogramas por plano **con AO y a tamaño completo**. Las hojas rápidas (`ao=0`) no los enseñan.

| Se ve | Causa | Arreglo |
|---|---|---|
| nube, humo o vaho negro, o figuras «en relieve» sobre él | la AO dibuja sombra de contacto en láminas | `userData.noAO = true`, o `ao.blendIntensity = 0` en ese plano |
| mancha en un reloj o un cartel | material transparente: hereda la sombra de detrás | superficies opacas con `transparent: false` |
| sombra fantasma de algo recortado | la pasada de AO no conoce el recorte | `klipp()` de `hochzeit` pone el recorte también ahí; `geist.mjs` los encuentra |
| pieza negra | malla con las caras invertidas (perfil de arriba abajo) | invierte el orden de los puntos |
| puntas y aristas negras en montañas | AO a mucha distancia | `AO(r)` ya corta a `r × 118` |
| bloques verdes o azules | un NaN en un píxel, que el brillo extiende | limpiar NaN antes del brillo (hecho en `engine.js`); `fallos.py` los busca |
| rayas de luz en un interior | el sol se cuela por rendijas del techo | tapa invisible desde dentro |

## Lado Minecraft (petición del usuario en `haelfte`: lo más parecido posible)
- Texturas de 16×16 con filtro sin suavizar, bloque = 2,8 unidades, muñeco de 32 px (cabeza 8×8×8, tronco 8×12×4), capas en relieve de 1 px para gorro, pelo y ropa.
- Lo que lo hace creíble: esquinas oscurecidas por vértice, nubes planas, antorchas con luz cálida real, nieve por capas y restos en cubitos al romper algo. Resplandor de las antorchas, mínimo.
- Las texturas se dibujan en código; no se copian las del juego.

## Fallos de encuadre más repetidos
- Cámara **dentro** de casa, coche, mesa o árbol: imagen negra o de un color. Comprueba también **5 fotogramas después de empezar y 5 antes de acabar** el plano.
- Mano, pompón, zapato o brazo rozando el borde. Personaje debajo del subtítulo.
- Un brazo, un cartel o unas gotas delante de la cara. Dos personajes que se atraviesan.
- Cartel cortado por su marco: míralo a tamaño real.
- Las poses `mund` y `backen` de frente y desde abajo pueden parecer un gesto obsceno (un dedo suelto junto a la cara): usa puños al pecho.
- Una mano abierta vista de canto parece un solo dedo: en `jubel` la palma gira hacia delante (`wLy`/`wRy` en `leben.js` de `knochen`) y `backen` va con puños.
- Un objeto suelto que parece otra cosa (una mano gigante sin brazo parece un tercer brazo).
- Líquidos o vaho junto a la boca, o de color crema: hazlos azulados y a un lado.
- Halos y carteles que miran a la cámara: oriéntalos **después** de colocar la cámara; si no, saltan en el render repartido.

## Lecciones de `knochen`/`vertebra` (1-1-2027)
- **Efectos de cine** en `pieces/knochen/src/p/0_zy_kino.js`: `tensao` (viñeta que respira, frío, latido), `impacto` (destello, onda, aberración), `haces`, `flare`, `memoria`. Solo en los planos que lo piden.
- Todo interior de día necesita `sh(...)`: sin él, el sol hereda la posición del plano anterior y la luz cambia entre trozos del render.
- Un hueso del cuerpo no puede parecer el de un perro: aquí es una vértebra.
- Un número en la pantalla gigante se tapa fácil con el personaje: cámara a la altura de la cabeza y el número encima.
- `rahm` no evita muebles: revisa 3 momentos de cada plano con mesa, frutero o banco de trabajo cerca.
- Antes de renderizar, mira si ya existen ramas `claude/<pieza>-render-*` de otro vídeo con el mismo nombre; si las hay, cambia `nombre` en `pieza.json`.
