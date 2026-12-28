// ---------- mundo (prova) ----------
const { ladeBau, farbe, K, backen, topf } = await import('./strasse.js'); await ladeBau(); const ST_ = await import('./stadt.js'); const { WIND, LICHTER } = ST_; const { bild, flaeche, herzS, masse } = await import('./orte_h.js');
const HB_ = await import('./haarburg.js'), { tafel, lichter, BIRNE } = HB_; const LATM = HB_.LAT();
{ const g = G(scene); flaeche(g, 80, 60, lack(0xd8c8a8, .8), 0, 0, 0); SETS.T = g; }
