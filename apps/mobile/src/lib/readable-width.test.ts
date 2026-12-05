import { describe, expect, it } from "vitest";
import { READABLE_CONTENT_MAX_WIDTH, readableContentInset } from "./readable-width";

describe("readableContentInset", () => {
  it("adds no inset at phone widths", () => {
    expect(readableContentInset(393)).toBe(0);
    expect(readableContentInset(READABLE_CONTENT_MAX_WIDTH)).toBe(0);
  });

  it("centers the readable column in wider windows", () => {
    const width = 1000;
    const inset = readableContentInset(width);
    expect(inset).toBe(140);
    expect(width - inset * 2).toBe(READABLE_CONTENT_MAX_WIDTH);
  });

  it("caps the column at 720 points even when the inset is fractional", () => {
    expect(readableContentInset(725)).toBe(2.5);
  });
});
