import type { MetadataRoute } from "next";
import { PHARMACY } from "@/lib/pharmacy";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/special-offers",
    "/doctors",
    "/about",
    "/medicine-lookup",
    "/faqs",
    "/contact",
    "/anti-steering",
    "/privacy",
    "/ada",
  ];

  return routes.map((route) => ({
    url: `${PHARMACY.domain}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/special-offers" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
