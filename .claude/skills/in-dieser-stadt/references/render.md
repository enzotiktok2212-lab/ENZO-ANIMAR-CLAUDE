# Render

## Cuánto tarda
Calidad final: ≈35 fotogramas por minuto en una máquina con 4 procesos. Un vídeo de 2 min (3.600 fotogramas) son ~1 h 45 min aquí solo, o **15–35 min repartido**. Máximo 4 procesos por máquina: cada uno ocupa ~2,4 GB. Mide los primeros minutos antes de dar una hora.

## Repartido (lo normal; el usuario lo quiere siempre así)
1. Sube el código cerrado (commit + push). `ordenz.mjs` (8 s) tiene que salir limpio; `ordenq.mjs` es la versión lenta que dibuja.
2. Divide los T fotogramas en 8 tramos: 7 para sesiones hijas y uno para aquí. Caben unas 8 hijas a la vez; las que sobran no arrancan hasta que acabe otra.
3. Crea cada hija con `create_session`: modelo `sonnet`, `clone_depth: 1`, `source_revision` = tu rama, `outcome_branch: claude/<pieza>-render-N` y `sparse_checkout_paths: ["pieces/<pieza>", ".claude/skills/in-dieser-stadt"]`. Encargo:
   > En `pieces/<pieza>` ejecuta `./hijo.sh N A B` en segundo plano y espera. Si se corta, lánzalo igual: sigue donde estaba. No cambies código ni abras un PR. Responde solo «listo» o el error.
4. Aquí, en segundo plano: `./rango.sh A B 4 101` y después `./trozos.sh A B`. Lánzalo con `run_in_background`, nunca con `nohup`: si la conversación se pausa, el contenedor se reinicia y mata lo no registrado.
5. `./recoger.sh` baja los trozos según llegan. Deja también una comprobación programada (`send_later`).
6. Al entregar, ofrece archivar las hijas y borrar sus ramas `claude/<pieza>-render-*`.

Si al crearlas el cupo está lleno, quedan creadas pero paradas: un mensaje corto a cada una unos minutos después suele bastar. Mientras, `./tramo.sh A B` (en `pieces/platz`) hace aquí un tramo con los mismos cortes. En `platz` el usuario pidió repartirlo en 3 sesiones.
Si una hija no arranca o pide permisos, no busques un rodeo: haz su tramo aquí.

## Sin repartir
`./watchdog.sh > renders/watchdog.log` en segundo plano: renderiza todo, relanza si se atasca y monta. Luego no toques `src/index.js` mientras corre.

## Control final y retoques
```bash
python3 kontrolle.py renders/k          # 3 fotogramas definitivos por plano: míralos TODOS
python3 fallos.py                       # destellos de color y negros
python3 saltos.py                       # algo cruza y tapa la cámara dentro de un plano
python3 band.py renders/band.jpg 1 40   # franja del subtítulo: ¿tapa algo?
./nach.sh A B && python3 ersetzen.py A B     # rehace solo esos fotogramas y los mete en su sitio
./finish.sh                             # monta con la mezcla (CRF 20; más ligero: ./finish.sh 23)
```
`ersetzen.py` guarda los originales en `renders/partes-antes`. Con muchos retoques, repártelos: `./korr.sh N A B` en la hija y `./korr-recoger.sh "N A"` aquí.

Si las hijas no arrancan por el cupo, `./local.sh` hace aquí los tramos que falten mientras se reintentan. Varios retoques seguidos: `./nachs.sh A-B C-D …`.

Si `ordenq.mjs` marca planos: `node culpado.mjs t a b` dice qué plano ensucia al instante `t`, y `node sujo.mjs hoja.jpg t1,t2 tA tB` enseña la diferencia. Lo que se mueve (pelo, muebles, translúcido, rubor) se devuelve a su sitio en `NULL2.f` (`gemeos`).

Cada proceso empieza en un fotograma cualquiera: todo lo que un plano gire o mueva del decorado se reinicia en los demás (en `enzo` un cartel quedó volcado en el plano siguiente).

Si cambias planos después de renderizar, los fotogramas viejos no valen: borra los de ese tramo en `renders/frames` antes de relanzar.
- **Cuántas sesiones**: pregunta o mira lo último que dijo. En `gertrud` (29-12) pidió **solo 3** («esta vez no necesito 7»): 4.000 fotogramas en unos 50 min. Si ya había más en marcha, se paran, se archivan y se aprovechan los trozos subidos.

## Lecciones de `platz` (29-12-2026)
- `render2.mjs` se salta los fotogramas que ya existen: para probar un retoque usa cada vez una carpeta nueva (o `nach.sh`, que ya limpia lo suyo).
- Al ayudar con el final del tramo de una hija, respeta sus cortes (A, A+101, A+202…); si no, los trozos se solapan y `partes.py` se queja.
- Con los fotogramas definitivos, busca en las hojas: objetos del decorado atravesando el móvil u otro objeto en primer plano, gestos de manos ambiguos y objetos alargados que tapan la cara.
- **Peso** (`fangen`, 184 s): a CRF 20 salen 325 MB; en vídeos de ~3 min usa directamente `./finish.sh 24`.
- **Hija lenta** (`doppel`): una de las tres iba a la mitad de velocidad. Cuando otra acaba, mándale con `send_message` el final del tramo lento (`./hijo.sh 2 808 1010`, con los mismos cortes de 101); `recoger.sh` lo junta solo. Total: 3957 fotogramas en 55 min.
- **`stirn`** (60 fps, 6476 fotogramas, 7 hijas + esta): 45 min de render y 8 de montaje. Revisa las hojas con los fotogramas que ya han llegado mientras sale el resto, y da a las hijas que acaban el final del tramo lento. Mientras renderiza aquí, no abras más de un navegador a la vez: se acaba la memoria.
