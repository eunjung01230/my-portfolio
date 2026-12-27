import { featuredCount, folders } from "@/data/brief";
import { projects } from "@/data/projects";
import { blogProject } from "@/lib/links";
import FolderGrid from "./FolderGrid";
import ProjectFolder from "./ProjectFolder";

export default function BriefProjects() {
  const items = projects.map((project) => {
    const folder = folders[project.slug];
    if (!folder) throw new Error(`brief.ts 에 폴더가 없음: ${project.slug}`);
    return {
      slug: project.slug,
      // 상세 페이지가 없는 프로젝트는 블로그 기록으로 간다.
      href: project.detail
        ? `/projects/${project.slug}/`
        : blogProject(`${project.slug}/`),
      cover: folder.cover,
      back: folder.back,
      content: <ProjectFolder project={project} folder={folder} />,
    };
  });
  return <FolderGrid items={items} featured={featuredCount} />;
}
