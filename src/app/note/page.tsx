import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import BlogPosts from "@/components/BlogPosts";
import Facts from "@/components/Facts";
import AiPractice from "@/components/note/AiPractice";
import Hero from "@/components/note/Hero";
import Profile from "@/components/note/Profile";
import Results from "@/components/note/Results";
import Skills from "@/components/note/Skills";
import StackExplorer from "@/components/note/StackExplorer";
import Shot from "@/components/Shot";
import PageFade from "@/components/PageFade";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { blogUrl, process, profile, resume } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { blogProject, casePath, projectLinks } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { casePdfFile, pdfFile } from "@/lib/pdf";
import styles from "./page.module.css";

const description =
  "다섯 프로젝트에서 찾은 문제와 해결 과정, 역량과 기술의 근거를 차례로 읽는 화면";

export function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const shareImage = {
    url: "og-note.jpg",
    alt: `${profile.headline.join(" ")}. 차곡 예약 현황 화면`,
  };
  return pageMetadata({ title: "노트", description, shareImage }, parent);
}

function Links({ project }: { project: Project }) {
  return (
    <p className="links">
      {project.detail && (
        <Link href={`/projects/${project.slug}/`}>프로젝트 자세히</Link>
      )}
      {projectLinks(project).map((link) => (
        <a key={link.href} href={link.href}>
          {link.text} ↗
        </a>
      ))}
      {project.detail && <a {...pdfFile(project)}>PDF 내려받기 ↓</a>}
    </p>
  );
}

export default function NotePage() {
  const main = projects.filter((project) => project.detail);
  const others = projects.filter((project) => !project.detail);
  const resumeRows = resume.filter((row) => row.items.length > 0);

  return (
    <PageFade>
      <SiteHeader view="note" />
      <main id="main">
        <Hero />
        <Profile />
        <Results />

        <section className="wrap section" id="projects">
          <h2 className="section-title">다섯 프로젝트</h2>
          {main.map((project) => (
            <article className={styles.main} id={project.slug} key={project.slug}>
              <Shot project={project} />
              <div>
                <h3>{project.name}</h3>
                <p className={styles.summary}>{project.summary}</p>
                <Facts project={project} />
                <ul className={styles.cases}>
                  {project.detail?.cases.map((item, index) => (
                    <li key={item.title}>
                      <Link href={casePath(project.slug, index + 1)}>
                        {item.title}
                      </Link>
                      <a {...casePdfFile(project, index + 1)}>
                        <span className="sr-only">{item.title} </span>PDF ↓
                      </a>
                    </li>
                  ))}
                </ul>
                <Links project={project} />
                <BlogPosts slug={project.slug} name={project.name} />
              </div>
            </article>
          ))}
          <div className={styles.others}>
            {others.map((project) => (
              <article id={project.slug} key={project.slug}>
                <Shot project={project} />
                <h3>{project.name}</h3>
                <p className={styles.summary}>{project.summary}</p>
                <Facts project={project} />
                <p className={styles.highlight}>
                  {project.highlight && (
                    <a href={blogProject(project.highlight.post)}>
                      {project.highlight.text}
                    </a>
                  )}
                </p>
                <Links project={project} />
                <BlogPosts slug={project.slug} name={project.name} />
              </article>
            ))}
          </div>
          <p className={styles.all}>
            <a className="text-link" href={`${blogUrl}/projects/`}>
              블로그에서 전체 프로젝트 기록 보기 ↗
            </a>
          </p>
        </section>

        <section className="wrap section" id="how">
          <h2 className="section-title">문제에서 기록까지 이어서 봅니다</h2>
          <div className={styles.path}>
            <svg
              viewBox="0 0 1000 60"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M4 46C90 46 120 14 210 20S330 58 420 42 540 4 630 18 770 52 940 14" />
            </svg>
            <span aria-hidden="true" />
            <ol>
              {process.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Skills />

        <section className="wrap section" id="stack">
          <h2 className="section-title">기술마다 실제로 쓴 곳이 있습니다</h2>
          <StackExplorer />
        </section>

        <AiPractice />

        {resumeRows.length > 0 && (
          <section className="wrap section" id="resume">
            <h2 className="section-title">걸어온 길</h2>
            <dl className={styles.resume}>
              {resumeRows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    <ul>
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
      </main>
      <SiteFooter />
    </PageFade>
  );
}
