// 핵심 역량, 기술 스택, AI 협업의 내용과 근거.
// 문제 해결 사례는 projects.ts 의 cases 를 번호로 가리킨다. PR 과 블로그 주소를 여기에 다시 적지 않는다.

/** 근거 위치. 화면에서는 lib/links.ts 의 sourceLinks 가 링크로 바꾼다. */
export type Source = {
  /** projects.ts 의 사례: [프로젝트 slug, 몇 번째]. PR 과 블로그 글이 함께 따라온다. */
  case?: [slug: string, number: number];
  /** "저장소#번호". 저장소 이름은 lib/links.ts 에 있다. */
  pr?: string;
  /** 블로그 프로젝트 글 경로 (/projects/ 뒤) */
  post?: string;
};

export type Skill = {
  title: string;
  text: string;
  proofs: { slug: string; title: string; result: string; source: Source }[];
};

export const skills: Skill[] = [
  {
    title: "데이터 정합성과 동시성",
    text: "동시에 들어온 요청을 재현하고, 잠금 순서와 트랜잭션 범위를 확인합니다.",
    proofs: [
      {
        slug: "chagok",
        title: "담당자 변경에서 생긴 교착 상태 해결",
        result: "같은 조건 240요청에서 500 오류 7건 → 0건",
        source: { case: ["chagok", 1] },
      },
      {
        slug: "nolibang",
        title: "정원을 넘지 않는 수강 신청과 대기열",
        result:
          "자격 확인보다 분반 잠금을 먼저 잡도록 순서를 바꿨습니다. 실제 동시 요청 시험은 남은 과제입니다.",
        source: { pr: "Nolibang#28", post: "nolibang/01-enrollment-lock/" },
      },
    ],
  },
  {
    title: "성능 분석과 최적화",
    text: "느린 구간을 나눠 재며 원인을 좁히고, 나빠진 지표도 함께 봅니다.",
    proofs: [
      {
        slug: "nolibang",
        title: "원격 DB 왕복을 줄여 강의 상세 개선",
        result: "응답 시간 3,286ms → 582ms",
        source: { case: ["nolibang", 1] },
      },
      {
        slug: "chagok",
        title: "화면별 코드 분할과 용량 검사",
        result: "로그인 화면 전송량 50.8% 감소, FCP는 229ms 증가",
        source: { case: ["chagok", 2] },
      },
    ],
  },
  {
    title: "서비스 기획과 업무 분석",
    text: "업무가 어디서 끊기는지를 기준으로 범위와 순서를 정합니다.",
    proofs: [
      {
        slug: "chagok",
        title: "캘린더보다 예약 변경을 먼저 제안",
        result: "통화 중에 일이 막히는 기능을 핵심 범위로 앞당겼습니다.",
        source: { case: ["chagok", 3] },
      },
      {
        slug: "chagok",
        title: "서로 부딪치는 정책의 선택지 정리",
        result:
          "중복 예약 금지와 범위 동결을 비교해 지금 고치자고 제안했고, 승인 뒤 팀원이 구현했습니다.",
        source: { post: "chagok/19-conflicting-requirements/" },
      },
    ],
  },
  {
    title: "데이터 분석과 지표 설계",
    text: "분모와 관찰 기간부터 정하고, 표본이 부족하면 단정하지 않습니다.",
    proofs: [
      {
        slug: "chagok",
        title: "취소율·노쇼율·재방문 회복률 기준 설계",
        result: "최종 검증에서 통계 기대값 6,995건 중 불일치 0건 (시연용 데이터)",
        source: { case: ["chagok", 4] },
      },
      {
        slug: "chagok",
        title: "운영 브리핑과 분석 화면",
        result: "정한 지표를 조회 API부터 탭과 그래프까지 이어서 구현했습니다.",
        source: { pr: "chagok-frontend#201", post: "chagok/05-report-metrics/" },
      },
    ],
  },
  {
    title: "사용자 경험과 품질",
    text: "막히면 빠져나갈 수 없는 곳부터 고치고, 다시 생기지 않게 검사합니다.",
    proofs: [
      {
        slug: "chagok",
        title: "접근성 자동 검사 위반 정리",
        result: "axe 위반 53건 → 0건. 화면 낭독기로는 아직 확인하지 못했습니다.",
        source: {
          pr: "chagok-frontend#298",
          post: "chagok/08-frontend-performance/",
        },
      },
      {
        slug: "tanchunrun",
        title: "키보드로도 끝낼 수 있는 러닝 종료",
        result: "밀기 전용이던 버튼을 키보드로 열되, 두 번 눌러야 종료되게 했습니다.",
        source: { pr: "tanchunrun#128", post: "tanchunrun/10-keyboard-finish/" },
      },
    ],
  },
  {
    title: "협업과 프로젝트 관리",
    text: "결정한 이유와 남은 일을 기록해 다음 사람이 이어받을 수 있게 합니다.",
    proofs: [
      {
        slug: "chagok",
        title: "코드 동결 전 최종 통합 검증 진행",
        result:
          "결함은 재현한 뒤 고치고, 다시 검증할 시간이 없는 수정은 이유를 적어 후속으로 넘겼습니다.",
        source: { pr: "chagok-docs#416", post: "chagok/17-final-verification/" },
      },
      {
        slug: "chagok",
        title: "릴리스에서 난 22개 파일 충돌 해결",
        result: "파일을 하나씩 고르는 대신 Squash로 끊긴 브랜치 이력을 이었습니다.",
        source: {
          pr: "chagok-frontend#100",
          post: "chagok/04-squash-and-pr-check/",
        },
      },
    ],
  },
];

export type Tech = {
  name: string;
  uses: { slug: string; text: string; source?: Source }[];
};

// 프로젝트에서 실제로 쓴 기술만 적는다. 학습만 한 기술은 블로그에 있다.
export const stack: { title: string; items: Tech[] }[] = [
  {
    title: "Backend",
    items: [
      {
        name: "Java",
        uses: [
          {
            slug: "chagok",
            text: "예약이 차지하는 칸을 반열린 구간으로 계산해 겹침 판정",
            source: { post: "chagok/07-reservation-slots/" },
          },
          {
            slug: "nolibang",
            text: "수강 자격과 분반 배정 규칙 구현",
            source: { pr: "Nolibang#28" },
          },
        ],
      },
      {
        name: "Spring Boot",
        uses: [
          {
            slug: "chagok",
            text: "운영 분석·재고 API 구현, 담당자 변경의 교착 상태 해결",
            source: { case: ["chagok", 1] },
          },
          {
            slug: "nolibang",
            text: "영상 구간 재생. 잘못된 범위에 약 6MB를 보내던 416 응답을 본문 없이 수정",
            source: {
              pr: "Nolibang#135",
              post: "nolibang/02-video-range-progress/",
            },
          },
        ],
      },
      {
        name: "Spring Data JPA",
        uses: [
          {
            slug: "nolibang",
            text: "분반 행을 먼저 잠그는 수강 신청과 대기자 자동 확정",
            source: { pr: "Nolibang#28", post: "nolibang/01-enrollment-lock/" },
          },
          {
            slug: "nolibang",
            text: "반복 조회를 묶어 강의 목록 쿼리 25번 → 11번",
            source: { pr: "Nolibang#106" },
          },
        ],
      },
      {
        name: "Spring Security",
        uses: [
          {
            slug: "chagok",
            text: "JWT 인증 기반과 로그인 시도 제한",
            source: {
              pr: "chagok-backend#201",
              post: "chagok/12-login-attempt-limit/",
            },
          },
          {
            slug: "nolibang",
            text: "비밀번호가 틀리면 계정 상태를 알 수 없도록 로그인 안내 수정",
            source: { pr: "Nolibang#126", post: "nolibang/04-checklist-bugs/" },
          },
        ],
      },
    ],
  },
  {
    title: "Frontend",
    items: [
      {
        name: "React",
        uses: [
          {
            slug: "chagok",
            text: "고객·차량, 정비 기록, 예약 캘린더, 운영 분석 화면 구현",
            source: { pr: "chagok-frontend#201", post: "chagok/14-ux-redesign/" },
          },
          {
            slug: "chagok",
            text: "화면별 코드 분할로 로그인 전송량 감소",
            source: { case: ["chagok", 2] },
          },
        ],
      },
      {
        name: "Next.js",
        uses: [
          {
            slug: "nospo",
            text: "잠긴 글을 화면에서 가리지 않고 서버 조회에서 제외",
            source: { post: "nospo/01-progress-rule/" },
          },
          {
            slug: "tanchunrun",
            text: "소셜 로그인과 세션, 러닝 진행 화면 구현",
            source: { pr: "tanchunrun#92" },
          },
          { slug: "cuppick", text: "시작 화면과 둘러보기 화면 구현" },
        ],
      },
      {
        name: "TypeScript",
        uses: [
          {
            slug: "cuppick",
            text: "로그인 수단과 사용자를 나눈 계정 구조 구현",
            source: { pr: "CupPick#6", post: "cuppick/02-account-identity/" },
          },
          {
            slug: "tanchunrun",
            text: "러닝 시작과 이어 하기, 러닝 중 로그아웃 차단",
            source: { pr: "tanchunrun#95" },
          },
        ],
      },
    ],
  },
  {
    title: "Database",
    items: [
      {
        name: "MySQL",
        uses: [
          {
            slug: "chagok",
            text: "첫 스키마 설계, 조회 인덱스와 중복 방지 제약 추가",
            source: { pr: "chagok-backend#306", post: "chagok/10-first-schema/" },
          },
          {
            slug: "nolibang",
            text: "원격 DB와 오가는 횟수를 줄여 응답 시간 단축",
            source: { case: ["nolibang", 1] },
          },
        ],
      },
      {
        name: "PostgreSQL",
        uses: [
          {
            slug: "cuppick",
            text: "사용자와 로그인 정보를 SQL 한 문장으로 저장해 한쪽만 남는 경우 방지",
            source: { post: "cuppick/02-account-identity/" },
          },
          {
            slug: "nospo",
            text: "글과 댓글의 공개 조건을 조회문에 적용",
            source: { post: "nospo/01-progress-rule/" },
          },
        ],
      },
      {
        name: "Flyway",
        uses: [
          {
            slug: "chagok",
            text: "중복 데이터로 실패한 마이그레이션을 재현하고 복구 순서 정리",
            source: {
              pr: "chagok-backend#306",
              post: "chagok/20-flyway-failure-recovery/",
            },
          },
        ],
      },
      {
        name: "Drizzle",
        uses: [
          {
            slug: "tanchunrun",
            text: "사용자, 소셜 계정, 세션 테이블 구성",
            source: { pr: "tanchunrun#92" },
          },
          {
            slug: "cuppick",
            text: "로그인 정보를 새 테이블로 옮기는 3단계 이관",
            source: { pr: "CupPick#6", post: "cuppick/02-account-identity/" },
          },
        ],
      },
    ],
  },
  {
    title: "Infra",
    items: [
      {
        name: "GitHub Actions",
        uses: [
          {
            slug: "chagok",
            text: "첫 화면 JS·CSS 용량 검사와 의존성·권한 보안 검사 추가",
            source: { pr: "chagok-backend#203" },
          },
        ],
      },
      {
        name: "Vercel",
        uses: [
          {
            slug: "nospo",
            text: "개인 프로젝트를 첫 구현 직후부터 배포하며 개발",
            source: { post: "nospo/00-overview/" },
          },
          { slug: "tanchunrun", text: "팀 프로젝트를 웹 서비스로 배포" },
          { slug: "cuppick", text: "개인 프로젝트를 웹 서비스로 배포" },
        ],
      },
    ],
  },
  {
    title: "Testing",
    items: [
      {
        name: "Lighthouse",
        uses: [
          {
            slug: "chagok",
            text: "로그인 화면을 전후로 반복 측정. FCP가 나빠진 것도 이때 확인",
            source: { case: ["chagok", 2] },
          },
        ],
      },
      {
        name: "axe",
        uses: [
          {
            slug: "chagok",
            text: "색 대비와 링크 이름을 고쳐 자동 검사 위반 53건 → 0건",
            source: {
              pr: "chagok-frontend#298",
              post: "chagok/08-frontend-performance/",
            },
          },
        ],
      },
    ],
  },
  {
    title: "Collaboration",
    items: [
      {
        name: "GitHub Issues · PR",
        uses: [
          {
            slug: "chagok",
            text: "문서·프론트·백엔드 저장소를 이슈와 PR로 연결하고, 후반에는 형상관리 대행",
            source: {
              pr: "chagok-docs#270",
              post: "chagok/04-squash-and-pr-check/",
            },
          },
        ],
      },
    ],
  },
  {
    title: "AI Tools",
    items: [
      {
        name: "Claude Code",
        uses: [
          {
            slug: "chagok",
            text: "작업 등급, 명령 권한, 스킬과 에이전트를 구성해 구현과 검증에 사용",
            source: { pr: "chagok-docs#62", post: "chagok/16-ai-work-rules/" },
          },
        ],
      },
    ],
  },
];

// AI 와 협업한 방식. 일반론이 아니라 프로젝트에서 실제로 정하고 확인한 일만 적는다.
export const aiPractice: { title: string; text: string; source: Source }[] = [
  {
    title: "맡길 범위 정하기",
    text: "차곡에서는 작업을 위험도에 따라 네 등급으로 나눴습니다. 인증이나 DB를 바꾸는 일은 AI의 계획과 되돌리는 방법까지 확인한 뒤 시작하도록 정했습니다.",
    source: { pr: "chagok-docs#62", post: "chagok/16-ai-work-rules/" },
  },
  {
    title: "실행 권한 나누기",
    text: "되돌릴 수 없는 명령은 막고, 되돌리기 번거로운 명령은 먼저 묻게 설정했습니다. 존재하지 않는 대상에 명령을 보내 실제로 막히는지도 확인했습니다.",
    source: { pr: "chagok-docs#144" },
  },
  {
    title: "결과 확인하기",
    text: "시험은 통과했지만 화면에는 담당자 색이 없었습니다. 시험이 클래스 이름만 보고 있어서, CSS 규칙이 살아 있는지 보는 시험을 더했습니다.",
    source: { pr: "chagok-frontend#138", post: "chagok/14-ux-redesign/" },
  },
  {
    title: "AI에게 맡기지 않은 것",
    text: "노스포의 AI 검토는 경고까지만 하고, 공개 여부는 서버 규칙이 정합니다. 검토 실패를 ‘문제없음’으로 처리하지 않습니다. 실제 AI 응답의 정확도는 아직 확인하지 못했습니다.",
    source: { post: "nospo/02-ai-screening/" },
  },
  {
    title: "한계 남기기",
    text: "PR에는 실행한 시험만 적고, 하지 못한 검증은 이유와 함께 따로 적습니다. AI 규칙을 줄인 효과도 측정이 부족하다고 기록했습니다.",
    source: { pr: "chagok-docs#332" },
  },
];
