import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CaseStudyCard } from "@/components/work/case-study-card";
import { getAllCaseStudies, isSideQuest } from "@/lib/mdx";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const sideQuests = getAllCaseStudies().filter(isSideQuest);
  const [lead, ...moreAstronomy] = sideQuests.filter((study) => study.tags.includes("Astronomy"));
  const projects = sideQuests.filter((study) => !study.tags.includes("Astronomy"));
  const previews: Partial<Record<string, "startup" | "harbor">> = {
    "car-infotainment": "startup",
    "pc-game-restoration": "harbor",
  };
  return (
    <div className="site-shell">
      <header className="masthead">
        <h1>Side Quests</h1>
        <p className="masthead-intro">I look for patterns in public telescope data, build pirate games, and write software for the dashboard in my car. Here’s what I’ve been working on.</p>
      </header>

      <div id="selected-work" className="scroll-mt-6">
        {lead && (
          <section className="portfolio-section" aria-labelledby="astronomy">
            <div className="section-heading"><h2 id="astronomy">Astronomy</h2></div>
            <div className="astronomy-grid">
              <CaseStudyCard study={lead} variant="side-quest" />
              <ul className="work-list">
                {moreAstronomy.map((study) => (
                  <li key={study.slug}>
                    <Link href={`/work/${study.slug}`} className="work-list-link">
                      <div>
                        <h3>{study.title}</h3>
                        <p>{study.summary}</p>
                      </div>
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="portfolio-section" aria-labelledby="other-projects">
          <div className="section-heading"><h2 id="other-projects">Games, cars &amp; other projects</h2></div>
          <div className="portfolio-grid">
            {projects.map((study) => (
              <CaseStudyCard key={study.slug} study={study} preview={previews[study.slug]} variant="side-quest" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
