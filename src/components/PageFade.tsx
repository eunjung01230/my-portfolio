import { ViewTransition } from "react";

/** 브리프, 노트, 비행, 상세 화면을 오갈 때만 겹치며 바뀐다. 한 화면 안의 변화에는 쓰지 않는다. */
export default function PageFade({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="auto" exit="auto" default="none">
      {children}
    </ViewTransition>
  );
}
