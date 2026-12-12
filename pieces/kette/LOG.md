# kette — registro para retomar
Rama `claude/trusting-heisenberg-s91urs`. Skill `.claude/skills/in-dieser-stadt/SKILL.md`. Plantilla: `pieces/himmel/` + recursos nuevos (HDRI ph/, PBR, sfx grabados).
- Referencia Download_75 (español, 162,6 s, 172 cortes ≈ 0,94 s/plano): mundo sin suelo, cadena humana de 1000 colgando de una raíz; el último; regla «se repite sin preguntar»; mamá se sacrifica por una palabra perdida («NO soltéis al último»); manta con todo lo soltado; «hay suelo» → arriba llega «no hay suelo». No se sube la referencia.
- [x] Análisis y guion v1 (02-12): datos cambiados 1000→1.200, 1 h→casi 2 h, violín/velo/cartas→acordeón/Rolex/fotos, 100/500/900→200/600/1.100, testigos 700/400/100→900/500/150, «Aquí estoy contigo»→«Ich. Bin. Da.». Sin la pregunta final al espectador (regla del canal).
- [x] Guion v2 (pedido del usuario): final trágico y agridulce — al bajar para avisar, el hombre del 500 se duerme y lo suelta; cae; 3 días después se va la niebla: había suelo, encuentran a mamá y a él de la mano; ya no hay cadena, pero al llegar al 1.200 todos aprietan la mano 3 veces.
- [ ] Voz del usuario → prep_audio + words.json.
- [x] Voz (02-12): audio/voz-original.mp3 (209,2 s) → prep_audio .055 → voz-sin-silencios.wav (192,5 s), words.json (587). DUR = 193.3. Música nueva del usuario: audio/musica.mp3 (TEMPOREX – Numbers, 184,5 s) → musica-fondo.wav en bucle (194 s).
- [x] Mundo `src/ketwelt.js` (cadena: chainLayout/hangPose/chainFar instanciada, isla con árbol y raíces, mar de niebla, pradera con PBR, acordeón, Rolex, fotos, escalera, estrellas; cielos rosa/lila/nacht/klar). Reparto `src/ketvolk.js` (ropa nueva, pelo 3D nuevo, caras del kit). main.js = motor de himmel + todo esto (hang, tramo, onN, lejos). Ayudas de planos: src/p/0k.js.
- [x] Planos a.js (0–54,9 s, 49 planos).
- [x] Revisión de los 155 planos (3 pasadas). Arreglos: figuras de relleno que tapaban caras (hang/tramo amplían FARH), cadena con el de arriba siempre detrás (dz 1,8), cámaras relativas a la cadena, niebla más baja, raíces ocultas en primeros planos del viejo, manos con dedos, círculo final de la mano. Pedido del usuario: sin barba/cejas naranjas (hombre del 500) y sin peinados 3D que sobresalen (PELOS_EXTRA reducido).
- [x] Mezcla: 471 efectos (grabados de recursos/sfx), efectos a −27 LUFS (más claros), música TEMPOREX −24, 22 campanitas; −12,9 LUFS. renders/mezcla-final.wav.
- Render FINAL en calidad máxima (ss 1,5 + AO, dof=0), pedido del usuario (vale hasta 5 h): ≈40 fotogramas/min → ~2,5 h, lanzado 20:40 (02-12). ./render.sh es idempotente; al acabar ./finish.sh → renders/kette.mp4.
- [x] Portadas (portada-1.jpg «1.200 MENSCHEN / ICH BIN DER LETZTE» con círculo rojo; portada-2.jpg «EIN EINZIGES WORT HAT ALLES VERÄNDERT»; PNG en entrega/) con portadas.py; descripción en descripcion.md.

## 02-12-2026 22:35 — Entregado
Render a calidad máxima (ss, AO, sin DOF): 5799 fotogramas, 1080×1920, 193,3 s, −12,9 LUFS. Enviados vídeo + portada-1/2 + descripcion.md.

## 03-12-2026 — Portadas rehechas
El usuario: «esa portada está horrible». Nuevas con escenas propias (cover.mjs, ss=2, AO, sin DOF), centradas y nítidas: 1) «IN DIESER STADT / GIBT ES KEINEN BODEN», cadena desde abajo, círculo en ich; 2) noche, mamá colgada del pie de ich: «SIE HAT FÜR MICH / LOSGELASSEN».
