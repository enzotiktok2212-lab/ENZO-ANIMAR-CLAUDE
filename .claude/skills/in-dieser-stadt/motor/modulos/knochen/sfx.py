# Efectos de «Knochen» para pegar en el sfx.py de la pieza, justo antes de «if __name__ == '__main__'» (usa _mixs, _rev, _tel, impact…)
# ---------- KNOCHEN: bestias por capas, campanas de cada material, huesos, cascabel de Krümel ----------
def _kn(n, s=1): return norm(LIB[n][0](s, {}))
def _lang(x, k): return shift(x, 1 / k)   # más grave y más largo
def tiger_f(s): return _rev(_mixs(1.7, [(_kn('r_lion_growl', s), 0, 1), (_lang(_kn('r_rpg_creature_roar_02', s), 1.35), .05, .7), (bp(noise(1.2, s), 200, 1400) * adsr(1.2, .08, .7), .05, .22)]), .9, .22, s, 120, 3200)
def elefant_f(s):   # trompeteo: dos dientes de sierra con vibrato y aire
    d = 1.3; t = T(d); f = 330 + 260 * np.sin(np.pi * np.clip(t / 1.0, 0, 1)) + 26 * np.sin(2 * np.pi * 27 * t); x = saw(f, d) * .6 + saw(f * 1.503, d) * .3; return _rev(norm(bp(x, 280, 3400) * adsr(d, .06, .45) + bp(noise(d, s), 900, 4200) * adsr(d, .05, .5) * .2 + _mixs(d, [(_lang(_kn('r_rpg_creature_roar_01', s), 1.7), .0, .5)])), 1.2, .3, s)
def drache_f(s): return _tel(_rev(_mixs(2.3, [(_lang(_kn('r_rpg_creature_roar_03', s), 2.1), 0, 1), (_lang(_kn('r_lion_growl', s), 1.5), .06, .7), (bp(noise(1.8, s), 140, 900) * adsr(1.8, .15, .9), .05, .35)]), 1.6, .32, s, 80, 2600), .3)
def alle_f(s): return _tel(_rev(_mixs(2.6, [(tiger_f(s), 0, .8), (drache_f(s + 1), .06, 1), (elefant_f(s + 2), .16, .45), (_lang(_kn('r_rpg_creature_roar_01', s), 1.3), .22, .6), (_lang(_kn('r_rpg_creature_roar_02', s), 1.8), .3, .6)]), 1.8, .35, s, 80, 3000), .3)
def glo_f(f, d=2.6, k=1.0, rauh=0.0, s=1):   # campana grande: parciales de bronce + golpe de badajo
    t = T(d); P = [(.5, .55, 1.0), (1, 1, 1.5), (1.19, .7, 1.9), (1.5, .45, 2.2), (2, .8, 2.6), (2.51, .32, 3.6), (3.01, .24, 4.6), (4.1, .16, 6.5)]; x = sum(a * np.sin(2 * np.pi * f * m * t + i) * np.exp(-t * q * k) for i, (m, a, q) in enumerate(P)); c = bp(noise(d, s), 1200, 5200) * np.exp(-t * 60) * .5; return _rev(norm(x + c + rauh * bp(noise(d, s + 2), 200, 1200) * np.exp(-t * 9)), 1.8, .25, s, 150, 4200)
def gloeckchen_f(s, f=2350):   # cascabel pequeño: tres golpecitos finos, el mismo tono siempre
    d = .9; o = np.zeros(int(d * SR))
    for t0, g, m in [(0, 1, 1), (.085, .7, 1.03), (.19, .85, .985), (.31, .35, 1.02)]:
        t = T(.55); at(o, sum(a * np.sin(2 * np.pi * f * m * q * t) * np.exp(-t * k) for q, a, k in [(1, 1, 9), (2.42, .5, 14), (3.9, .28, 20), (5.6, .12, 30)]) * g + hp(noise(.55, s + int(t0 * 100)), 6000) * np.exp(-t * 90) * .22 * g, t0)
    return _rev(norm(o), 1.1, .28, 3, 700, 9000)
def strom_f(s): r = np.random.default_rng(s); d = .9; g = np.repeat(r.random(int(d * 46) + 1) > .42, int(SR / 46) + 1)[:int(d * SR)]; return norm((saw(glide(150, 95, d), d) * .5 + hp(noise(d, s), 2200) * .9) * g * adsr(d, .01, .3) + zap_(s, d))
def zap_(s, d): x = np.zeros(int(d * SR)); z = LIB['zap'][0](s, {}); x[:len(z)] += z[:len(x)]; return x
def lach_f(s): return _rev(_mixs(1.5, [(_lang(_kn('laugh_deep', s), 1.12), 0, 1)]), .9, .2, s, 100, 3000)
LIB.update({
 'tiger': (lambda s, c: tiger_f(s), .85), 'elephant': (lambda s, c: elefant_f(s), .6), 'dragon': (lambda s, c: drache_f(s), .9), 'roar_all': (lambda s, c: alle_f(s), .95),
 'glocke_gross': (lambda s, c: glo_f(196, 3.0), .75), 'glocke_gold': (lambda s, c: glo_f(294, 2.4), .7), 'glocke_eis': (lambda s, c: glo_f(440, 2.6, .8), .6), 'glocke_stein': (lambda s, c: glo_f(147, 1.8, 2.0, .5), .75),
 'gloeckchen': (lambda s, c: gloeckchen_f(s), .8), 'electric': (lambda s, c: strom_f(s), .5), 'laugh_big': (lambda s, c: lach_f(s), .75),
 'bones': (lambda s, c: _mixs(1.1, [(_kn('bones_rattle', s), 0, 1), (_kn('bones_rattle', s + 4), .28, .8), (_kn('r_stones_02', s), .1, .4)]), .8), 'bone_hit': (lambda s, c: _kn('klack', s), .8),
 'stone': (lambda s, c: _mixs(.9, [(impact(.7, 95, 40, .6, s), 0, 1), (_kn('r_rock_breaking_01', s), .02, .8), (_kn('r_stones_03', s), .2, .5)]), .8), 'stone_slide': (lambda s, c: _mixs(1.4, [(_lang(_kn('stone_grind', s), 1.3), 0, 1), (impact(.6, 70, 34, .3, s), .75, .7)]), .7),
 'glass_tink': (lambda s, c: _mixs(.8, [(bell(2900, .3, (1, 2.4), 14), 0, 1), (bell(3500, .3, (1, 2.3), 16), .13, .7), (bell(2600, .3, (1, 2.5), 16), .24, .5)]), .5), 'comb': (lambda s, c: seq([(click(.012, 2300 + 40 * k, s + k), k * .022) for k in range(16)], .5), .4),
 'squeak_soft': (lambda s, c: norm(sine(glide(900, 1500, .16), .16) * adsr(.16, .02, .08)), .3), 'whoosh_long': (lambda s, c: _lang(_kn('whoosh_big', s), 1.5), .6), 'cheer_one': (lambda s, c: _kn('cheer', s), .45), 'wing_flap': (lambda s, c: _kn('wings_flap', s), .5),
})

