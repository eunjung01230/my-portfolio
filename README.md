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
| `src/data/profile.ts` | 이름, 자기소개, 핵심역량, 경력기술서, 기술 스택 |
| `src/data/projects.ts` | 프로젝트 목록과 문제해결 |
| `src/images/` | 프로젝트 화면 |

비워 둔 항목은 화면에 나오지 않습니다. 프로젝트에 `detail`을 채우면 `/projects/<slug>/` 상세 페이지가 생깁니다.

## 배포

`main`에 push하면 `.github/workflows/deploy.yml`이 https://eunjung01230.github.io/my-portfolio/ 에 배포합니다. 저장소의 Settings → Pages → Source가 **GitHub Actions**여야 합니다.
