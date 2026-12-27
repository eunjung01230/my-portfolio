"use client";

import { useEffect, useId, useRef, useState } from "react";

/** 머리말의 메뉴. 좁은 화면에서는 버튼을 눌러 펼친다. */
export default function HeaderMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = ({ target }: PointerEvent) => {
      const inside = [button, nav].some((ref) =>
        ref.current?.contains(target as Node),
      );
      if (!inside) setOpen(false);
    };
    const onKeyDown = ({ key }: KeyboardEvent) => {
      if (key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="menu-button"
        ref={button}
        aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 26 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 6H24M2 12H24M2 18H24" />
        </svg>
      </button>
      <nav
        className="site-nav"
        id={id}
        ref={nav}
        aria-label="주요 메뉴"
        data-open={open}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {children}
      </nav>
    </>
  );
}
