import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogPosts from "@/components/BlogPosts";
import Facts from "@/components/Facts";
import LockLab from "@/components/labs/LockLab";
import TransferLab from "@/components/labs/TransferLab";
import TripLab from "@/components/labs/TripLab";
import Shot from "@/components/Shot";
import PageFade from "@/components/PageFade";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { projects, type ProblemCase } from "@/data/projects";
import { blogProject, prUrl, projectLinks } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { casePdfFile, pdfFile } from "@/lib/pdf";
import { keepTogether } from "@/lib/text";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => p.detail).map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const { name, summary, shareImage } = project;
  return pageMetadata(
    { title: name, description: summary, shareImage },
    parent,
  );
}

// 사례 옆에 붙는 체험. 열쇠는 사례의 블로그 글 경로다.
const labs: Record<string, React.ReactNode> = {
  "chagok/11-lock-order-deadlock/": <LockLab />,
  "chagok/08-frontend-performance/": <TransferLab />,
  "nolibang/03-db-round-trip/": <TripLab />,
};

function Results({ results }: Pick<ProblemCase, "results">) {
  return (
    <dl className={styles.results}>
      {results.map((result) => (
        <div key={result.metric}>
          <dt>
            {result.metric}
            {result.worse && <em>나빠짐</em>}
          </dt>
          <dd className={result.after.length > 12 ? styles.long : undefined}>
            <span>
              <span className="sr-only">고치기 전 </span>
              {result.before}
            </span>{" "}
            <span aria-hidden="true">→</span>{" "}
            <strong>
              <span className="sr-only">고친 뒤 </span>
              {result.after}
            </strong>
          </dd>
          {result.note && <dd className={styles.note}>{result.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project?.detail) notFound();
  const { scope, scopeNote, achievements, constraints, cases } = project.detail;
  const next = projects.find((p) => p.detail && p.slug !== slug);

  return (
    <PageFade>
      <SiteHeader />
      <main id="main">
        <div className={`wrap ${styles.cover}`}>
          <div>
            <Link className="text-link" href={`/note/#${slug}`}>
              ← 다섯 프로젝트
            </Link>
            <h1>{project.name}</h1>
            <p className={styles.summary}>{project.summary}</p>
            <Facts project={project} />
            <p className="links">
              {projectLinks(project).map((link) => (
                <a key={link.href} href={link.href}>
                  {link.text} ↗
                </a>
              ))}
              <a {...pdfFile(project)}>PDF 내려받기 ↓</a>
            </p>
          </div>
          <Shot project={project} preload />
        </div>

        <div className={`wrap ${styles.overview}`}>
          <section>
            <h2>핵심 성과</h2>
            <ul>
              {achievements.map((line) => (
                <li key={line}>{keepTogether(line)}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>제약사항</h2>
            <dl>
              {constraints.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>
          <nav aria-label="해결한 문제">
            <h2>해결한 문제</h2>
            <ol>
              {cases.map((item, index) => (
                <li key={item.title}>
                  <a href={`#case-${index + 1}`}>{item.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <section className={`wrap ${styles.scope}`} id="scope">
          <h2>내가 맡은 일</h2>
          <dl>
            {scope.map((item) => (
              <div key={item.area}>
                <dt>{item.area}</dt>
                <dd>{keepTogether(item.work)}</dd>
                <dd className="links">
                  {item.prs.map((pr) => (
                    <a key={pr} href={prUrl(pr)}>
                      {pr.replace("chagok-", "")} ↗
                    </a>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p>{scopeNote}</p>
        </section>

        {cases.map((item, index) => (
          <section
            className={`wrap ${styles.case}`}
            id={`case-${index + 1}`}
            key={item.title}
          >
            <h2>{item.title}</h2>
            <Results results={item.results} />

            <div className={styles.why}>
              <div>
                <h3>문제 상황</h3>
                <p>{item.symptom}</p>
              </div>
              <div>
                <h3>원인</h3>
                <p>{item.cause}</p>
              </div>
              {item.goal && (
                <div>
                  <h3>판단 기준</h3>
                  <p>{item.goal}</p>
                </div>
              )}
            </div>

            {labs[item.post] && (
              <div className={styles.lab}>{labs[item.post]}</div>
            )}

            {item.image && (
              <figure className={styles.figure}>
                <Image src={item.image.src} alt={item.image.alt} />
                <figcaption>{item.image.caption}</figcaption>
              </figure>
            )}

            <div className={item.code ? styles.solve : undefined}>
              <div>
                <h3>해결 과정</h3>
                <ol className={styles.steps}>
                  {item.steps.map((step) => (
                    <li key={step.title}>
                      <h4>{step.title}</h4>
                      <p>{step.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
              {item.code && (
                <figure className={styles.code}>
                  <figcaption>{item.code.caption}</figcaption>
                  <pre tabIndex={0}>
                    <code>{item.code.body}</code>
                  </pre>
                </figure>
              )}
            </div>

            <div className={styles.after}>
              {item.teamwork && (
                <div>
                  <h3>팀과 정한 것</h3>
                  <p>{item.teamwork}</p>
                </div>
              )}
              <div>
                <h3>배운 점과 한계</h3>
                <ul>
                  {item.insights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="links">
              <a href={blogProject(item.post)}>블로그에서 자세히 읽기 ↗</a>
              <a href={item.pr}>GitHub PR 보기 ↗</a>
              <a {...casePdfFile(project, index + 1)}>이 사례만 PDF로 ↓</a>
            </p>
          </section>
        ))}

        <div className="wrap">
          <BlogPosts slug={slug} name={project.name} />
        </div>

        {next && (
          <Link className={`wrap ${styles.next}`} href={`/projects/${next.slug}/`}>
            <span>다음 프로젝트</span>
            <strong>{next.name}</strong>
            <span>{next.summary}</span>
          </Link>
        )}
      </main>
      <SiteFooter />
    </PageFade>
  );
}
