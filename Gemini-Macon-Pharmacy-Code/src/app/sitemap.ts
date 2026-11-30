import type { MetadataRoute } from "next";
import { PHARMACY } from "@/lib/pharmacy";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/services/delivery",
    "/insurance-medicare",
    "/about-us",
    "/refill",
    "/transfer",
    "/frequently-asked-questions",
    "/medicine-lookup",
    "/news-updates",
    "/special-offers",
    "/contact-us",
    "/privacy",
    "/notice-of-privacy-practices",
    "/accessibility",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${PHARMACY.domain}${route}`,
    lastModified: new Date(),
    changeFrequency:
      route === "" || route === "/news-updates" || route === "/special-offers"
        ? "weekly"
        : "monthly",
    priority: route === "" ? 1 : route === "/refill" || route === "/transfer" ? 0.9 : 0.7,
  }));
}
