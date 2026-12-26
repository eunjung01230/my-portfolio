"use client";

import { useEffect, useRef, useState } from "react";
import PlaneMark from "@/components/PlaneMark";
import { prefersReducedMotion } from "@/lib/motion";
import styles from "./labs.module.css";

// projects.ts 의 놀이방 사례에 있는 측정값
const lanes = [
  { label: "전", ms: 3286 },
  { label: "후", ms: 582 },
];
const format = (ms: number) => `${Math.round(ms).toLocaleString("ko-KR")}ms`;

/** 강의 상세가 열리는 시간을 실제 길이 그대로 겪어 본다. */
export default function TripLab({ children }: { children?: React.ReactNode }) {
  const [running, setRunning] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function start() {
    const planes = root.current?.querySelectorAll<HTMLElement>("[data-plane]");
    const times = root.current?.querySelectorAll<HTMLElement>("[data-time]");
    if (!planes || !times) return;
    const still = prefersReducedMotion();
    const begin = performance.now();
    setRunning(true);

    const draw = (now: number) => {
      const elapsed = Math.max(0, now - begin);
      lanes.forEach(({ ms }, i) => {
        const time = Math.min(elapsed, ms);
        times[i].textContent = format(time);
        if (still) return;
        const trip = time === ms ? 0 : (time % 390) / 390;
        const back = trip > 0.5;
        const distance =
          (planes[i].parentElement?.clientWidth ?? 0) - planes[i].clientWidth;
        const x = (back ? 2 - 2 * trip : 2 * trip) * distance;
        planes[i].style.transform = `translateX(${x}px) scaleX(${back ? -1 : 1})`;
      });
      if (elapsed < lanes[0].ms) frame.current = requestAnimationFrame(draw);
      else setRunning(false);
    };
    frame.current = requestAnimationFrame(draw);
  }

  return (
    <div className={styles.lab}>
      <h3>강의 상세를 여는 데 걸린 시간, 그대로 느껴 보세요</h3>
      <div ref={root}>
        {lanes.map(({ label, ms }) => (
          <div className={styles.lane} key={label}>
            <span>{label}</span>
            <div className={styles.air}>
              <span data-plane>
                <PlaneMark />
              </span>
            </div>
            <span>DB</span>
            <b data-time>{format(ms)}</b>
          </div>
        ))}
      </div>
      <p>
        쿼리를 줄여도 3초가 걸렸습니다. DB까지 한 번 다녀오는 데 115~150ms, 그
        왕복을 줄였습니다.
      </p>
      <div className={styles.foot}>
        <button
          type="button"
          className={styles.run}
          disabled={running}
          onClick={start}
        >
          강의 상세 열기
        </button>
        {children}
      </div>
      <p className={styles.hint}>
        멈추는 시간은 실제 측정값(원격 DB)과 같고, 비행기가 오간 횟수는 줄여
        그렸습니다.
      </p>
    </div>
  );
}
