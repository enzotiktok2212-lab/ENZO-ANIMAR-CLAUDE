# enzo — LOG (PT-BR, «Nesta cidade»; adapta `adrian`, cuya referencia hizo 8 M de vistas en un día)
- 27-12-2026: el usuario descarta `meu` por ahora y pide «un viral, como el de adrian». `estrela` queda pendiente de voz.
- [x] Guion v3 [x] Aprobación y voz (168 s → 144,8 s; DUR 144,97) [x] Mejoras [x] Mundo y reparto [x] 126 planos (1,15 s de media) [x] Revisión [x] Mezcla (−13,8 LUFS) [x] Portadas y descripción [x] Render (7 hijas + local) [x] Entregado 28-12-2026
- Se conserva: regla, «menos yo», apodo, impostor, puertas, «¿cuál?», pista de girarse, el policía no cree, micrófono, apodo coreado, ley de nombres y final cruzado.
- Cambia: Adrian → Enzo (nombre-meme en Brasil); Müller → Valdemar; Niemand → Ninguém (doble sentido en todo el guion); hermano → vó Enzo; portátiles → airfryers; piscina → playa que se vacía; fiesta de la plaza → final de fútbol; Detlef → Jurandir Aparecido da Silva; 4 años → 1.200 faltas; 3.000 → 5.000.
- Ideas propias: el portero se gira y encaja gol; la madre del ladrón grita su nombre completo y él se gira solo (paga la pista); final con la lista de clase del gancho.
- v2 (usuario): fuera lo que no aporta, conectores de causa y algo inesperado (dramático, emotivo o interesante) cada ≤10 s. Nuevo: Valdemar es el nombre del abuelo fallecido y la bici robada era suya; el ladrón acusa al niño y la ciudad se vuelve contra él; solo la abuela levanta la mano; «Ninguém, não. O nome dele é Valdemar»; final «eu também» + alumno nuevo llamado Enzo. Quitado: «se ninguém viu», coxinha, alcalde, cambio de nombre a Enzo.
- Vistas (usuario, 27-12): `bumbum` 400 mil, `dez-naos` 37 mil, `depilacao` 40 mil.
- v3 (usuario: resumir partes y reforzar lo débil): arranque y robo más cortos, explicación de la pista en una frase; nuevo plazo «até domingo pra ir embora», «dessa vez, ele virou», final en que se sienta con el alumno nuevo.

## Mejoras frente a `depilacao`, `dez-naos` y `haelfte` (antes de los planos)
1. Seis lugares nuevos hechos para esta historia: Enzópolis junto al mar con letras gigantes en el morro, aula, playa, estadio con miles de personas, puertas de noche y sala de la abuela con retrato.
2. La regla se ve sin sonido: «ENZO» dorado en 3D sobre cada cabeza y «VALDEMAR» turquesa sobre él; se rompe, parpadea y cambia con la trama.
3. Multitudes de hasta 500 vecinos que se giran a la vez (estadio y plaza), no filas de 8.
4. 24 personajes nuevos con ropa propia; motor de telas y pelo de `kreis`, más nuevo que el de `depilacao`.
5. Objetos con peso en la historia: bici del abuelo con su nombre, camión con «JURANDIR» medio tapado bajo la pintura (pista escondida), diario con 1.200 faltas.
6. Cuatro luces: mediodía, tarde, noche con farolas y atardecer dorado en la parte emotiva.

## Render repartido (27-12-2026)
- 4350 fotogramas. Aquí 0–542; hijas: `./hijo.sh N A B` con N=1..7, A=542+544·(N−1), B=A+544 (la 7 acaba en 4350) → ramas `claude/enzo-render-N`.
- Al acabar: `./recoger.sh` → `./finish.sh` → `python3 fallos.py` y `kontrolle.py`.

## Control final (28-12-2026)
- 4350 fotogramas, 145,0 s, −13,8 LUFS, 216 MB. Rehechos tras el control: 51 (dedo a través de la lista), 79 y 119 (chaleco tapado al coger aire), 99 (blusa de la profesora), 112 (cartel volcado).
- Portadas v2 (usuario: «no me gusta la fuente ni el color»): fuera la etiqueta roja y el panel LED; letras sueltas en relieve, Titan verde y Luckiest Guy rojo, con borde blanco y oscuro.
