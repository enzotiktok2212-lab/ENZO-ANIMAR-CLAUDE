# Análisis de 3 referencias: shorts animados de "lore" (Juegos del Hambre)

Los tres videos son **explicadores narrados de lore** en inglés, verticales 9:16 (720×1280, 30 fps), de 2 a 3 minutos. Cada uno cuenta **cómo ganó un vencedor poco conocido** de unos Juegos del Hambre:

| # | Video | Duración | Tema | Escenas (detección automática) | Plano medio |
|---|---|---|---|---|---|
| V1 | Wiress, 49.º Juegos | 1:56 | ganó "sentada en una roca", arena de espejos | 23 cortes duros (+ muchos movimientos de cámara continuos) | 5,0 s (mediana 3,7 s) |
| V2 | Beetee, 34.º Juegos | 2:07 | electrocutó a 6 tributos en una ciudad inundada | 36 | 3,5 s (mediana 3,0 s) |
| V3 | 25.º Juegos, 1.er Vasallaje | 2:53 | Linsey Reed, ciudad construida para destruirse | 65 | 2,7 s (mediana 2,5 s) |

Medidas tomadas con PySceneDetect, ffmpeg (EBU R128) y OCR de los subtítulos. Los guiones completos se reconstruyeron leyendo los subtítulos quemados con OCR (la descarga del modelo de transcripción estaba bloqueada en este entorno).

---

## 1. Lo visual

### Lo que comparten los tres (la fórmula)

1. **Ilustración vectorial 2D plana, nada de 3D ni de video real.** Formas limpias, degradados suaves, cero contorno negro. Se puede hacer todo por código (canvas/SVG).
2. **Personajes casi siempre en silueta o semi-silueta.** No hay caras detalladas ni sincronía de labios. El personaje se reconoce por **un solo rasgo** (las gafas redondas de Beetee, el pelo de Wiress, el uniforme blanco de los agentes de la paz). Animar es barato: caminar, saltar, señalar, caer.
3. **El fondo es el que cuenta la historia.** Cada video tiene **un mundo con una idea visual fuerte**: espejos y cristales (V1), ciudad inundada de noche con focos (V2), ciudad de ladrillo que se destruye (V3). Los personajes son pequeños frente al decorado: así se lee la escala.
4. **Subtítulos palabra por palabra, siempre en el mismo sitio** (~70–78 % de la altura, sobre el tercio inferior), 1 a 4 palabras a la vez, cambiando con la voz. **Una palabra clave en amarillo/dorado** (#F5C542 aprox.), el resto en blanco, con sombra o borde oscuro.
5. **Un rótulo pequeño fijo arriba** que dice dónde y cuándo estamos: `● LIVE · THE 49TH HUNGER GAMES · DAY 1`, `34TH HUNGER GAMES · NIGHT 3`. Imita una transmisión de TV del Capitolio y da contexto sin gastar narración.
6. **Gráficos tipo "infografía de TV" metidos en la escena:** contadores (`KILLS: 0`, tributos restantes `24 → 13 → 2`), números sobre cada personaje (`1 2 3 4 5 6`), mapas cenitales de la arena con líneas de luz, tablas de apuestas (`ODDS TO WIN`), marcadores de altura del agua (`+3 FT`, `-3 FT`), etiquetas sobre objetos (`THE CORNUCOPIA`, `CAREERS`, `MENTOR` / `TRIBUTE`), sellos (`TRACED`, `BREACH`).
7. **Tarjetas de título a pantalla completa** en los momentos de cambio: `THE 49TH HUNGER GAMES`, `THE ARENA – A FLOODED CITY FROM BEFORE PANEM`, `VICTOR`, `WIRESS · DISTRICT 3 · 0 KILLS`, `26 YEARS LATER – THE 75TH HUNGER GAMES`.
8. **La imagen siempre ilustra literalmente la frase que se dice.** "seis tributos" → seis figuras numeradas; "suben el agua unos pies" → la línea de agua sube con `+3 FT`; "se ve en diez sitios a la vez" → diez reflejos. Nunca hay una imagen "de relleno".
9. **Movimiento constante aunque no haya corte:** paneos lentos, zoom-in lento (Ken Burns), partículas (lluvia, ceniza, chispas, polvo), luces que parpadean, agua con reflejo, rayos. La pantalla nunca está quieta más de ~1 s.
10. **Al final, el "callback":** V1 cierra con la ruleta-reloj del 75.º Vasallaje ("es la misma Wiress que descubre que la arena es un reloj"); V2 con su hijo en la arena. El último plano conecta con algo que el espectador ya conoce.

### V1 – Wiress (estilo "low-poly de cristal")

- **Paleta:** fría y apagada; azul noche #0B1625, gris azulado #2A3648 / #6F7D8D, hielo #D3DCE0, y amaneceres malva/melocotón #9E878D, #D6B7A7. El acento es el dorado de los subtítulos y un **destello blanco** (la estrella de luz en el cristal).
- **Técnica:** montañas y acantilados de **triángulos low-poly** facetados, el suelo es un **espejo** que refleja todo de forma simétrica, siluetas negras muy pequeñas. Cielo en degradado según la hora (amanecer → día azul → atardecer rosa → noche).
- **Movimiento:** pocos cortes, mucho **movimiento continuo de cámara** (paneo, zoom lento) y cambios de color del cielo para marcar los días. Por eso la detección cuenta solo 23 cortes: el ritmo lo da la cámara, no la tijera.
- **Escenas especiales:** el **mapa táctico azul oscuro** con líneas de luz que rebotan (cuando ella "calcula los ángulos") y escarabajos plateados como puntos brillantes que se funden con el cristal.

### V2 – Beetee (estilo "silueta nocturna con luz de neón")

- **Paleta:** casi negra: #04060B (42 % de la imagen), azul tinta #141B26, gris #2F353F. Acentos: **cian eléctrico** (rayos, cables) y **ámbar/dorado** #EDB44A (focos, títulos, el contorno del protagonista).
- **Técnica:** siluetas negras con **contorno luminoso (rim light)** naranja en el protagonista para separarlo de todos los demás; los otros tributos son siluetas grises o negras sin contorno. Gafas con brillo cian = su "marca".
- **Luz como protagonista:** conos de luz de los focos, halos, rayos animados, reflejos en el agua. El clímax es literalmente **"se apagan todas las luces"**: la imagen pasa a negro con solo el rayo.
- **Recursos de infografía:** números 1–6 sobre los tributos, `NIGHT 3 · DRY ROOFTOPS LEFT 3`, `210 FT OF WIRE`, mapa circular de la arena con radar, flechas `+3 FT`.
- **Tarjetas grandes en tipografía condensada** (`HOW BEETEE WON THE 34TH HUNGER GAMES`, `THE ARENA`, `STREET LEVEL 40 FT UNDER`, `VICTOR`).
- **Cambio de color por acto:** la parte "16 años después" pasa a **rosa/rojo apagado** (pantallas de vigilancia, sellos `TRACED`/`BREACH`) para marcar que es otra época.

### V3 – 25.º Juegos (estilo "flat de ladrillo, cálido")

- **Paleta:** cálida, polvorienta: marrones #664F42, #47302B, #806E61, beige #A09488, naranja óxido #A15733, dorado #E8A44E (la Cornucopia). Fuego y explosiones en naranja; la noche en violeta.
- **Técnica:** ilustración "flat" más detallada que las otras: edificios con ventanas, ladrillo, edificio de justicia con columnas y estandartes. Personajes simples sin rasgos, de pie, con poco movimiento.
- **Objeto ancla:** la **Cornucopia dorada** aparece en casi todos los planos del primer acto; es el punto de referencia del espectador.
- **El ritmo de cortes más rápido** (65 escenas, un corte cada ~2,5 s) porque la historia tiene muchos eventos (sirenas, terremoto, fuego, inundación, tornado).
- **Cada desastre tiene su propio color de pantalla:** sirena = rojo, fuego = naranja, inundación = azul verdoso con burbujas, noche = violeta.
- **Subtítulos en minúscula/frase normal** y tipografía redondeada (tipo Poppins/Nunito Bold), a diferencia de V1/V2 en mayúsculas.

### Tipografías (aproximadas)

| uso | V1 | V2 | V3 |
|---|---|---|---|
| subtítulos | sans gruesa en MAYÚSCULAS (tipo Montserrat ExtraBold) | condensada en MAYÚSCULAS (tipo Bebas Neue / Oswald Bold) | redondeada en frase normal (tipo Poppins SemiBold) |
| títulos | serif elegante (tipo Cinzel / Trajan) "PANEM BROADCAST" | condensada grande | condensada grande |
| rótulo de transmisión | mono/sans diminuta con punto rojo `● LIVE` | sans diminuta | — |

Todas son tipografías libres de Google Fonts o equivalentes.

---

## 2. El guion

### Números

| | V1 | V2 | V3 |
|---|---|---|---|
| palabras | 378 | 351 | 513 |
| velocidad | **196 palabras/min** | **166 palabras/min** | **178 palabras/min** |
| palabras por frase | 13 | 17,6 | 19 |
| sonoridad | −15,6 LUFS | −15,7 LUFS | −12,2 LUFS |

Narración **rápida y conversacional** (165–195 ppm), un solo narrador en tercera persona, sin música que tape la voz (V2 tiene silencios reales de 0,4–0,9 s entre frases: la pausa también retiene).

### La estructura (es la misma en los tres)

1. **Gancho = la conclusión sorprendente en la primera frase (0–6 s).** Te dicen *cómo ganó* antes de nada, y suena imposible:
   - "Wiress won her Hunger Games by **sitting on a rock**. **I'm not exaggerating.**"
   - "Beetee … won the 34th Hunger Games by **electrocuting six tributes at the same time**, and he used **the arena itself** to do it."
   - "…the Capitol **built a whole city just to destroy it with them inside**."
   El espectador ya sabe el *qué*; se queda por el ***cómo***. Es un bucle abierto que solo se cierra en el clímax.
2. **Contexto en 2–3 frases** (quién es, de dónde viene, por qué nadie esperaba que ganara): "He's small and he's not a fighter, so **nobody really expects him to last**."
3. **La regla del mundo** (la arena y su truco): espejos / agua que sube / desastres en orden. Se explica con imágenes concretas y números.
4. **La escalada:** cada frase sube la presión ("Every night the Gamemakers raise the water a few more feet, so there are fewer dry places left…").
5. **El "click" del protagonista:** el momento en que entiende la regla. Frases tipo "**And Beetee realizes**…", "**That's when she works it out.**", "**And she figures out**…".
6. **Clímax en una frase corta**, después de una pausa: "**She stands up.**" / "**Every light in the arena goes out. Six cannons fire at once.**"
7. **Giro final / ironía** que deja algo en la cabeza: "The hovercraft shows up to collect her, and **they can't find her either**." / "the Capitol sends food parcels **to the same people who wrote her name down**."
8. **Callback a lo conocido** (V1: el reloj de *Catching Fire*; V2: el hijo de Beetee "16 años después").

### Palabras y frases que generan retención

**Conectores de causa → consecuencia (el motor del guion).** Casi cada frase está unida a la anterior por uno de estos; nunca hay una lista suelta de datos:

- **so** (el más usado, con mucha diferencia): "so nobody really expects him…", "so she climbs up there", "so they punish him…", "so the safest place…", "so at the next siren…"
- **because**: "because the Capitol wants the districts to remember…", "because broken concrete doesn't burn"
- **and** al principio de frase para encadenar acción: "And it works.", "And Beetee realizes…", "And this is the only move she makes…"
- **but / except**: "He finally sees her, **except** he's seeing her in about ten places at once"; "the Careers lock themselves in the shelter, **but** the square is the only thing still standing"
- **which means**: "which means he has to get his own son ready for the arena"
- **until**: "nobody knows what they mean **until** an earthquake…", "she doesn't stop hitting him **until** the cannon fires"
- **even though**, **on top of that**, **then**, **eventually**, **by the last night**, **sixteen years later**, **that's when**

**Frases de intriga / bucle abierto:**

- "I'm not exaggerating." (confirma que lo raro del gancho es verdad)
- "The whole idea is that you can't tell what's real."
- "And this is the only move she makes in the entire Games."
- "Then there's my favorite part."
- "That's when she works it out."
- "And if you've seen Catching Fire, yes, this is the same Wiress who…"
- "It wasn't the first time she'd done it." (última frase, te deja pensando)
- "and nobody knows what they mean until…"
- "The other tributes just assume he's hiding." (el público sabe algo que los personajes no → ironía dramática)

**Palabras clave que se resaltan en amarillo:** nombres (Wiress, Beetee, Capitol, Careers, Cornucopia), números (3, 6, 12, 25th, 49th, ZERO KILLS), y la palabra de giro de cada frase (NEVER, NOBODY, ONLY, ALREADY, FINALLY, ITSELF, SAME). Regla práctica: **1 palabra amarilla por grupo de subtítulo**, la que cambia el sentido.

**Otras técnicas de guion:**

- **Números concretos todo el rato** (fifty feet, ten places, six cannons, 210 ft of wire, eighth day): lo concreto se cree y se visualiza.
- **Contraste débil vs. fuerte** (el pequeño de Distrito 3 contra los Profesionales): el espectador se pone de lado del débil.
- **Tono de amigo que te cuenta un chisme**, segunda persona ocasional ("You see somebody running at you, and it might be a kid…, or it might just be **you**"), opiniones personales ("my favorite part").
- **Frases cortas en el clímax, largas en la explicación.**
- **El final no pide "sígueme"**: termina con una ironía o un dato que obliga a repetir/comentar.

### Plantilla reutilizable (para escribir los nuestros)

```
[GANCHO 0–5 s]   <Personaje> ganó <evento> <haciendo algo absurdo/imposible>. (No exagero.)
[CONTEXTO]       <Personaje> es de <lugar>, que <rasgo útil>, así que ya <sabe X>. Es <débil>, así que nadie espera que dure.
[EL MUNDO]       La arena ese año es <idea visual fuerte>. <2–3 detalles concretos con números>. La idea es que <regla>.
[ESCALADA]       Cada <día/noche>, <la presión sube>, así que <consecuencia>. Y además <segunda amenaza>.
[EL CLICK]       Y entonces <personaje> se da cuenta de que <la regla tiene un fallo>.
[PREPARACIÓN]    Así que <acción paciente>. Los demás simplemente creen que <malentendido>.
[CLÍMAX]         <Frase corta>. <Consecuencia enorme en una frase>.
[GIRO]           Y lo mejor: <ironía final>.
[CALLBACK]       Y si viste <obra conocida>, sí: es el mismo <personaje> que <dato conocido>.
```

---

## 3. Todo lo necesario para hacerlos

### Lo que ya tenemos en este repositorio

- **`plugins/animate` (el motor principal).** Anima en código sobre un `<canvas>`, determinista fotograma a fotograma, y exporta MP4 con Chromium headless + ffmpeg. Ya trae:
  - procedimiento para **crear un estilo nuevo a partir de referencias** (`new-style.md`): medir paleta, línea, textura, movimiento y cortes, comparar fotogramas lado a lado (`tools/compare.mjs`) y guardarlo como `styles/<nombre>/`. Es justo lo que hace falta para clonar *el tipo* de imagen (silueta + low-poly, silueta + neón, flat cálido) sin copiar los dibujos;
  - voz en off con **ElevenLabs** (conector) o grabación propia, y **tiempos por palabra con faster-whisper** (`tools/voice.mjs`, `voice_words.py`) para que la imagen cambie con cada palabra;
  - **subtítulos** dibujados por el estilo, cortes sobre el ritmo, cámaras, transiciones de morph, partículas, partitura sintetizada o tu propia música (`tools/beats.mjs`);
  - revisión medida (`tools/review.mjs`): textos cortados o solapados, sonoridad, ritmo de narración;
  - salida en 9:16, 1:1, 4:5 y 16:9.
  Los estilos `pixel`, `isometric`, `math` y `cut-paper` ya muestran cómo hacer fondos, siluetas y rótulos; el más cercano para empezar un estilo "silueta + luz" es `isometric` en fondo oscuro o la plantilla en blanco `templates/style/kit.js`.
- **`plugins/roblox-shorts`**: otro motor (personajes 3D tipo bloque), menos útil para este estilo, pero su `engagement-loop.md` y `script.md` tienen reglas de guion medidas (gancho en 2–3 s, un corte por frase, números en dígitos) que se pueden reutilizar.

### Herramientas externas recomendadas

| necesidad | herramienta | nota |
|---|---|---|
| animación por código (alternativas) | [Remotion](https://www.remotion.dev) (React → MP4) + skills oficiales `remotion-dev/skills` (incluye `remotion-captions`) | licencia de pago para empresas |
| | [Motion Canvas](https://motioncanvas.io) / [Revideo](https://re.video) | open source, canvas, buenas para explicadores |
| subtítulos palabra por palabra | Remotion `createTikTokStyleCaptions()`, o el sistema de captions de `animate` | |
| transcripción y tiempos por palabra | **faster-whisper** / WhisperX | ya integrado en `animate` |
| voz | **ElevenLabs** (mejor calidad, conector en Claude) | |
| voz gratis local | **Kokoro** (82M, rápida, CPU, Apache 2.0, voces fijas) o **Chatterbox** (MIT, clona voz) | |
| música y efectos | Pixabay Music/SFX, YouTube Audio Library, Freesound (CC0) | o la partitura sintetizada de `animate` |
| fuentes | Google Fonts: Montserrat ExtraBold, Bebas Neue, Oswald, Poppins, Cinzel | |
| ilustración manual (si se prefiere) | Inkscape/Figma (vectores), After Effects/Cavalry/Rive (animación) | |
| medir referencias | PySceneDetect (cortes), ffmpeg `ebur128` (sonoridad), OCR (RapidOCR) para leer subtítulos | lo que usé aquí |

### Flujo propuesto (con nuestro motor)

1. Elegir tema → escribir el guion con la plantilla (≈350–500 palabras, 170–190 ppm, 2–3 min).
2. `/animate` con las 3 referencias → crear **3 estilos propios** (`silueta-cristal`, `silueta-neon`, `flat-ladrillo`) siguiendo `new-style.md`. Los videos de referencia van en `references/` (no se suben al repo).
3. Voz (ElevenLabs o Kokoro) → `voice.mjs` saca el tiempo de cada palabra.
4. Un plano por idea (corte cada 2,5–3,5 s), movimiento lento de cámara siempre, una infografía por dato numérico, rótulo `● LIVE` arriba, subtítulos de 1–4 palabras con la palabra clave en amarillo.
5. `export.mjs --formats 9:16` y `review.mjs` para comprobar ritmo, textos y sonoridad (objetivo ≈ −14 LUFS).

> Ojo con los derechos: los personajes y el mundo de *Los Juegos del Hambre* son de su autora/estudio. Para un canal propio conviene usar la *fórmula* (estilo, estructura, ritmo) con historias o lore propios, o al menos no copiar los dibujos ni los guiones de estos videos.

### Fuentes consultadas

- [Remotion vs Motion Canvas vs Revideo (2026)](https://www.pkgpulse.com/guides/remotion-vs-motion-canvas-vs-revideo-programmatic-video-2026)
- [Remotion: comparación con Motion Canvas](https://www.remotion.dev/docs/compare/motion-canvas)
- [Skill remotion-captions (remotion-dev/skills)](https://skills.sh/remotion-dev/skills/remotion-captions)
- [Skill Remotion de oakoss (TikTok-style captions)](https://skills.sh/oakoss/agent-skills/remotion)
- [Guía TTS open source 2026 (Kokoro, Chatterbox)](https://tts.ai/blog/open-source-text-to-speech-guide-2026/?lang=es)
- [BentoML: modelos TTS open source](https://bentoml.com/blog/exploring-the-world-of-open-source-text-to-speech-models)
- [Ganchos y bucles abiertos en shorts sin cara (Faceless)](https://faceless.so/blog/15-hook-frameworks-for-high-retention-short-videos)
- [Tácticas de retención en Shorts (Faceless)](https://faceless.so/blog/9-youtube-shorts-retention-tactics-that-work)
- [Guía de animación en silueta (Fox Render Farm)](https://www.foxrenderfarm.com/share/silhouette-animation-guide)
