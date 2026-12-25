// 프로젝트 내용의 단일 출처. 위에 있을수록 먼저 보인다.
// 사실은 my-blog 의 _data/projects.yml 과 _project_posts 글에 있는 것만 쓴다.
// detail 이 있으면 /projects/<slug>/ 상세 페이지가 생기고, 없으면 블로그로 연결된다.
import type { StaticImageData } from "next/image";
import chagokImage from "@/images/chagok.png";
import cuppickImage from "@/images/cuppick.png";
import nolibangImage from "@/images/nolibang.png";
import nospoImage from "@/images/nospo.png";

export type ProblemCase = {
  title: string;
  /** 현상: 무엇이 얼마나 문제였는지 */
  symptom: string;
  /** 원인: 측정이나 로그로 찾은 원인 */
  cause: string;
  /** 기준: 목표 수치. 미리 정한 값이 있을 때만 적는다. */
  goal?: string;
  results: { metric: string; before: string; after: string; note?: string }[];
  steps: { title: string; body: string }[];
  /** 협업: 어떻게 제안하고 합의했는지 */
  teamwork?: string;
  code?: { caption: string; body: string };
  insights: string[];
  /** 블로그 글 경로 (/projects/ 뒤) */
  post: string;
  pr: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  period: string;
  team: string;
  role: string;
  stack: string[];
  repo: string;
  demo?: string;
  image?: { src: StaticImageData; alt: string };
  detail?: {
    achievements: string[];
    constraints: { label: string; text: string }[];
    cases: ProblemCase[];
  };
};

export const projects: Project[] = [
  {
    slug: "chagok",
    name: "차곡",
    summary: "정비 이력을 쌓아 다음 정비할 때를 알려 주는 정비소 예약 CRM",
    period: "2026.11.19 ~ 2026.12.09",
    team: "5인 팀",
    role: "기획부터 프론트·백엔드·DB·보안·검증까지 참여",
    stack: ["React", "Spring Boot", "JPA", "MySQL", "Flyway"],
    repo: "https://github.com/OneMonthproJect/chagok-docs",
    image: {
      src: chagokImage,
      alt: "차곡 예약 현황 화면. 주간 예약 캘린더와 오늘 연락할 고객 수가 보인다",
    },
    detail: {
      achievements: [
        "교착 상태 해결: 같은 조건 240요청에서 500 오류 7건 → 0건",
        "로그인 화면 전송량: 624,592B → 307,203B (50.8% 감소)",
        "접근성 자동 검사(axe) 위반: 53건 → 0건",
      ],
      constraints: [
        { label: "규모", text: "직원 1~5명인 작은 정비소를 대상으로 설계" },
        { label: "기간·인원", text: "5인 팀, 개발에 쓸 수 있는 시간은 사실상 1주" },
        {
          label: "포기한 것",
          text: "고객용 앱, 문자 자동 발송, 결제·매출 분석",
        },
      ],
      cases: [
        {
          title: "잠금 순서를 맞춰 동시 요청의 교착 상태를 없앴습니다",
          symptom:
            "담당자 변경, 예약 등록, 운영시간 저장을 6개씩 20라운드 동시에 보내자 운영시간 저장이 500 오류로 7건 실패했습니다.",
          cause:
            "담당자만 바꾸는 요청이 정비소 행을 먼저 잠그지 않았습니다. 변경 이력을 저장할 때 외래 키가 정비소에 공유 잠금을 걸어, 다른 요청과 잠금 순서가 반대가 됐습니다.",
          results: [
            {
              metric: "500 오류",
              before: "7건",
              after: "0건",
              note: "같은 조건 240요청, 일회용 MySQL 8.0.46",
            },
          ],
          steps: [
            {
              title: "잠금 순서 통일",
              body: "직원 행을 잠그는 요청이면 정비소부터 잠그도록 검사 조건과 잠금 조건을 나눴습니다. 응답을 409로 바꾸는 방법은 모든 저장 API의 뜻이 넓어져 뒤로 미뤘습니다.",
            },
            {
              title: "매번 교착이 생기는 시험 작성",
              body: "운에 맡기지 않도록 세 요청이 차례로 기다리는 상황을 고정했습니다. 수정 전 코드에서는 실패하고 수정 후에는 통과합니다.",
            },
            {
              title: "검증",
              body: "처음 오류가 났던 조건으로 다시 보냈고, 다른 조합을 더한 2,085요청에서도 500 오류와 교착은 0건이었습니다.",
            },
          ],
          teamwork:
            "코드 동결 직전이라 원인만 없애고 응답은 그대로 두는 안을 추천했고, PM이 승인했습니다.",
          code: {
            caption: "담당자 변경: 검사와 잠금의 조건을 분리",
            body: `boolean locksStaff = reservedAt != null
    || countChanged || newAssignee != null;

if (locksStaff) {
    // 직원을 잠글 거라면 정비소부터
    businessHours.lockForBooking(shopId);
}
if (hoursCheck) {
    // 검사 범위는 그대로
    requireWithinBusinessHours(...);
}`,
          },
          insights: [
            "잠금을 넣을 때는 다른 요청과 순서가 같은지, 외래 키가 거는 잠금까지 셌는지 함께 확인합니다.",
            "다른 경로에서 교착이 나면 지금도 응답은 500입니다. 7,750요청 규모와 20~30분 혼합 부하 시험은 아직 하지 못했습니다.",
          ],
          post: "chagok/11-lock-order-deadlock/",
          pr: "https://github.com/OneMonthproJect/chagok-backend/pull/318",
        },
        {
          title: "화면별로 코드를 나눠 로그인 전송량을 절반으로 줄였습니다",
          symptom:
            "입력 칸 두 개와 그림뿐인 로그인 화면이 약 625KB를 받고 있었습니다.",
          cause:
            "운영 분석과 재고 화면의 코드까지 한 번에 받았고, 그림이 컸고, 글꼴을 외부 서버에서 받았습니다.",
          results: [
            { metric: "전송량", before: "624,592B", after: "307,203B" },
            { metric: "LCP", before: "3,534ms", after: "3,011ms" },
            {
              metric: "FCP",
              before: "2,555ms",
              after: "2,784ms",
              note: "나빠진 지표. Lighthouse 모바일, 로컬 측정 중앙값 (전 9회, 후 3회)",
            },
          ],
          steps: [
            {
              title: "받는 양 줄이기",
              body: "코드를 화면별로 나누고, 그림은 WebP로 바꾸고, 글꼴은 같은 서버에서 제공했습니다.",
            },
            {
              title: "다시 커지지 않게 막기",
              body: "첫 화면 JS 130kB, CSS 25kB를 넘으면 실패하는 검사를 CI에 넣었습니다.",
            },
            {
              title: "검증",
              body: "개선 전과 코드 동결 시점을 같은 화면에서 비교했습니다. 접근성 자동 검사 위반도 53건에서 0건으로 줄였습니다.",
            },
          ],
          teamwork:
            "캐시 도입과 CI 변경은 팀 규칙과 달라서, 결정이 필요한 것으로 PR 맨 위에 적고 PM의 판단을 받았습니다.",
          insights: [
            "FCP가 229ms 늘어난 원인은 아직 찾지 못했습니다. 두 시점 사이의 변경을 하나씩 되돌려 재야 합니다.",
            "성능 점수만 적었다면 나빠진 지표를 놓쳤을 것입니다.",
          ],
          post: "chagok/08-frontend-performance/",
          pr: "https://github.com/OneMonthproJect/chagok-frontend/pull/298",
        },
      ],
    },
  },
  {
    slug: "nolibang",
    name: "놀이방",
    summary: "강의 영상, 과제 평가, 작품 공유를 하나로 이은 취미 LMS",
    period: "2026.11.09 ~ 2026.11.12",
    team: "4인 팀",
    role: "수강·과제·영상 기능과 성능·검증",
    stack: ["Spring Boot", "JPA", "Spring Security", "Thymeleaf", "MySQL"],
    repo: "https://github.com/Bug-girllim/Nolibang",
    image: {
      src: nolibangImage,
      alt: "놀이방 차시 영상 학습 화면. 영상 플레이어와 차시별 진도가 보인다",
    },
    detail: {
      achievements: [
        "강의 상세 응답: 3,286ms → 582ms",
        "홈 응답: 1,030ms → 19ms",
        "강의 목록 쿼리: 25번 → 11번",
      ],
      constraints: [
        { label: "기간·인원", text: "4인 팀, 개발 기간 나흘" },
        {
          label: "기술·자원",
          text: "팀이 함께 쓰는 원격 DB, 한 번 다녀오는 데 115~150ms",
        },
      ],
      cases: [
        {
          title: "원격 DB와 오가는 횟수를 줄여 강의 상세를 빠르게 했습니다",
          symptom:
            "쿼리 수를 줄인 뒤에도 원격 DB에 연결하면 강의 상세가 3초 넘게 걸렸습니다.",
          cause:
            "DB까지 한 번 다녀오는 데 115~150ms가 걸렸습니다. 쿼리 말고도 연결 확인, 트랜잭션 설정, 커밋이 매번 오가고 있었습니다.",
          results: [
            { metric: "강의 상세", before: "3,286ms", after: "582ms" },
            {
              metric: "홈",
              before: "1,030ms",
              after: "19ms",
              note: "원격 DB, 비회원 화면 4회 평균",
            },
          ],
          steps: [
            {
              title: "원인 좁히기",
              body: "공유기까지는 10ms 정도, DB를 쓰지 않는 로그인 화면은 40ms 안팎이었습니다. 네트워크와 서버 코드를 제외하고 DB 왕복을 원인으로 좁혔습니다.",
            },
            {
              title: "왕복 줄이기",
              body: "커넥션 풀에서 auto-commit을 처음부터 끄고, 연결 확인 간격을 0.5초에서 30초로 늘리고, 정원과 대기 인원 조회를 쿼리 하나로 합쳤습니다.",
            },
            {
              title: "취미 목록 캐시",
              body: "자주 읽고 거의 바뀌지 않는 목록만 캐시했습니다. 다른 팀원 PC에서 바꾼 값도 1분 안에 보이도록 유지 시간을 짧게 잡았습니다.",
            },
          ],
          insights: [
            "남은 582ms는 꼭 필요한 쿼리의 왕복입니다. 더 줄이려면 DB를 가까운 곳으로 옮겨야 합니다.",
            "로그인 뒤의 화면은 직접 재지 못했습니다.",
          ],
          post: "nolibang/03-db-round-trip/",
          pr: "https://github.com/Bug-girllim/Nolibang/pull/116",
        },
      ],
    },
  },
  {
    slug: "nospo",
    name: "노스포",
    summary: "내가 본 만큼만 열리는, 스포일러 없는 감상 커뮤니티",
    period: "2026.09.23",
    team: "개인",
    role: "기획·화면·서버·DB·배포",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    repo: "https://github.com/eunjung01230/NoSpo",
    demo: "https://nospo.vercel.app",
    image: {
      src: nospoImage,
      alt: "노스포 홈 화면. 다 본 사람 말고, 나만큼 본 사람들과라는 문구가 보인다",
    },
  },
  {
    slug: "cuppick",
    name: "컵픽",
    summary:
      "카페 스탬프와 쿠폰을 모아 지금 갈 카페를 고르도록 돕는 서비스 (일부 화면은 표본 데이터)",
    period: "2026.09.16 ~ 2026.09.23",
    team: "개인",
    role: "기획·디자인·DB·인증·화면",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
    repo: "https://github.com/eunjung01230/CupPick",
    demo: "https://cup-pick.vercel.app",
    image: { src: cuppickImage, alt: "컵픽의 스플래시, 시작 화면, 둘러보기 홈" },
  },
  {
    slug: "tanchunrun",
    name: "탄천런",
    summary: "탄천을 달린 기록을 남기는 러닝 웹 서비스",
    period: "2026.09.08 ~ 2026.09.21",
    team: "4인 팀",
    role: "인증·세션 백엔드와 화면",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
    repo: "https://github.com/NextComm1T/tanchunrun",
    demo: "https://tanchunrun.vercel.app",
  },
];
