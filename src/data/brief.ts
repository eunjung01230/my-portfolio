// 브리프 화면에만 쓰는 짧은 말과 색. 이름, 숫자, 기술, 주소는 다른 데이터 파일에서 가져온다.
import { metrics, type Metric } from "@/data/metrics";

export const intro = {
  englishName: "Choi Eunjung",
  title: ["Product", "Engineer"],
  lead: "사용자가 막히는 지점을 찾아",
  text: "화면부터 DB까지 개선하고 결과를 측정합니다.",
};

/** 처음에 보여 줄 프로젝트 수. 순서는 projects.ts 를 따른다. */
export const featuredCount = 3;

/** 성과의 측정 조건과 짧은 이름. 숫자는 metrics.ts 에 있다. */
export const resultLabels: Record<Metric["id"], { condition: string; title: string }> = {
  lock: { condition: "요청 240건", title: "동시 요청 시 500 오류" },
  trip: { condition: "4회 평균", title: "강의 상세 응답 시간" },
  size: { condition: "로그인 화면", title: "초기 전송량" },
  axe: { condition: "axe 자동 검사", title: "접근성 위반" },
};

/** "582ms" 를 숫자와 단위로 나눈다. */
export function splitUnit(value: string) {
  const [, number, unit] = value.match(/^([\d.,]+)(.*)$/) ?? ["", value, ""];
  return { number, unit };
}

const before = (id: Metric["id"]) =>
  splitUnit(metrics.find((metric) => metric.id === id)?.before ?? "").number;
const result = (id: Metric["id"]) =>
  metrics.find((metric) => metric.id === id)?.result ?? "";

export type FolderIconName = "calendar" | "video" | "chat" | "coffee" | "timer";

export type Folder = {
  category: string;
  /** 없으면 projects.ts 의 label 을 쓴다. */
  text?: string;
  icon: FolderIconName;
  /** 앞면과 뒷면 색 */
  cover: string;
  back: string;
  /** 가운데 문서: 실제 화면의 이름 */
  screen: string;
  /** 왼쪽 문서: 개선 성과나 핵심 정책 */
  point: { title: string; key: string; memo: string };
  /** 오른쪽 문서: 직접 구현한 범위 */
  work: { title: string; items: string[] };
};

/** projects.ts 의 slug 마다 하나씩 */
export const folders: Record<string, Folder> = {
  chagok: {
    category: "CRM",
    text: "자동차 정비소 예약 관리",
    icon: "calendar",
    cover: "#bddaff",
    back: "#497de7",
    screen: "주간 예약 현황",
    point: {
      title: "500 오류",
      key: `${before("lock")} → ${result("lock")}`,
      memo: "240건 테스트",
    },
    work: { title: "예약 관리", items: ["예약 캘린더", "재배정", "차량 조회"] },
  },
  nolibang: {
    category: "LMS",
    text: "영상으로 배우는 취미 클래스",
    icon: "video",
    cover: "#d9c6ff",
    back: "#9267da",
    screen: "영상 학습 화면",
    point: {
      title: "강의 응답",
      key: result("trip"),
      memo: `기존 ${before("trip")}ms`,
    },
    work: { title: "수강 관리", items: ["분반 배정", "대기열", "재제출"] },
  },
  nospo: {
    category: "Community",
    icon: "chat",
    cover: "#ffed9e",
    back: "#eab438",
    screen: "감상 커뮤니티 홈",
    point: { title: "공개 기준", key: "진도별", memo: "회차 확인" },
    work: { title: "커뮤니티", items: ["댓글", "신고", "관리자"] },
  },
  cuppick: {
    category: "Local",
    icon: "coffee",
    cover: "#afe8d3",
    back: "#52bba2",
    screen: "카페 둘러보기",
    point: { title: "계정 관리", key: "소셜 로그인", memo: "연결 정책" },
    work: { title: "카페 탐색", items: ["도보 시간", "위치", "표본 자료"] },
  },
  tanchunrun: {
    category: "Sports",
    icon: "timer",
    cover: "#ffcbb6",
    back: "#ef8762",
    screen: "로그인 화면",
    point: { title: "세션 유지", key: "30일", memo: "소셜 로그인" },
    work: { title: "러닝 기록", items: ["시작", "진행", "종료"] },
  },
};

/** 역량 목록. group 은 evidence.ts 의 기술 묶음 이름이고, 앞의 세 기술을 보여 준다. */
export const briefSkills = [
  {
    group: "Backend",
    text: "차곡의 예약 담당자 변경 시 잠금 순서를 맞춰 교착 상태를 해결했습니다.",
  },
  {
    group: "Frontend",
    text: "차곡의 예약 캘린더와 고객·차량 관리 화면을 구현했습니다.",
  },
  {
    group: "Database",
    text: "놀이방의 강의 상세 화면에서 원격 DB 조회 횟수를 줄였습니다.",
  },
];
