// 소개·일하는 순서·경력기술서 내용. 역량과 기술은 evidence.ts 에 있다. 비워 둔 항목은 화면에 나오지 않는다.

export const blogUrl = "https://eunjung01230.github.io/my-blog";

export const profile = {
  name: "최은정",
  brand: "Aven",
  role: "프로덕트 엔지니어",
  // 함께 지원하는 직군. 첫 화면에 나온다.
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
  // 첫 화면 아래의 기본 정보. 졸업과 수료 전이므로 예정과 기간으로 적는다.
  facts: [
    { label: "학력", text: "을지대학교 의료IT학과", note: "2027.02 졸업 예정" },
    {
      label: "주력 기술",
      text: "Java · Spring Boot · React · TypeScript · MySQL",
      note: "",
    },
    {
      label: "교육",
      text: "을지대 × 원티드 포텐업",
      note: "2026.08 ~ 2027.02",
    },
    { label: "관심 분야", text: "금융 IT · 업무 시스템 · B2B SaaS", note: "" },
  ],
};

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

// 예: { period: "2026.12", text: "OO 자격 취득" }. 학력과 교육은 profile.facts 에 있다.
type ResumeItem = { period: string; text: string };

export const resume: { label: string; items: ResumeItem[] }[] = [
  { label: "EXPERIENCE", items: [] },
  { label: "AWARD", items: [] },
  { label: "LICENSE", items: [] },
];
