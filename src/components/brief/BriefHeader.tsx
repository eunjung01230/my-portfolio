import Link from "next/link";
import HeaderMenu from "@/components/HeaderMenu";
import PlaneMark from "@/components/PlaneMark";
import ThemeToggle from "@/components/ThemeToggle";
import ViewSwitch from "@/components/ViewSwitch";
import { blogUrl, profile } from "@/data/profile";
import styles from "./BriefHeader.module.css";

export default function BriefHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.logo} href="/" aria-label={`${profile.brand} 홈`}>
        <PlaneMark />
        {profile.brand}
      </Link>
      <HeaderMenu>
        <a href="#brief-about">About</a>
        <a href="#brief-projects">Projects</a>
        <a href="#brief-skills">Skills</a>
        <a href="#brief-contact">Contact</a>
        <a href={`${blogUrl}/`}>Blog ↗</a>
      </HeaderMenu>
      <ViewSwitch current="brief" />
      <ThemeToggle />
    </header>
  );
}
