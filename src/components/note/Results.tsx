import Link from "next/link";
import { metrics } from "@/data/metrics";
import { casePath } from "@/lib/links";
import { keepTogether } from "@/lib/text";
import styles from "./Results.module.css";

/** 고친 문제 네 개를 한눈에 보여 준다. 누르면 상세 페이지의 해당 사례로 간다. */
export default function Results() {
  return (
    <section className="wrap section" id="results">
      <h2 className={`section-title ${styles.title}`}>
        고친 문제는 숫자와 조건을 함께 남깁니다
      </h2>
      <ul className={styles.cards}>
        {metrics.map((metric) => (
          <li key={metric.id} className={styles[metric.id]}>
            <Link href={casePath(metric.slug, metric.caseNumber)}>
              <h3>{metric.title}</h3>
              <p className={styles.value}>
                {metric.before && <span>{metric.before} → </span>}
                {metric.result}
                {metric.unit && <span> {metric.unit}</span>}
              </p>
              <p className={styles.condition}>
                {keepTogether(metric.condition)}
              </p>
              <div className={styles.picture} aria-hidden="true">
                {metric.count && (
                  <div className={styles.dots}>
                    {Array.from({ length: metric.count }, (_, i) => (
                      <i key={i} />
                    ))}
                  </div>
                )}
                {metric.ratio && (
                  <>
                    <i className={`${styles.bar} ${styles.old}`} />
                    <i
                      className={styles.bar}
                      style={{ width: `${metric.ratio * 100}%` }}
                    />
                  </>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
