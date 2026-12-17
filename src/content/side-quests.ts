import { developerCertification, solutionsArchitectCertification, type Certification } from "./certifications";
import type { SideQuest } from "./types";

function awsCertificationQuest({ date, title, description, href }: Certification): SideQuest {
  return {
    date,
    title,
    description,
    tags: ["Certification", "AWS"],
    links: [{ label: "View credential", href }],
    visual: "aws",
  };
}

export const sideQuests: SideQuest[] = [
  awsCertificationQuest(solutionsArchitectCertification),
  {
    date: "2026",
    title: "AI-assisted development survey",
    description: "A longitudinal survey exploring how software professionals use AI tools, with attention to productivity, mental effort, focus, trust, and coding-agent adoption.",
    tags: ["Survey", "Research"],
    links: [{ label: "Open the research", href: "/research" }],
    visual: "research",
  },
  awsCertificationQuest(developerCertification),
  {
    date: "March–November 2024",
    title: "Miloš Biković Foundation · Young Talents",
    description: "Selected as one of 30 students from five Serbian universities for a nine-month multidisciplinary program. The experience combined workshops, study visits, new professional connections, and student-led projects-including work on a health education podcast.",
    tags: ["Fellowship", "Education", "Community"],
    links: [
      { label: "Read about the program", href: "https://fondacijamilosbikovic.org/svecano-zatvaranje-pilot-projekta-osnazivanje-mladih-talenata/" },
      { label: "Foundation on Instagram", href: "https://www.instagram.com/milosbikovicfondacija/" },
    ],
    visual: "bikovic",
  },
  {
    date: "May–October 2024",
    title: "Social Impact Award · Audience Choice winner",
    description: "Developed a social entrepreneurship idea through workshops and mentorship, pitched it to a jury in Belgrade, and won the Audience Choice Award. The program concluded at the international SIA Summit in Mannheim, hosted at SAP headquarters.",
    tags: ["Social entrepreneurship", "Award", "Incubation"],
    links: [
      { label: "Read the recap", href: "https://www.linkedin.com/posts/milan-ajder-0221801b9_what-a-journey-its-been-this-year-activity-7274679755025580032-r3pS" },
      { label: "SIA Serbia on Instagram", href: "https://www.instagram.com/sia_serbia/" },
    ],
    visual: "sia",
  },
  {
    date: "August 2024",
    title: "ParkUP! student startup camp",
    description: "Joined a multidisciplinary team at Science Technology Park Belgrade to move from a problem to a startup concept and final pitch through intensive workshops, mentoring, and collaborative product work.",
    tags: ["Startup camp", "Entrepreneurship", "Teamwork"],
    links: [{ label: "View the event recap", href: "https://www.linkedin.com/posts/nau%C4%8Dno-tehnolo%C5%A1kiparkbeograd_parkup-activity-7219276385507278848-PcTl" }],
    visual: "parkup",
  },
  {
    date: "February 2024",
    title: "BOLD Serbia regional workshop",
    description: "Participated in the regional entrepreneurship workshop in Niš, working through business ideas, team collaboration, and practical venture-building sessions.",
    tags: ["Entrepreneurship", "Workshop"],
    links: [{ label: "View the event post", href: "https://www.instagram.com/p/C47r_nYLwTA/" }],
    visual: "bold",
  },
  {
    date: "2023",
    title: "INO.30NA · Young Innovators Program",
    description: "Completed ICT Hub’s five-week education program in innovation and innovation management, covering customer problems, solution development, and sustainable business models.",
    tags: ["Innovation", "Education", "Entrepreneurship"],
    links: [{ label: "INO.30NA at ICT Hub", href: "https://www.icthub.rs/en/article/why-ict-hub-2" }],
    visual: "ino",
  },
  {
    date: "August 2022",
    title: "BEST Novi Sad regional course",
    description: "Worked as part of the organizing team for a regional BEST course, helping deliver the participant experience and coordinate an international student event.",
    tags: ["Organizing", "Community", "BEST"],
    links: [{ label: "Visit BEST Novi Sad", href: "https://bestns.org.rs/en/" }],
    visual: "best",
  },
  {
    date: "March 2022",
    title: "Artificial Intelligence BattleGround v2.0",
    description: "Served on the topic team and helped build the competition application used by participants to create and test bots against one another in a prepared game environment.",
    tags: ["AI", "Organizing", "Competition"],
    links: [{ label: "About the hackathon", href: "https://bestns.org.rs/projekti/" }],
    visual: "aibg",
  },
];
