"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./BriefProjects.module.css";

export type FolderItem = {
  slug: string;
  href: string;
  cover: string;
  back: string;
  content: React.ReactNode;
};

/** 프로젝트 폴더. 마우스와 키보드는 바로 펼치고, 터치는 첫 번째에 펼치고 두 번째에 이동한다. */
export default function FolderGrid({
  items,
  featured,
}: {
  items: FolderItem[];
  featured: number;
}) {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<{ slug: string; tapped: boolean } | null>(null);
  const pointer = useRef("");

  const close = (slug: string) =>
    setOpen((now) => (now?.slug === slug ? null : now));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = ({ target }: PointerEvent) => {
      const folder = (target as Element).closest?.<HTMLElement>("[data-slug]");
      if (folder?.dataset.slug !== open.slug) setOpen(null);
    };
    const onKeyDown = ({ key }: KeyboardEvent) => {
      if (key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function onClick(event: React.MouseEvent<HTMLAnchorElement>, slug: string) {
    // detail 이 0이면 키보드로 누른 것이다.
    const touch =
      event.detail !== 0 &&
      (pointer.current === "touch" ||
        pointer.current === "pen" ||
        (!pointer.current && matchMedia("(hover: none)").matches));
    pointer.current = "";
    if (!touch) return;
    if (open?.slug === slug && open.tapped) {
      setOpen(null);
      return;
    }
    event.preventDefault();
    setOpen({ slug, tapped: true });
    // 펼친 문서가 고정된 머리말에 가리면 가운데로 옮긴다.
    const header = parseFloat(
      getComputedStyle(document.documentElement).scrollPaddingTop,
    );
    const folder = event.currentTarget;
    const { top, bottom, width } = folder.getBoundingClientRect();
    if (top < header + Math.min(width * 0.43, 192) || bottom > innerHeight - 12) {
      folder.scrollIntoView({ block: "center" });
    }
  }

  return (
    <section className={styles.projects} id="brief-projects">
      <div className={styles.heading}>
        <h2 lang="en">Selected Projects</h2>
        {items.length > featured && (
          <button
            type="button"
            className={styles.show}
            aria-expanded={all}
            aria-controls="brief-folders"
            onClick={() => {
              setOpen(null);
              setAll(!all);
            }}
          >
            {all ? "접기" : `전체 보기 (${items.length})`}
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M2 9H16M9 2V16" />
            </svg>
          </button>
        )}
      </div>
      <div className={styles.folders} id="brief-folders">
        {items.map(({ slug, href, cover, back, content }, index) => (
          <Link
            key={slug}
            className={styles.folder}
            href={href}
            prefetch={false}
            hidden={!all && index >= featured}
            data-slug={slug}
            data-open={open?.slug === slug}
            data-tapped={open?.slug === slug && open.tapped}
            style={{ "--cover": cover, "--back": back } as React.CSSProperties}
            onPointerEnter={({ pointerType, buttons }) => {
              if (pointerType === "mouse" || (pointerType === "pen" && !buttons)) {
                setOpen({ slug, tapped: false });
              }
            }}
            onPointerLeave={({ pointerType, currentTarget }) => {
              if (pointerType === "mouse" && !currentTarget.matches(":focus-visible")) {
                close(slug);
              }
            }}
            onFocus={({ currentTarget }) => {
              if (currentTarget.matches(":focus-visible")) {
                setOpen({ slug, tapped: false });
              }
            }}
            onBlur={() => close(slug)}
            onPointerDown={({ pointerType }) => {
              pointer.current = pointerType;
            }}
            onClick={(event) => onClick(event, slug)}
          >
            {content}
          </Link>
        ))}
      </div>
      <p className="sr-only" role="status">
        {open?.tapped && "미리보기를 펼쳤습니다. 다시 누르면 상세로 이동합니다."}
      </p>
    </section>
  );
}
