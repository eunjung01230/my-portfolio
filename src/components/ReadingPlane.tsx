"use client";

import { useEffect, useRef } from "react";
import PlaneMark from "./PlaneMark";

/** 머리말 아래에서 읽은 만큼 나아가는 비행기 */
export default function ReadingPlane() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const { scrollHeight } = document.documentElement;
      const progress = scrollY / Math.max(1, scrollHeight - innerHeight);
      ref.current?.style.setProperty("--p", Math.min(1, progress).toFixed(4));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="reading-plane" ref={ref} aria-hidden="true">
      <PlaneMark />
    </div>
  );
}
