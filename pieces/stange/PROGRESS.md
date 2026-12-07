# Progress — In diesem Dorf (Die Stange)

- Script approved (pieces/stange/script.md), voice: audio/voice.mp3 (152.4 s), word timing: timing.json (align.py).
- Blender (bpy 5.3, Cycles CPU, 540x960, 8 samples + OIDN, motion blur, DOF) in blender/: lib.py, sets.py, shots.py (66 shots).
- Render: `cd pieces/stange/blender && nohup python3 render.py all > ../render.out 2>&1 &`
  Frames land in pieces/stange/frames/f_####.png (1..3686). Finished frames are skipped, so re-running resumes.
  Progress: render.log (one line per shot), or `ls frames | wc -l` of 3686.
- After rendering: `python3 pieces/stange/assemble.py` -> out/in_diesem_dorf.mp4 (1080x1920, captions, music, sfx).
  Preview with missing frames: `python3 assemble.py --draft`.
- If the container restarted: `pip install bpy`, `apt-get install -y libegl1` (only for EEVEE, not needed), re-run the render command.
- Portada: still de Blender `blender/portada.py <out> 1.0 -4.4 2.2` (como el plano 39, niño en lo alto gritando, manos en la cabeza) → entrega/escena-portada.png → `python3 portada.py` (Titan One, «ICH SCHWEBE / IM SCHLAF / DAVON!», etiqueta «3 UHR NACHTS») → entrega/portada.png. Descripción: entrega/descripcion.md.
- 2026-12-07: render completo (3686/3686) y vídeo montado: out/in_diesem_dorf.mp4 (153,6 s, 1080x1920, −15,2 LUFS; no se sube al repo). TERMINADO.
