import { blogUrl, profile } from "@/data/profile";
import { pdfFile } from "@/lib/pdf";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <h2>
          다음 문제도
          <br />
          함께 풀어 보고 싶습니다
        </h2>
        <a className="mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <p className="links">
          <a href={profile.github}>GitHub ↗</a>
          <a href={`${blogUrl}/`}>학습 블로그 ↗</a>
          <a {...pdfFile()}>포트폴리오 PDF ↓</a>
        </p>
      </div>
    </footer>
  );
}
