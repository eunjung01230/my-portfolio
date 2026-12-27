// 노트 화면의 "개선 결과"와 브리프 화면의 "Selected Results". 숫자는 projects.ts 의 사례와 같아야 한다.
export type Metric = {
  id: "lock" | "trip" | "size" | "axe";
  /** 사례 위치: /projects/<slug>/#case-<n> */
  slug: string;
  caseNumber: number;
  title: string;
  /** 가는 글씨로 먼저 쓰는 고치기 전 값 */
  before?: string;
  /** 굵은 글씨 */
  result: string;
  /** 굵은 글씨 뒤에 가늘게 붙는 말 */
  unit?: string;
  condition: string;
  /** 그림: 고치기 전 건수만큼 점을 찍거나, 전후를 막대 두 개로 비교한다. */
  count?: number;
  ratio?: number;
};

export const metrics: Metric[] = [
  {
    id: "lock",
    slug: "chagok",
    caseNumber: 1,
    title: "차곡, 동시 요청의 500 오류",
    before: "7건",
    result: "0건",
    condition: "같은 조건 240요청, 일회용 MySQL 8.0.46",
    count: 7,
  },
  {
    id: "trip",
    slug: "nolibang",
    caseNumber: 1,
    title: "놀이방, 강의 상세 응답 시간",
    before: "3,286",
    result: "582ms",
    condition: "원격 DB, 비회원 화면 4회 평균",
    ratio: 582 / 3286,
  },
  {
    id: "size",
    slug: "chagok",
    caseNumber: 2,
    title: "차곡, 로그인 화면 초기 전송량",
    result: "50.8%",
    unit: "감소",
    condition:
      "624,592B → 307,203B. 대신 FCP는 2,555ms에서 2,784ms로 늘었고, 그 기록도 남겼습니다.",
    ratio: 307203 / 624592,
  },
  {
    id: "axe",
    slug: "chagok",
    caseNumber: 5,
    title: "차곡, 접근성 자동 검사 위반",
    before: "53건",
    result: "0건",
    condition: "axe 자동 검사 기준",
    count: 53,
  },
];
