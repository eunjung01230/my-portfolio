import type { Metadata } from "next";
import BriefContact, { BriefFooter } from "@/components/brief/BriefContact";
import BriefHeader from "@/components/brief/BriefHeader";
import BriefHero from "@/components/brief/BriefHero";
import BriefProjects from "@/components/brief/BriefProjects";
import BriefSkills from "@/components/brief/BriefSkills";
import PageFade from "@/components/PageFade";
import styles from "./page.module.css";

export const metadata: Metadata = { alternates: { canonical: "./" } };

export default function BriefPage() {
  return (
    <PageFade>
      <div className={styles.brief}>
        <div className={styles.wrap}>
          <BriefHeader />
          <main id="main">
            <BriefHero />
            <BriefProjects />
            <BriefSkills />
            <BriefContact />
          </main>
          <BriefFooter />
        </div>
      </div>
    </PageFade>
  );
}
