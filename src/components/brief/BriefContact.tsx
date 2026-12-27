import { blogUrl, profile } from "@/data/profile";
import styles from "./BriefContact.module.css";

export default function BriefContact() {
  return (
    <section className={styles.contact} id="brief-contact">
      <h2 lang="en">Contact</h2>
      <div>
        <a className={styles.email} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <p className={styles.social}>
          <a href={profile.github}>GitHub ↗</a>
          <a href={`${blogUrl}/`}>Blog ↗</a>
        </p>
      </div>
    </section>
  );
}

export function BriefFooter() {
  return (
    <footer className={styles.footer}>
      <span>
        © {new Date().getFullYear()} {profile.name} · {profile.brand}
      </span>
      <a href="#top">맨 위로</a>
    </footer>
  );
}
