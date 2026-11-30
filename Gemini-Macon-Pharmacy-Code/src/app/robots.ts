import type { MetadataRoute } from "next";
import { PHARMACY } from "@/lib/pharmacy";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${PHARMACY.domain}/sitemap.xml`,
  };
}
