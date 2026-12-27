import type { Source } from "@/data/evidence";
import { blogUrl } from "@/data/profile";
import { findProject, type Project } from "@/data/projects";

/** / 로 시작하면 일반 글, 아니면 프로젝트 글 */
export const blogProject = (path: string) =>
  path.startsWith("/") ? `${blogUrl}${path}` : `${blogUrl}/projects/${path}`;

export const casePath = (slug: string, number: number) =>
  `/projects/${slug}/#case-${number}`;

// "저장소#번호" 로 짧게 적는 PR 의 저장소 주인
const owners: Record<string, string> = {
  "chagok-docs": "OneMonthproJect",
  "chagok-frontend": "OneMonthproJect",
  "chagok-backend": "OneMonthproJect",
  Nolibang: "Bug-girllim",
  tanchunrun: "NextComm1T",
  CupPick: "eunjung01230",
};

export function prUrl(pr: string) {
  const [repo, number] = pr.split("#");
  if (!owners[repo]) throw new Error(`없는 저장소: ${pr}`);
  return `https://github.com/${owners[repo]}/${repo}/pull/${number}`;
}

export type SourceLink = { text: string; href: string; inside?: boolean };

/** 근거를 링크로 바꾼다. 사례를 가리키면 그 사례의 PR 과 블로그 글을 함께 쓴다. */
export function sourceLinks(source: Source): SourceLink[] {
  const links: SourceLink[] = [];
  let pr = source.pr && prUrl(source.pr);
  let { post } = source;
  if (source.case) {
    const [slug, number] = source.case;
    const item = findProject(slug).detail?.cases[number - 1];
    if (!item) throw new Error(`없는 사례: ${slug} ${number}`);
    links.push({
      text: "문제 해결 과정",
      href: casePath(slug, number),
      inside: true,
    });
    pr ??= item.pr;
    post ??= item.post;
  }
  if (pr) links.push({ text: "GitHub PR", href: pr });
  if (post) links.push({ text: "블로그 기록", href: blogProject(post) });
  return links;
}

export function projectLinks(project: Project) {
  const links = [];
  if (project.demo) links.push({ text: "서비스 열기", href: project.demo });
  links.push({ text: "블로그 기록", href: blogProject(`${project.slug}/`) });
  links.push({ text: "GitHub", href: project.repo });
  return links;
}
