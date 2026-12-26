"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./Window.module.css";

type Props = {
  label: string;
  tabs: { title: string; content: React.ReactNode }[];
};

/** 프로젝트를 살펴보는 창. 탭은 좌우 화살표로도 옮긴다. */
export default function Window({ label, tabs }: Props) {
  const [active, setActive] = useState(0);
  const id = useId();
  const list = useRef<HTMLDivElement>(null);

  function onKeyDown(event: KeyboardEvent) {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (active + move + tabs.length) % tabs.length;
    setActive(next);
    list.current?.querySelectorAll("button")[next].focus();
  }

  return (
    <div className={styles.window}>
      <div
        className={styles.tabs}
        role="tablist"
        aria-label={label}
        ref={list}
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.title}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {tab.title}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.title}
          className={styles.panel}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
