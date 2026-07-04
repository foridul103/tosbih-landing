import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tasbihapp.com";
  
  const routes = [
    "",
    "/privacy",
    "/terms",
    "/contact",
    "/support",
    "/delete-account"
  ];
  
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "monthly",
    priority: route === "" ? 1.0 : 0.6,
  }));
}
