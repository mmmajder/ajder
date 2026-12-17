import { profile } from "./profile";

export const homeSignals = [
  {
    code: "BUILD",
    title: "Software across web and mobile",
    detail: "Products, systems, and selected technical decisions.",
    href: "/work",
  },
  {
    code: "RESEARCH",
    title: "AI-assisted development",
    detail: "Two survey waves · seven months apart.",
    href: "/research",
  },
  {
    code: "SIDE QUESTS",
    title: "Professional side quests",
    detail: "Programs, certifications, organizing, and community work.",
    href: "/side-quests",
  },
] as const;

export const homeEvidence = [
  {
    title: "AI & Developer Work",
    description: "A longitudinal study of productivity, mental effort, focus, trust, and coding-agent adoption.",
    href: "/research",
  },
  {
    title: "Expertise across the stack",
    description: "Building lead management, regulatory compliance, and health-tech products-from product interfaces and workflows to APIs, data, integrations, and cloud delivery.",
    href: "/work",
  },
  {
    title: `${profile.certifications.length}× AWS Certified`,
    description: "Solutions Architect – Associate and Developer – Associate.",
    href: "/about#certification",
  },
  {
    title: "Side quests",
    description: "Programs, certifications, research, organizing, and the communities that shaped how I build.",
    href: "/side-quests",
  },
] as const;
