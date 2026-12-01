import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import {
  ArrowUpRight,
  Github,
  HeartPulse,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Workflow,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { research } from "@/content/research";

const featuredProjects = [
  { project: projects[0], icon: Layers3 },
  { project: projects[1], icon: Workflow },
  { project: projects[4], icon: HeartPulse },
] as const;

const totalResponses = research.waves.reduce((total, wave) => total + wave.respondents, 0);

export default function Home() {
  return (
    <div className="aurora-home" data-home-version="aurora">
      <div className="aurora-shell">
        <header className="aurora-header">
          <Link className="aurora-brand" href="/" aria-label="AJDER, home">
            <span className="brand-dragon" aria-hidden="true">
              <Image src="/ajder-mark-dragon.png" alt="" width={46} height={46} priority />
            </span>
            <span>AJDER</span>
            <i aria-hidden="true" />
            <small>ajder.dev</small>
          </Link>

          <nav className="aurora-nav" aria-label="Primary navigation">
            <Link href="/work">Work</Link>
            <Link href="/research">Research</Link>
            <Link href="/side-quests">Side quests</Link>
            <Link href="/about">About</Link>
          </nav>
          <ThemeToggle className="aurora-header-theme" />
        </header>

        <section className="aurora-card aurora-intro" aria-labelledby="home-title">
          <div className="aurora-intro-copy">
            <p className="aurora-domain">ajder.dev</p>
            <p className="aurora-kicker">Personal workspace</p>
            <h1 id="home-title">{profile.name}</h1>
            <p className="aurora-role">{profile.role}</p>
            <p className="aurora-statement">
              <span aria-hidden="true" />
              I build products end to end — from interfaces to the systems behind them.
            </p>
            <p className="aurora-location"><MapPin aria-hidden="true" size={16} />{profile.location}</p>
          </div>
          <div className="aurora-glow" aria-hidden="true" />
        </section>

        <div className="aurora-grid aurora-grid-primary aurora-dashboard-grid">
          <section className="aurora-card aurora-projects" aria-labelledby="selected-systems-title">
            <div className="aurora-card-heading">
              <div>
                <p className="aurora-kicker">01 / Work</p>
                <h2 id="selected-systems-title">Selected systems</h2>
                <p className="aurora-subnote">{projects.length} selected systems</p>
              </div>
              <Link className="aurora-heading-link" href="/work">All work <ArrowUpRight aria-hidden="true" size={17} /></Link>
            </div>

            <div className="aurora-project-list">
              {featuredProjects.map(({ project, icon: Icon }) => (
                <ViewTransition name={`work-${project.slug}`} share="work-card-morph" default="none" key={project.slug}>
                  <Link href={`/work/${project.slug}`}>
                    <Icon aria-hidden="true" size={20} />
                    <span>
                      <strong>{project.title}</strong>
                      <small>{project.system}</small>
                    </span>
                    <ArrowUpRight aria-hidden="true" size={18} />
                  </Link>
                </ViewTransition>
              ))}
            </div>
          </section>

          <Link className="aurora-card aurora-research" href="/research" aria-labelledby="research-card-title">
            <div className="aurora-card-heading">
              <div>
                <p className="aurora-kicker">02 / Research</p>
                <h2 id="research-card-title">AI &amp; Developer Work</h2>
              </div>
              <ArrowUpRight aria-hidden="true" size={18} />
            </div>
            <div className="aurora-research-content">
              <p className="aurora-total"><strong>{totalResponses}</strong><span>total<br />responses</span></p>
              <div className="aurora-bars" aria-label={`${research.waves[0].respondents} responses in wave one and ${research.waves[1].respondents} in wave two`}>
                <div><b>Wave 01</b><i className="aurora-bar-one" /><span>{research.waves[0].respondents}</span></div>
                <div><b>Wave 02</b><i className="aurora-bar-two" /><span>{research.waves[1].respondents}</span></div>
              </div>
            </div>
            <p className="aurora-card-note">Two survey waves · approximately seven months apart</p>
          </Link>

          <Link className="aurora-card aurora-about-card" href="/about" aria-labelledby="about-card-title">
            <div className="aurora-about-image">
              <Image src="/ajder-mark-dragon.png" alt="AJDER dragon mark" fill sizes="(max-width: 760px) 50vw, 280px" priority />
            </div>
            <div className="aurora-about-copy">
              <p className="aurora-kicker">03 / About</p>
              <h2 id="about-card-title">AJDER</h2>
              <p>[EYE-der] · Persian origin</p>
              <span>Meet Milan <ArrowUpRight aria-hidden="true" size={16} /></span>
            </div>
          </Link>
          <Link className="aurora-card aurora-small-card aurora-experience-card" href="/work">
            <p className="aurora-kicker">04 / Experience</p>
            <div><strong>{profile.experience.years}</strong><span>years in industry</span></div>
            <p>CodeBridge · Codolis</p>
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>

          <a className="aurora-card aurora-small-card aurora-certification-card" href="https://www.credly.com/badges/3e46501c-9209-42e0-b422-f46b2f077aea/linked_in_profile" target="_blank" rel="noreferrer">
            <p className="aurora-kicker">05 / Certification</p>
            <div><strong>AWS</strong></div>
            <p>Developer – Associate</p>
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>

          <Link className="aurora-card aurora-side-card" href="/side-quests">
            <div>
              <p className="aurora-kicker">06 / Side quests</p>
              <h2>Side quests</h2>
            </div>
            <p>Research · Programs · Awards · Community</p>
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>

          <section className="aurora-card aurora-contact-card" aria-labelledby="contact-title">
            <div>
              <p className="aurora-kicker">07 / Contact</p>
              <h2 id="contact-title">Let&apos;s talk.</h2>
            </div>
            <nav aria-label="Contact links">
              <a href={`mailto:${profile.links.email}`} aria-label="Email Milan"><Mail aria-hidden="true" size={19} /></a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github aria-hidden="true" size={19} /></a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin aria-hidden="true" size={19} /></a>
            </nav>
          </section>
        </div>

      </div>
    </div>
  );
}
