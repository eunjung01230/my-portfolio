import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "@/data/profile";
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
        alt: `${profile.headline.join(" ")}. ${title}`,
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
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
