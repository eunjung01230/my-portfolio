import Link from "next/link";

export type View = "brief" | "note" | "flight";

const views: { id: View; href: string; name: string; tip: string; icon: string }[] = [
  {
    id: "brief",
    href: "/",
    name: "Brief",
    tip: "30초 요약",
    icon: "M5 3h9l5 5v13H5zM14 3v6h5M8.5 12.5h7M8.5 16h5",
  },
  {
    id: "note",
    href: "/note/",
    name: "Note",
    tip: "프로젝트 상세 기록",
    icon: "M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14",
  },
  {
    id: "flight",
    href: "/flight/",
    name: "Flight",
    tip: "종이비행기로 탐색",
    icon: "M2 9 22 2 15 22 10 14 2 9ZM10 14 22 2",
  },
];

/** 브리프(요약), 노트(차례로 읽기), 비행(프로젝트 둘러보기)을 오간다. */
export default function ViewSwitch({ current }: { current?: View }) {
  return (
    <nav className="view-switch" aria-label="보기 방식">
      {views.map(({ id, href, name, tip, icon }) => (
        // 다른 화면의 코드와 그림은 가리키거나 누를 때 받는다.
        <Link
          key={id}
          href={href}
          prefetch={false}
          aria-current={current === id ? "page" : undefined}
          aria-label={`${name}, ${tip}`}
          data-tip={tip}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={icon} />
          </svg>
          {name}
        </Link>
      ))}
    </nav>
  );
}
