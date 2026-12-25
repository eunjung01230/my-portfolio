import Image from "next/image";
import Link from "next/link";
import { blogUrl, profile, resume, stack, strengths } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Home() {
  const resumeRows = resume.filter((row) => row.items.length > 0);

  return (
    <>
      <section className="cover">
        <div className="wrap cover-title">
          <p className="cover-role">{profile.role}</p>
          <p className="cover-other-roles">{profile.otherRoles.join(" · ")}</p>
          <h1>포트폴리오</h1>
        </div>
        <div className="cover-info">
          <div className="wrap">
            <strong>{profile.name}</strong>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span className="cover-links">
              <a href={`${blogUrl}/`}>블로그</a>
              <a href={profile.github}>GitHub</a>
            </span>
          </div>
        </div>
      </section>

      <section className="wrap section" id="about">
        <p className="label">자기소개</p>
        <h2 className="headline">
          {profile.headline.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        {profile.direction && <p className="lead">{profile.direction}</p>}
        <ol className="strengths">
          {strengths.map((item, index) => (
            <li key={item.title}>
              <span className="number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <ul className="bullets">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {resumeRows.length > 0 && (
        <section className="wrap section" id="resume">
          <h2>경력기술서</h2>
          <dl className="rows">
            {resumeRows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>
                  <ul className="bullets">
                    {row.items.map((item) => (
                      <li key={item.period + item.text}>
                        {item.period} {item.text}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="wrap section" id="stack">
        <h2>기술 스택</h2>
        <div className="stack">
          {stack.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <p className="stack-names">{group.names.join(" · ")}</p>
              <ul className="bullets">
                {group.usage.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section" id="projects">
        <h2>참여 프로젝트</h2>
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.slug}>
              <div className="project-head">
                <h3>
                  {project.detail ? (
                    <Link href={`/projects/${project.slug}/`}>{project.name}</Link>
                  ) : (
                    <a href={`${blogUrl}/projects/${project.slug}/`}>{project.name}</a>
                  )}
                </h3>
                <p>{project.summary}</p>
                {project.image && (
                  <Image src={project.image.src} alt={project.image.alt} />
                )}
              </div>
              <div>
                <dl className="facts">
                  <div>
                    <dt>기간</dt>
                    <dd>{project.period}</dd>
                  </div>
                  {project.detail && (
                    <div>
                      <dt>핵심 성과</dt>
                      <dd>{project.detail.achievements[0]}</dd>
                    </div>
                  )}
                  <div>
                    <dt>담당 역할</dt>
                    <dd>
                      {project.team} · {project.role}
                    </dd>
                  </div>
                  <div>
                    <dt>사용 기술</dt>
                    <dd>{project.stack.join(", ")}</dd>
                  </div>
                </dl>
                <p className="links">
                  {project.detail && (
                    <Link href={`/projects/${project.slug}/`}>문제해결 보기</Link>
                  )}
                  <a href={`${blogUrl}/projects/${project.slug}/`}>블로그 기록</a>
                  <a href={project.repo}>GitHub</a>
                  {project.demo && <a href={project.demo}>서비스 열기</a>}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p>
          <a href={`${blogUrl}/projects/`}>블로그에서 전체 프로젝트 보기</a>
        </p>
      </section>
    </>
  );
}
