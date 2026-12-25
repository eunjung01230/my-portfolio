import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogUrl } from "@/data/profile";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => p.detail).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.name, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project?.detail) notFound();
  const { achievements, constraints, cases } = project.detail;

  return (
    <article>
      <header className="wrap project-cover">
        <Link href="/#projects">← 프로젝트 목록</Link>
        <h1>{project.name}</h1>
        <p className="lead">{project.summary}</p>
        <p className="muted">다룰 내용</p>
        <ol>
          {cases.map((item, index) => (
            <li key={item.title}>
              <a href={`#case-${index + 1}`}>{item.title}</a>
            </li>
          ))}
        </ol>
      </header>

      <section className="wrap section">
        <h2>프로젝트 개요</h2>
        <div className="overview">
          {project.image && (
            <Image src={project.image.src} alt={project.image.alt} priority />
          )}
          <div>
            <dl className="facts">
              <div>
                <dt>진행 기간</dt>
                <dd>{project.period}</dd>
              </div>
              <div>
                <dt>팀 구성</dt>
                <dd>{project.team}</dd>
              </div>
              <div>
                <dt>담당 역할</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>사용 기술</dt>
                <dd>{project.stack.join(", ")}</dd>
              </div>
            </dl>
            <p className="links">
              <a href={project.repo}>GitHub</a>
              <a href={`${blogUrl}/projects/${project.slug}/`}>블로그 기록</a>
              {project.demo && <a href={project.demo}>서비스 열기</a>}
            </p>
            <h3>제약사항</h3>
            <dl className="facts">
              {constraints.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <h3>핵심 성과</h3>
        <ul className="bullets">
          {achievements.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      {cases.map((item, index) => (
        <section className="wrap section" id={`case-${index + 1}`} key={item.title}>
          <p className="label">문제해결 {index + 1}</p>
          <h2>{item.title}</h2>

          <div className="case-grid">
            <div>
              <h3>문제정의</h3>
              <dl className="facts">
                <div>
                  <dt>현상</dt>
                  <dd>{item.symptom}</dd>
                </div>
                <div>
                  <dt>원인</dt>
                  <dd>{item.cause}</dd>
                </div>
                {item.goal && (
                  <div>
                    <dt>기준</dt>
                    <dd>{item.goal}</dd>
                  </div>
                )}
              </dl>
            </div>
            <div>
              <h3>결과</h3>
              <table>
                <thead>
                  <tr>
                    <th scope="col">지표</th>
                    <th scope="col">Before</th>
                    <th scope="col">After</th>
                  </tr>
                </thead>
                <tbody>
                  {item.results.map((result) => (
                    <tr key={result.metric}>
                      <th scope="row">{result.metric}</th>
                      <td className="before">{result.before}</td>
                      <td className="after">{result.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {item.results.map(
                (result) =>
                  result.note && (
                    <p className="muted note" key={result.metric}>
                      {result.metric}: {result.note}
                    </p>
                  ),
              )}
            </div>
          </div>

          {item.image && (
            <figure className="shot">
              <Image src={item.image.src} alt={item.image.alt} />
              <figcaption className="muted">{item.image.caption}</figcaption>
            </figure>
          )}

          <h3>해결 과정</h3>
          <div className={item.code ? "case-grid" : undefined}>
            <div>
              <ol className="steps">
                {item.steps.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}</strong>
                    <p>{step.body}</p>
                  </li>
                ))}
              </ol>
              {item.teamwork && (
                <p>
                  <strong>협업</strong> {item.teamwork}
                </p>
              )}
            </div>
            {item.code && (
              <figure className="code">
                <figcaption>{item.code.caption}</figcaption>
                <pre tabIndex={0}>
                  <code>{item.code.body}</code>
                </pre>
              </figure>
            )}
          </div>

          <h3>시사점</h3>
          <ul className="bullets">
            {item.insights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="links">
            <a href={`${blogUrl}/projects/${item.post}`}>블로그에서 자세히 읽기</a>
            <a href={item.pr}>PR 보기</a>
          </p>
        </section>
      ))}
    </article>
  );
}
