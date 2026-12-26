// 노트 화면의 "고친 문제". 숫자는 projects.ts 의 사례와 같아야 한다.
export type Metric = {
  id: "lock" | "trip" | "size" | "axe";
  /** 사례 위치: /projects/<slug>/#case-<n> */
  slug: string;
  caseNumber: number;
  project: string;
  /** 고르는 버튼에 쓰는 이름 */
  name: string;
  /** 큰 문장에 쓰는 말 (조사 포함) */
  subject: string;
  before: string;
  after: string;
  /** "으로" 또는 "로" */
  particle: string;
  short: string;
  /** 고친 뒤 / 고치기 전 */
  ratio: number;
  condition: string;
};

export const metrics: Metric[] = [
  {
    id: "lock",
    slug: "chagok",
    caseNumber: 1,
    project: "차곡",
    name: "500 오류",
    subject: "500 오류를",
    before: "7건",
    after: "0건",
    particle: "으로",
    short: "7건 → 0건",
    ratio: 0,
    condition: "같은 조건 240요청, 일회용 MySQL 8.0.46",
  },
  {
    id: "trip",
    slug: "nolibang",
    caseNumber: 1,
    project: "놀이방",
    name: "강의 상세 응답",
    subject: "강의 상세를",
    before: "3,286ms",
    after: "582ms",
    particle: "로",
    short: "3,286 → 582ms",
    ratio: 582 / 3286,
    condition: "원격 DB, 비회원 화면 4회 평균",
  },
  {
    id: "size",
    slug: "chagok",
    caseNumber: 2,
    project: "차곡",
    name: "로그인 초기 전송량",
    subject: "로그인 전송량을",
    before: "624,592B",
    after: "307,203B",
    particle: "로",
    short: "50.8% 감소",
    ratio: 307203 / 624592,
    condition: "50.8% 감소. 대신 FCP는 2,555ms에서 2,784ms로 늘었습니다.",
  },
  {
    id: "axe",
    slug: "chagok",
    caseNumber: 2,
    project: "차곡",
    name: "접근성 위반",
    subject: "접근성 위반을",
    before: "53건",
    after: "0건",
    particle: "으로",
    short: "53건 → 0건",
    ratio: 0,
    condition: "axe 자동 검사 기준",
  },
];
