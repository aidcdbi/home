import type { MetadataRoute } from "next";
import { news, projects } from "@/lib/content";
export default function sitemap():MetadataRoute.Sitemap{
  const base="https://dbi.edu.ng";
  const staticRoutes=["","/about","/research","/projects","/publications","/team","/news","/partnerships","/training","/contact","/privacy"];
  return [
    ...staticRoutes.map(path=>({url:`${base}${path}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:path?0.7:1})),
    ...projects.map(p=>({url:`${base}/projects/${p.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.6})),
    ...news.map(p=>({url:`${base}/news/${p.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.5}))
  ];
}
