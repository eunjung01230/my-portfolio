import Link from "next/link";
import { blogUrl } from "@/data/profile";
import PlaneMark from "./PlaneMark";
import ReadingPlane from "./ReadingPlane";
import SectionNav from "./SectionNav";
import SiteName from "./SiteName";
import ThemeToggle from "./ThemeToggle";
import ViewSwitch from "./ViewSwitch";

export default function SiteHeader({ view }: { view?: "note" }) {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="site-title" href="/">
          <PlaneMark />
          <SiteName />
        </Link>
        <nav className="site-nav" aria-label="주요 메뉴">
          <SectionNav />
          <a className="wide-only" href={`${blogUrl}/`}>
            블로그 ↗
          </a>
        </nav>
        <ViewSwitch current={view} />
        <ThemeToggle />
      </div>
      <ReadingPlane />
    </header>
  );
}
