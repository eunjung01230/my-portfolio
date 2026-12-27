// PDF 장표에만 쓰는 그림과 코드. 글과 숫자는 projects.ts 에서 가져온다.
// 그림의 내용은 블로그 글과 PR 에 있는 것만 쓴다.

/** 왼쪽에서 오른쪽으로 읽는 상자들. bar 는 전후를 비교하는 막대(고치기 전 = 1) */
export type Figure = {
  rows: string[][];
  caption: string;
  bar?: number;
};

export type CaseSlides = {
  /** 사례 PDF 의 파일 이름에 붙는 짧은 이름 */
  label: string;
  before: Figure;
  after: Figure;
  /** projects.ts 의 사례에 code 가 없을 때 쓰는 코드 */
  code?: { caption: string; body: string };
  /** 코드 대신 놓는 표 */
  table?: { caption: string; rows: [name: string, text: string][] };
};

/** 열쇠는 사례의 블로그 글 경로 */
export const caseSlides: Record<string, CaseSlides> = {
  "chagok/11-lock-order-deadlock/": {
    label: "교착 상태 해결",
    before: {
      rows: [
        ["담당자 변경", "직원 행을 잠금", "정비소 행을 기다림"],
        ["예약 등록", "정비소 행을 잠금", "직원 행을 기다림"],
        ["운영시간 저장", "정비소 행을 기다림"],
      ],
      caption: "서로 상대가 놓기를 기다리는 교착 상태. 운영시간 저장이 500으로 실패",
    },
    after: {
      rows: [
        ["담당자 변경", "정비소 행을 잠금", "직원 행을 잠금", "이력 저장"],
        ["예약 등록", "정비소 행을 잠금", "직원 행을 잠금", "예약 저장"],
      ],
      caption: "모두 정비소부터 잠가 기다림의 고리가 생기지 않음",
    },
  },
  "chagok/08-frontend-performance/": {
    label: "로그인 전송량 개선",
    before: {
      rows: [
        ["JS", "운영 분석·재고 화면의 코드까지 한 번에"],
        ["그림", "용량이 큰 원본"],
        ["글꼴", "외부 서버에서 받음"],
      ],
      caption: "로그인 화면 전송량 624,592B",
      bar: 1,
    },
    after: {
      rows: [
        ["JS", "화면별로 나눠 필요할 때 받음"],
        ["그림", "WebP로 바꾸고 크기 지정"],
        ["글꼴", "같은 서버에서 제공"],
      ],
      caption: "로그인 화면 전송량 307,203B",
      bar: 307203 / 624592,
    },
    code: {
      caption: ".size-limit.json : 첫 화면 용량 한도",
      body: `[
  {
    "name": "첫 화면 JS",
    "path": "dist/assets/index-*.js",
    "gzip": true,
    "limit": "130 kB"
  },
  {
    "name": "첫 화면 CSS",
    "path": "dist/assets/index-*.css",
    "gzip": true,
    "limit": "25 kB"
  }
]
// 한도를 넘으면 CI가 실패`,
    },
  },
  "chagok/18-user-flow-priority/": {
    label: "우선순위 제안",
    before: {
      rows: [
        ["예약 변경", "눈에 덜 띔", "없으면 통화 중에 막힘"],
        ["월·주 캘린더", "눈에 잘 띔", "없어도 오늘 목록으로 일함"],
      ],
      caption: "눈에 띄는 정도로는 무엇이 먼저인지 가를 수 없음",
    },
    after: {
      rows: [
        ["예약", "정비 기록", "점검 시기 계산", "연락"],
        ["예약 변경", "핵심으로 앞당김"],
        ["월·주 캘린더", "뒤로 미룸"],
      ],
      caption: "하루의 고리가 끊기는 것부터 만듦",
    },
    table: {
      caption: "단계를 나눈 기준",
      rows: [
        ["P0-핵심", "고리가 한 바퀴 도는 가장 짧은 길: 고객·차량 등록, 예약 등록·변경, 정비 기록, 주기 계산, 재점검 대상"],
        ["P0-나머지", "매일 쓰려면 필요한 것: 캘린더, 방문 접수, 취소·노쇼, 기록 수정"],
        ["P1", "더 정확하고 편하게: 주행거리 추정, 문자 초안, 아침 알림, 계정 관리"],
      ],
    },
  },
  "chagok/05-report-metrics/": {
    label: "운영 분석 지표 설계",
    before: {
      rows: [
        ["예약 0건", "취소율 0%", "취소가 없었다고 읽힘"],
        ["예약 몇 건", "한가한 요일 제안", "우연이 경향처럼 보임"],
      ],
      caption: "이렇게 보여 주면 계산할 수 없는 것과 0이 구분되지 않음",
    },
    after: {
      rows: [
        ["분모가 0", "비율을 비우고 —로 표시"],
        ["예약 10건 미만", "숫자만 보여 주고 경향은 말하지 않음"],
        ["노쇼 뒤 30일 전", "관찰 중으로 따로 셈"],
      ],
      caption: "비율은 서버 한 곳에서 계산하고 분모와 함께 표시",
    },
  },
  "/frontend/2026/12/09/keyboard-and-screen-reader.html": {
    label: "접근성 개선",
    before: {
      rows: [
        ["메뉴 건수", "보이는 숫자를 숨기고 이름을 따로 붙임"],
        ["회색 배지", "글자 대비 4.24:1", "기준 4.5:1에 못 미침"],
        ["키보드", "메뉴를 하나씩 지나야 본문"],
      ],
      caption: "axe 위반 53건",
    },
    after: {
      rows: [
        ["메뉴 건수", "보이는 숫자를 살리고 부족한 말만 숨겨 덧붙임"],
        ["회색 배지", "글자 대비 5.12:1", "기준 4.5:1을 넘김"],
        ["키보드", "첫 Tab에서 본문 바로가기"],
      ],
      caption: "axe 위반 0건",
    },
  },
  "nolibang/03-db-round-trip/": {
    label: "DB 왕복 줄이기",
    before: {
      rows: [
        ["연결 확인", "자동 커밋 끄기", "읽기 전용 설정", "쿼리", "커밋"],
      ],
      caption: "쿼리는 하나여도 왕복은 다섯 번, 한 번에 115~150ms. 강의 상세 3,286ms",
      bar: 1,
    },
    after: {
      rows: [
        ["연결 확인", "0.5초 → 30초 간격"],
        ["자동 커밋", "커넥션 풀에서 처음부터 끔"],
        ["정원·대기 인원", "쿼리 하나로 합침"],
      ],
      caption: "강의 상세 582ms",
      bar: 582 / 3286,
    },
    code: {
      caption: "SeatService : 정원과 대기 인원을 한 번에 조회",
      body: `SELECT 0 AS kind, course_id,
       COALESCE(SUM(capacity), 0) AS a,
       COALESCE(SUM(remaining), 0) AS b
FROM v_section_seats
WHERE course_id IN (:courseIds)
  AND assignable = 1
GROUP BY course_id
UNION ALL  -- 왕복 두 번을 한 번으로
SELECT 1, course_id, COUNT(*), 0
FROM waitlist_entries
WHERE course_id IN (:courseIds)
  AND status = 'WAITING'
GROUP BY course_id`,
    },
  },
};

/** 시스템 구조. mine 은 직접 구현한 것(빨간 상자), team 은 팀원이 구현한 것 */
export const architecture: Record<
  string,
  { name: string; note: string; mine: string[]; team: string[] }[]
> = {
  chagok: [
    {
      name: "React",
      note: "화면",
      mine: [
        "공통 통신 모듈",
        "고객·차량",
        "정비 기록",
        "예약 캘린더",
        "방문 접수",
        "운영 분석",
      ],
      team: ["예약 등록·변경"],
    },
    {
      name: "Spring Boot",
      note: "API · JPA",
      mine: [
        "JWT 인증 기반",
        "로그인 시도 제한",
        "운영 브리핑·분석",
        "재고",
        "교착 상태 해결",
      ],
      team: ["로그인 API", "예약 중복 잠금"],
    },
    {
      name: "MySQL",
      note: "Flyway",
      mine: ["첫·확장 스키마", "조회 인덱스", "중복 방지 제약"],
      team: [],
    },
  ],
  nolibang: [
    {
      name: "Thymeleaf",
      note: "화면",
      mine: ["수강 신청", "과제 제출", "작품 등록", "영상 이어보기"],
      team: ["영상 화면 첫 버전", "작품 게시판"],
    },
    {
      name: "Spring Boot",
      note: "Spring Security",
      mine: ["수강 신청·대기열", "과제 제출·재제출", "영상 구간 재생"],
      team: ["과제 평가·수료", "알림·문의"],
    },
    {
      name: "MySQL",
      note: "JPA · 원격 DB",
      mine: ["반복 조회 묶기", "DB 왕복 줄이기"],
      team: [],
    },
  ],
};
