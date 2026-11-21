import { describe, expect, it } from "vitest";
import { getFoldLayout, isRegularMobileWidth } from "./mobile-layout";

describe("isRegularMobileWidth", () => {
  it("keeps windows below 700 points compact", () => {
    expect(isRegularMobileWidth(393)).toBe(false);
    expect(isRegularMobileWidth(699.9)).toBe(false);
  });

  it("uses the split layout from 700 points onward", () => {
    expect(isRegularMobileWidth(700)).toBe(true);
    expect(isRegularMobileWidth(951)).toBe(true);
  });
});

describe("getFoldLayout", () => {
  it("sizes both panes around a vertical fold", () => {
    expect(getFoldLayout({ x: 457, y: 0, width: 37, height: 669 }, 951, 669)).toEqual({
      vertical: true,
      leadingSize: 457,
      foldSize: 37,
      trailingSize: 457,
    });
  });

  it("stacks panes around a horizontal fold", () => {
    expect(getFoldLayout({ x: 0, y: 445, width: 669, height: 40 }, 669, 951)).toEqual({
      vertical: false,
      leadingSize: 445,
      foldSize: 40,
      trailingSize: 466,
    });
  });

  it("keeps the normal layout when the fold is inactive or at the window edge", () => {
    expect(getFoldLayout(null, 951, 669)).toBeNull();
    expect(getFoldLayout({ x: 0, y: 0, width: 37, height: 669 }, 410, 669)).toBeNull();
  });
});
