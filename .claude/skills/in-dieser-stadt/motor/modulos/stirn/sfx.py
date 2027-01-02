# ---------- STIRN: marca del Rey de la Noche, dragón, puerta, coronas, esponja ----------
def _k(n, s=1): return norm(LIB[n][0](s, {}))
def _lg(x, k): return shift(x, 1 / k)   # más grave y más largo
def _drache(s, k=2.1): return _tel(_rev(_mixs(2.3, [(_lg(_k('r_rpg_creature_roar_03', s), k), 0, 1), (_lg(_k('r_lion_growl', s), 1.5), .06, .7), (bp(noise(1.8, s), 140, 900) * adsr(1.8, .15, .9), .05, .35)]), 1.6, .32, s, 80, 2600), .3)
def _st_hatschi(s): return _rev(_mixs(1.7, [(_k('sneeze', s), 0, .8), (_k('fogo_hit', s), .30, .8), (impact(.9, 90, 30, .5, s), .32, .9), (_k('vento_sw', s), .3, .7)]), 1.1, .25, s)
def _st_dunkel(s): return _rev(_mixs(1.5, [(_k('voz_grave', s), 0, .8), (_k('whoosh_magic', s), .05, .5), (_k('ressoa', s), .1, .35), (impact(.8, 70, 30, .2, s), 0, .6)]), 1.2, .3, s)
def _st_chor(s): d = 1.9; t = T(d); return _rev(norm(lp(sum(saw(f * (1 + .004 * np.sin(2 * np.pi * (4.6 + i * .3) * t)), d) for i, f in enumerate((196, 293.7, 392, 493.9))), 1500) * adsr(d, .25, .8)), 1.6, .4, s)
def _st_schrubb(s): return norm(seq([(bp(noise(.13, s + i), 900 + 500 * (i % 2), 5200) * np.sin(np.pi * T(.13) / .13), i * .15) for i in range(3)], .5) + .25 * pad(_k('squeak', s)[:int(.4 * SR)], .5)[:int(.5 * SR)])
def _st_ente(s): return norm(seq([(lp(saw(glide(620, 420, .14), .14), 2600) * env(.14, .01, .06) + hp(noise(.14, s), 3000) * env(.14, .01, .05) * .2, 0), (lp(saw(glide(560, 380, .18), .18), 2400) * env(.18, .01, .08), .17)], .42))
def _st_psst(s): d = .8; return norm(hp(noise(d, s), 3800) * adsr(d, .03, .3) + click(.02, 2200, s)[:int(.02 * SR)].sum() * 0)
def _st_kreide(s): return norm(_k('chalk', s)) if 'chalk' in LIB else _k('r_pencil_scratch', s)
def _st_tor(s, zu): return _rev(_mixs(2.0, [(_lg(_k('door_slam' if zu else 'door_creak', s), 1.5), 0, 1), (impact(1.2, 62, 24, .5, s), .02 if zu else .5, 1 if zu else .3), (_k('chain_rattle', s), .1, .35), (_k('r_rock_falling_03', s), .12, .3 if zu else .1)]), 1.6, .35, s, 90, 3600)
def _st_riss(s): return _rev(_mixs(2.2, [(_k('racha', s), 0, 1), (_k('r_rock_breaking_02', s), .1, .8), (_k('r_rock_falling_05', s), .35, .7), (impact(1.3, 58, 24, .4, s), 0, .9)]), 1.5, .3, s)
def _st_donner(s): return _mixs(2.0, [(_k('trovao_p', s), 0, 1), (_k('r_thunder', s)[:int(2 * SR)], .02, .6), (impact(.9, 60, 25, .5, s), 0, .6)])
_ST = dict(
  auge_auf=(lambda s: _rev(_mixs(1.0, [(_k('ressoa', s), 0, .5), (impact(.7, 90, 40, .3, s), 0, .9), (_k('whoosh_magic', s), 0, .4)]), .9, .3, s), .8),
  baby=(lambda s: _k('baby_coo', s), .6), brot=(lambda s: _mixs(.6, [(_k('rip', s), 0, .5), (_k('cloth', s), .05, .6)]), .55), kau=(lambda s: _k('chew', s), .5),
  chor_gott=(_st_chor, .55), cloth_many=(lambda s: _mixs(1.1, [(_k('cloth_big', s), 0, 1), (_k('cloth', s + 1), .12, .7), (_k('cloth_rustle', s), .25, .6), (_k('r_metal_05', s), .3, .2)]), .6),
  donner_nah=(_st_donner, 1.0), drache_bruell=(lambda s: _drache(s), .95), drache_knurr=(lambda s: _lg(_k('r_lion_growl', s), 1.7), .8), drache_luft=(lambda s: _mixs(1.6, [(_k('suga', s), 0, .8), (_lg(_k('r_lion_growl', s), 1.6), .1, .6), (_k('fogo_in', s), .5, .6)]), .8),
  drache_wimmer=(lambda s: _rev(norm(_lg(_k('r_rpg_creature_monster_02', s), .75) [:int(1.1 * SR)]), .8, .3, s), .6), knurr=(lambda s: _lg(_k('r_lion_growl', s), 1.5), .7), ente=(_st_ente, .5),
  feuer_knister=(lambda s: _k('fire_crackle', s), .45), feuer_laut=(lambda s: _k('fogo_loop', s), .6), funken=(lambda s: _mixs(.9, [(_k('zap', s), 0, .6), (_k('sparks', s), .05, .8)]), .55), glocke_dumpf=(lambda s: _rev(_lg(_k('church_bell', s), 1.25)[:int(2.4 * SR)], 1.0, .2, s), .7),
  hatschi=(_st_hatschi, 1.0), heu=(lambda s: _mixs(1.0, [(_k('straw_rustle', s), 0, 1), (impact(.5, 90, 40, .2, s), 0, .8)]), .7), hmm_f=(lambda s: shift(_k('hmm', s), 1.35), .5), hmm_m=(lambda s: _k('hmm', s), .5),
  holz_rutsch=(lambda s: _mixs(.8, [(_k('pedra_range', s), 0, .5), (_k('wood_creak', s), .05, .7)]), .5), klebeband=(lambda s: _mixs(1.1, [(_k('tape_rip', s), 0, 1), (_k('paper_flutter', s), .4, .5)]), .9), kreide=(_st_kreide, .5), leder_zieh=(lambda s: _mixs(.7, [(_k('leather', s), 0, .9), (_k('cloth', s), .05, .5)]), .6),
  magie_dunkel=(_st_dunkel, .75), magie_hell=(lambda s: _k('magic_rise', s), .55), metal_klein=(lambda s: _k('r_metal_0%d' % (1 + s % 6), s), .45), metal_schwer=(lambda s: _mixs(1.0, [(_lg(_k('r_metal_hit_03', s), 1.3), 0, .7), (impact(.7, 80, 34, .4, s), 0, .9), (_k('r_metal_05', s), .05, .5)]), .7),
  papier=(lambda s: _k('paper', s), .5), peitsche=(lambda s: _mixs(1.0, [(_lg(_k('whip', s), 1.5), 0, 1), (whoosh(.4, False, 120, 1600, s), 0, .8), (impact(.9, 80, 28, .8, s), .14, 1)]), .95), pfeif=(lambda s: _k('whistle_tune', s), .4), plitsch=(lambda s: shift(_k('r_splash_05', s), 1.3), .5), pssst=(_st_psst, .55),
  puff_klein=(lambda s: norm(bp(noise(.35, s), 300, 2600) * env(.35, .01, .25)), .5), quietsch=(lambda s: _k('squeak', s), .45), riese_atem=(lambda s: _k('respira', s), .6), schild=(lambda s: _mixs(.8, [(_lg(_k('r_metal_hit_03', s), 1.1), 0, .8), (_k('r_metal_04', s), .03, .5)]), .7),
  schluessel=(lambda s: _k('keys', s), .4), schnarch=(lambda s: shift(_k('snore_soft', s), 1.25), .5), schnueff=(lambda s: norm(seq([(bp(noise(.16, s + i), 1200, 5200) * env(.16, .03, .06), i * .22) for i in range(2)], .5)), .5), schrei_f=(lambda s: _k('shout_f', s), .5), schritt_schwer=(lambda s: _k('giant_step', s), .8),
  schrubb=(_st_schrubb, .6), schwert_clang=(lambda s: _mixs(1.0, [(_k('r_metal_hit_03', s), 0, .9), (_k('clink', s) if 'clink' in LIB else _k('ding', s), .01, .3)]), .65), stein_klein=(lambda s: _k('r_rock_falling_01', s), .5), stein_knirsch=(lambda s: _mixs(1.2, [(_k('pedra_range', s), 0, .8), (_k('r_rock_falling_04', s), .1, .8)]), .7), stein_riss=(_st_riss, 1.0),
  stempel=(lambda s: _mixs(.5, [(_k('stamp', s), 0, 1), (impact(.35, 120, 60, .5, s), 0, .6)]), .8), ting=(lambda s: norm(bell(1760 * (1 + .12 * (s % 3)), .8, (1, 2.0, 3.01), 4.5)), .35), tor=(lambda s: _st_tor(s, 0), .8), tor_zu=(lambda s: _st_tor(s, 1), 1.0))
LIB.update({n: ((lambda f: lambda s, c: norm(f(s)))(f), g) for n, (f, g) in _ST.items()})

