import Link from "next/link";
import { briefSkills } from "@/data/brief";
import { stack } from "@/data/evidence";
import styles from "./BriefSkills.module.css";

export default function BriefSkills() {
  return (
    <section className={styles.skills} id="brief-skills">
      <div>
        <h2 lang="en">Skills</h2>
        <Link className={styles.more} href="/note/#stack" prefetch={false}>
          기술별 근거 보기 →
        </Link>
      </div>
      <ul>
        {briefSkills.map(({ group, text }) => {
          const items = stack.find(({ title }) => title === group)?.items ?? [];
          return (
            <li key={group}>
              <strong>{group}</strong>
              <div>
                {items
                  .slice(0, 3)
                  .map(({ name }) => name)
                  .join(" · ")}
                <p>{text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
