import { stack } from "@/data/profile";
import { projects } from "@/data/projects";

// 기술 이름이 프로젝트 스택이나 활용 문장에 다르게 적힌 경우
const alias: Record<string, string> = {
  Java: "Spring Boot",
  "GitHub Issues · PR": "GitHub:",
};

export type Tech = {
  name: string;
  lines: string[];
  projects: { slug: string; name: string }[];
};

export const techGroups: { title: string; items: Tech[] }[] = stack.map(
  (group) => ({
    title: group.title,
    items: group.names.map((name) => {
      const key = alias[name] ?? name;
      const lines = stack
        .flatMap((g) => g.usage)
        .filter((line) => line.includes(key));
      return {
        name,
        lines,
        projects: projects
          .filter(
            (p) =>
              p.stack.includes(key) || lines.some((l) => l.includes(p.name)),
          )
          .map(({ slug, name }) => ({ slug, name })),
      };
    }),
  }),
);
