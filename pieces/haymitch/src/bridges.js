// =====================================================================
//  CAMERAS AND (NO) BRIDGES — every boundary is a hard cut 2 frames before its word.
//  Each scene moves its own camera (cam() / shake() in scenes.js), so pieceCam stays neutral.
// =====================================================================
const ERA_BG = SHOT_LIST.map(() => '#04060b');
const BRIDGES = [];
function pieceCam(era, t) { return null; }
