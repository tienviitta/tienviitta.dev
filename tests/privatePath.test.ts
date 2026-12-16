import { describe, expect, it } from "vitest";
import { isPrivateSegment } from "../src/utils/privatePath";

describe("isPrivateSegment", () => {
  it("treats a leading underscore as private", () => {
    expect(isPrivateSegment("_drafts")).toBe(true);
    expect(isPrivateSegment("_notes.md")).toBe(true);
  });

  it("treats other names as public", () => {
    expect(isPrivateSegment("posts")).toBe(false);
    expect(isPrivateSegment("my_post")).toBe(false);
  });
});
