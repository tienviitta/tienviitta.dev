import { describe, expect, it } from "vitest";
import {
  parseStoredTheme,
  resolveTheme,
  systemTheme,
  toggleTheme,
} from "../src/scripts/themePreference";

describe("parseStoredTheme", () => {
  it("accepts the two known themes", () => {
    expect(parseStoredTheme("light")).toBe("light");
    expect(parseStoredTheme("dark")).toBe("dark");
  });

  it("treats a missing or unknown stored value as no choice", () => {
    expect(parseStoredTheme(null)).toBeNull();
    expect(parseStoredTheme("")).toBeNull();
    expect(parseStoredTheme("blue")).toBeNull();
  });
});

describe("systemTheme", () => {
  it("maps the OS dark preference to a theme", () => {
    expect(systemTheme(true)).toBe("dark");
    expect(systemTheme(false)).toBe("light");
  });
});

describe("resolveTheme", () => {
  it("follows the system when the user has not chosen a theme", () => {
    expect(resolveTheme(null, "dark")).toBe("dark");
    expect(resolveTheme(null, "light")).toBe("light");
  });

  it("keeps the user's stored choice when the system theme changes", () => {
    // Regression: an OS change used to overwrite a theme picked by hand.
    expect(resolveTheme("light", "dark")).toBe("light");
    expect(resolveTheme("dark", "light")).toBe("dark");
  });
});

describe("toggleTheme", () => {
  it("switches between light and dark", () => {
    expect(toggleTheme("light")).toBe("dark");
    expect(toggleTheme("dark")).toBe("light");
  });
});
