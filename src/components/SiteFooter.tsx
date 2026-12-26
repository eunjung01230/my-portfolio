import { blogUrl, profile } from "@/data/profile";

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
        </p>
        <p className="other-roles">
          함께 지원하는 직군: {profile.otherRoles.join(", ")}
        </p>
      </div>
    </footer>
  );
}
