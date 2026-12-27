import type { Metadata } from "next";
import localFont from "next/font/local";
import { intro } from "@/data/brief";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/metadata";
import "./globals.css";

const pretendard = localFont({
  src: "../fonts/pretendard-subset.woff2",
  weight: "45 920",
  variable: "--font-pretendard",
  // 대체 글꼴의 폭은 globals.css 에서 맞춘다.
  adjustFontFallback: false,
});

const title = `${profile.name} · Portfolio`;
const description = `${profile.role} ${profile.name}의 포트폴리오. ${profile.direction}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // 구글 서치 콘솔의 소유 확인. 지우면 확인이 풀린다.
  verification: { google: "TVnpqz0fHEa11iTBfkQOIwC511gwK4G0STHBxLUhcuk" },
  title: { default: title, template: `%s · ${title}` },
  description,
  authors: [
    { name: `${profile.name} ${profile.brand}`, url: profile.github },
  ],
  openGraph: {
    title,
    description,
    siteName: title,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "og.jpg",
        width: 1200,
        height: 630,
        alt: `${intro.title.join(" ")}. ${title}. 주요 개선 결과 네 가지`,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

// 첫 화면이 그려지기 전에 테마를 정해 깜빡임을 막는다. (my-blog 의 _layouts/default.html 과 같은 규칙)
const themeScript = `(function () {
  var theme = null;
  try { theme = localStorage.getItem('theme'); } catch (e) {}
  if (theme !== 'light' && theme !== 'dark') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();`;

// 노트가 첫 화면이던 때 공유된 /#results 같은 주소를 /note/ 로 보낸다.
// 브리프의 앵커는 brief- 로 시작해 옛 주소와 겹치지 않는다.
const noteAnchors = [
  "about",
  "results",
  "projects",
  "how",
  "skills",
  "stack",
  "ai",
  "resume",
  ...projects.map((project) => project.slug),
];
const oldAnchorScript = `(function () {
  var home = ${JSON.stringify(new URL(siteUrl).pathname)};
  var anchors = ${JSON.stringify(noteAnchors)};
  function move() {
    if (location.pathname === home && anchors.indexOf(location.hash.slice(1)) >= 0) {
      location.replace(home + 'note/' + location.search + location.hash);
    }
  }
  move();
  addEventListener('hashchange', move);
})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ko"
      className={pretendard.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeScript + oldAnchorScript }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          본문 바로가기
        </a>
        {children}
      </body>
    </html>
  );
}
