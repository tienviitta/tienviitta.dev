import dayjs, { type Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import config from "@/config";
import { resolveTimezone } from "./resolveTimezone";

dayjs.extend(utc);
dayjs.extend(timezone);

/**
 * The date fields that decide when a post goes live and how its date is shown.
 * Publishing is day-granular: a post goes live on its publish day, not at a time of day.
 */
export type PostDates = {
  pubDatetime: string | Date;
  modDatetime?: string | Date | null;
  timezone?: string;
};

/** The post's own IANA timezone, or the site's when the post sets none. */
export function postTimezone(post: { timezone?: string }): string {
  return resolveTimezone(post.timezone ?? config.site.timezone);
}

/** Whether the post was updated after it was published. */
export function isUpdated(post: PostDates): boolean {
  return Boolean(post.modDatetime && post.modDatetime > post.pubDatetime);
}

/** Start of the post's publish day, in the post's timezone. */
export function publishDay(post: PostDates): Dayjs {
  return dayjs(post.pubDatetime).tz(postTimezone(post)).startOf("day");
}

/** The date the byline shows: the update if the post was updated, else publication. */
export function displayDate(post: PostDates): Dayjs {
  const date = isUpdated(post) ? post.modDatetime : post.pubDatetime;
  return dayjs(date).tz(postTimezone(post));
}

/** Whether the post's publish day has arrived at `now`, in the post's timezone. */
export function isPublished(post: PostDates, now: Date = new Date()): boolean {
  const today = dayjs(now).tz(postTimezone(post)).startOf("day");
  return !publishDay(post).isAfter(today);
}
