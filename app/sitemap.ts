import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: "https://daksana.online",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://daksana.online/CV-Muhamad-Fadhil-Daksana.pdf",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
