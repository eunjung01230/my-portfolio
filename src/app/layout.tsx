import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { blogUrl, profile } from "@/data/profile";
import "./globals.css";

const title = `${profile.name} · Portfolio`;
const description = `${profile.role} ${profile.name}의 포트폴리오`;

export const metadata: Metadata = {
  title: { default: title, template: `%s · ${title}` },
  description,
  openGraph: { title, description, type: "website", locale: "ko_KR" },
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
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          본문 바로가기
        </a>
        <header className="site-header">
          <div className="wrap">
            <Link className="site-title" href="/">
              {profile.name}
            </Link>
            <nav aria-label="주요 메뉴">
              <Link className="nav-section" href="/#about">
                소개
              </Link>
              <Link className="nav-section" href="/#stack">
                기술
              </Link>
              <Link href="/#projects">프로젝트</Link>
              <a href={`${blogUrl}/`}>블로그</a>
            </nav>
            <ThemeToggle />
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <span>{profile.name}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.github}>GitHub</a>
            <a href={`${blogUrl}/`}>학습 블로그</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
