import Link from "next/link";
import type { Source } from "@/data/evidence";
import { sourceLinks } from "@/lib/links";

/** 근거로 바로 가는 링크. about 은 화면 읽기에서 같은 이름의 링크를 구분하는 말이다. */
export default function SourceLinks({
  source,
  about,
}: {
  source: Source;
  about: string;
}) {
  return (
    <p className="links">
      {sourceLinks(source).map(({ text, href, inside }) => {
        const label = <span className="sr-only">{about}: </span>;
        return inside ? (
          <Link key={href} href={href}>
            {label}
            {text}
          </Link>
        ) : (
          <a key={href} href={href}>
            {label}
            {text} ↗
          </a>
        );
      })}
    </p>
  );
}
