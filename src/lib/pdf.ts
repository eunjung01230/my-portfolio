import { profile } from "@/data/profile";
import type { Project } from "@/data/projects";
import { caseSlides } from "@/data/slides";
import { siteUrl } from "@/lib/metadata";

// PDF 는 scripts/make-pdf.mjs 가 /slides/<이름>/ 을 인쇄해 만든다.
const folder = `${new URL(siteUrl).pathname}pdf/`;

const pdf = (name: string, title: (string | undefined)[]) => ({
  href: `${folder}${name}.pdf`,
  download: `${[profile.name, ...title].filter(Boolean).join("_")}.pdf`,
});

/** project 가 없으면 전체 포트폴리오 */
export const pdfFile = (project?: Project) =>
  pdf(project?.slug ?? "portfolio", ["포트폴리오", project?.name]);

/** 모든 PDF 를 묶은 ZIP. 같은 스크립트가 만든다. */
export const allPdfFile = {
  href: `${folder}all.zip`,
  download: `${profile.name}_포트폴리오_전체.zip`,
};

/** 해결한 문제 하나. number 는 1부터 */
export const casePdfName = (project: Project, number: number) => `${project.slug}-${number}`;

export function casePdfFile(project: Project, number: number) {
  const item = project.detail?.cases[number - 1];
  return pdf(casePdfName(project, number), [
    project.name,
    item && caseSlides[item.post]?.label,
  ]);
}
