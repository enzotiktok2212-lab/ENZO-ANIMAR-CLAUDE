"""Librería de efectos grabados (recursos/sfx, 730 sonidos CC0) para sfx.py de cada pieza.

En sfx.py, al final (antes de `if __name__ == '__main__':`):
    import sys as _s, os as _o; _s.path.insert(0, _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), '../../recursos'))
    import sfxlib; sfxlib.registrar(LIB, SR)

Qué hace:
- Cada archivo de recursos/sfx/<cat>/<nombre>.opus queda en LIB como 'r_<nombre>' y como grupo
  'r_<base>' (sin el número final), que elige una variante distinta en cada uso (según la semilla).
- MEJORAS: nombres que ya usan las piezas (steps, door_open, rain, glass_break…) pasan a sonar con la
  grabación real (si SFX_SINTE=1 en el entorno, se queda lo sintetizado).
- Nombres nuevos útiles (ALIAS) para escribir cues: 'tela', 'cremallera', 'pasos_hierba', 'monedas'…
"""
import os, subprocess, re, random
import numpy as np

D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sfx')
_C = {}

def cargar(rel, SR):
    if rel not in _C:
        raw = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', os.path.join(D, rel), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                             capture_output=True, check=True).stdout
        x = np.frombuffer(raw, '<f4').astype(float)
        _C[rel] = x / (np.abs(x).max() + 1e-9)
    return _C[rel]

def _secuencia(xs, paso, SR):
    out = np.zeros(int((paso * (len(xs) - 1)) * SR) + max(len(x) for x in xs))
    for i, x in enumerate(xs):
        k = int(i * paso * SR * (1 + .06 * ((i * 37) % 5 - 2) / 2)); out[k:k + len(x)] += x * (.8 + .2 * ((i * 53) % 3) / 2)
    return out / (np.abs(out).max() + 1e-9)

def _cabe(x, n0, SR):
    """recorta un sonido real a la duración del sintetizado al que sustituye (si es mucho más largo), con fundido"""
    if n0 <= 0 or len(x) <= n0 * 1.5: return x
    n = max(n0, int(.3 * SR)); y = x[:n].copy(); f = min(int(.08 * SR), n // 3)
    y[-f:] *= np.linspace(1, 0, f); return y

def indice():
    out = {}
    for cat in sorted(os.listdir(D)):
        p = os.path.join(D, cat)
        if os.path.isdir(p):
            for f in sorted(os.listdir(p)):
                if f.endswith('.opus'): out[f[:-5]] = cat + '/' + f
    return out

# nombre usado por las piezas -> grupo/archivo real (r_*) que lo mejora
MEJORAS = {
    'steps': 'r_k_footstep', 'footsteps': 'r_k_footstep', 'steps_slow': 'r_step', 'run_steps': 'r_running_shoes', 'steps_run': 'r_running_shoes',
    'footsteps_run': 'r_running_shoes', 'run_grass': 'r_grassy_footstep', 'footsteps_grass': 'r_grassy_footstep', 'steps_heavy': 'r_hard_footstep',
    'heel_steps': 'r_heel_reverb', 'footsteps_wood': 'r_footstep_wood', 'steps_wet': 'r_footstep_wet',
    'door_open': 'r_k_dooropen', 'door_close': 'r_k_doorclose', 'door_slam': 'r_slam', 'creak': 'r_k_creak', 'wood_creak': 'r_k_creak',
    'keys': 'r_keys', 'lock': 'r_lock_open', 'knock': 'r_knock', 'knock_wood': 'r_knock',
    'rain': 'r_rain', 'thunder': 'r_thunder', 'fire': 'r_fire', 'birds': 'r_birds', 'birds_morning': 'r_birds', 'crickets': 'r_night_crickets_ambience_on_rural_property',
    'night_crickets': 'r_night_crickets_ambience_on_rural_property', 'sea': 'r_sea', 'waves': 'r_sea', 'creek': 'r_water_trickling', 'water_flow': 'r_loop_water_flowing',
    'heartbeat': 'r_heartbeat', 'clock_tick': 'r_loopable_ticking_clock', 'tick': 'r_tick', 'typing': 'r_typing', 'camera': 'r_shutter', 'shutter': 'r_shutter',
    'glass_break': 'r_glass_breaking', 'glass_crack': 'r_glass_hit', 'crash_wood': 'r_breaking', 'fall_crash': 'r_falling',
    'splash': 'r_splash', 'bubbles': 'r_bubble', 'kettle': 'r_kettle_boil', 'tap_water': 'r_tap_water', 'spray': 'r_spray_bottle',
    'paper': 'r_crumples', 'crumple': 'r_crumples', 'pages': 'r_pageturn', 'page_turn': 'r_pageturn', 'pencil': 'r_pencil_scratch',
    'cloth': 'r_blanket_movement', 'cloth_rustle': 'r_blanket_movement', 'blanket': 'r_blanket_movement', 'zip': 'r_bag_zipper', 'jacket_zip': 'r_bag_zipper',
    'cough': 'r_cough', 'yawn': 'r_yawn', 'yawn_f': 'r_yawn', 'sniff': 'r_sniff', 'gulp': 'r_gulp', 'drink': 'r_drink_sip_and_swallow', 'sip': 'r_drink_sip_and_swallow',
    'finger_snap': 'r_click_finger_snap', 'snap': 'r_click_finger_snap', 'whistle': 'r_attention_whistle', 'wolf_whistle': 'r_wolf_whistle', 'shh': 'r_shh1',
    'breath_shaky': 'r_scared_breathing', 'breath_scared': 'r_freakedbreath', 'phone_vibrate': 'r_phone_vibrate', 'phone_ring': 'r_phonering_otherend',
    'coins': 'r_k_handlecoins', 'coin_drop': 'r_rpg_item_coins', 'chips': 'r_chips_stack', 'dice': 'r_dice_throw', 'cards': 'r_card_shuffle', 'card': 'r_card_place',
    'book': 'r_k_bookclose', 'book_open': 'r_k_bookopen', 'chain_rattle': 'r_rpg_chain', 'metal_hit': 'r_metal_hit', 'hammer': 'r_hammer', 'pot': 'r_k_metalpot',
    'dishes': 'r_dishes', 'plate': 'r_dishes', 'mud': 'r_mud', 'squish': 'r_mud', 'dig': 'r_hand_digging_dirt_leaves_crunch', 'leaves': 'r_hand_digging_dirt_leaves_crunch',
    'fireworks': 'r_fw', 'cannon': 'r_cannon', 'owl': 'r_owl_hoot', 'growl': 'r_lion_growl', 'roar': 'r_rpg_creature_roar', 'ghost': 'r_ghostmoan',
    'church_bell': 'r_bell', 'bell_far': 'r_bell', 'ship_bell': 'r_barco_tangtang', 'gong': 'r_gong', 'toilet': 'r_toilet', 'microwave': 'r_microwave_door_open',
    'record_player': 'r_record_player', 'plug': 'r_plugpull', 'switch': 'r_switch', 'stopwatch': 'r_ticking_stopwatch', 'tea': 'r_cup_stir_making_tea',
    'laugh': 'r_laugh1', 'clap_solo': 'r_solo_clap', 'slap': 'r_slap2', 'scrape': 'r_scrape', 'earthquake': 'r_earthquake', 'construction': 'r_loop_construction_site',
    'highway': 'r_loop_highway', 'traffic': 'r_loop_highway', 'swamp': 'r_pantano_swamp', 'cicada': 'r_pantano_cicada', 'flies': 'r_pantano_fly',
}
# nombres nuevos en español (más fáciles de escribir en cues.mjs)
ALIAS = {
    'pasos': 'r_k_footstep', 'pasos_hierba': 'r_grassy_footstep', 'pasos_madera': 'r_footstep_wood', 'pasos_tacon': 'r_womens_shoes', 'correr': 'r_running_shoes',
    'tropiezo': 'r_stumble', 'tela': 'r_k_cloth', 'cinturon': 'r_k_clothbelt', 'cremallera': 'r_bag_zipper', 'manta': 'r_blanket_movement',
    'monedas': 'r_k_handlecoins', 'fichas': 'r_chips_handle', 'dados': 'r_dice_throw', 'cartas': 'r_card_slide', 'barajar': 'r_card_shuffle',
    'puerta_abre': 'r_k_dooropen', 'puerta_cierra': 'r_k_doorclose', 'portazo': 'r_slam', 'llaves': 'r_keys', 'cerrojo': 'r_k_metallatch',
    'cristal_roto': 'r_glass_breaking', 'cae_objeto': 'r_falling', 'rompe': 'r_breaking', 'golpe_madera': 'r_wood_hit', 'golpe_metal': 'r_metal_hit',
    'chapoteo': 'r_splash', 'burbujas': 'r_bubble', 'lluvia': 'r_rain', 'trueno': 'r_thunder', 'fuego': 'r_fire', 'pajaros': 'r_birds', 'grillos': 'r_pantano_cricket',
    'mar': 'r_sea', 'viento': 'r_wind', 'noche': 'r_night', 'gente': 'r_murmur', 'latido': 'r_heartbeat', 'reloj': 'r_loopable_ticking_clock',
    'tos': 'r_cough', 'bostezo': 'r_yawn', 'risa': 'r_laugh1', 'grito': 'r_scream', 'jadeo': 'r_scared_breathing', 'suspiro': 'r_breath_male', 'trago': 'r_drink_sip_and_swallow',
    'chasquido': 'r_click_finger_snap', 'silbido': 'r_attention_whistle', 'piropo': 'r_wolf_whistle', 'chist': 'r_shh1', 'aplauso_solo': 'r_solo_clap', 'bofetada': 'r_slap2',
    'movil_vibra': 'r_phone_vibrate', 'llamada': 'r_phonering_otherend', 'teclado': 'r_typing', 'raton': 'r_mouse_clicks_scrolls', 'foto': 'r_shutter',
    'papel_arruga': 'r_crumples', 'pagina': 'r_pageturn', 'lapiz': 'r_pencil_scratch', 'libro': 'r_k_bookclose', 'cuchillo': 'r_k_drawknife', 'cortar': 'r_k_knifeslice',
    'grifo': 'r_tap_water', 'tetera': 'r_kettle_boil', 'spray': 'r_spray_bottle', 'platos': 'r_dishes', 'olla': 'r_k_metalpot', 'cadena': 'r_rpg_chain',
    'barro': 'r_mud', 'pisada_barro': 'r_mud', 'baba': 'r_mud', 'fuegos_artificiales': 'r_fw', 'cañon': 'r_cannon', 'boom_grave': 'r_boom_dsgnboom_lowboom',
    'buho': 'r_owl_hoot', 'rugido': 'r_lion_growl', 'monstruo': 'r_rpg_creature_monster', 'fantasma': 'r_ghostmoan', 'susto': 'r_horrorsting4',
    'campana_barco': 'r_barco_tangtang', 'campana': 'r_bell', 'gong': 'r_gong', 'terremoto': 'r_earthquake', 'obra': 'r_loop_construction_site', 'autopista': 'r_loop_highway',
    'pantano': 'r_pantano_swamp', 'moscas': 'r_pantano_fly', 'tocadiscos': 'r_record_player', 'gema': 'r_rpg_item_gem', 'piedras': 'r_stones', 'muelle': 'r_spring',
}
# nivel base por categoría (como el 2.º valor de LIB)
NIVEL = {'ambiente': .32, 'foley': .4, 'pasos': .42, 'humano': .45, 'terror': .4, 'fuegos': .45, 'golpes': .5, 'roturas': .5}

def registrar(LIB, SR):
    idx = indice()
    if not idx: return LIB
    grupos = {}
    for n, rel in idx.items():
        cat = rel.split('/')[0]; lvl = NIVEL.get(cat, .45)
        LIB['r_' + n] = (lambda s, c, rel=rel: cargar(rel, SR), lvl)
        base = re.sub(r'(_?\d+[a-z]?|b+)$', '', n)
        grupos.setdefault(base, []).append((rel, lvl))
    for base, vs in grupos.items():
        k = 'r_' + base
        if k not in LIB or len(vs) > 1:
            LIB[k] = (lambda s, c, vs=vs: cargar(vs[random.Random(s).randrange(len(vs))][0], SR), vs[0][1])
    # pasos: secuencias de 4 pisadas distintas (como los sintetizados, que duran ~1,7 s)
    for b, paso in [('r_k_footstep', .42), ('r_grassy_footstep', .4), ('r_hard_footstep', .5), ('r_step', .55),
                    ('r_heel_reverb', .45), ('r_footstep_wood', .45), ('r_footstep_wet', .42), ('r_womens_shoes', .38), ('r_mud', .45)]:
        if b in LIB:
            g, lvl = LIB[b]
            LIB[b + '_x4'] = (lambda s, c, g=g, paso=paso: _secuencia([g(s * 7 + i, c) for i in range(4)], paso, SR), lvl)
    sinte = os.environ.get('SFX_SINTE') == '1'
    for a, b in MEJORAS.items():
        if b + '_x4' in LIB and re.search(r'step|run|footstep|heel|mud', a): b = b + '_x4'
        if b in LIB and (a not in LIB or not sinte):
            if a in LIB:   # mantiene el nivel y la duración del sintetizado al que sustituye (no cambia el equilibrio de la mezcla)
                g0, l0 = LIB[a]; g1 = LIB[b][0]
                try: n0 = len(g0(1, {}))
                except Exception: n0 = 0
                LIB[a] = (lambda s, c, g1=g1, n0=n0: _cabe(g1(s, c), n0, SR), l0)
            else:
                LIB[a] = LIB[b]
    for a, b in ALIAS.items():
        if b + '_x4' in LIB and a in ('pasos', 'pasos_hierba', 'pasos_madera', 'pasos_tacon', 'correr', 'pisada_barro'): b = b + '_x4'
        if b in LIB and a not in LIB:
            LIB[a] = LIB[b]
    faltan = [b for b in list(MEJORAS.values()) + list(ALIAS.values()) if b not in LIB]
    if faltan: print('sfxlib: sin archivo para', sorted(set(faltan)))
    return LIB
