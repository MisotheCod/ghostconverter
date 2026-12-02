import type { MetadataRoute } from "next";
import { supportedConversions } from "@/lib/conversions";

const BASE = "https://www.ghostconverter.app";
const NOW = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = supportedConversions.map((c) => ({
    url: `${BASE}/${c.from}-to-${c.to}`,
    lastModified: NOW,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  return [
    { url: BASE, lastModified: NOW, changeFrequency: "weekly" as const, priority: 1.0 },
    { url: `${BASE}/privacy`, lastModified: NOW, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: NOW, changeFrequency: "monthly" as const, priority: 0.3 },
    ...tools,
  ];
}
