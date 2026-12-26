# Datos de la pieza para los guiones .py: from pieza import PIEZA, DUR, T (salen de pieza.json)
import json, math, os
_p = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pieza.json'))); PIEZA, DUR, T = _p['nombre'], _p['dur'], math.ceil(_p['dur'] * 30)
