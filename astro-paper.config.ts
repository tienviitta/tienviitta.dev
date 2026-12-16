import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://tienviitta.dev",
    title: "Tienviitta Dev",
    description:
      "Wireless radio and baseband architect. 30+ years of L1 algorithms, SoCs and radio systems. Now learning agentic engineering.",
    author: "Tienviitta Dev",
    profile: "https://github.com/tienviitta",
    ogImage: "banner.png",
    lang: "en",
    timezone: "Europe/Helsinki",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/tienviitta" },
    { name: "x", url: "https://x.com/TienviittaDevX" },
    { name: "mail", url: "mailto:contact@tienviitta.dev" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
