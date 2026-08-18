// Per-photo position corrections for the Hero cast row.
//
// The row is treated as 15 equal-width areas (strip width / 15).
//
// shiftX — expressed in *area widths*, not pixels, so it stays correct at
// any screen size: 1 = shift right by one full area, -0.5 = shift left by
// half an area, 0 = no change. Only the <img> is nudged — the underlying
// 15-slot grid used for layout and the hover fan-out is never touched.
//
// frontOf — 'left' | 'right' | 'both'. Only photos you explicitly mark here
// get bumped in front of that specific neighbour, on top of the automatic
// "center front, edges back" stacking (--depth); every unmarked photo keeps
// the plain center-based order untouched. Only affects the resting look —
// on hover, the hovered photo is always brought fully to the front anyway.
//
// scale — a multiplier on top of the automatic center-distance size
// (1 = unchanged, 1.15 = 15% bigger, 0.85 = 15% smaller). Also resting-look
// only; hover sizing is unaffected.
//
// Index 1 = leftmost cast photo (cast-01.webp), 15 = rightmost. Add/edit
// entries here to adjust any photo; omitted fields mean "leave as is".
export const castLayout = {
  3: { shiftX: 0.6 },
  9: { shiftX: 0.5 },
  10: { shiftX: 0.5 },
  11: { shiftX: 0.4, frontOf: 'left' },
  12: { shiftX: 0.2 },
  13: {
    3: { shiftX: 0.6 },
  },
  15: { shiftX: 0.25 },
};
