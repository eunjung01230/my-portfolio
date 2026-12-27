# my-portfolio

[학습 블로그](https://eunjung01230.github.io/my-blog/)와 연결되는 포트폴리오입니다. Next.js로 만들고 GitHub Pages에 정적 파일로 배포합니다.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000/my-portfolio 에서 확인합니다. 배포 전에는 `npm run lint`와 `npm run build`를 실행합니다.

## 내용 고치기

| 파일 | 내용 |
|---|---|
| `src/data/profile.ts` | 이름, 지원 직군, 첫 문장, 학력·교육 등 기본 정보, 일하는 순서, 경력기술서 |
| `src/data/evidence.ts` | 핵심 역량, 기술 스택, AI 협업과 각각의 근거 링크. 사례는 `projects.ts`의 번호로, PR은 `chagok-backend#318`처럼 짧게 적습니다. 새 저장소는 `src/lib/links.ts`에 더합니다 |
| `src/data/projects.ts` | 프로젝트 목록, 맡은 역할과 담당 범위, 문제해결. `label`은 한 줄 이름, `tint`는 화면 뒤 바탕색, `screens`는 실제 화면 |
| `src/data/metrics.ts` | 노트 화면의 "개선 결과"와 브리프 화면의 성과 네 개. 숫자는 `projects.ts`의 사례와 같아야 합니다 |
| `src/data/brief.ts` | 브리프 화면에만 쓰는 짧은 문구, 폴더 색과 아이콘. 프로젝트를 더하면 `folders`에도 하나 더합니다 |
| `src/data/slides.ts` | PDF 장표에만 쓰는 Before/After 그림, 코드, 시스템 구조. 나머지 글과 숫자는 위 파일에서 가져옵니다 |
| `src/images/` | 프로젝트 화면(WebP)과 `brand/` 그림 |
| `public/og.jpg` | 링크를 공유할 때 보이는 그림 (1200×630). 노트와 차곡 상세는 `og-note.jpg`를 씁니다. 프로젝트마다 다르게 하려면 `projects.ts`의 `shareImage`에 적습니다 |

프로젝트마다 보이는 **블로그 글 목록**은 직접 적지 않습니다. `npm run build` 앞에 `scripts/sync-blog.mjs`가 블로그의 `portfolio.json`을 받아 `src/data/blog-posts.json`에 저장합니다. 받지 못하면 저장된 목록을 씁니다. 매일 오전 6시쯤 자동으로 다시 배포되므로, 블로그에 올린 글은 늦어도 다음 날 보입니다. 바로 반영하려면 GitHub Actions에서 Deploy를 직접 실행합니다.

글꼴은 화면에 쓰인 글자만 담아 `npm run dev`와 `npm run build` 앞에 자동으로 만듭니다. 개발 중에 새로 쓴 글자가 다른 글꼴로 보이면 `npm run font`를 실행합니다.

비워 둔 항목은 화면에 나오지 않습니다. 프로젝트에 `detail`을 채우면 `/projects/<slug>/` 상세 페이지가 생깁니다.

## 화면

| 주소 | 화면 |
|---|---|
| `/` | 브리프. 핵심 성과와 프로젝트를 30초 안에 훑습니다 |
| `/note/` | 노트. 첫 화면에서 프로젝트를 고르고 아래로 읽습니다 |
| `/flight/` | 비행. 종이비행기를 끌거나 화살표 키로 프로젝트를 오갑니다. 하늘색은 `src/components/flight/skies.ts`에 있습니다 |
| `/projects/<slug>/` | 상세. 문제해결 사례는 `#case-1`처럼 바로 열 수 있습니다 |
| `/slides/<이름>/` | PDF로 인쇄하는 장표(`portfolio`, `chagok`, 사례 하나는 `chagok-1`). 사이트에서 연결하지 않습니다 |

세 화면은 같은 데이터를 쓰므로 내용은 한 번만 고치면 됩니다. 다크 모드 설정은 블로그와 함께 씁니다.

노트가 첫 화면이던 때 공유된 `/#results`, `/#chagok` 같은 주소는 `/note/#results`로 넘어갑니다. 브리프의 앵커는 `brief-`로 시작해 옛 주소와 겹치지 않습니다.

## PDF

`npm run build`가 끝나면 `scripts/make-pdf.mjs`가 장표를 크롬으로 인쇄해 `out/pdf/`에 넣습니다. 전체 포트폴리오와, `detail`이 있는 프로젝트마다, 그 안의 해결한 문제마다 하나씩 생깁니다. 노트 첫 화면에서는 이 PDF를 모두 묶은 `all.zip`을 받습니다. 크롬이 다른 위치에 있으면 `CHROME_PATH`에 적습니다.

글이 한 장을 넘치면 빌드가 멈추고 어느 PDF인지 알려 줍니다. 사례를 새로 쓰면 `slides.ts`에 그림도 더해야 합니다. `npm run dev`에서는 PDF가 없으므로 `/slides/portfolio/`에서 모양을 확인합니다.

## 배포

`main`에 push하면 `.github/workflows/deploy.yml`이 https://eunjung01230.github.io/my-portfolio/ 에 배포합니다. 저장소의 Settings → Pages → Source가 **GitHub Actions**여야 합니다.

배포 직후 옛 페이지를 저장해 둔 브라우저에서 화면이 깨지지 않도록, `scripts/keep-old-assets.mjs`가 이전 배포의 스타일·스크립트 파일을 하루 동안 함께 올립니다.
