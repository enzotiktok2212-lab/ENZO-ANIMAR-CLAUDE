# Progress — In diesem Dorf (Die Stange)

- Script approved (pieces/stange/script.md), voice: audio/voice.mp3 (152.4 s), word timing: timing.json (align.py).
- Blender (bpy 5.3, Cycles CPU, 540x960, 8 samples + OIDN, motion blur, DOF) in blender/: lib.py, sets.py, shots.py (66 shots).
- Render: `cd pieces/stange/blender && nohup python3 render.py all > ../render.out 2>&1 &`
  Frames land in pieces/stange/frames/f_####.png (1..3686). Finished frames are skipped, so re-running resumes.
  Progress: render.log (one line per shot), or `ls frames | wc -l` of 3686.
- After rendering: `python3 pieces/stange/assemble.py` -> out/in_diesem_dorf.mp4 (1080x1920, captions, music, sfx).
  Preview with missing frames: `python3 assemble.py --draft`.
- If the container restarted: `pip install bpy`, `apt-get install -y libegl1` (only for EEVEE, not needed), re-run the render command.
