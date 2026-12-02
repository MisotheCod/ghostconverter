import type { MetadataRoute } from "next";
import { supportedConversions } from "@/lib/conversions";

const BASE = "https://www.ghostconverter.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${BASE}/sitemap.xml`,
  };
}
