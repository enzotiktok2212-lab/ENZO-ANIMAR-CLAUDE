# depilacao — LOG (PT-BR, tercera de «Nesta cidade»)
- 25-12-2026: el usuario manda la referencia y pide «esta misma historia».
- [x] Análisis [x] Guion v1 [x] Aprobación y voz (210,3 s → 179,9 s; DUR 179.85; 515 palabras) [x] Mundo y reparto [x] 141 planos [x] Revisión (3 instantes por plano, orden y tiras de movimiento) [x] Mezcla [x] Portadas (`renders/`, se regeneran con `armar_cover.py` + `cover.mjs`) y `tiktok.md` [x] Render (7 sesiones hijas)
- **Base definitiva: motor de `wachstag`** (la versión alemana de este cuento, más nueva que `dez-naos`): pelos rizados, cera, tela y aceite. Encima, ciudad (`src/cidade.js`) y reparto (`src/elenco.js`) brasileños nuevos.
- v2 (usuario): el personaje se llama **Maria** (no Yasmin) y el gancho dice «xereca», como la referencia. Avisado el riesgo de moderación.
- Maria adulta y siempre vestida; nada anatómico en imagen: el cielo es una bóveda rosa con pelos-liana. Humor de depilación, nunca sexual.
- Gags propios: peluca del alcalde (hecha de mata) con remate, pan para la miel, abrazo resbaloso, gallo con 7 años atrasados, frango de padaria.
- v1 recortada de 588 palabras para acercarla a 2:40 (ritmo real: `dez-naos`, 550 palabras = 3:06 sin silencios).
- v3 (usuario): resumir, reforzar y poner algo inesperado cada ≤20 s. Quitado: nombre de la ciudad, puente/columpio/peluca del alcalde, ventilador, repetición del refrán, bidón de prueba. Nuevo: aviso de la depilación en el s 16, barbero lanzado al ombligo, alcalde que corre primero, abuela calva que viene del sobaco (explica el aceite), llamada del ex entre «dois» y «três», «Meu nome é Dudu», falso temor a la caída, final «vez do sovaco».

## Mejoras frente a `wachstag` y `dez-naos` (escritas antes de los planos)
1. Ciudad nueva: casario colonial con arcos, sacadas de hierro, azulejos, tejado de barro, calçadão de ondas, prefeitura con cúpula, iglesia barroca, coreto, orelhão, kombi y lanchonete con coxinha gigante.
2. Todo se mueve con la brisa: banderines y palmeras balancean en el sombreador (antes quietos).
3. 14 personajes nuevos con piezas que se quitan de verdad: peluca de la vó (calva debajo), tênis y meia del padre del Nando.
4. Decorados que no existían: playa helada con bloques de hielo, umbigo-barbearia, aldea del sovaco, escola noturna, ladeira de óleo.
5. Más ritmo: ~150 planos en 180 s (1,2 s de media) y un giro cada ≤20 s; en `wachstag` eran 96 en 113 s.
6. Más luz por escena: dorado, noche de 7 años con farolas, cera naranja, bajo la tela, sol final con rayos.
7. Ningún plano repite encuadre del alemán: otra puesta en escena para cada frase común.

## Render repartido (25-12-2026, 21:45 UTC)
- 7 sesiones hijas: `./hijo.sh N A B` con N=1..7, A=707·N, B=707·(N+1) (la 7 acaba en 5396) → ramas `claude/depilacao-render-N`. Aquí: fotogramas 0–707 (`./rango.sh 0 707 4 101`).
- Al acabar: `./recoger.sh` → `./finish.sh` → `python3 fallos.py` → entregar MP4 + 2 portadas + `tiktok.md` juntos.
- Usuario: comienzo parecido al original (Maria gigante tras la calle en fiesta) y **solo 3 planos** en los primeros 3,4 s, no seis.
- 22:20 UTC: 5396/5396 fotogramas recogidos. Primer plano recentrado (la mano que saluda se cortaba): `nach.sh 0 60` y trozo p00000 rehecho. Entregado MP4 + 2 portadas + `tiktok.md`.
- `partes.py` estaba tapado por `.gitignore` (`partes*/`): ahora va en el repo.
