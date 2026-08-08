import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://the-african-24.graphyxcity.chatgpt.site/sitemap.xml",
    host: "https://the-african-24.graphyxcity.chatgpt.site",
  };
}
