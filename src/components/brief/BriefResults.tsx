import Link from "next/link";
import { resultLabels, splitUnit } from "@/data/brief";
import { metrics } from "@/data/metrics";
import { findProject } from "@/data/projects";
import { casePath } from "@/lib/links";
import styles from "./BriefResults.module.css";

/** 주요 성과 네 개. 누르면 그 문제를 해결한 사례로 간다. */
export default function BriefResults() {
  return (
    <aside className={styles.sheet} aria-labelledby="brief-results">
      <div className={styles.results}>
        <h2 id="brief-results" lang="en">
          Selected Results
        </h2>
        <svg className={styles.art} viewBox="0 0 278 148" fill="none" aria-hidden="true">
          <path
            d="M7 120C47 130 104 97 85 78C66 59 38 99 78 111C116 122 159 82 174 61"
            stroke="#88b0ff"
            strokeWidth="2.3"
            strokeDasharray="5 7"
            strokeLinecap="round"
          />
          <g transform="translate(146 5) rotate(-5 60 47)">
            <path d="M0 35 124 0 46 57Z" fill="#8eb8ff" />
            <path d="M0 35 124 0 23 43Z" fill="#b1d1ff" />
            <path d="M46 57 124 0 58 67 44 96Z" fill="#163cc0" />
            <path d="M44 96 58 66 81 77Z" fill="#628fff" />
            <path d="M56 63 124 0 100 94Z" fill="#305ffe" />
            <path d="M56 63 124 0 78 78Z" fill="#487fff" />
            <path d="M56 63 124 0 46 57 44 96Z" fill="#214cdd" />
          </g>
        </svg>
        {metrics.map((metric) => {
          const { condition, title } = resultLabels[metric.id];
          const { number, unit } = splitUnit(metric.result);
          return (
            <Link
              key={metric.id}
              className={styles.stat}
              href={casePath(metric.slug, metric.caseNumber)}
              prefetch={false}
            >
              <b>
                <small>
                  {findProject(metric.slug).name} · {condition}
                </small>
                {title}
              </b>
              <span className={styles.number}>
                {metric.before && <em>{splitUnit(metric.before).number} →</em>}
                <span>
                  {number}
                  <span className={styles.unit}>
                    {unit}
                    {metric.unit && ` ${metric.unit}`}
                  </span>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
