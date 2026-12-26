import Link from "next/link";

/** 노트(차례로 읽기)와 비행(프로젝트 둘러보기)을 오간다. */
export default function ViewSwitch({ current }: { current?: "note" | "flight" }) {
  return (
    <nav className="view-switch" aria-label="보기 방식">
      <Link href="/" aria-current={current === "note" ? "page" : undefined}>
        노트
      </Link>
      <Link
        href="/flight/"
        aria-current={current === "flight" ? "page" : undefined}
      >
        비행
      </Link>
    </nav>
  );
}
