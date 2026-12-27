import Image from "next/image";
import type { Folder } from "@/data/brief";
import { profile } from "@/data/profile";
import type { Project } from "@/data/projects";
import styles from "./BriefProjects.module.css";
import FolderIcon from "./FolderIcon";

/** 폴더 하나의 내용: 뒤에서 나오는 문서 세 장과 앞면 */
export default function ProjectFolder({
  project,
  folder,
}: {
  project: Project;
  folder: Folder;
}) {
  const { point, work, screen } = folder;
  const { src, phone } = project.screens[0];
  const image = <Image src={src} alt="" draggable={false} />;

  return (
    <>
      {/* 문서의 내용은 이동한 화면에 모두 있으므로 화면 읽기에서는 뺀다. */}
      <span className={styles.pages} aria-hidden="true">
        <span className={`${styles.doc} ${styles.left}`}>
          <span className={styles.folio}>{project.name}</span>
          <b>{point.title}</b>
          <span className={styles.key}>{point.key}</span>
          <span className={styles.memo}>{point.memo}</span>
        </span>
        <span className={`${styles.doc} ${styles.right}`}>
          <span className={styles.folio}>구현 범위</span>
          <b>{work.title}</b>
          <span className={styles.steps}>
            {work.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
        </span>
        <span className={`${styles.doc} ${styles.center}`}>
          <span className={styles.folio}>
            <span>
              {project.name}&emsp;/&emsp;{screen}
            </span>
            <i>{profile.brand.toUpperCase()}</i>
          </span>
          {phone ? (
            <span className={styles.phone}>
              <span>
                <b>{project.name}</b>
                {screen}
                <i>{project.stack[0]}</i>
              </span>
              {image}
            </span>
          ) : (
            image
          )}
        </span>
      </span>
      <span className={styles.face}>
        <span className={styles.kind}>
          {project.team === "개인" ? "Solo" : "Team"} · {folder.category}
        </span>
        <strong>{project.name}</strong>
        <span className={styles.text}>{folder.text ?? project.label}</span>
        <FolderIcon name={folder.icon} className={styles.icon} />
        {!project.detail && <span className="sr-only">블로그 기록</span>}
      </span>
    </>
  );
}
