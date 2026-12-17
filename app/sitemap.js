import { work } from "@/lib/content";

// Sitemap for Google: https://khamiso.dev/sitemap.xml
export default function sitemap() {
  return [
    {
      url: "https://khamiso.dev/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...work.featured.map((p) => ({
      url: `https://khamiso.dev/work/${p.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    {
      url: "https://khamiso.dev/Hussein_Khamis_CV.pdf",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
