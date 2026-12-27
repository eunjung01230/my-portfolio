import { intro } from "@/data/brief";
import { profile } from "@/data/profile";
import styles from "./BriefHero.module.css";
import BriefResults from "./BriefResults";

export default function BriefHero() {
  const [first, second] = intro.title;
  return (
    <section className={styles.hero} id="brief-about">
      <div>
        <p className={styles.name}>
          {profile.name} <span lang="en">{intro.englishName}</span>
        </p>
        <h1 lang="en">
          {first}
          <br />
          <span>
            {second}
            <i>.</i>
          </span>
        </h1>
        <p className={styles.bio}>
          <strong>{intro.lead}</strong>
          <br />
          {intro.text}
        </p>
        <div className={styles.actions}>
          <a className={styles.pill} href="#brief-projects">
            프로젝트 보기
          </a>
          <a className={styles.repo} href={profile.github}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5A11.8 11.8 0 0 0 8.3 23.5c.6.1.8-.3.8-.6v-2.2c-3.4.8-4.1-1.4-4.1-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.4 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.3-3.2c-.1-.3-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.3 2.9.1 3.2a4.7 4.7 0 0 1 1.3 3.2c0 4.7-2.9 5.7-5.6 6 .5.4.9 1.1.9 2.2v3.1c0 .3.2.7.8.6A11.8 11.8 0 0 0 12 .5Z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
      <BriefResults />
    </section>
  );
}
