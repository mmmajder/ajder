import type { Metadata } from "next";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { sideQuests } from "@/content/side-quests";
import type { SideQuest } from "@/content/types";

const questVisuals: Record<
  SideQuest["visual"],
  { src: string; alt: string }
> = {
  research: { src: "/side-quests/is26.png", alt: "IS26 logo" },
  aws: { src: "/side-quests/aws.png", alt: "AWS logo" },
  bikovic: {
    src: "/side-quests/milos-bikovic-foundation.png",
    alt: "Miloš Biković Foundation logo",
  },
  sia: {
    src: "/side-quests/social-impact-award.png",
    alt: "Social Impact Award logo",
  },
  parkup: { src: "/side-quests/parkup.png", alt: "ParkUP logo" },
  bold: { src: "/side-quests/bold.png", alt: "BOLD logo" },
  ino: { src: "/side-quests/ino30na.png", alt: "INO.30NA logo" },
  best: { src: "/side-quests/best.png", alt: "BEST logo" },
  aibg: { src: "/side-quests/aibg-v2.png", alt: "AIBG v2.0 logo" },
};

export const metadata: Metadata = {
  title: "Side quests",
  description: "A reverse-chronological record of Milan Ajder’s professional side quests, programs, certifications, community work, and research.",
};

export default function SideQuestsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Side quests / Professional"
        title="The work around the work."
        intro="Programs, certifications, research, organizing, and the communities that shaped how I build."
      />
      <section className="shell side-quests-index" aria-labelledby="side-quests-title">
        <ol className="quest-timeline">
          {sideQuests.map((quest) => {
            const visual = questVisuals[quest.visual];

            return (
              <li key={`${quest.date}-${quest.title}`}>
                <article className="quest-row">
                  <div className="quest-date">
                    <span className="quest-node" aria-hidden="true" />
                    <span className="mono">{quest.date}</span>
                    <div
                      className={`quest-visual quest-visual--${quest.visual}`}
                    >
                      <Image
                        src={visual.src}
                        alt={visual.alt}
                        fill
                        sizes="(max-width: 760px) 96px, 154px"
                      />
                    </div>
                  </div>
                  <div className="quest-main">
                    <h2>{quest.title}</h2>
                    <p>{quest.description}</p>
                    <ul className="quest-tags" aria-label="Tags">
                      {quest.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </div>
                  <div className="quest-links">
                    {quest.links.map((link) => {
                      const external = !link.href.startsWith("/");
                      return external ? (
                        <a href={link.href} key={link.href} target="_blank" rel="noreferrer">
                          {link.label}<ArrowUpRight aria-hidden="true" size={16} />
                        </a>
                      ) : (
                        <Link href={link.href as Route} key={link.href}>
                          {link.label}<ArrowUpRight aria-hidden="true" size={16} />
                        </Link>
                      );
                    })}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
