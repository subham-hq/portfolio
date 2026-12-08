import type { MetadataRoute } from "next";
import { systemProjects } from "@/content/projects";
import { SITE_URL } from "@/content/site";

/** Required by `output: "export"`: metadata routes must be generated at build
 *  time rather than served on demand. */
export const dynamic = "force-static";

type Frequency = MetadataRoute.Sitemap[number]["changeFrequency"];

/**
 * Every page, plus one entry per case study, generated from the content
 * modules so it cannot list a page that does not exist or omit one that does.
 */
const routes: { path: string; priority: number; frequency: Frequency }[] = [
  { path: "", priority: 1, frequency: "monthly" },
  { path: "/experience", priority: 0.9, frequency: "monthly" },
  { path: "/projects", priority: 0.9, frequency: "monthly" },
  { path: "/open-source", priority: 0.8, frequency: "weekly" },
  { path: "/about", priority: 0.8, frequency: "monthly" },
  { path: "/resume", priority: 0.8, frequency: "monthly" },
  { path: "/contact", priority: 0.6, frequency: "yearly" },
  { path: "/privacy", priority: 0.2, frequency: "yearly" },
  { path: "/terms", priority: 0.2, frequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...routes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified: now,
      changeFrequency: route.frequency,
      priority: route.priority,
    })),
    ...systemProjects.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
