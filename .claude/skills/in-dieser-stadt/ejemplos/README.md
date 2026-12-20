# Ejemplos virales — material real del canal

Cada carpeta tiene el material **real** de un vídeo hecho en este repo (`pieces/<nombre>/`): análisis de la referencia viral, guion alemán, traducción, guion con etiquetas de ElevenLabs, descripción de TikTok, extracto del código de los primeros planos (el gancho) y, cuando existen, portadas y hojas de revisión.
Los vídeos de referencia y sus fotogramas **no** están (nunca se suben). Los MP4 finales tampoco (>100 MB).

## Ranking (por qué cada uno es ejemplo)

| # | carpeta | dato viral | gancho alemán | tipo | qué aprender |
|---|---|---|---|---|---|
| 1 | `adrian/` | referencia: **8 M vistas en 1 día**, 700 k likes | «In dieser Stadt heißt jeder Adrian» | regla absurda de nombres + misterio | el defecto del prota es la solución; pista lógica; final circular doble |
| 2 | `mauern/` | referencia: **5 M vistas y 400 k likes en 1 día**; RPM propio 2,83 $ | tres muros, nadie miró por encima en 100 años | misterio/fantasía épica | giros encadenados cada ~15 s; plantar y pagar (llave → sótano); frases de 3–8 palabras |
| 3 | `kevin/` | referencia del universo HUSS (meme), plano ≈1,0 s | «In dieser Stadt heißen alle Patrick» | regla de nombres + meme | regla entendible en 1 s → mil chistes visuales; callback del conejo; portadas con círculo rojo |
| 4 | `huss/` | meme «HUSS!» (estribillo ~30 veces); saga con 5+ secuelas en el canal | «In dieser Stadt feiern alle, außer mir» | superación / meme | onomatopeya pegadiza con ráfagas de cortes de 0,4 s; ElevenLabs con etiquetas solo en los HUSS |
| 5 | `dampf/` + `dampfsammler/` | **500 k vistas en el canal** (`dampf`); «base visual preferida» del usuario | vapear y el humo se recoge / el Dampfsammler | regla + villano mágico | estribillo + víctimas en serie como mini-ganchos; villano no terrorífico (mejor RPM) |
| 6 | `schluck/` | motor de referencia de máxima calidad; portadas modelo | «In dieser Stadt bekommst du jedes Mal Geld, wenn du ein Bier trinkst» | regla + dinero + escalada 1→5→20 | contadores sobre el pecho, pop-ups de €; portadas con flecha y dinero volando |
| 7 | `zehn-neins/` | **≈3 $ RPM** | «In dieser Stadt darfst du nur zehnmal im Jahr Nein sagen» | regla mágica + número | contador visible 10→0, clímax rítmico, final circular |
| 8 | `meins/` | **3,61 $ RPM (el mejor del canal)** | «In dieser Welt wird das erste Wort, das du jemals sagst, zu deiner Superkraft» | superpoder + injusticia + giro emocional | misterio plantado pronto; el «egoísta» es el más generoso; final circular |
| 9 | `weihnacht/` | último vídeo (20-12-2026), 7 min, 440 planos; pipeline completo actual | «In dieser Stadt hört Weihnachten erst auf, wenn jedes Kind bereit ist für das neue Jahr» | regla mágica + misterio + familia | **motor más reciente**: código de planos y ayudas (`ayudas-0_h.js`), render repartido en 8 sesiones |

`portadas/` = galería de portadas reales del canal (wolke, neinhals, lispeln, koenigin, seil, gesichter, himmel, wachcheck, kette, vergleich, lila, woerter) para copiar composición, tipografía y colores.

## Patrón común de los más virales (resumen)
1. **Primera frase = «In dieser Stadt…» + regla absurda (+ número)**. Se entiende en 1–2 s y el espectador se pregunta «¿y yo?».
2. **Yo soy la excepción** («…außer mir», «nur ich nicht», el único que…). Underdog con injusticia.
3. **3 ejemplos que escalan** (mamá, papá, el perro; 1 → 5 → 20 cervezas). Máximo tres.
4. **Mini-gancho cada 5–15 s** («Dann, eines Tages…», «Aber etwas stimmte nicht», «Das war ein Fehler»).
5. **Villano o problema** que hace trampa con la regla.
6. **El defecto del prota es la solución** (sembrado dos veces antes).
7. **Clímax rítmico** (cuenta atrás, repetición, estribillo) y **final circular** que reusa la regla del principio.
8. Opcional: final emotivo con la familia (sube el RPM), estribillo/onomatopeya (sube vistas y comentarios).

## Cómo usar estos ejemplos
- **Guion nuevo**: lee el `analisis.md` + `skript.txt` del ejemplo más parecido al tema; copia la estructura (no el texto).
- **Animación**: abre `planos-ejemplo.js` (gancho real: 15–25 planos) y copia el patrón `shot(t, transición, zoom, L => {...}, sfx)`; la API completa está en `../references/animacion.md`.
- **Portadas**: compara con `schluck/portada-*.jpg`, `kevin/portada-*.jpg` y `portadas/`.
- **Revisión**: `schluck/revision-planos.jpg` y `dampfsammler/revision-planos.jpg` son hojas de revisión reales (10 planos al 12 % o 60 %) — así deben verse antes del render.
