# tutorial — LOG

- [x] Análisis [x] Guion v3 (≈905 palabras, ≈3:30) [x] Aprobación y voz [x] Mejoras [x] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render [ ] Entrega

- 29-12-2026: referencia del usuario (7:06) analizada y guion v1 escrito. Espera aprobación y voz.
- El guion se edita en `gen.py` (alemán, español y etiquetas juntos) y genera los `skript*.txt`. El texto de ElevenLabs va en un solo bloque.
- 29-12-2026: voz recibida (4:01 en bruto, `audio/voz-original.m4a`): guion v3 aprobado.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 29-12-2026, sobre la v1: «todo tiene que ir junto» (un solo bloque para ElevenLabs, nunca en partes); conectores de causa; recortar y quitar lo que no aporta con la misma historia; cambiar escenas por otras más interesantes; **un momento que el espectador no se espere cada 30 s como mucho**; revisar el guion entero buscando que nadie se vaya.
- v2: fugas corregidas: (1) la mitad parecía un final → frase misteriosa del cartel («würden sie mich holen kommen»); (2) monstruos en fila → el dragón consuela al niño; (3) el final solo era tierno → la Pommesgabel de la pared era de Opa y «links, rechts, links» nunca fue por el semáforo.
- Pistas para sembrar en la imagen: Opa con tenedorcito de madera en el bolsillo desde el primer plano; mira el tobogán con miedo; no se sorprende cuando huyen los monstruos; el caballero también mira a Opa.
- 29-12-2026, sobre la v2: «le estás quitando mucho»: preservar las escenas clave e interesantes del original y decirlas de otra manera para que se entiendan mejor.
- v3: vuelven, contados a nuestra manera: magia y piso oscuro, los reales viven fuera, nivel uno y la burla, el robo de la gorra, la chispa y la pared nueva, el torneo, la primera oleada, «ein bisschen Ahnung», la noche en pleno día, el agujero en la noche y el perdón al rey.
- 29-12-2026: **música de fondo = «MONTAGEM SETHRON»**, la del vídeo de ajedrez (`schach`), no la del canal. Archivo `audio/musica-sethron.mp3`; la monta `musica.py` (lo llama `ton.sh`) con las bajadas en: tobogán roto, «Jetzt!», portón, noche y fuego de Manfred. A −21,5 LUFS, como en `pfeile`, donde el usuario la pidió algo más alta.

## Mejoras (sobre `waechter`)
1. **Criatura con cuerpo propio**: Manfred no es un muñeco escalado; cuello de tramos, párpados, cejas, mandíbula, cola de 9 huesos y alas de dos tramos que abrazan.
2. **Diez escenarios** (antes 3–4): plaza de torres, pozo de 9 plantas, sala, cueva, escalera de noche, cuarto de la gallina, campamento, escuela, dormitorio y arena. La hora cambia con la historia.
3. **Batallas legibles**: coreografía «links, rechts, links» repetida igual tres veces (caballero, monstruos, abuelo), con chispas donde chocan las espadas.
4. **Multitudes que actúan**: ejército de seis especies que ataca, frena, se asusta y huye; público que salta por zonas.
5. **Pistas sembradas en imagen**: tenedor en el bolsillo del abuelo, frase tapada en el escudo, el caballero mira al abuelo, el rey despierta de una pesadilla. Se entienden al volver a ver el vídeo.
6. **Fuego y chispas sólidos** de dibujos, sin halos: nítidos en móvil.
7. **La hora se mueve en pantalla**: cronómetro «3:00 → 40 JAHRE» y contador de intentos («NR. 17», «8.000 ×») siempre en alemán.

- **Corrección del usuario (29-12):** «los primeros segundos tienen que ilustrar de qué va a tratar el vídeo». Gancho rehecho: 0 s letrero TUTORIAL entero + niño bajando con espada; 2,2 s niño contra gallina con «TUTORIAL»; 3 s medalla y 3:00; 3,8 s Oskar ante el caballero gigante (3:00); 4,4 s Oskar huye del dragón y el reloj salta a 40 JAHRE. Se entiende sin sonido.

## Revisión y sonido (29-12-2026)
- `ordenq` hay que partirlo desde 0 (`0/12 … 11/12`, de 4 en 4): `n/n` no comprueba nada y sale «limpio» en falso. Igual con `rand`.
- Fallo real encontrado: los interiores (`huhnraum`, `stube`) heredaban el giro `DRH` del último exterior y un poste quedaba delante de la cámara. Ahora lo ponen a 0.
- Sonido: `drama.py` recoge los `d_*` de los planos (el mezclador los ignoraba); efectos separados ≥0,42 s.
- Portadas v1 (título arriba, Luckiest Guy y Lilita): sustituidas.
- **Corrección del usuario (29-12):** leer las instrucciones nuevas de portadas; fuente distinta a las demás y texto en otra parte. Rehechas: 1) «ALLE: HUHN / ICH: DRACHE!» en Changa One, **abajo**; 2) «40 JAHRE TUTORIAL!» en Alfa Slab One, **a la izquierda y abajo**, con 40 rayas de tiza en la pared. Luz con dirección, pelo liso, fondo detallado con desenfoque suave.
