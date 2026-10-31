import type { Metadata } from "next";
import ResearchUnavailable from "@/components/research-unavailable";
import ResearchDashboard from "@/components/research-dashboard";
import { research } from "@/content/research";
import { researchPublic } from "@/lib/feature-flags";

export const metadata: Metadata = researchPublic
  ? { title: "AI Assistants and Developer Work", description: research.summary }
  : { title: "Research - Coming soon", description: "The research and its findings will be available once the paper is published.", robots: { index: false, follow: false } };

export default function ResearchPage() {
  if (!researchPublic) return <ResearchUnavailable />;
  return <ResearchDashboard />;
}

