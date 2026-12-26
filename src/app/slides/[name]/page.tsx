import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { skills, stack } from "@/data/evidence";
import { blogUrl, profile, resume } from "@/data/profile";
import { findProject, projects, type ProblemCase, type Project } from "@/data/projects";
import { architecture, caseSlides, type Figure } from "@/data/slides";
import { blogProject } from "@/lib/links";
import { casePdfName } from "@/lib/pdf";
import { keepTogether } from "@/lib/text";
import styles from "./page.module.css";

// 개발자 포트폴리오 템플릿 순서의 장표(1280×720). PDF 로 인쇄하는 화면이라 사이트에서 연결하지 않는다.
type Props = { params: Promise<{ name: string }> };

export const dynamicParams = false;

const detailed = projects.filter((project) => project.detail);

/** 해결한 문제마다 하나씩 만드는 장표 */
const singles = detailed.flatMap((project) =>
  (project.detail?.cases ?? []).map((item, index) => ({
    name: casePdfName(project, index + 1),
    project,
    item,
  })),
);

export function generateStaticParams() {
  return ["portfolio", ...detailed.map(({ slug }) => slug), ...singles.map(({ name }) => name)].map(
    (name) => ({ name }),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const project = projects.find(({ slug }) => slug === name);
  const single = singles.find((entry) => entry.name === name);
  return {
    title: {
      absolute: [single?.item.title ?? "포트폴리오", (single?.project ?? project)?.name, profile.name].filter(Boolean).join(" · "),
    },
    robots: { index: false },
  };
}

const two = (number: number) => String(number).padStart(2, "0");
const bare = (url: string) => url.replace("https://", "").replace(/\/$/, "");
const Url = ({ href }: { href: string }) => <a href={href}>{bare(href)}</a>;

function Slide({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <section className={`${styles.slide} ${className}`} data-slide="">
      {children}
    </section>
  );
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className={styles.bullets}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

/** 이름과 값을 한 줄에 놓는 목록 */
function Pairs({ items }: { items: [name: string, value: ReactNode][] }) {
  return (
    <dl className={styles.pairs}>
      {items.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Cover({ project, item }: { project?: Project; item?: ProblemCase }) {
  return (
    <Slide className={styles.cover}>
      <div className={styles.title}>
        <p>
          신입 {profile.role}
          {project && ` · ${project.name}`}
        </p>
        {item ? (
          <>
            <h2>{item.title}</h2>
            <p>
              {item.goal ? (
                <>
                  판단 기준 : <b>{item.goal}</b>
                </>
              ) : (
                <>
                  {item.results[0].metric} : {item.results[0].before} → <b>{item.results[0].after}</b>
                </>
              )}
            </p>
          </>
        ) : (
          <h1>포트폴리오</h1>
        )}
      </div>
      <div className={styles.contact}>
        <strong>{profile.name}</strong>
        <p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <p>
          <Url href={blogUrl} />
          <br />
          <Url href={profile.github} />
        </p>
      </div>
    </Slide>
  );
}

function Intro() {
  return (
    <Slide>
      <div className={styles.intro}>
        <h2>자기소개</h2>
        <p>
          {profile.headline.join(" ").replace("고칩니다", "고치는")}
          <br />
          {profile.role} {profile.name}입니다.
        </p>
        <p>{profile.direction}</p>
      </div>
      <ol className={styles.strengths}>
        {skills.slice(0, 3).map((skill, index) => (
          <li key={skill.title}>
            <b>{two(index + 1)}</b>
            <h3>{skill.title}</h3>
            <Bullets
              items={[
                ...skill.proofs.map(
                  (proof) =>
                    `${findProject(proof.slug).name}: ${keepTogether(proof.result)}`,
                ),
                skill.text,
              ]}
            />
          </li>
        ))}
      </ol>
    </Slide>
  );
}

function Career() {
  const education = profile.facts.filter(({ label }) => ["학력", "교육"].includes(label));
  const rows: [string, ReactNode[]][] = [
    ["EDUCATION", education.map(({ text, note }) => `${note}  ${text}`)],
    ...resume.map(({ label, items }): [string, ReactNode[]] => [
      label,
      items.map(({ period, text }) => `${period}  ${text}`),
    ]),
    [
      "PROJECT",
      projects.map(({ period, name, team, role }) => `${period}  ${name} (${team}) : ${role}`),
    ],
    [
      "LINKS",
      [
        <>GitHub <Url href={profile.github} /></>,
        <>블로그 <Url href={blogUrl} /></>,
      ],
    ],
  ];
  return (
    <Slide>
      <h2 className={styles.heading}>경력기술서</h2>
      <dl className={styles.career}>
        {rows
          .filter(([, items]) => items.length > 0)
          .map(([label, items]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <Bullets items={items} />
              </dd>
            </div>
          ))}
      </dl>
    </Slide>
  );
}

const stackGroups = [["Backend", "Frontend"], ["Database", "Infra"], ["Testing"], ["Collaboration", "AI Tools"]];

function Stack() {
  return (
    <Slide>
      <h2 className={styles.heading}>기술 스택</h2>
      <div className={styles.stack}>
        {stackGroups.map((titles) => {
          const items = stack.filter(({ title }) => titles.includes(title)).flatMap((group) => group.items);
          return (
            <section key={titles[0]}>
              <h3>{titles.join(" · ")}</h3>
              <Bullets
                items={items.map(({ name, uses: [use] }) => (
                  <>
                    <b>{name}</b> : {findProject(use.slug).name}, {keepTogether(use.text)}
                  </>
                ))}
              />
            </section>
          );
        })}
      </div>
    </Slide>
  );
}

function ProjectList({ items }: { items: Project[] }) {
  return (
    <Slide>
      <h2 className={styles.heading}>참여 프로젝트 목록</h2>
      <div className={styles.projects}>
        {items.map((project) => {
          const learned = skills
            .filter(({ proofs }) => proofs.some(({ slug }) => slug === project.slug))
            .map(({ title }) => title);
          const pairs: [string, ReactNode][] = [
            ["기간", `${project.period} · ${project.team}`],
            project.detail
              ? ["핵심 성과", keepTogether(project.detail.achievements[0])]
              : ["대표 사례", project.highlight?.text],
            ["담당 역할", project.role],
            ["직접 구현", project.work],
          ];
          if (learned.length > 0) pairs.push(["획득 역량", learned.join(", ")]);
          return (
            <article key={project.slug}>
              <div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
              <Pairs items={pairs} />
            </article>
          );
        })}
      </div>
    </Slide>
  );
}

function ProjectCover({ project, number }: { project: Project; number: number }) {
  const [screen] = project.screens;
  return (
    <Slide className={styles.projectCover}>
      <div>
        <b>{two(number)}</b>
        <h2>{project.name}</h2>
        <p>{project.summary}</p>
        <p>
          {project.period} · {project.role}
        </p>
        <ol>
          {project.detail?.cases.map((item) => (
            <li key={item.title}>{item.title}</li>
          ))}
        </ol>
      </div>
      <Image src={screen.src} alt={screen.alt} loading="eager" />
    </Slide>
  );
}

function Overview({ project }: { project: Project }) {
  if (!project.detail) return null;
  const { achievements, constraints } = project.detail;
  return (
    <Slide className={styles.ruled}>
      <header>
        <h2>주요 프로젝트 • {project.name}</h2>
      </header>
      <div className={styles.overview}>
        <div>
          <div className={styles.architecture}>
            {architecture[project.slug].map((layer) => (
              <div key={layer.name}>
                <h3>
                  {layer.name} <small>{layer.note}</small>
                </h3>
                <ul className={styles.mine}>
                  {layer.mine.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ul>
                  {layer.team.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={styles.legend}>본인 구현 영역 (주요 기능만 표시, 상자 밖은 팀원 구현)</p>
        </div>
        <div>
          <section>
            <h3>
              {project.name} : {project.summary}
            </h3>
            <Pairs
              items={[
                ["진행 기간", project.period],
                ["팀 구성", project.team],
                ["담당 역할", project.role],
                ["사용 기술", project.stack.join(", ")],
                ["링크", <Url key="repo" href={project.repo} />],
              ]}
            />
          </section>
          <section>
            <h3>제약사항</h3>
            <Bullets items={constraints.map(({ label, text }) => `[${label}] ${text}`)} />
          </section>
        </div>
      </div>
      <section className={styles.achievements}>
        <h3>핵심 성과</h3>
        <Bullets items={achievements.map(keepTogether)} />
      </section>
    </Slide>
  );
}

function CaseHeader({ project, title, page }: { project: Project; title: string; page: string }) {
  return (
    <header>
      <div>
        <h2>주요 프로젝트 • {project.name}</h2>
        <p>{title}</p>
      </div>
      <span>{page}</span>
    </header>
  );
}

function FigureBox({ label, figure }: { label: "Before" | "After"; figure: Figure }) {
  return (
    <figure className={styles.figure} data-kind={label}>
      <h3>{label}</h3>
      <div>
        {figure.rows.map((row) => (
          <ol key={row[0]}>
            {row.map((node) => (
              <li key={node}>{node}</li>
            ))}
          </ol>
        ))}
        {figure.bar && <i style={{ width: `${figure.bar * 100}%` }} />}
        <figcaption>{figure.caption}</figcaption>
      </div>
    </figure>
  );
}

function CaseSlides({ project, item, number }: { project: Project; item: ProblemCase; number?: number }) {
  const extra = caseSlides[item.post];
  if (!extra) throw new Error(`slides.ts 에 그림이 없는 사례: ${item.post}`);
  const code = item.code ?? extra.code;
  const tag = number ? `문제해결 ${number}` : "문제해결";
  const definition: [string, ReactNode][] = [
    ["현상", item.symptom],
    ["원인", item.cause],
  ];
  if (item.goal) definition.push(["기준", item.goal]);
  return (
    <>
      <Slide className={styles.ruled}>
        <CaseHeader project={project} title={item.title} page={`${tag} • 1/2`} />
        <div className={styles.problem}>
          <div>
            <FigureBox label="Before" figure={extra.before} />
            <FigureBox label="After" figure={extra.after} />
          </div>
          <div>
            <section>
              <h3>문제정의</h3>
              <Pairs items={definition} />
            </section>
            <section>
              <h3>결과</h3>
              <ul className={styles.results}>
                {item.results.map((result) => (
                  <li key={result.metric}>
                    {result.metric} : {result.before} → <b>{result.after}</b>
                    {result.worse && <em> 나빠짐</em>}
                    {result.note && <small>{result.note}</small>}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </Slide>
      <Slide className={styles.ruled}>
        <CaseHeader project={project} title={item.title} page={`${tag} • 2/2`} />
        <div className={styles.solution}>
          <h3>해결 과정</h3>
          <div>
            <ol className={styles.steps}>
              {item.steps.map((step) => (
                <li key={step.title}>
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                </li>
              ))}
              {item.teamwork && (
                <li>
                  <p>
                    <b>협업 :</b> {item.teamwork}
                  </p>
                </li>
              )}
            </ol>
            {code ? (
              <pre className={styles.code}>
                {code.caption}
                {"\n\n"}
                {code.body}
              </pre>
            ) : item.image ? (
              <figure className={styles.screen}>
                <Image src={item.image.src} alt={item.image.alt} loading="eager" />
                <figcaption>{item.image.caption}</figcaption>
              </figure>
            ) : (
              extra.table && (
                <div className={styles.table}>
                  <h4>{extra.table.caption}</h4>
                  <Pairs items={extra.table.rows} />
                </div>
              )
            )}
          </div>
          <h3>시사점</h3>
          <div>
            <Bullets
              items={[
                ...item.insights,
                <>
                  더 보기 <a href={blogProject(item.post)}>블로그 기록</a> · <a href={item.pr}>GitHub PR</a>
                </>,
              ]}
            />
          </div>
        </div>
      </Slide>
    </>
  );
}

function Closing() {
  return (
    <Slide className={styles.cover}>
      <div className={styles.title}>
        <h1>감사합니다.</h1>
      </div>
      <div className={styles.contact}>
        <strong>{profile.name}</strong>
        <Pairs
          items={[
            ["이메일", <a key="mail" href={`mailto:${profile.email}`}>{profile.email}</a>],
            ["블로그", <Url key="blog" href={blogUrl} />],
            ["GitHub", <Url key="github" href={profile.github} />],
          ]}
        />
      </div>
    </Slide>
  );
}

export default async function SlidesPage({ params }: Props) {
  const { name } = await params;
  const single = singles.find((entry) => entry.name === name);
  if (single) {
    return (
      <main className={styles.deck} id="main">
        <Cover project={single.project} item={single.item} />
        <Overview project={single.project} />
        <CaseSlides project={single.project} item={single.item} />
      </main>
    );
  }
  const only = detailed.find(({ slug }) => slug === name);
  return (
    <main className={styles.deck} id="main">
      <Cover project={only} />
      {!only && (
        <>
          <Intro />
          <Career />
          <Stack />
          <ProjectList items={projects.slice(0, 3)} />
          <ProjectList items={projects.slice(3)} />
        </>
      )}
      {(only ? [only] : detailed).map((project, index) => (
        <div key={project.slug}>
          <ProjectCover project={project} number={index + 1} />
          <Overview project={project} />
          {project.detail?.cases.map((item, i) => (
            <CaseSlides key={item.post} project={project} item={item} number={i + 1} />
          ))}
        </div>
      ))}
      <Closing />
    </main>
  );
}
