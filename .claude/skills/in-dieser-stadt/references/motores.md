# Motores y módulos reutilizables

| Motor | Carpeta | Vídeos | Cuándo |
|---|---|---|---|
| **Actual** («leben») | `../motor/actual/` | `herzschlag statist blume wachstag kreis stern hochzeit depilacao` | **siempre, para vídeos nuevos** |
| **Clásico** («vivo») | `../motor/clasico/` | de `schluck` a `verstecken`: `wolke weihnacht walze klinge prozent eis haare schach pfeifer riese tresor potsdorf schurke domaene bumbum dez-naos` | retocar esas piezas o reutilizar uno de sus mundos |

`nueva-pieza.sh <nombre>` usa el actual; `nueva-pieza.sh <nombre> clasico`, el clásico (trae los planos de `schach` como ejemplo).

**Qué ganó el actual**: cara continua (sin saltos entre dibujos), dedos y pies articulados, telas con pliegues, movimiento por muelles de todo el cuerpo, cielos con nubes que iluminan, cámara que encuadra sola y comprobadores automáticos. El usuario también aprecia mucho el acabado de `haare` y `schach` (nitidez, trajes, estadio lleno): son la vara de medir del clásico.

## Biblioteca de módulos: `../motor/modulos/<vídeo>/`
Copia el archivo a `src/`, ajusta los `import` y dalo de alta en `welt.js`. Los de motor actual encajan casi directos; de los del clásico se aprovechan geometría, sombreadores y física, y hay que cambiar personajes y luces.

| Necesitas… | Módulo | Motor |
|---|---|---|
| nieve, hielo con grietas y reflejos, abetos nevados | `stern/frost.js` | actual |
| lago helado y vista bajo el agua | `stern/see.js` | actual |
| pueblo de entramado, verano e invierno | `stern/sternau.js` | actual |
| personaje fantasma, translúcido con borde de luz | `stern/besetzung.js` | actual |
| iglesia o boda: vidrieras, velas, tarta, viñedos | `hochzeit/kirche.js` | actual |
| baile orgánico al compás | `hochzeit/tanz.js` | actual |
| falda y velo con física | `hochzeit/stoffe.js` | actual |
| mar con olas, barcos que flotan | `statist/wasser.js` | actual |
| palabras 3D sobre las cabezas, que se rompen | `statist/worte.js` | actual |
| puerto de pescadores, faro, callejón | `statist/hafen.js` | actual |
| pueblo brasileño de costa, aula, playa, estadio lleno, puertas de noche, sala de la abuela, bici, camión (y su reparto) | `enzo/vila.js`, `elenco.js`, `welt.js`, `p/` | actual |
| **ciudad brasileña en ladera** (escalinata de azulejos, casas con laje, arcos con tranvía, dos cerros; de día, tarde, noche, verano y verde), **cielo de tela** tejida con costuras, remiendos y etiqueta colgante (marrón o blanca), bosque de rizos, portón de gases, restaurante, cuarto con cama ancha, huracán, inundación, pinzas de nariz, llama a cámara (`jato`), gota y lluvia dibujadas | `julia/ladeira.js`, `tecido.js`, `lugares.js`, `elenco.js`, `welt.js`, `p/0_z_ajuda.js` | actual |
| pantalla partida (`zwei(L, arriba, abajo, {senk: 1 = lado a lado})`), playa con mar, roca y hamaca, sala con fotos reales, cuarto, feria, escuela, escenario de ballet, sumo, nubes, despedida, iglesia con boda, personaje translúcido limpio (`geist`) | `gemeos/main.js`, `lares.js`, `welt.js`, `geist.js`, `p/` | actual |
| pueblo de sierra con placas de secretos y ayuntamiento con reloj, salón verde de «verdad o reto», cuarto azul con pared cortada y cuarto gemelo, cocina, coche, encapuchado de máscara | `desafio/vereda.js`, `elenco.js`, `welt.js`, `p/` | actual |
| campo con sirena y cielo rojo (y su versión quemada, de noche y con bosque nuevo), refugio de hormigón con puerta redonda y ventanita, sombra quemada en la puerta con enredaderas y polvo que se quitan, casa familiar, chaqueta que se pone y se quita (`jaq`), barba de mechones, bombero | `achou/abrigo.js`, `elenco.js`, `welt.js`, `p/` | actual |
| montaña rusa recorrible (`KM.fahr(u)`, `sitzAuf`, cámara dentro del coche `zugCam`), toro de rodeo articulado (`STIER`, `reitet`), molino por dentro con humo (`rauch`, nunca llamas) y por fuera, boda con arco y mesa de tarta, figuritas de la tarta con los personajes reales en pequeño (`mini`), clase con niños, teatro con balcón, plató del tiempo, pellizco en la oreja (`zwick`), rubor con translúcido (`rot_`) | `zwillinge/orte.js`, `welt.js`, `p/` | actual |
| **pueblo en cuesta** (plaza arriba, calle que baja 38 unidades, arcos de salida y meta, ventanas que se encienden con `fen` 0–1), garaje por dentro y por fuera, cuarto, coche de madera con dos asientos, barcas de cisne y pato con pedales, hámster, casco abierto que se pone y se resbala, zapatilla grande, tornillo, teléfono con llamada, podio | `platz/hang.js`, `orte.js`, `rollen.js`, `p_0b_dinge.js`, `p_0c_szene.js` (`ort`, `R_`, `imSitz`, `boot`, `hold`) | actual |
| **pueblo alemán de noche con letreros luminosos en los tejados** (`schild`, encendido y parpadeo `an(k)`, ladera de casas con letreros), ayuntamiento con reloj, salón con pared de bombillas, cuarto cortado con cuarto infantil al otro lado, cocina, patio, coche con pasajeros y maleta, maestro con chistera y máscara de luna, cartas de dos caras, tarta con velas de número, cesta con bebé, calle desde los ojos del espectador (`pov`), viñeta de tensión que late (`angst`) | `pflicht/orte.js`, `rollen.js`, `welt.js`, `p/` | actual |
| gigante esculpido del mismo estilo | `herzschlag/riese.js` + `sdf.js` | actual |
| **ciudad a los pies de una fortaleza que se apaga y se enciende en oleada** (`stadtLichter` en `p/0_z_ding.js`, `strom`), salón redondo con mesa de siete nombres, techo que sale volando, copas y sillas ocultables (`SA.KE`, `SA.SES`), puerta de la fortaleza con prensa y público (`PRESSE`), cocina con nevera, barriga con boca dentada que habla (`maul`), polvo que las lágrimas borran, chicle que pega y globo de chicle, bebé, siete héroes con uniforme | `hunger/orte.js`, `rollen.js`, `welt.js`, `p/` | actual |
| ciudad con forma de cuerpo, vista aérea | `herzschlag/koerper.js` | actual |
| zonas que se vuelven oro o rojo, líneas de luz | `actual/src/ring.js` | actual |
| rizos gigantes, cera, aceite, tsunami | `actual/src/haare.js`, `haarburg.js` | actual |
| avenida de ladrillo con cerezos, charco que ondula, reloj de calle, camión con faros, gato, avión de papel, dos soles que crecen | `sonnen/sonnenweg.js` (necesita `neueWand` en `strasse.js`, `o.wand` en `stadt.js`, `baeume` exportada en `mauerstadt.js` y el degradado de `himmel.js`: cópialos de `pieces/sonnen/src`) | actual |
| gente, pétalos y objetos congelados en el aire que arrancan de golpe | `sonnen/p_0_sonnen.js` (`starr`), `welt.js` (`EIS`, `FZ`) | actual |
| los mismos personajes en varias edades, instituto (pasillo y patio), autobús con vaho, casa con escalera, noria, boda de girasoles, cocina, residencia | `morgen/orte.js`, `besetzung.js`, `welt.js` | actual |
| objeto en la mano, arrodillarse, beso en la mejilla, vaho y escritura en el cristal, vapor, billetes, NEIN/JA tachado | `morgen/p_0_szene.js` | actual |
| **mundo de bloques estilo Minecraft** (texturas propias de 16 px, casas, árboles, nieve, cabaña, muñecos de cubos con el mismo esqueleto, perro articulado) | `haelfte/mc.js`, `hwelt.js`, `besetzung.js` | actual |
| **gato articulado** (patas con cinemática inversa, cola, párpados, 20 poses, mojado, nadar), pelota, pulsera | `kerzen/katze.js` | actual |
| velas: llama en sombreador, cera con gotas, sello de lacre con huella, cientos a la vez | `kerzen/kerze.js` | actual |
| sala de velas, casa en tres edades (mismo cuarto, otro papel), ciudad con río y puente inundable, prado | `kerzen/orte.js` + `welt.js` | actual |
| tarta, calendario que se arranca, coche de autoescuela, pecera, taza que se rompe… | `kerzen/p_0b_dinge.js` | actual |
| cielo partido, antorchas con luz, explosión en cubitos, copos, manos de cubo, caerse a piezas (`zerleg`), paraguas, cartel | `haelfte/welt.js`, `p_0_helfer.js` | actual |
| primera prueba de cubos (sustituida por la anterior) | `haelfte/block.js`, `rund.js` | actual |
| **pantalla partida** con dos cámaras (arriba/abajo o izquierda/derecha), un mismo piso en dos años, montaplatos con cuerda, pozo de ladrillo, hiedra que crece, calendario y reloj que cambian, tarta, rellano, consultas, hospital | `aufzug/main.js` (`zwei`), `engine.js` (`makeComposer`), `wohnung.js`, `orte.js`, `p_0_helfer.js` | actual |
| **gigante que actúa** (mismo esqueleto y cara que los personajes, escala 6,5: reverencia, llanto, empujar, soplar; hierba en el pelo, bolsillo con piedra) y monstruo de un ojo con brazos de garra | `sorry/riese.js` (`macheRiese`, `macheDing`) | actual |
| playa, duna con hierba al viento, muro de miles de rocas con agujero que se va tapando, faro que se parte, órgano de iglesia, catapulta | `sorry/strand.js` | actual |
| lluvia de piedras u objetos que salen de una mano y caen donde pegan, pueblo en pijama, poses de lanzar y de reverencia | `sorry/welt.js`, `rollen.js`, `p_0_helfer.js` | actual |
| letras de portada de piedra agrietada y pintadas en cantos rodados | `sorry/z_cover.js` | actual |
| voz de gigante sobre una sola palabra de la locución | `sorry/riesenstimme.py` | — |
| **dragón que actúa** (cuello de tramos, párpados, cejas, mandíbula, cola de 9 huesos, alas que abrazan; hipo y fuego sólido) | `tutorial/manfred.js` | actual |
| ciudad de torres con tobogán y pozo de 9 plantas, sala de piedra con caballero gigante, cueva, escalera, cuarto de la gallina, campamento | `tutorial/turmstadt.js`, `unten.js`, `orte_h.js` | actual |
| arena de torneo con gradas, portón y torre que cae; ejército de seis especies que ataca y huye (`heer`); rey de sombra y copias azules | `tutorial/arena.js`, `elenco.js`, `welt.js`, `p/` | actual |
| 23 efectos nuevos (gallina, dragón, hipo, espadas, estampida, puf…) y tensión recogida de los planos | `tutorial/sfx.py`, `drama.py`, `musica.py` | — |
| melena larga con física | `haare/maehne.js` | clásico |
| palacio, ejército que sale volando | `haare/hawelt.js` | clásico |
| gigante-paisaje que respira, mano de cinco dedos | `riese/riwelt.js`, `rikern.js` | clásico |
| criatura gigante con harapos, pantano con niebla | `pfeifer/silbon.js`, `pfwelt.js` | clásico |
| noche cinematográfica, barco pirata, vehículos curvos | `verstecken/` | clásico |
| cámara acorazada, archivo, tele que reproduce el vídeo | `tresor/trwelt.js` | clásico |
| batalla estilo anime: auras, rayos, cúpulas, pantalla partida | `domaene/p_0_h.js`, `dowelt.js` | clásico |
| héroes que vuelan, capas, sombras, haces de energía | `schurke/swfx.js`, `swwelt.js` | clásico |
| castillo, dragón, lobos y gólems, armas con runas | `klinge/kwelt.js` | clásico |
| academia, arena con gradas llenas, dragón de fuego | `prozent/pwelt.js` | clásico |
| suelo de hielo transparente con ciudad debajo | `eis/eiswelt.js` | clásico |
| rodillo gigante, valle, animales, polvo | `walze/wawelt.js` | clásico |
| ajedrez, estadio con 724 espectadores | `clasico/src/scwelt.js` | clásico |
| ciudad nevada con reloj que marca cualquier hora, estación y tren, casa con escalera y puerta que da al mar, mano brillante en la espalda (`glut`), manojos de llaves | `fangen/orte.js`, `welt.js`, `rollen.js`, `p/` | actual |
| plaza redonda en anillo, cielo de piedra con agujeros de 16 formas (`stein(form)`), multitud de 2.600 con cara que llena cualquier forma, tiza que dibuja, ventanas que se encienden una a una, taller sobre las nubes | `deckel/formen.js`, `orte.js`, `welt.js`, `rollen.js`, `p/` | actual |
| gigantes de piedra temibles (cuernos, colmillos, máscaras de guerra, venas de luz, dedos articulados con garras) + 100 instanciados que se arrodillan en ola, portón en el cielo con remolino, templo, espadas flotantes en abanico (hasta 60), espada-montaña, ojo tras la rendija | `himmelstuer/titan.js`, `stein.js`, `tempel.js`, `schwert.js`, `stadt2.js`, `p/` | actual |
| **ocho bestias de esqueleto que actúan** (`macheTier`: tigre, mamut, dragón, topo, ciervo, rinoceronte, oso y perro; mandíbula, `hoch`, `hy`, `sitz`, `liegt`, cadenas, collar con escudo, armadura rota) y manada de 99 (`herde`, `rudel`) que se deshace en huesos | `knochen/tiere.js`, `welt.js` | actual |
| nigromante de 3 m con cráneo, cuernos y cayado con farol; tres héroes (rayo, hielo con barba que se rompe, piedra); persona convertida en estatua | `knochen/rollen.js` | actual |
| plaza de cuatro campanas gigantes y carillón de apertura (`TORG`), cementerio de mascotas, cripta de costillas, arena con tribunas y foso | `knochen/orte.js`, `p/1_glocken.js` | actual |
| rugidos por capas, campanas por material (`glo_f`), huesos, piedra, electricidad y cascabel de nota fija | `knochen/sfx.py` | — |

Herramientas sueltas: `hochzeit/geist.mjs` (en qué fotogramas hay algo recortado delante de la cámara), `herzschlag/riesenstimme.py` (voz grave de gigante), `schach/musica.py` (cambiar de canción a mitad del vídeo).

## 60 o 90 fps
Se cambia con `"fps": 60` en `pieza.json` (sin él, 30): lo leen render, trozos, montaje y controles. Pregunta o recuerda la preferencia: en `desafio` el usuario pidió 90 y luego 60, repartido en 7 sesiones. TikTok suele mostrar 60 como máximo. `hochzeit` se hizo a 90 a petición del usuario: triplica los fotogramas y el tiempo de render.
**`gertrud/`** (29-12): `besetzung.js` (clase `Zoll`: cuello, brazos y piernas de metro plegable que se estiran; `vielHand`, manos de N dedos), `ort.js` (plaza, parque, cementerio, bosque, casa de noche, cuarto con espejo, feria con noria y gradas de 300 personas, camión de helados, buzón), `gesicht.js` (parpadeo lateral `qb`), `leben.js` (`starr`: nunca parpadea), `z_cover.js` (portada con sombra propia: gemela invisible que tapa la luz).
