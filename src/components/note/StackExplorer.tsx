"use client";

import { useState } from "react";
import SourceLinks from "@/components/SourceLinks";
import { stack } from "@/data/evidence";
import { findProject } from "@/data/projects";
import styles from "./StackExplorer.module.css";

const all = stack.flatMap((group) => group.items);

/** 기술을 고르면 어느 프로젝트에서 무엇에 썼는지와 근거가 나온다. */
export default function StackExplorer() {
  const [name, setName] = useState("Spring Boot");
  const tech = all.find((item) => item.name === name) ?? all[0];

  return (
    <div className={styles.explorer}>
      <div>
        {stack.map((group) => (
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
        <ul>
          {tech.uses.map((use) => {
            const project = findProject(use.slug);
            return (
              <li key={use.text}>
                <h4>
                  <a href={`#${project.slug}`}>{project.name}</a>
                </h4>
                <p>{use.text}</p>
                {use.source && (
                  <SourceLinks source={use.source} about={use.text} />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
