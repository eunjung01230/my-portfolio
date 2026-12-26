"use client";

import { useState } from "react";
import type { Tech } from "@/lib/tech";
import styles from "./StackExplorer.module.css";

type Props = { groups: { title: string; items: Tech[] }[] };

/** 기술을 고르면 실제로 쓴 내용과 프로젝트가 나온다. */
export default function StackExplorer({ groups }: Props) {
  const all = groups.flatMap((group) => group.items);
  const [name, setName] = useState("Spring Boot");
  const tech = all.find((item) => item.name === name) ?? all[0];

  return (
    <div className={styles.explorer}>
      <div>
        {groups.map((group) => (
          <div className={styles.group} key={group.title}>
            <h3>{group.title}</h3>
            <div>
              {group.items.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={item.name === tech.name}
                  onClick={() => setName(item.name)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.usage} aria-live="polite">
        <h3>{tech.name}</h3>
        {tech.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <p className={styles.jump}>
          {tech.projects.map((project) => (
            <a key={project.slug} href={`#${project.slug}`}>
              {project.name} 보기
            </a>
          ))}
        </p>
      </div>
    </div>
  );
}
