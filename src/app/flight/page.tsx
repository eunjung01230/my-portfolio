import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Flight, { type Stop } from "@/components/flight/Flight";
import Window from "@/components/flight/Window";
import LockLab from "@/components/labs/LockLab";
import SpoilerLab from "@/components/labs/SpoilerLab";
import TransferLab from "@/components/labs/TransferLab";
import TripLab from "@/components/labs/TripLab";
import SiteName from "@/components/SiteName";
import ThemeToggle from "@/components/ThemeToggle";
import ViewSwitch from "@/components/ViewSwitch";
import PageFade from "@/components/PageFade";
import Roles from "@/components/Roles";
import { blogUrl, profile } from "@/data/profile";
import { findProject, projects, type Project } from "@/data/projects";
import { casePath, projectLinks } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

const description =
  "종이비행기로 프로젝트를 오가며 해결한 문제를 직접 돌려 보는 화면";

export function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return pageMetadata({ title: "비행", description }, parent);
}

// 출발 화면에 떠 있는 종이의 자리: 왼쪽, 위, 너비(%), 기울기(도)
const kites = [
  [0, 4, 56, -3],
  [47, 0, 50, 3],
  [4, 56, 42, 2],
  [54, 50, 17, -4],
  [77, 47, 18, 4],
];

function screen(project: Project, index = 0) {
  const { src, alt } = project.screens[index];
  return <Image src={src} alt={alt} />;
}

function About({ project }: { project: Project }) {
  return (
    <div>
      <h2 className={styles.name}>{project.name}</h2>
      <p className={styles.summary}>{project.summary}</p>
      <p className={styles.facts}>
        {project.team}, {project.period}
        <br />
        {project.role}
        <br />
        {project.stack.join(", ")}
      </p>
      <p className={styles.links}>
        {project.detail && (
          <Link href={`/projects/${project.slug}/`}>프로젝트 자세히</Link>
        )}
        {projectLinks(project).map((link) => (
          <a key={link.href} href={link.href}>
            {link.text} ↗
          </a>
        ))}
      </p>
    </div>
  );
}

function Phones({ project }: { project: Project }) {
  return (
    <div className={styles.phones}>
      {project.screens.map(({ src, alt }) => (
        <Image key={alt} src={src} alt={alt} />
      ))}
    </div>
  );
}

const chagok = findProject("chagok");
const nolibang = findProject("nolibang");
const nospo = findProject("nospo");

const views: Record<string, React.ReactNode> = {
  chagok: (
    <Window
      label="차곡 살펴보기"
      tabs={[
        { title: "예약 화면", content: screen(chagok) },
        {
          title: "동시 요청 실험",
          content: (
            <LockLab>
              <Link href={casePath("chagok", 1)}>고친 과정 보기</Link>
            </LockLab>
          ),
        },
        {
          title: "전송량 비교",
          content: (
            <TransferLab>
              <Link href={casePath("chagok", 2)}>줄인 과정 보기</Link>
            </TransferLab>
          ),
        },
        { title: "운영 분석", content: screen(chagok, 1) },
      ]}
    />
  ),
  nolibang: (
    <Window
      label="놀이방 살펴보기"
      tabs={[
        {
          title: "응답 시간 체험",
          content: (
            <TripLab>
              <Link href={casePath("nolibang", 1)}>줄인 과정 보기</Link>
            </TripLab>
          ),
        },
        { title: "학습 화면", content: screen(nolibang) },
      ]}
    />
  ),
  nospo: (
    <Window
      label="노스포 살펴보기"
      tabs={[
        { title: "진도 바꿔 보기", content: <SpoilerLab /> },
        { title: "홈 화면", content: screen(nospo) },
      ]}
    />
  ),
};

const stops: Stop[] = [
  {
    id: "start",
    name: "출발",
    content: (
      <>
        <div>
          <Roles />
          <h1 className={styles.headline}>
            {profile.headline[0]}
            <br />
            {profile.headline[1]}
          </h1>
          <p className={styles.lead}>
            화면부터 DB까지 직접 따라가며 고친 다섯 프로젝트입니다. 비행기를
            끌면 다음 프로젝트로 갑니다.
          </p>
          <p className={styles.actions}>
            <button type="button" className={styles.go} data-go={1}>
              차곡으로 출발
            </button>
            <Link className="text-link" href="/">
              노트로 읽기
            </Link>
          </p>
        </div>
        <div className={styles.kites}>
          {projects.map((project, i) => {
            const [left, top, width, angle] = kites[i];
            return (
              <button
                key={project.slug}
                type="button"
                data-go={i + 1}
                style={
                  {
                    left: `${left}%`,
                    top: `${top}%`,
                    width: `${width}%`,
                    aspectRatio: project.screens[0].phone ? 0.62 : 1.62,
                    "--angle": `${angle}deg`,
                  } as React.CSSProperties
                }
              >
                <Image src={project.screens[0].src} alt="" loading="eager" />
                <span>{project.name}</span>
              </button>
            );
          })}
        </div>
      </>
    ),
  },
  ...projects.map((project) => ({
    id: project.slug,
    name: project.name,
    content: (
      <>
        <About project={project} />
        {views[project.slug] ?? <Phones project={project} />}
      </>
    ),
  })),
];

export default function FlightPage() {
  return (
    <PageFade>
      <Flight
        stops={stops}
        header={
          <header className={styles.header}>
            <Link className={styles.title} href="/">
              <SiteName />
            </Link>
            <a className={styles.blog} href={`${blogUrl}/`}>
              블로그 ↗
            </a>
            <ViewSwitch current="flight" />
            <ThemeToggle />
          </header>
        }
      />
    </PageFade>
  );
}
