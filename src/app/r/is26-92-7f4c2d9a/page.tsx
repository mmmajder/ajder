import type { Metadata } from "next";
import ResearchDashboard from "@/components/research-dashboard";
import { research } from "@/content/research";

export const metadata: Metadata = {
  title: "AI Assistants and Developer Work | IS'26",
  description: research.summary,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function Is26ResearchPage() {
  return (
    <ResearchDashboard dataPathPrefix="/r/is26-92-7f4c2d9a/data" />
  );
}
