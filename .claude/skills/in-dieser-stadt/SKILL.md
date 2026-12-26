---
name: in-dieser-stadt
description: Produce a German TikTok storytime for the channel «In dieser Stadt» — 3D Roblox-style block characters, 9:16 1080×1920 30 fps, one-word yellow captions — from a viral reference video and the user's ElevenLabs voice. Covers analysis, German script with Spanish translation, ElevenLabs tags, silence trimming, word sync, shot-by-shot 3D build in the repo's three.js engine, full frame review, SFX/music mix, render, TikTok description and covers, with real examples of the most viral videos (scripts, analyses, shot code, covers). Use for any request about these storytimes, a new viral reference, a script, a voice to sync, covers, style, animation or RPM.
---

# «In dieser Stadt» — storytimes 3D en alemán

Esta skill recoge **todo lo aprendido en los ~90 vídeos** del canal (de `schlafstadt`, el primero, a `weihnacht`, el último, 20-12-2026). Catálogo con temas, duraciones, RPM y lecciones de cada uno: [references/catalogo.md](references/catalogo.md). API del motor y recetas de código: [references/motor.md](references/motor.md). Checklist de revisión: [references/checklist.md](references/checklist.md).

**Guías por tema** (empieza por aquí si no conoces el formato):
- [ejemplos/README.md](ejemplos/README.md) — **los vídeos más virales** (adrian 8 M, mauern 5 M, kevin/huss memes, dampf 500 k, schluck, zehn-neins y meins ≈3–3,6 $ RPM, weihnacht el más reciente) con su análisis, guion DE/ES/ElevenLabs, código real de los planos del gancho y portadas.
- [references/guion.md](references/guion.md) — estructura, reglas de escritura, ElevenLabs, descripción de TikTok.
- [references/animacion.md](references/animacion.md) — cómo se construye cada plano: `shot`, cámara, poses, caras, física, pop-ups, transiciones, render.
- [references/estilo.md](references/estilo.md) — look, encuadre, texto, sonido y portadas.
- [references/paso-a-paso.md](references/paso-a-paso.md) — **todos los comandos**, de la referencia al MP4 entregado.
- [references/calidad-imagen.md](references/calidad-imagen.md) — luz, sombras, cielo, HDRI/PBR, AO, bloom, grade y supermuestreo con **valores exactos**.
- [references/movimiento-natural.md](references/movimiento-natural.md) — movimiento constante en cada plano y personajes que no se ven robóticos.
- [references/personajes.md](references/personajes.md) — **paso a paso para crear personajes** que queden bien (diseño, ropa, pelo 3D, caras, accesorios, extras, comprobación).
- [kits/README.md](kits/README.md) — **todos los kits**: caras (copiadas aquí), pelos 3D, ropa, muebles, vehículos, texturas, HDRI, efectos.
- [motor/README.md](motor/README.md) — copia del código del motor y de los scripts del último vídeo.

Documentos del repo que siguen siendo la referencia detallada (léelos al empezar):
- `CLAUDE.md`, `ENCARGO-NUEVO-CHAT.md` (lecciones), `MENSAJE-NUEVO-CHAT.md`
- `plugins/animate/skills/animate/styles/blocky-3d/PRODUCCION.md` (encargo del usuario: **manda sobre lo demás**), `STYLE.md`, `REFERENCIA.md`, `PLAYBOOK-roblox-kit.md`

## 0. Reglas de trato con el usuario (fijas)
- Habla **en español**, respuestas de **una o dos palabras** salvo que pida más; usa la menor cantidad de texto posible. Traduce siempre al español todo lo que esté en alemán.
- **No cuentes el progreso del render.** Da una estimación de duración al lanzarlo (≈ 36–40 fotogramas/min con 4 procesos → 2:15 de vídeo ≈ 1 h 50 min).
- Cuando el vídeo esté listo, manda **el vídeo junto con las 2 portadas y la descripción** (con comentario fijado), todo a la vez (SendUserFile, `display: attach`): el usuario lo pidió así. La portada no tiene que salir del vídeo.
- El usuario no oye lo que tú no puedes oír: recuérdale escuchar la mezcla.
- Cuando el usuario diga "ya puedes renderizar", **no hagas más revisiones**: lanza el render.
- Rama: **la rama de desarrollo que indique la sesión** (la rama `claude/gracious-faraday-lxqy46` une todas las ramas «In dieser Stadt» hasta el 28-11-2026: charming-euler/namen, elegant-tesla + youthful-edison/wolke, serene-fermat/wunsch y las anteriores) del repo `enzotiktok2212-lab/enzo-animar-claude`. El trabajo de otros chats vive en ramas `claude/*`: si falta una pieza, búscala con `git log --all`. Antes de cada push: `git fetch` + `git rebase`. Commit y push de todo (el hook lo exige), **nunca** los vídeos finales (>100 MB), el vídeo de referencia, sus fotogramas ni las capturas de revisión (`review/`, `review60/` → `.gitignore`).

## 0b. Encargo fijo del usuario (27-11-2026, `namen`) — vale para TODOS los vídeos siguientes
- **Motor**: el de los vídeos que salieron con mejor calidad: `schluck` (cerveza), `dampf` (vape), `frauenstadt` (derechos de las mujeres), `statue` (estatua) → plantilla `schutzengel`.
- **Mejorar un poco en cada vídeo**: algo más de sombra, de iluminación y de ambiente; **cielo mucho más realista** (nubes, degradado, sol/halo), ambiente realista (niebla de profundidad, partículas, luz cálida), casas y todo **más detallado**. **No siempre el mismo ambiente**: varía escenarios, hora del día y lugares.
- **Física**: añadir gradualmente físicas (caídas con rebote, objetos que vuelan con gravedad, telas/pelo que se mueven, monedas que caen y rebotan, empujones con reacción).
- **Ritmo**: cambio de escena cada **1,2–1,3 s**. **En los primeros 5 s, 4 cambios de escena.**
- **Primera escena** en la ciudad («In dieser Stadt»): arranca con **zoom rápido** y muestra **una acción concreta que diga de qué va el vídeo** (p. ej. en `namen`: gente caminando que se para, saluda y le sale un **bocadillo con un nombre**, y saltan **símbolos de € ganados con su sonidito**).
- **Todo centrado** en todas las escenas (lo principal en el centro).
- **Transición distinta en cada cambio de escena** (barrido, zoom, destello, deslizamiento, giro, iris, golpe de zoom…), cada una con su sonido.
- **Revisar siempre que no haya errores** antes de enseñar o renderizar.

## 0c. Cada vídeo, MEJOR que el anterior (regla fija del usuario, 20-12-2026)
Cada vídeo nuevo tiene que tener **más calidad y más esfuerzo** que el último entregado. No basta con copiar la plantilla:
1. **Antes de empezar**: abre el último vídeo entregado (sus planos, `LOG.md`, portadas) y apunta en `pieces/<p>/LOG.md` una sección «Mejoras respecto a `<anterior>`» con **al menos 5 mejoras concretas** elegidas de esta lista: luz/sombras/ambiente, cielo y nubes, HDRI/PBR nuevos, más detalle en casas y atrezo, escenarios nuevos (otro lugar u hora), personajes con más detalle (ropa, pelo 3D, accesorios), caras más expresivas, actuación más rica (anticipación → acción → reacción), física nueva, partículas, transiciones, efectos de sonido grabados, portadas.
2. **Durante**: aplícalas y no bajes nada de lo que ya funcionaba (ritmo 1,2–1,3 s, centrado, nitidez, mezcla).
3. **Antes del render**: compara a la vez 3 planos parecidos del vídeo nuevo y del anterior (mismo tipo: gancho, primer plano, plano general). Si el nuevo no se ve claramente mejor, sigue mejorando.
4. **Al entregar**: dile al usuario en una línea qué se mejoró. Lo que funcionó pasa a la plantilla y a esta skill (motor, `personajes.md`, `calidad-imagen.md`) para que el siguiente parta de ahí.
5. **Revisar todo**: cada plano, sin errores (checklist), y un esfuerzo extra en el gancho (los primeros 5 s deciden las vistas).

## 1. Flujo completo
1. **Referencia** (MP4 que manda el usuario; los links de TikTok no se pueden abrir aquí):
   - copia al scratchpad, `ffprobe`, transcripción con `plugins/animate/skills/animate/tools/transcribir.py ref.mp4 raw.json --lang de --txt t.txt`;
   - cortes con diferencia de fotogramas (`fps=15,scale=36:64,gray`, umbral 10–12) → nº de cortes y media por plano;
   - hojas de contacto (2 fps, 10×4) para ver **cada escena**;
   - `pieces/<nombre>/analisis.md`: estructura por tramos, **por qué se hizo viral** (la razón principal primero), palabras clave, causalidad/conectores, mini-ganchos.
2. **Guion** (`skript.txt` alemán + `skript_es.txt`):
   - **gancho** (~primeros 10 s) traducido tal cual; si el usuario lo pide, ofrece **5–6 variantes** del gancho con pros/contras y una recomendación;
   - el resto **parafraseado** y con **datos cambiados** (números, años, precios, comidas, lugares, horas, vehículos, nombres) para que no parezca copia; misma estructura y escenas;
   - frases cortas, conectores (denn, deshalb, aber, dann, als, während, plötzlich, jetzt), nada de relleno;
   - cada número del guion se verá en pantalla;
   - si hay onomatopeyas o gritos (p. ej. «HUSS!»), escribe el guion de ElevenLabs con **etiquetas solo en esas partes**: `[excited][shouting][very fast]` delante, y repite `[very fast]` cada dos repeticiones. Las etiquetas requieren **Eleven v3**.
   - **Etiquetas en todo el guion** (petición del usuario, 24-12-2026, `herzschlag`): una emoción por frase o cambio de tono, no solo en gritos y onomatopeyas.
   - Entrega el guion **en un bloque para copiar**.
   - **NUNCA añadas preguntas al espectador ni llamadas a la acción** (el usuario lo prohibió en `codewort`: «no la agregues más, no cuadraba»). Nada de «¿quién de tu familia…?», ni frases-pensamiento para que comenten. Solo lo que cuenta la historia del original.
   - **Marcas reales sí**, pero siempre **hablando bien de ellas** (le da valor comercial al vídeo), p. ej. «Wer will denn bitte keinen Porsche?».
   - Ejemplos en serie: **máximo tres**, de menos a más, coherentes entre sí, y que vuelvan más tarde en la historia (callback).
3. **Voz** (`audio/voz-original.mp3`; el contenedor se reinicia si la sesión queda inactiva: lanza los procesos largos con `run_in_background` y deja una comprobación con `send_later`; `render.sh` es idempotente):
   - si hay partes a acelerar, pásalas con `atempo` sin cambiar tono (`huss/acelerar_huss.py`) y manda **una prueba** antes de seguir;
   - transcribe (`raw_words.json`), recorta silencios con `prep_audio.py voz raw skript.txt audio .055` (margen 55 ms: dinámico sin atropellar);
   - revisa `words.json` (orden, palabras sin pareja, onomatopeyas por golpes de energía: `huss/huss_onsets.py`).
4. **Producción** (copia la plantilla, ver §3): planos en `src/p/a.js…d.js` sincronizados con `words.json`, `python3 armar.py` → `src/index.js`.
5. **Revisión de TODOS los planos** (§5) con `node mids.mjs URL review all .12` y `review60 all .6`, `python3 sheet.py`. Corrige y repite hasta que todo esté bien.
6. **Audio**: `node cues.mjs` → comprueba que todos los efectos existen en `sfx.LIB` (crea alias si faltan) → `python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav` → `python3 marca.py …` (campanitas) → fundido final 1 s.
7. **Render**: `./render.sh` (4 procesos, idempotente). Para correcciones, borra **solo** los fotogramas de esos planos y relanza (o `node render2.mjs URL renders/frames ini fin`). `./finish.sh` → `renders/<nombre>.mp4`.
8. **Entrega**: MP4 + portadas + descripción a la vez: descripción (empieza por «In dieser Stadt…», sin spoiler, con traducción, hashtags `#indieserstadt #storytime #roblox #animation`), comentario fijado sin spoiler y **portadas**.

## 2. Imagen (reglas del usuario)
- 1080×1920, 30 fps. Plano medio **1,1–2 s**, con **cambio de entorno**; ráfagas más rápidas cuando la historia lo pide (cuentas, golpes, «HUSS»).
- **Lo que se ve ilustra literalmente lo que se dice.** Apóyate en el original: **las mismas escenas**, pero otra ciudad, otros personajes, otro ángulo y detallitos propios para que «parezca nuevo aunque ya lo hayas visto».
- **Gancho igual que el del original** (mismo tipo de plano y mismo orden); no repitas al mismo personaje en dos planos seguidos del gancho.
- **Gancho**: profundo, rápido y muy ilustrativo desde el fotograma 0 (golpe de zoom + swoosh); la regla absurda **ya visible**; lo principal **centrado** y con **zoom lento acercándose**; mucha gente, ciudad viva. El 2.º plano también lleno de vida.
- **Cada plano tiene movimiento de cámara** (acercar, alejar, lateral, grúa, travelling); zooms lentos (riser + viñeta + golpe) en revelaciones. Zooms **con moderación y con motivo** (~1 de cada 4 planos, para que no se vea plano): **zoom rápido desde el fotograma 0**; corto en sustos y golpes; largo en tensión o emoción; alejamiento para revelar; el resto, cámara suave (código en `pieces/herzschlag/src/main.js`: `schnapp`, `rueck`, `flott`).
- **Cada personaje hace una acción concreta** que ilustra la frase (nadie parado), con caras que cambian con la emoción. Personajes distintos (ropa, pelo, piel, accesorio) y **distintos del original**.
- **Ciudad propia, bonita y detallada**: casas de entramado alemanas, edificios rellenando el fondo, **nunca "puro monte"**, gente con números/acciones, farolas, flores, toldos.
- Lo principal entre el **25 y el 62 %** de la altura; subtítulo al **74 %** (una palabra, `#E2FD07`, contorno negro, pop 20→112→100 %). Ningún cartel o pop-up tapa caras (sube los `badge` a `H*.3` si chocan).
- Todo el texto en pantalla en **alemán**; todo número dicho aparece en el mundo.

## 3. Plantilla y motor
- **Al empezar un chat nuevo**: `./preparar.sh` (raíz del repo) instala faster-whisper, el modelo Whisper small en `/home/user/whisper-small/model` y `node_modules` de la plantilla, y comprueba ffmpeg/playwright (idempotente).
- Copia **la última pieza terminada** (mira `git log` en `pieces/`; a 20-12-2026 es **`pieces/weihnacht/`**, que viene de `sommer` ← `tiefsee` ← `ballon`; antes era **`pieces/wolke/`** —cadena de motores `schluck`/`frauenstadt` → `schutzengel` → `ebbe` (cielo con nubes) → `namen` (física de monedas/balón, lluvia de billetes) → `wolke` (humo de vape de `dampf`, arreglo del AO)—; alternativas `pieces/namen/` o `pieces/wunsch/`): `serve.mjs, rango.sh, trozos.sh, juntar.sh, watchdog.sh, rv.sh, armar_cover.py, index_cover.html,` `index.html, render.sh, render2.mjs, mids.mjs, sheet.py, cues.mjs, sfx.py, mezclar.sh, marca.py, finish.sh, cover.mjs, prep_audio.py, armar.py, package.json`, `src/*.js`, `src/caras/`, `audio/{campanita-recortada.wav,musica.mp3,musica-fondo.wav}`, y `node_modules` (o `npm install`).
- Cambia: `DUR` en `src/main.js`, la duración en `render.sh`/`mezclar.sh`/`sfx.py` (`DUR =`), el **puerto** (`render.sh`, `cues.mjs`, `cover.mjs`, servidor `python3 -m http.server <puerto>`), el nombre en `finish.sh`, las horas de campanita en `marca.py` (0 s y cada ≤10 s al empezar frase).
- **Motor de máxima calidad** (el de `schutzengel` → `namen` → `wolke`): supermuestreo `?ss=1.5` por defecto, AO (`?ao=0` lo apaga), contornos (`outline`), grade HQ (sat 1,38, nitidez .6, viñeta ≤.32, bloom suave), bokeh opcional `?dof=1`. Si el render va justo de tiempo: `?ss=1.25` sin AO (`statue`) o `ss=1` sin AO (`wolke`, ≈5× más rápido; `render.sh`/`rango.sh` de `wolke` lo traen así: **para el render final de máxima calidad quita `?ss=1&ao=0`** si hay tiempo).
- **Render repartido** (≈6 s/fotograma en HQ): `./rango.sh A B 4` renderiza un tramo (idempotente); sesiones hijas hacen otros tramos y suben `partes-render/p*.mp4` (`./trozos.sh A B`, CRF 12) a ramas `claude/<pieza>-render-N`; aquí `./juntar.sh partes-render` y `./finish.sh`. `watchdog.sh` relanza el render si se para y llama a `finish.sh` al acabar. Versión mejorada en `pieces/herzschlag`: `hijo.sh N A B` sube cada trozo en cuanto sale (si una sesión se corta no se pierde nada), `recoger.sh` los baja solo, y `finish.sh` monta desde los trozos en BT.709. Repartir por defecto en 7 sesiones hijas (modelo sonnet, `clone_depth` 1, `sparse_checkout_paths` con la pieza, `recursos` y `plugins/roblox-shorts/skills/roblox-shorts/template`). Máximo 4 procesos por máquina (~2,4 GB cada uno).
- **Recursos nuevos (02-12-2026)** en `recursos/` (raíz): HDRI reales para iluminar (`loadEnv`), **nubes de verdad** (`cloudLayer` + `ocultarEnAO`) y **relieves** de adoquín, yeso, madera, piedra… (`relieve`, `conRelieve`). Úsalos en cada vídeo nuevo para el «más realista cada vez». **Pelo 3D de verdad** para los personajes (`loadPelos` + `ponPelo`, del plugin `roblox-shorts`), y muebles, vehículos y texturas de ese plugin en `recursos/roblox/`. Ver `recursos/LEEME.md`.
- **Recursos de realismo (02-12-2026, tarde)**: 53 HDRI 1k de Poly Haven (calles alemanas, plazas, parques, nieve, atardeceres, noche, cafés e interiores) por nombre en `loadEnv`; **80 texturas PBR** (adoquín, tejas, yeso, ladrillo, madera, parqué, hierba, nieve, telas, metal) con `pbr`/`pbrMat`/`conPBR`; **730 efectos grabados CC0** que sustituyen a los sintetizados en `sfx.py` (`recursos/sfxlib.py`) y añaden alias en español. Úsalos en cada pieza nueva: suelos, tejados y puertas con PBR; luz con el HDRI del lugar; pasos, puertas, telas y ambientes grabados. Ver `recursos/LEEME.md`.
- Escenarios y reparto nuevos van en archivos propios (`gsets.js`, `gcast.js`…). Detalles del API: [references/motor.md](references/motor.md).

## 4. Sonido
- Voz delante (−16 LUFS). Música `audio/musica-fondo.wav` en bucle **a −24 LUFS** (solo versión con música). Efectos −30 LUFS con banda de voz recortada y ducking: **nunca tapan la voz**. Risers/braam en pista de tensión (−27). Mezcla ≈ −12,5 LUFS.
- ≥1 efecto cada ~1,5 s (`fill_gaps`), variados y realistas; campanita en 0 s y cada ~10 s.

## 5. Revisión antes del render (obligatoria)
Mira cada hoja de 10 planos (al 12 % y al 60 %) y corrige: **nadie de espaldas sin motivo**, **nadie tapado** (por objetos, otros personajes, cajas, dinero, números, carteles), **nadie cortado**, **cámara nunca dentro de paredes, casas, coches o vehículos** (sale negro o un color plano), personajes no atravesándose, lo principal centrado y por encima del subtítulo, números legibles y sin solaparse, interiores no quemados a blanco ni zonas demasiado brillantes (ojo con focos o luces pegadas a la cámara en primeros planos). Detalle en [references/checklist.md](references/checklist.md).

## 6. Portadas (`src/p/z_cover.js` + `node cover.mjs`)
- 1080×1920, dos versiones. Sujeto principal **centrado**; el texto **centrado entre los personajes** (no separado arriba) y sin tapar caras ni números.
- **Todo lo importante dentro de la zona central 3:4 (y = 240 a 1680 px)**; arriba y abajo solo cielo o suelo vacíos (TikTok recorta). Nitidez 1.5, saturación 1.55, viñeta .6.

## 7. Qué paga más (RPM) — elegir temas
- **≈ $3 o más**: fantasía con **regla mágica + número** (`schlafstadt`, `zehn-neins`, `zehn-luegen`, `traumsammler`, `mauern`, `meins` 3,61 $), niño débil/diferente que se vuelve héroe, villano sobrenatural que roba algo, final emotivo con la familia, 2:15–3:00.
- **$1,5–2 o sin adicionales**: terror/violencia/sangre (monstruos, `dunkel`, `augen`, `tuer`, `spiegelbild`, `abschluss`), temas reales delicados (`haende`), comedia absurda de dinero/normas sin héroe (`bodensteuer`, `pech`, `diamant`, `stadtvideos`), memes/deporte (`tierwurf`, `huss`, `gaense`). Insinuación sexual (`gaense`, `goon`): muchas vistas, RPM esperado bajo.
- Casi todos los vídeos son réplicas: la copia no explica el RPM; **el tema sí**. Al elegir entre referencias, puntúa cada una con este patrón + potencial viral y recomienda **las 2 mejores** con el porqué.

## 8. Lecciones de `einpacken` (fijas)
- **Multitudes: solo personajes Roblox reales** (extras de `makeExtra` en `ecast.js`, con gorro y baile). Nunca la multitud instanciada de bloques simples (se ve pobre y atraviesa el suelo).
- **Onomatopeyas del original (HUSS)**: el usuario puede pedir usar las del vídeo de referencia. Se quitan del guion de ElevenLabs, se aísla la voz con Demucs (`npm i demucs`, `node node_modules/demucs/dist/cli.js`; segunda pasada solo sobre los trozos), se pone una puerta entre golpes y se insertan con `huss_insert.py` (mismo nivel que la voz, corte en el silencio tras la palabra, sin acelerar). Mandar una prueba de audio antes de seguir.
- Acelerar **solo** lo que pida el usuario (p. ej. el gancho a 1,1×).
- Encuadre vertical estrecho: dos personajes a ambos lados de un mostrador no caben en horizontal; desplázalos en x y pon la cámara de lado o alta. Nunca la cámara dentro de un personaje o de la campana de la cocina.
- Objetos de primer plano (cronómetros, relojes) por encima del subtítulo (súbelos sobre un paquete y apunta la cámara más abajo).

## 9. Lecciones de `adrian` (fijas)
- **Guion**: el gancho igual; el resto parafraseado pero **sin añadir hechos que no estén en el original** y sin cortar nada (más duración = mejor RPM, pero solo con lo que hay). Versión ElevenLabs v3 con **etiquetas de tono por frase** (`[mischievously]`, `[sad]`, `[whispers]`, `[shouting]`…).
- **Calidad**: supermuestreo `?ss=1.5` (por defecto en `main.js`), bordes gruesos (personajes 3, escenarios 2,2, atrezo 1,8), nitidez 1,6, bloom mínimo, adoquín fino; ~100 fotogramas/min con 4 procesos.
- **Encuadre**: nunca la cámara dentro de casas (las fachadas de `townhouse` tienen 20 de fondo), ni detrás de la cabeza, ni objetos (megáfono, foto, carteles) delante de la cara; personajes sentados con `sitY`; las clases necesitan pared del fondo.
- **Portadas**: escenario distinto al vídeo, otras tipografías y colores (`@fontsource/luckiest-guy`, `lilita-one`), pegatinas 2D, AO activado, círculo rojo intenso **ajustado solo al protagonista** (calculado con `proj`) y sin cruzarlo, personajes alrededor bien visibles señalando, nada tapando al protagonista; texto entre y = 240 y 1680.

## 11. Lecciones de `namen`, `wunsch` y `wolke` (28-11-2026, las más recientes)
- **Entrega**: vídeo + portada + descripción juntos (ya no solo el vídeo).
- **Sonido de inicio**: solo la **campanita** en 0 s (en `wunsch` el usuario quitó el sonido de arranque).
- **Gancho y escena 1**: centrados, **plano abierto con golpe de zoom** y la acción del tema clarísima desde el fotograma 0; los personajes **no desaparecen** a mitad de plano (en `wolke` se rehicieron las escenas 1-2: el padre le mete el vape en la boca; los tres abren el regalo y vapean). Más movimiento en el gancho (rebotes, brazos, sacudida de cámara).
- **Auditoría de centrado** plano a plano antes del render (`wolke`: `audit.mjs`, `N=110 ./rv.sh rv .5`).
- **Humo/sprites**: el GTAO los pinta de negro → se esconden durante el pase AO (`wolke/src/main.js`); no pasar `up` a `vapePhase` (retrasa la calada).
- **Llamadas a la acción**: por defecto **ninguna** (§1). Solo si el usuario la pide para esa pieza (en `wunsch` pidió «Und du? Was würdest du dir wünschen?» en los primeros 20 s).
- `main.js` puede generarse con `main_top.js` (propio) + `main_rest.js` (común) → `python3 mk_main.py` (`wunsch`).
- Dinero en pantalla: **caja registradora + lluvia de billetes** además de monedas (`namen`).
- **Nitidez (dicho por el usuario 28-11, `koenigin`)**: todas las escenas **claras y nítidas**: nada borroso (bokeh/DOF muy suave o apagado en lo principal) ni demasiado brillante (bloom bajo, nada quemado a blanco).
- **Guardar el progreso en la rama a cada paso (dicho por el usuario 28-11)**: commit + push tras cada avance (guion, voz, mundo, reparto, cada tanda de planos, revisión, mezcla, portadas) y `LOG.md` al día, para que si se acaba la cuenta otra sesión siga desde el repo. Vale para todos los proyectos.

## 12. Lección de `spuren` (01-12-2026, dicho por el usuario)
- **La esencia del original no se toca**: la regla/mecánica central (en `spuren`, las huellas de colores, qué significa cada color, que crezcan, las criaturas) se cuenta igual. Solo se cambian **datos irrelevantes** (edades, horas, años, excusas, objetos) y **algunos ambientes** donde pasan escenas (parking → gasolinera + vías + pinar; árbol → tronco caído). Parafrasear el resto sin inventar detalles nuevos sobre la mecánica.

## 13. Ejemplos virales (dónde mirar antes de cada vídeo)
- Tema parecido a un ejemplo de [ejemplos/README.md](ejemplos/README.md) → lee su `analisis.md` y `skript.txt` y copia **la estructura**, no el texto.
- Gancho visual → abre su `planos-ejemplo.js` (los 15–25 primeros planos reales) y el de `weihnacht` (motor actual).
- Portadas → `ejemplos/schluck/`, `ejemplos/kevin/`, `ejemplos/portadas/`.
- Hoja de revisión correcta → `ejemplos/schluck/revision-planos.jpg`.

## 14. Lecciones de `blume` (25-12-2026, el vídeo más reciente)
- **El objeto que da nombre al vídeo se ve grande y claro en el fotograma 0** y en las 5 primeras escenas (el usuario preguntó si se veía la flor: en la escena 1 no salía). Girado hacia la cámara, contrastado con el fondo y con la gente señalándolo. Comprobarlo con capturas a 0, 0,3 y 0,6 s antes del render.
- **Ropa**: faldas y delantales con `decken` (`src/leben.js`), que evita que las piernas asomen a través de la tela.
- **Planos independientes del orden**: `orden.mjs` + `orden.py` detectan planos que dependen del estado del anterior (imprescindible al repartir el render).
- **Render repartido**: caben 8 sesiones hijas a la vez; las demás no arrancan. Aquí se renderizan los tramos restantes (~2 s por fotograma en total). Correcciones: `nach.sh` + `ersetzen.py`.
- **Portadas (dicho por el usuario, `blume`)**: profesionales, con buena fuente, colores y estructura; **más espacio libre arriba y abajo**; el texto **dice de qué trata el vídeo** y es **muy directo** (2 líneas, ≤5 palabras: la regla). Receta que sustituye al collage: un solo protagonista grande y nítido, 2–3 personas asustadas desenfocadas detrás, texto en `Bowlby One` blanco + una línea dorada con borde oscuro, todo entre y = 300 y 1500, comprobado en miniatura y en recorte 3:4. Código: `pieces/blume/src/cover/z_cover.js` (`maske`, `zeilen`).
- **La imagen de la portada también tiene que contar la historia sin leer** (dicho por el usuario, `blume`): protagonista de **cara bonita, ojos grandes y abiertos** (nada de ojos casi cerrados ni ancianos de cara rara) + 2 personas nítidas que **reaccionan al objeto** (una lo señala, otra llora) o una nube de pensamiento con el objeto. Antes de elegir protagonista, sacar una hoja con las caras de todo el reparto.

## 15. Lecciones de `kreis` (26-12-2026, dicho por el usuario)
- **Ninguna escena dura más de 2 s**; acción clara, todo se ve completo, nada importante cortado ni debajo del subtítulo.
- **Articulación = actúa todo el cuerpo** (cadera → pecho → hombros → cabeza, peso e inercia: `koerper()` en `leben.js`), no solo brazos y piernas. Coherente con lo que se dice.
- **Fondo vivo pero discreto**: viento, hojas, gente lejana; nunca compite con la acción. En planos de cara, `leben: 0`.
- **Las caras no se cambian**: gustan las de siempre; como mucho, un poco más de detalle.
- **Protagonista rebelde y competitivo**; ropa buena y con un color propio para cada personaje.
- **Transiciones sobrias**: corte, barrido corto, zoom, destello. **Primeras escenas parecidas al original o mejores.**
- **Efectos realistas por acción + risers y golpes dramáticos** (`sfx.py`, `drama.py`).
- Técnica: `src/ring.js` (zonas de color y líneas de luz) convierte cualquier cosa en oro/rojo; un personaje de oro delante de un fondo de oro necesita un tono distinto (`altgold` para la ciudad, `gold` para él).
- Al copiar una pieza, revisar los restos de la anterior: tiempos de `marca.py` (campanitas), `kontrolle.py` y duración en todos los scripts.
- Si otra conversación ya usa 8 sesiones, las hijas nuevas no arrancan: se quedan creadas; mandarles un mensaje cuando acaben las otras, sin crear más.
- El render en la sesión principal se lanza siempre con `run_in_background` (nunca `setsid nohup`): si la conversación queda en pausa, el contenedor se reinicia y mata lo que no esté registrado.
