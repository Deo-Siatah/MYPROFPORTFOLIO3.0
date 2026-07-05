import { queryOptions } from "@tanstack/react-query";
import { getProjects, getProjectBySlug, getSkills, getSiteSettings } from "./portfolio.functions";

export const projectsQuery = queryOptions({
  queryKey: ["projects"],
  queryFn: () => getProjects(),
});

export const skillsQuery = queryOptions({
  queryKey: ["skills"],
  queryFn: () => getSkills(),
});

export const projectBySlugQuery = (slug: string) =>
  queryOptions({
    queryKey: ["projects", "slug", slug],
    queryFn: () => getProjectBySlug({ data: { slug } }),
  });

export const siteSettingsQuery = queryOptions({
  queryKey: ["site-settings"],
  queryFn: () => getSiteSettings(),
});