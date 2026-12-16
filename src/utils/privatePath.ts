/**
 * A file or folder whose name starts with `_` is private: it is not published
 * and adds no URL segment. Use this wherever code applies the rule to a path name.
 *
 * The posts loader glob in `content.config.ts` must stay a string, so it
 * repeats the same rule as `[^_]*`. Keep the two in step.
 */
export function isPrivateSegment(name: string): boolean {
  return name.startsWith("_");
}
