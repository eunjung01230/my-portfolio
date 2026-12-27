// 프로젝트 내용의 단일 출처. 위에 있을수록 먼저 보인다.
// 사실은 my-blog 의 _data/projects.yml 과 _project_posts 글에 있는 것만 쓴다.
// detail 이 있으면 /projects/<slug>/ 상세 페이지가 생기고, 없으면 블로그로 연결된다.
import type { StaticImageData } from "next/image";
import chagokImage from "@/images/chagok.webp";
import chagokReportImage from "@/images/chagok-report.webp";
import cuppickImage from "@/images/cuppick-m.webp";
import cuppickStartImage from "@/images/cuppick-s.webp";
import nolibangImage from "@/images/nolibang.webp";
import nospoImage from "@/images/nospo.webp";
import tanchunrunImage from "@/images/tanchunrun-m.webp";

export type ProblemCase = {
  title: string;
  /** 현상: 무엇이 얼마나 문제였는지 */
  symptom: string;
  /** 원인: 측정이나 로그로 찾은 원인 */
  cause: string;
  /** 기준: 목표 수치. 미리 정한 값이 있을 때만 적는다. */
  goal?: string;
  /** worse: 나빠진 지표. 화면에 따로 표시한다. */
  results: {
    metric: string;
    before: string;
    after: string;
    note?: string;
    worse?: boolean;
  }[];
  /** 결과 화면 캡처 */
  image?: { src: StaticImageData; alt: string; caption: string };
  steps: { title: string; body: string }[];
  /** 협업: 어떻게 제안하고 합의했는지 */
  teamwork?: string;
  code?: { caption: string; body: string };
  insights: string[];
  /** 블로그 글 경로 (/projects/ 뒤). 일반 글은 / 로 시작하는 주소 전체 */
  post: string;
  pr: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  period: string;
  team: string;
  /** 팀에서 맡은 역할 */
  role: string;
  /** 직접 구현한 것 */
  work: string;
  /** 맡은 역할 밖에서 더한 것 */
  extra?: string;
  /** 상세 페이지가 없는 프로젝트의 대표 사례 */
  highlight?: { text: string; post: string };
  stack: string[];
  repo: string;
  demo?: string;
  /** 화면 창 위에 붙는 짧은 이름 */
  label: string;
  /** 화면 뒤에 깔리는 색 */
  tint: string;
  /** 실제 화면. 첫 장이 대표 화면이다. phone 은 휴대폰 틀에 넣는다. */
  screens: { src: StaticImageData; alt: string; phone?: boolean }[];
  /** 상세 페이지를 공유할 때 보이는 그림. 없으면 public/og.jpg 를 쓴다. */
  shareImage?: { url: string; alt: string };
  detail?: {
    /** 담당 범위. prs 는 "저장소#번호" */
    scope: { area: string; work: string; prs: string[] }[];
    /** 팀원이 맡은 것과 PR 수를 세는 기준 */
    scopeNote: string;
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
    role: "도메인 관리·프론트엔드 담당, 후반 형상관리 대행",
    work: "고객·차량, 정비 기록, 예약 캘린더, 운영 분석 화면",
    extra: "운영 분석·재고 API, DB 스키마, 로그인 시도 제한, 통합 검증",
    stack: ["React", "Spring Boot", "JPA", "MySQL", "Flyway"],
    repo: "https://github.com/OneMonthproJect/chagok-docs",
    label: "정비소 예약 CRM",
    tint: "#c8dfff",
    screens: [
      {
        src: chagokImage,
        alt: "차곡 예약 현황 화면. 주간 예약 캘린더와 오늘 연락할 고객 수가 보인다",
      },
      {
        src: chagokReportImage,
        alt: "차곡 운영 분석 화면. 비율 옆에 분모가 함께 보인다",
      },
    ],
    shareImage: {
      url: "og-note.jpg",
      alt: "막힌 곳을 찾아 끝까지 고칩니다. 차곡 예약 현황 화면",
    },
    detail: {
      scope: [
        {
          area: "프론트엔드",
          work: "공통 통신 모듈, 고객·차량, 정비 기록, 예약 캘린더, 방문 접수와 담당 재배정, 운영 분석 화면",
          prs: ["chagok-frontend#13", "chagok-frontend#54", "chagok-frontend#201"],
        },
        {
          area: "도메인·기획",
          work: "정비 주기 규칙과 경계값 검증, 부딪치는 정책의 선택지 정리, 문서와 구현 대조",
          prs: ["chagok-docs#266", "chagok-docs#199"],
        },
        {
          area: "백엔드 (추가)",
          work: "JWT 인증 기반, 운영 브리핑·분석과 재고 API, 로그인 시도 제한, 교착 상태 해결",
          prs: ["chagok-backend#16", "chagok-backend#205", "chagok-backend#247"],
        },
        {
          area: "DB (추가)",
          work: "첫 스키마, 확장 스키마, 조회 인덱스와 중복 방지 제약",
          prs: ["chagok-backend#5", "chagok-backend#254", "chagok-backend#306"],
        },
        {
          area: "검증·형상관리 (추가)",
          work: "최종 통합 검증 진행과 결과 문서, 11월 30일부터 12월 8일까지 형상관리 대행",
          prs: ["chagok-docs#416", "chagok-docs#270"],
        },
      ],
      scopeNote:
        "예약 등록·변경 화면, 로그인 API, 예약 중복을 막는 잠금은 팀원이 구현했습니다. 세 저장소에서 머지된 PR 656개 중 392개를 올렸고, 문서와 릴리스 PR도 포함한 수입니다. 구현에는 Claude Code를 함께 썼습니다.",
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
              worse: true,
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
        {
          title: "사장님의 하루가 끊기지 않는 순서로 우선순위를 제안했습니다",
          symptom:
            "하고 싶은 기능이 늘 남은 시간보다 많았습니다. 이미 만든 화면도 로그인에서 그림만 약 2.5MB를 받았고, 목록을 못 불러왔을 뿐인데 저장됐는지 확인하라고 안내했습니다.",
          cause:
            "기능의 크기나 눈에 띄는 정도로는 순서를 가를 수 없었습니다. 예약, 정비 기록, 점검 시기 계산, 연락으로 이어지는 고리에서 하나라도 빠지면 다음 날 연락할 고객이 비거나 틀립니다.",
          goal: "없으면 사장님의 하루가 중간에 끊기는가",
          results: [
            {
              metric: "로그인 화면이 처음 받는 그림",
              before: "2,488,222B",
              after: "168,062B",
            },
            {
              metric: "로그인·홈 그림 세 장",
              before: "3,976,376B",
              after: "296,404B",
            },
            {
              metric: "목록 조회 실패 안내",
              before: "저장 여부를 확인하라고 함",
              after: "조회 실패만 안내",
            },
          ],
          steps: [
            {
              title: "캘린더보다 예약 변경을 먼저",
              body: "예약 변경이 없으면 통화 중에 일이 막히지만, 캘린더가 없어도 오늘 예약 목록으로 일할 수 있습니다. 예약 변경을 핵심으로 앞당기고 캘린더는 뒤로 미루자고 제안했습니다. 핵심 고리는 11월 26일 통합 검증을 통과했습니다.",
            },
            {
              title: "새 기능보다 틀린 말을 하는 화면을 먼저",
              body: "검색 결과와 검색창이 어긋나는 문제, 눌러도 결과가 같은 다시 시도 버튼을 고쳤습니다. 저장 응답이 끊기면 자동으로 다시 보내지 않고, 저장됐는지 먼저 확인하게 했습니다.",
            },
            {
              title: "넘긴 것에는 이유와 다른 길을 기록",
              body: "중복 저장을 완전히 막으려면 새 테이블과 재검증이 필요해 후속으로 넘겼습니다. 후속 목록에 이유와 완료 기준을 적고, 운영 배포 전 필수로 표시했습니다.",
            },
          ],
          teamwork:
            "고객 목록에 점검 상태 필터를 넣자고 요청했지만, PM은 꼬리표로 확인할 수 있고 일정과 부딪힌다며 만들지 않기로 했습니다. 중복 저장 방지를 후속으로 넘기는 안은 제가 요청했고 PM이 승인했습니다.",
          insights: [
            "실제 정비소를 인터뷰하지 못했습니다. 공개 자료로 가정한 사용자를 기준으로 정한 순서라, 실제 사장님의 하루가 이 순서로 도는지부터 확인해야 합니다.",
            "사용자가 확인하고도 다시 저장하면 기록이 중복됩니다. 완전히 막으려면 서버가 같은 요청을 알아봐야 합니다.",
          ],
          post: "chagok/18-user-flow-priority/",
          pr: "https://github.com/OneMonthproJect/chagok-docs/pull/413",
        },
        {
          title: "믿을 수 있는 숫자만 보여 주는 운영 분석을 만들었습니다",
          symptom:
            "예약이 0건일 때 취소율을 0%로 보여 주면 취소가 없었다는 뜻으로 읽힙니다. 예약 몇 건만으로 특정 요일이 한가하다고 말하면 우연이 경향처럼 보입니다.",
          cause:
            "비율마다 분모와 관찰 기간이 다른데, 이를 정하지 않으면 같은 기록에서도 다른 숫자가 나옵니다. 처음에는 서버가 건수만 주는 칸도 있어, 화면에서 비율을 다시 계산해야 했습니다.",
          goal: "계산할 수 없거나 표본이 부족하면 단정하지 않는다",
          results: [
            {
              metric: "비율 계산",
              before: "일부는 건수만 제공",
              after: "서버가 비율까지 제공",
            },
            {
              metric: "날짜 범위를 넘는 조회",
              before: "500",
              after: "400",
              note: "기간을 받는 API 네 개의 검사를 한 곳으로 모음",
            },
          ],
          image: {
            src: chagokReportImage,
            alt: "차곡 운영 분석 화면. 예약 24건, 취소율 12.5퍼센트, 노쇼율 20퍼센트와 각 비율의 분모가 함께 보인다",
            caption: "비율 옆에 분모를 함께 표시한 최종 화면. 시연용 가상 데이터입니다.",
          },
          steps: [
            {
              title: "지표마다 분모 정하기",
              body: "취소율은 기간 안의 모든 예약으로 나눕니다. 노쇼율은 취소를 뺀 지난 예약으로만 나눕니다. 아직 오지 않은 날의 예약은 노쇼일 수 없기 때문입니다.",
            },
            {
              title: "모르는 것을 모른다고 표시",
              body: "분모가 0이면 비율을 비워 두고, 취소를 뺀 예약이 10건 미만이면 경향을 말하지 않습니다. 노쇼 뒤 30일이 지나지 않은 고객은 관찰 중으로 따로 세어, 재방문 회복률이 실제보다 낮게 보이지 않게 했습니다.",
            },
            {
              title: "검증",
              body: "관찰 기간과 표본 수의 경계값을 시험했습니다. 최종 통합 검증에서는 통계 기대값 6,995건 중 불일치가 0건이었습니다.",
            },
          ],
          insights: [
            "비율과 분모를 함께 보여 주면 사용자가 숫자를 얼마나 믿을지 스스로 판단할 수 있습니다.",
            "시연용 데이터로만 확인했습니다. 이 지표가 실제 정비소의 결정에 도움이 되는지는 아직 알지 못합니다.",
          ],
          post: "chagok/05-report-metrics/",
          pr: "https://github.com/OneMonthproJect/chagok-backend/pull/243",
        },
        {
          title: "눈으로 넘긴 접근성 위반 53건을 찾아 0건으로 줄였습니다",
          symptom:
            "단위 시험은 모두 통과했지만, 브라우저에서 접근성 자동 검사(axe)를 돌리자 위반이 53건 나왔습니다. 눈으로 볼 때는 넘어갔던 것들입니다.",
          cause:
            "작은 글자와 회색 배지의 색이 배경과 충분히 구분되지 않았습니다. 메뉴와 카드에는 설명을 따로 붙여, 화면에 보이는 글자와 화면 낭독기가 읽는 이름이 어긋났습니다.",
          results: [
            {
              metric: "axe 위반",
              before: "53건",
              after: "0건",
              note: "WCAG 2.0·2.1 A·AA와 권장 규칙 기준",
            },
            { metric: "회색 배지 글자 대비", before: "4.24:1", after: "5.12:1" },
            {
              metric: "로그인 작은 글자 대비",
              before: "3.26:1",
              after: "4.59:1",
              note: "WCAG AA 기준은 4.5:1",
            },
          ],
          steps: [
            {
              title: "보이는 글자를 이름에 그대로",
              body: "이름을 통째로 새로 적는 대신, 보이는 글자는 두고 부족한 말만 숨겨서 덧붙였습니다. 화면에 보이는 대로 말해도 음성 명령이 메뉴를 찾을 수 있게 하기 위해서입니다.",
            },
            {
              title: "키보드로 메뉴 건너뛰기",
              body: "첫 Tab에 본문 바로가기가 나타나, 메뉴를 하나씩 지나지 않고 본문으로 갑니다. 평소에는 보이지 않아 화면 디자인은 그대로입니다.",
            },
            {
              title: "다시 생기지 않게 막기",
              body: "11개 화면에서 위반이 하나라도 나오면 실패하는 검사를 CI에 넣었습니다. 이 검사가 고치기 전 코드에서 실패하는 것도 확인했습니다.",
            },
          ],
          teamwork:
            "CI를 바꾸지 않는다는 팀 결정과 달라서, 넣을지와 시점을 PR 맨 위에 적어 물었습니다. 팀원이 사후 리뷰를 조건으로 동의한 뒤 머지했습니다.",
          code: {
            caption: "메뉴 건수: 보이는 숫자는 두고 부족한 말만 숨김",
            body: `// 화면: 예약 현황 3
// 이름: 예약 현황, 오늘 예약 3건

<span className="visually-hidden">
  , {c.label}{" "}
</span>
<span className="menu-count">
  {c.value}
</span>
<span className="visually-hidden">
  {c.unit}
</span>`,
          },
          insights: [
            "도움이 되라고 붙인 이름이 오히려 화면과 어긋날 수 있습니다. 새로 적기 전에 보이는 글자부터 살립니다.",
            "자동 검사 0건이 접근성 완료를 뜻하지는 않습니다. NVDA, VoiceOver 같은 화면 낭독기로는 아직 확인하지 못했습니다.",
          ],
          post: "/frontend/2026/12/09/keyboard-and-screen-reader.html",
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
    role: "수강·과제·영상 기능과 성능·검증 담당",
    work: "수강 신청과 대기열, 과제 제출·재제출, 영상 구간 재생과 이어보기",
    stack: ["Spring Boot", "JPA", "Spring Security", "Thymeleaf", "MySQL"],
    repo: "https://github.com/Bug-girllim/Nolibang",
    label: "취미 학습 LMS",
    tint: "#ecd9b4",
    screens: [
      {
        src: nolibangImage,
        alt: "놀이방 차시 영상 학습 화면. 영상 플레이어와 차시별 진도가 보인다",
      },
    ],
    shareImage: {
      url: "og-nolibang.jpg",
      alt: "막힌 곳을 찾아 끝까지 고칩니다. 놀이방 차시 영상 학습 화면",
    },
    detail: {
      scope: [
        {
          area: "수강",
          work: "수강 신청, 분반 자동 배정, 대기열과 자동 확정, 취소",
          prs: ["Nolibang#28"],
        },
        {
          area: "과제·작품",
          work: "최종 과제 제출·수정·재제출, 작품 등록과 성장 기록",
          prs: ["Nolibang#35", "Nolibang#40"],
        },
        {
          area: "영상",
          work: "구간 재생, 강사·관리자 영상 업로드, 이어보기",
          prs: ["Nolibang#81", "Nolibang#135"],
        },
        {
          area: "성능·검증",
          work: "반복 조회 묶기, 원격 DB 왕복 줄이기, 실제 요청으로 기능 점검과 버그 수정",
          prs: ["Nolibang#106", "Nolibang#116", "Nolibang#150"],
        },
      ],
      scopeNote:
        "강사의 과제 평가와 수료 처리, 작품 게시판, 알림과 문의는 팀원이 만들었습니다. 영상 화면과 진도 계산의 첫 버전도 팀원이 만들었고, 그 위에 구간 재생과 이어보기를 더했습니다. 구현과 검증에는 Claude Code를 함께 썼습니다.",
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
    work: "진도별 공개 규칙, 글·댓글, 신고와 관리자 화면 (로그인은 시연 사용자 전환)",
    highlight: {
      text: "잠긴 글은 가리지 않고 조회에서 뺐습니다",
      post: "nospo/01-progress-rule/",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    repo: "https://github.com/eunjung01230/NoSpo",
    demo: "https://nospo.vercel.app",
    label: "스포일러 없는 감상 커뮤니티",
    tint: "#3a302c",
    screens: [
      {
        src: nospoImage,
        alt: "노스포 홈 화면. 다 본 사람 말고, 나만큼 본 사람들과라는 문구가 보인다",
      },
    ],
  },
  {
    slug: "cuppick",
    name: "컵픽",
    summary: "카페 스탬프와 쿠폰을 모아 지금 갈 카페를 고르도록 돕는 서비스",
    period: "2026.09.16 ~ 2026.09.23",
    team: "개인",
    role: "기획·디자인·DB·인증·화면",
    work: "소셜 로그인, DB 설계, 시작·둘러보기 화면 (지도와 매장은 표본 데이터, 혜택 저장은 미구현)",
    highlight: {
      text: "이메일이 같아도 계정을 합치지 않았습니다",
      post: "cuppick/02-account-identity/",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
    repo: "https://github.com/eunjung01230/CupPick",
    demo: "https://cup-pick.vercel.app",
    label: "카페 혜택을 모아 고르는 서비스",
    tint: "#e9d6b6",
    screens: [
      {
        src: cuppickImage,
        alt: "컵픽 둘러보기 홈. 지도 위에 카페별 도보 시간이 보인다",
        phone: true,
      },
      { src: cuppickStartImage, alt: "컵픽 시작 화면", phone: true },
    ],
  },
  {
    slug: "tanchunrun",
    name: "탄천런",
    summary: "탄천을 달린 기록을 남기는 러닝 웹 서비스",
    period: "2026.09.08 ~ 2026.09.21",
    team: "4인 팀",
    role: "인증·세션 백엔드와 화면 담당",
    work: "Google·Kakao 로그인, 30일 세션, 러닝 시작·진행과 설정 화면",
    highlight: {
      text: "키보드로도 러닝을 끝낼 수 있게 고쳤습니다",
      post: "tanchunrun/10-keyboard-finish/",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
    repo: "https://github.com/NextComm1T/tanchunrun",
    demo: "https://tanchunrun.vercel.app",
    label: "탄천 러닝 기록 서비스",
    tint: "#bfe2fb",
    screens: [
      {
        src: tanchunrunImage,
        alt: "탄천런 로그인 화면. 달리는 수달과 탄천에서 함께 달려요라는 문구가 보인다",
        phone: true,
      },
    ],
  },
];

export function findProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`없는 프로젝트: ${slug}`);
  return project;
}
