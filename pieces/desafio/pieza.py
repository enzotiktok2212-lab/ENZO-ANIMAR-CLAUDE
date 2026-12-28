# Datos de la pieza para los guiones .py: from pieza import PIEZA, DUR, T (salen de pieza.json)
import json, math, os
_p = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pieza.json'))); PIEZA, DUR, FPS = _p['nombre'], _p['dur'], _p.get('fps', 30); T = math.ceil(DUR * FPS)
