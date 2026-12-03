import type { MetadataRoute } from "next";
import { supportedConversions } from "@/lib/conversions";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...supportedConversions.map(({ from, to }) => ({ url: `${siteUrl}/${from}-to-${to}` })),
    { url: `${siteUrl}/privacy` },
    { url: `${siteUrl}/terms` },
  ];
}
