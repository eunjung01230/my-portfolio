import type { Project } from "@/data/projects";
import { keepTogether } from "@/lib/text";
import styles from "./Facts.module.css";

/** 프로젝트의 기간, 맡은 역할, 직접 만든 것, 기술 */
export default function Facts({ project }: { project: Project }) {
  const rows = [
    ["기간", `${project.period}, ${project.team}`],
    ["역할", project.role],
    ["구현", project.work],
    ["추가 기여", project.extra],
    ["기술", project.stack.join(", ")],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <dl className={styles.facts}>
      {rows.map(([label, text]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{keepTogether(text)}</dd>
        </div>
      ))}
    </dl>
  );
}
