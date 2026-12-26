/** 종이비행기 표식. 머리말과 비행 화면에서 쓴다. */
export default function PlaneMark({ paper = false }: { paper?: boolean }) {
  const [top, fold, wing, under] = paper
    ? ["#ffffff", "#8fb4ff", "#d5e4ff", "#5d8bea"]
    : ["#6ea0ff", "#123fae", "#2f66ea", "#123fae"];
  return (
    <svg viewBox="0 0 100 86" aria-hidden="true">
      <path fill={top} d="M2 34 98 3 33 52Z" />
      <path fill={fold} d="M33 52 98 3 42 60 40 82Z" />
      <path fill={wing} d="M42 60 98 3 74 80Z" />
      <path fill={under} d="M40 82 42 60 53 67Z" />
    </svg>
  );
}
