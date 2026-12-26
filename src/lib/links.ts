import { blogUrl } from "@/data/profile";
import type { Project } from "@/data/projects";

export const blogProject = (path: string) => `${blogUrl}/projects/${path}`;

export const casePath = (slug: string, number: number) =>
  `/projects/${slug}/#case-${number}`;

export function projectLinks(project: Project) {
  const links = [];
  if (project.demo) links.push({ text: "서비스 열기", href: project.demo });
  links.push({ text: "블로그 기록", href: blogProject(`${project.slug}/`) });
  links.push({ text: "GitHub", href: project.repo });
  return links;
}
