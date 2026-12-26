import SourceLinks from "@/components/SourceLinks";
import { skills } from "@/data/evidence";
import { findProject } from "@/data/projects";
import { keepTogether } from "@/lib/text";
import styles from "./Skills.module.css";

/** 역량마다 대표 사례와 근거 링크를 펼친 채로 보여 준다. */
export default function Skills() {
  return (
    <section className="wrap section" id="skills">
      <h2 className="section-title">핵심 역량은 실제 사례로 보여 드립니다</h2>
      <ul className={styles.rows}>
        {skills.map((skill) => (
          <li key={skill.title}>
            <div>
              <h3>{skill.title}</h3>
              <p>{skill.text}</p>
            </div>
            <ul className={styles.proofs}>
              {skill.proofs.map((proof) => (
                <li key={proof.title}>
                  <h4>
                    <span>{findProject(proof.slug).name}</span> {proof.title}
                  </h4>
                  <p>{keepTogether(proof.result)}</p>
                  <SourceLinks source={proof.source} about={proof.title} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
