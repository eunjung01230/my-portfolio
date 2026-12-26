// 소개·일하는 방식·경력기술서·기술 스택 내용. 비워 둔 항목은 화면에 나오지 않는다.

export const blogUrl = "https://eunjung01230.github.io/my-blog";

export const profile = {
  name: "최은정",
  brand: "Aven",
  role: "프로덕트 엔지니어",
  // 함께 지원하는 직군. 맨 아래 연락처에 나온다.
  otherRoles: [
    "프로덕트 매니저(PM)",
    "프로덕트 분석가(PA)",
    "풀스택",
    "백엔드",
    "프론트엔드",
    "데이터 분석가(DA)",
    "데이터 엔지니어(DE)",
  ],
  headline: ["막힌 곳을 찾아", "끝까지 고칩니다"],
  // 제목 아래 한 줄
  direction:
    "사용자 흐름에서 우선순위를 찾고, 화면·서버·DB까지 이어서 구현합니다.",
  email: "eunjung01230@gmail.com",
  github: "https://github.com/eunjung01230",
};

export const strengths: { title: string; points: string[] }[] = [
  {
    title: "재현하고 측정해서 고칩니다",
    points: [
      "차곡: 같은 조건 240요청에서 500 오류 7건 → 0건",
      "놀이방: 강의 상세 응답 3,286ms → 582ms",
      "좋아진 숫자와 나빠진 숫자를 함께 기록",
    ],
  },
  {
    title: "기획부터 검증까지 이어서 봅니다",
    points: [
      "차곡: 기획 문서, 화면, 서버, DB, 통합 검증에 참여",
      "세 저장소에서 머지된 PR 656개 중 392개 작성 (문서·릴리스 PR 포함)",
      "맡은 기능은 화면부터 DB 조회까지 함께 구현",
    ],
  },
  {
    title: "AI의 결과를 직접 확인합니다",
    points: [
      "Claude Code의 계획을 먼저 받아 범위와 규칙을 확인",
      "시험·빌드·팀원 리뷰·CI를 거쳐 머지",
      "실행하지 못한 검증은 이유와 함께 PR에 따로 기록",
    ],
  },
];

// 일하는 순서. 모두 프로젝트 기록에 있는 사실만 쓴다.
export const process: { title: string; text: string }[] = [
  {
    title: "문제 정의",
    text: "차곡에서는 없으면 사장님의 하루가 중간에 끊기는지를 기준으로 봤습니다.",
  },
  {
    title: "우선순위",
    text: "그 기준으로 캘린더보다 예약 변경을 먼저 하자고 제안했습니다.",
  },
  { title: "구현", text: "맡은 기능은 화면부터 DB 조회까지 함께 만듭니다." },
  { title: "측정", text: "같은 조건으로 다시 재고, 나빠진 숫자도 적습니다." },
  {
    title: "기록",
    text: "확인하지 못한 것은 이유와 함께 PR과 블로그에 남깁니다.",
  },
];

// 예: { period: "2026.08 ~ 2026.12", text: "OO 교육과정 수료" }
type ResumeItem = { period: string; text: string };

export const resume: { label: string; items: ResumeItem[] }[] = [
  // 교육과정 (학력은 적지 않는다)
  { label: "EDUCATION", items: [] },
  { label: "EXPERIENCE", items: [] },
  { label: "AWARD", items: [] },
  { label: "LICENSE", items: [] },
];

export const stack: { title: string; names: string[]; usage: string[] }[] = [
  {
    title: "Backend · Frontend",
    names: ["Java", "Spring Boot", "JPA", "React", "Next.js", "TypeScript"],
    usage: [
      "Spring Boot · JPA: 차곡의 운영 분석·재고 API, 놀이방의 수강 신청과 대기열",
      "React: 차곡의 정비 기록, 캘린더, 운영 분석 화면",
      "Next.js: 탄천런, 노스포, 컵픽",
    ],
  },
  {
    title: "Database · Infra",
    names: ["MySQL", "PostgreSQL", "Flyway", "Vercel"],
    usage: [
      "MySQL: 차곡의 첫 스키마와 인덱스, 놀이방의 잠금과 왕복 줄이기",
      "Flyway: 차곡의 스키마 변경 이력 관리",
      "운영 지표: 차곡의 취소율·노쇼율·재방문 회복률 기준을 정하고 API와 화면 구현",
      "Vercel: 탄천런, 노스포, 컵픽 배포",
    ],
  },
  {
    title: "Test · DevOps",
    names: ["GitHub Actions", "Lighthouse", "axe"],
    usage: [
      "GitHub Actions: 차곡 PR마다 첫 화면 JS·CSS 용량 검사",
      "Lighthouse · axe: 차곡 로그인 화면 성능과 접근성 측정",
    ],
  },
  {
    title: "Collaboration · AI Tools",
    names: ["GitHub Issues · PR", "Claude Code"],
    usage: [
      "GitHub: 차곡의 문서·프론트·백엔드 저장소를 이슈와 PR로 관리",
      "Claude Code: 계획 확인 → 구현 → 시험 → 리뷰 순서로 사용",
    ],
  },
];
