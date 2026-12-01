"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BriefcaseBusiness, Compass, FlaskConical, Home, UserRound } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const destinations = [
  { label: "Home", href: "/", icon: Home },
  { label: "Work", href: "/work", icon: BriefcaseBusiness },
  { label: "Research", href: "/research", icon: FlaskConical },
  { label: "Side quests", href: "/side-quests", icon: Compass },
  { label: "About", href: "/about", icon: UserRound },
] as const;

export function SiteDock() {
  const pathname = usePathname();

  return (
    <nav className="site-dock" aria-label="Quick navigation">
      {destinations.map(({ label, href, icon: Icon }) => {
        const isActive = href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link key={href} href={href} aria-label={label} aria-current={isActive ? "page" : undefined}>
            <Icon aria-hidden="true" size={19} />
            <span>{label}</span>
          </Link>
        );
      })}
      <ThemeToggle />
    </nav>
  );
}
