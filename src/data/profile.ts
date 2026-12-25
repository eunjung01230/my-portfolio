// 표지·자기소개·경력기술서·기술 스택 내용. 비워 둔 항목은 화면에 나오지 않는다.

export const blogUrl = "https://eunjung01230.github.io/my-blog";

export const profile = {
  name: "최은정",
  // 지원 직군
  role: "풀스택 · PM · 프로덕트 엔지니어",
  headline: ["문제를 재현하고 측정해서 해결하는", "개발자 최은정입니다."],
  // 앞으로 넓혀 갈 방향 한 줄
  direction: "",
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
