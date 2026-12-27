"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const sections = [
  { id: "results", text: "개선 결과", wide: true },
  { id: "projects", text: "프로젝트", wide: false },
  { id: "skills", text: "역량", wide: false },
  { id: "stack", text: "기술", wide: false },
];

/** 노트 화면의 구역 메뉴. 지금 읽는 구역을 표시한다. */
export default function SectionNav() {
  const [active, setActive] = useState("");
  const inNote = usePathname().startsWith("/note");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setActive(target.id);
          else setActive((id) => (id === target.id ? "" : id));
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const { id } of sections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return sections.map(({ id, text, wide }) => {
    const props = {
      className: wide ? "wide-only" : undefined,
      "aria-current": active === id ? ("true" as const) : undefined,
      children: text,
    };
    // 같은 화면에서는 일반 링크를 쓴다. Link 는 주소에 ?utm 같은 꼬리표가 있으면 이동하지 않는다.
    return inNote ? (
      <a key={id} href={`#${id}`} {...props} />
    ) : (
      <Link key={id} href={`/note/#${id}`} {...props} />
    );
  });
}
