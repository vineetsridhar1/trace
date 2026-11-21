/**
 * Widest a reading column grows before extra width becomes side margin.
 * Wide windows (iPhone Duo inner display, landscape) otherwise stretch
 * transcript lines and list rows past a comfortable reading length.
 */
export const READABLE_CONTENT_MAX_WIDTH = 720;

/** Horizontal inset that centers a readable column inside `width`. */
export function readableContentInset(width: number): number {
  return Math.max(0, Math.floor((width - READABLE_CONTENT_MAX_WIDTH) / 2));
}
