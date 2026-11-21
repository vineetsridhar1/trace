import { describe, expect, it } from "vitest";
import { isRegularMobileWidth } from "./mobile-layout";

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
