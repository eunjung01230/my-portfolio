"use client";

import Link from "next/link";
import { useState } from "react";
import { metrics } from "@/data/metrics";
import { casePath } from "@/lib/links";
import styles from "./Results.module.css";

/** 결과를 고르면 큰 문장, 배경색, 비율 막대가 함께 바뀐다. */
export default function Results() {
  const [index, setIndex] = useState(0);
  // 처음에는 움직이지 않고, 고른 뒤에만 문장이 올라온다.
  const [moved, setMoved] = useState(false);
  const metric = metrics[index];

  return (
    <section
      className={`${styles.results} ${styles[metric.id]}`}
      id="results"
      aria-labelledby="results-title"
    >
      <div className="wrap">
        <h2 id="results-title">고친 문제는 숫자와 조건을 함께 남깁니다</h2>
        <div aria-live="polite">
          <p
            key={metric.id}
            className={`${styles.sentence} ${moved ? styles.moving : ""}`}
          >
            <span>
              <span>
                <i>{metric.project}</i> {metric.subject}{" "}
              </span>
            </span>
            <span className={styles.light}>
              <span>{metric.before}에서 </span>
              <b aria-hidden="true" style={{ width: "34%" }} />
            </span>
            <span>
              <span>
                {metric.after}
                {metric.particle}
              </span>
              <b
                aria-hidden="true"
                style={{ width: `max(3px, ${metric.ratio * 34}%)` }}
              />
            </span>
          </p>
          <p className={styles.condition}>{metric.condition}</p>
        </div>
        <Link
          className={styles.more}
          href={casePath(metric.slug, metric.caseNumber)}
        >
          어떻게 고쳤는지 보기 →
        </Link>
      </div>
      <div className={styles.picker} role="group" aria-label="고친 문제 고르기">
        {metrics.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={styles[item.id]}
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i);
              setMoved(true);
            }}
          >
            <span>
              {item.project} · {item.name}
            </span>
            <strong>{item.short}</strong>
          </button>
        ))}
      </div>
    </section>
  );
}
