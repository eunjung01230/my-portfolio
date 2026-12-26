import { profile } from "@/data/profile";
import type { Project } from "@/data/projects";
import { siteUrl } from "@/lib/metadata";

/** PDF 는 scripts/make-pdf.mjs 가 /slides/<이름>/ 을 인쇄해 만든다. project 가 없으면 전체 포트폴리오 */
export const pdfFile = (project?: Project) => ({
  href: `${new URL(siteUrl).pathname}pdf/${project?.slug ?? "portfolio"}.pdf`,
  download: [profile.name, "포트폴리오", project?.name].filter(Boolean).join("_") + ".pdf",
});
