"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import PlaneMark from "@/components/PlaneMark";
import { prefersReducedMotion } from "@/lib/motion";
import styles from "./Flight.module.css";
import { skies } from "./skies";

export type Stop = { id: string; name: string; content: React.ReactNode };

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// 항로: t 는 0(출발)~1(마지막 프로젝트), x 는 너비의 %, y 는 px
const routeX = (t: number) => 4 + t * 92;
const routeY = (t: number) =>
  Number((40 - Math.sin(t * Math.PI * 5) * 17 - t * 8).toFixed(2));
const routePath = `M${Array.from({ length: 101 }, (_, i) => {
  const t = i / 100;
  return `${(routeX(t) * 10).toFixed(1)} ${routeY(t)}`;
}).join("L")}`;

/** 가로로 이어진 하늘. 종이비행기가 스크롤 막대이자 손잡이다. */
export default function Flight({
  stops,
  header,
}: {
  stops: Stop[];
  header: React.ReactNode;
}) {
  const last = stops.length - 1;
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const route = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const move = useRef(0);
  const aim = useRef({ stop: 0, at: 0 });
  const [stop, setStop] = useState(0);
  // 이동이 끝난 화면. 나머지는 키보드와 화면 읽기에서 뺀다.
  const [settled, setSettled] = useState<number | null>(null);

  /** 스크롤 위치에 맞춰 하늘, 바다, 비행기를 그린다. 지금 가까운 화면 번호를 돌려준다. */
  const paint = useCallback(() => {
    const view = track.current;
    const sky = root.current;
    if (!view || !sky || !route.current || !plane.current) return 0;
    const position = clamp(view.scrollLeft / view.clientWidth, 0, last);
    const near = Math.round(position);
    const from = Math.min(last - 1, Math.floor(position));
    const part = position - from;
    const dark = document.documentElement.dataset.theme === "dark";
    const palette = skies[dark ? "dark" : "light"];
    const { style } = sky;

    // 색은 구간이 바뀔 때만 칠하고, 움직이는 동안에는 투명도와 위치만 바꿔 버벅이지 않게 한다.
    const painted = `${dark} ${from} ${near}`;
    if (sky.dataset.painted !== painted) {
      sky.dataset.painted = painted;
      sky.querySelectorAll<HTMLElement>("[data-layer]").forEach((layer) => {
        const colors = palette[from + ((from + Number(layer.dataset.layer)) % 2)];
        for (const key of ["sky", "wave", "sea", "sun"] as const) {
          layer.style.setProperty(`--${key}`, colors[key]);
        }
      });
      style.setProperty("--ink", palette[near].ink);
      style.setProperty("--on-ink", palette[near].onInk);
    }
    sky.querySelectorAll<HTMLElement>('[data-layer="1"]').forEach((layer) => {
      layer.style.opacity = String(from % 2 ? 1 - part : part);
    });
    sky.querySelectorAll<HTMLElement>("[data-drift]").forEach((shape) => {
      const drift = position * Number(shape.dataset.drift);
      shape.style.transform = `translate3d(${-drift}vw, 0, 0)`;
    });

    const t = position / last;
    const unit = route.current.clientWidth / 100;
    const slope =
      (Math.atan2(routeY(t + 0.01) - routeY(t), unit) * 180) / Math.PI;
    plane.current.style.transform = `translate(${routeX(t) * unit}px, ${routeY(t)}px) rotate(${clamp(slope * 0.6, -16, 20)}deg)`;
    return near;
  }, [last]);

  const goTo = useCallback(
    (index: number) => {
      const view = track.current;
      if (!view) return;
      const id = ++move.current;
      const from = view.scrollLeft;
      const to = clamp(index, 0, last) * view.clientWidth;
      const duration = prefersReducedMotion()
        ? 0
        : Math.min(1100, 520 + (Math.abs(to - from) / view.clientWidth) * 130);
      const begin = performance.now();
      // 자리 맞춤이 켜져 있으면 움직이는 동안 이전 화면으로 되돌아간다.
      view.style.scrollSnapType = "none";
      const step = (now: number) => {
        if (id !== move.current) return;
        const k = duration ? clamp((now - begin) / duration, 0, 1) : 1;
        const eased = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
        view.scrollLeft = from + (to - from) * eased;
        if (k < 1) requestAnimationFrame(step);
        else view.style.scrollSnapType = "";
      };
      requestAnimationFrame(step);
    },
    [last],
  );

  useEffect(() => {
    const view = track.current;
    if (!view) return;
    let frame = 0;
    let idle: ReturnType<typeof setTimeout>;
    let near = 0;

    const settle = () => {
      setSettled(near);
      // 상세 페이지에서 돌아왔을 때 보던 프로젝트로 이어 준다.
      const hash = near ? `#${stops[near].id}` : "";
      if (location.hash !== hash) {
        // Next 가 감싼 history.replaceState 는 페이지 이동으로 처리되어 화면을 다시 그린다.
        History.prototype.replaceState.call(
          history,
          history.state,
          "",
          hash || location.pathname,
        );
      }
    };
    const update = () => {
      frame = 0;
      near = paint();
      setStop(near);
      clearTimeout(idle);
      idle = setTimeout(settle, 160);
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };
    const release = () => {
      move.current++;
      view.style.scrollSnapType = "";
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) release();
    };
    let width = view.clientWidth;
    const resize = new ResizeObserver(() => {
      if (view.clientWidth !== width) {
        width = view.clientWidth;
        view.scrollLeft = near * width;
      }
      request();
    });
    const theme = new MutationObserver(request);

    const start = stops.findIndex(({ id }) => `#${id}` === location.hash);
    if (start > 0) view.scrollLeft = start * width;
    request();
    resize.observe(view);
    theme.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    view.addEventListener("scroll", request, { passive: true });
    view.addEventListener("touchstart", release, { passive: true });
    view.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      resize.disconnect();
      theme.disconnect();
      view.removeEventListener("scroll", request);
      view.removeEventListener("touchstart", release);
      view.removeEventListener("wheel", onWheel);
    };
  }, [paint, stops]);

  function onKeyDown(event: KeyboardEvent) {
    // 빠르게 여러 번 눌러도 누른 만큼 간다.
    const fresh = event.timeStamp - aim.current.at < 900;
    const base = fresh ? aim.current.stop : stop;
    const next = {
      ArrowRight: base + 1,
      ArrowUp: base + 1,
      ArrowLeft: base - 1,
      ArrowDown: base - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    aim.current = { stop: clamp(next, 0, last), at: event.timeStamp };
    goTo(aim.current.stop);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    move.current++;
    if (track.current) track.current.style.scrollSnapType = "none";
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const view = track.current;
    if (!view || !route.current) return;
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const { left, width } = route.current.getBoundingClientRect();
    const t = clamp((((event.clientX - left) / width) * 100 - 4) / 92, 0, 1);
    view.scrollLeft = t * last * view.clientWidth;
  }

  function onPointerEnd() {
    const view = track.current;
    if (view) goTo(Math.round(view.scrollLeft / view.clientWidth));
  }

  return (
    <main
      id="main"
      className={styles.flight}
      ref={root}
      onClick={(event) => {
        const target = (event.target as HTMLElement).closest<HTMLElement>(
          "[data-go]",
        );
        if (target) goTo(Number(target.dataset.go));
      }}
    >
      {/* 0은 짝수 번째, 1은 홀수 번째 화면의 색. 위에 놓인 1의 투명도로 섞으므로 새 색은 늘 안 보이는 쪽에만 칠한다. */}
      {[0, 1].map((layer) => (
        <div
          key={layer}
          className={styles.air}
          data-layer={layer}
          aria-hidden="true"
        >
          <div className={styles.sun} data-drift={4} />
        </div>
      ))}
      {[0, 1].map((layer) => (
        <div
          key={layer}
          className={styles.sea}
          data-layer={layer}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 3000 200"
            preserveAspectRatio="none"
            data-drift={12}
          >
            <path d="M0 40q125-34 250 0t250 0 250 0 250 0 250 0 250 0 250 0 250 0 250 0 250 0 250 0 250 0V200H0Z" />
          </svg>
          <svg
            viewBox="0 0 3000 200"
            preserveAspectRatio="none"
            data-drift={24}
          >
            <path d="M0 92q150 30 300 0t300 0 300 0 300 0 300 0 300 0 300 0 300 0 300 0 300 0V200H0Z" />
          </svg>
        </div>
      ))}
      {header}

      <div className={styles.track} ref={track}>
        {stops.map(({ id, name, content }, i) => (
          <section
            key={id}
            className={styles.stop}
            aria-label={name}
            inert={settled !== null && settled !== i}
          >
            {content}
          </section>
        ))}
      </div>

      <div className={styles.route} ref={route}>
        <svg
          viewBox="0 0 1000 78"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={routePath} />
        </svg>
        <nav aria-label="프로젝트로 이동">
          {stops.map(({ id, name }, i) => (
            <button
              key={id}
              type="button"
              data-go={i}
              aria-current={i === stop ? "true" : undefined}
              style={
                {
                  left: `${routeX(i / last).toFixed(2)}%`,
                  "--y": `${routeY(i / last)}px`,
                } as React.CSSProperties
              }
            >
              {name}
            </button>
          ))}
        </nav>
        <div
          className={styles.plane}
          ref={plane}
          role="slider"
          tabIndex={0}
          aria-label="종이비행기. 좌우 화살표로 프로젝트 이동"
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={stop}
          aria-valuetext={stops[stop].name}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
        >
          <PlaneMark paper />
        </div>
      </div>
    </main>
  );
}
