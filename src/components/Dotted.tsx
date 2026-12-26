import { Fragment } from "react";

/** 가운뎃점으로 이은 목록. 줄이 바뀌는 자리에는 점이 남지 않는다. */
export default function Dotted({ items }: { items: string[] }) {
  return (
    <span className="dotted">
      {items.map((item, i) => (
        <Fragment key={item}>
          {i > 0 && " "}
          <span>{item}</span>
        </Fragment>
      ))}
    </span>
  );
}
