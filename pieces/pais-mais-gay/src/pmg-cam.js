// =====================================================================
//  MORE MOVEMENT (the user: «falta movimento, zooms e dinamismo»): on top of every shot's camera (map shots included) —
//  a zoom PUNCH at every cut (1.16 → 1 in ~0.35 s), a steady push-in through the shot (+10 %), a slow roll drift,
//  and on the long shots a second little push half-way.
// =====================================================================
const _shotCamBase = shotCam;
shotCam = function (i, t) {
  const c = _shotCamBase(i, t), t0 = SHOT_LIST[i][0], t1 = ERA_LIST[i][1], d = Math.max(0, t - t0), u = clamp(d / Math.max(0.5, t1 - t0));
  const punch = 1 + 0.16 * Math.exp(-d * 9) * (i === 0 ? 0 : 1), push = 1 + 0.10 * EZ.io(u), mid = 1 + 0.05 * EZ.o3(clamp((d - 1.3) / 0.4));
  const rot = 0.018 * Math.sin(i * 2.1 + d * 0.9) * (i % 2 ? 1 : -1);
  return { ...c, z: c.z * punch * push * mid, rot: c.rot + rot };
};
