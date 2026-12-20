// ===== ayudas de KLINGE =====
function stSet(o = {}) { use('ST'); if (o.night) night(o.fill ?? 30); else if (o.gold) golden(); else day(); sh(o.c ?? V(0, 0, 0), o.sh ?? 50); }
function waSet(o = {}) { use('WA'); if (o.night) night(o.fill ?? 26, { fog: .004 }); else forest(); sh(o.c ?? V(WAX, 0, 0), o.sh ?? 40); }
function keSet(o = {}) { use('KE'); dungeon(o.fill ?? 18); sh(o.c ?? V(KEX, 0, 0), o.sh ?? 40); }
