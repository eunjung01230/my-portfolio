import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/metadata";

// 정적 내보내기에서는 빌드할 때 파일로 만들도록 밝혀야 한다.
export const dynamic = "force-static";

/** 검색 엔진에 알릴 주소. 상세 페이지가 있는 프로젝트는 저절로 들어간다. */
export default function sitemap(): MetadataRoute.Sitemap {
  const details = projects
    .filter((project) => project.detail)
    .map((project) => `projects/${project.slug}/`);
  return ["", "note/", "flight/", ...details].map((path) => ({ url: siteUrl + path }));
}
