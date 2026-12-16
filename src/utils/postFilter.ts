import type { CollectionEntry } from "astro:content";
import { isPublished } from "./postDate";

/**
 * Determines whether a post is eligible to be listed/rendered.
 *
 * - Excludes drafts always
 * - In production, excludes posts whose publish day has not arrived yet (see `isPublished`)
 * - In dev, always shows non-draft posts to make authoring easier
 */
export function postFilter({ data }: CollectionEntry<"posts">) {
  if (data.draft) return false;
  if (import.meta.env.DEV) return true;
  return isPublished(data);
}
