const REGULAR_MOBILE_WIDTH = 700;

export function isRegularMobileWidth(width: number): boolean {
  return width >= REGULAR_MOBILE_WIDTH;
}

export interface DisplayFold {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function getFoldLayout(fold: DisplayFold | null, width: number, height: number) {
  if (!fold) return null;
  const vertical = fold.height > fold.width;
  const leadingSize = vertical ? fold.x : fold.y;
  const foldSize = vertical ? fold.width : fold.height;
  const trailingSize = (vertical ? width : height) - leadingSize - foldSize;
  if (leadingSize <= 0 || trailingSize <= 0 || foldSize <= 0) return null;

  return { vertical, leadingSize, foldSize, trailingSize };
}
