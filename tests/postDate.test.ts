import { describe, expect, it } from "vitest";
import config from "@/config";
import {
  displayDate,
  isPublished,
  isUpdated,
  postTimezone,
  publishDay,
} from "../src/utils/postDate";

const day = (d: { format: (f: string) => string }) => d.format("YYYY-MM-DD");

describe("publishDay", () => {
  it("uses the post's timezone, so a late-UTC publish lands on the next local day", () => {
    // 23:30 UTC on 16 Dec is 06:30 on 17 Dec in Bangkok (UTC+7).
    const post = { pubDatetime: "2026-12-16T23:30:00Z", timezone: "Asia/Bangkok" };
    expect(day(publishDay(post))).toBe("2026-12-17");
  });

  it("falls back to the site timezone when the post sets none", () => {
    expect(postTimezone({})).toBe(config.site.timezone);
  });
});

describe("isPublished", () => {
  const post = { pubDatetime: "2026-12-17T00:30:00+02:00", timezone: "Europe/Helsinki" };

  it("is false before the publish day", () => {
    expect(isPublished(post, new Date("2026-12-16T23:50:00+02:00"))).toBe(false);
  });

  it("is true from the first moment of the publish day", () => {
    expect(isPublished(post, new Date("2026-12-17T00:10:00+02:00"))).toBe(true);
  });

  it("is true for any time later on the publish day", () => {
    expect(isPublished(post, new Date("2026-12-17T23:59:00+02:00"))).toBe(true);
  });

  it("judges the day in the post's timezone, not the build machine's", () => {
    // Still 16 Dec in New York at this instant, so a New York post dated 17 Dec is not yet live.
    const newYorkPost = { pubDatetime: "2026-12-17T00:30:00-05:00", timezone: "America/New_York" };
    expect(isPublished(newYorkPost, new Date("2026-12-17T03:00:00Z"))).toBe(false);
  });
});

describe("displayDate", () => {
  it("shows the publish date when the post was never updated", () => {
    const post = { pubDatetime: "2026-12-10T12:00:00Z", modDatetime: null, timezone: "UTC" };
    expect(day(displayDate(post))).toBe("2026-12-10");
    expect(isUpdated(post)).toBe(false);
  });

  it("shows the update date when it is later than publication", () => {
    const post = {
      pubDatetime: "2026-12-10T12:00:00Z",
      modDatetime: "2026-12-14T09:00:00Z",
      timezone: "UTC",
    };
    expect(day(displayDate(post))).toBe("2026-12-14");
    expect(isUpdated(post)).toBe(true);
  });

  it("ignores an update date that is earlier than publication", () => {
    const post = {
      pubDatetime: "2026-12-10T12:00:00Z",
      modDatetime: "2026-12-01T09:00:00Z",
      timezone: "UTC",
    };
    expect(day(displayDate(post))).toBe("2026-12-10");
    expect(isUpdated(post)).toBe(false);
  });
});
