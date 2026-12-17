// Sitemap for Google: https://khamiso.dev/sitemap.xml
export default function sitemap() {
  return [
    {
      url: "https://khamiso.dev/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://khamiso.dev/Hussein_Khamis_CV.pdf",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
