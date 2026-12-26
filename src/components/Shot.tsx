import Image from "next/image";
import type { Project } from "@/data/projects";
import styles from "./Shot.module.css";

/** 프로젝트 색 위에 실제 화면을 올린 그림. 모든 프로젝트가 같은 비율을 쓴다. */
export default function Shot({
  project,
  preload = false,
}: {
  project: Project;
  preload?: boolean;
}) {
  const { screens, tint } = project;
  const phone = screens[0].phone;
  return (
    <div
      className={`${styles.stage} ${phone ? styles.phones : styles.windows}`}
      style={{ background: tint }}
      data-count={screens.length}
      data-kind={phone ? "phone" : "window"}
    >
      {screens.map((screen) => (
        <Image
          key={screen.alt}
          src={screen.src}
          alt={screen.alt}
          preload={preload}
        />
      ))}
    </div>
  );
}
