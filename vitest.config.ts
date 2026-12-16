/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

// getViteConfig reuses Astro's aliases and virtual modules (such as astro:env),
// so unit tests can import code that reads the site config.
export default getViteConfig({
  test: {
    include: ["tests/**/*.test.ts"],
  },
});
