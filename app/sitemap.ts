import type { MetadataRoute } from "next";

const baseUrl = "https://the-african-24.graphyxcity.chatgpt.site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/challenge", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/get-involved", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/stories", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/kilometre-wall", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/shop", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms-and-conditions", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date("2026-08-02"),
    changeFrequency,
    priority,
  }));
}
