"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import Link from "next/link";
import styles from "./page.module.css";
import FluidGlass from "../components/FluidGlass";
import GooeyNav from "../components/GooeyNav";
import ChromaGrid from "../components/ChromaGrid";
import LaserFlow from "../components/LaserFlow";
import Prism from "../components/Prism";
import Grainient from "../components/Grainient";
import GhostCursor from "../components/GhostCursor";
import ShinyText from "../components/ShinyText";
import Reveal from "../components/Reveal";

const projects = [
  {
    title: "R2R",
    imageSrc: "/r2r.webp",
    description: "A personal finance tracker that stays out of your way — accounts, budgets and trends kept current, behind a password and a PIN.",
    tags: ["React 19", "Express", "MongoDB", "PWA"],
    liveLink: "https://r2r.aayushmistri.space",
    githubLink: "https://github.com/Aayush-Mistri/R2R",
  },
  {
    title: "Celestial AI",
    imageSrc: "/celestial.webp",
    description: "An AI product built to make complex work feel focused, useful, and effortless.",
    tags: ["AI", "LLMs", "TypeScript"],
    liveLink: "https://celestial.aayushmistri.space",
    githubLink: "https://github.com/Aayush-Mistri/Celestial.AI",
  },
  {
    title: "AI Interviewer",
    imageSrc: "/interviewer.webp",
    description: "A voice-first interviewing platform with dynamic context, tailored questions, and automated evaluation.",
    tags: ["React", "TypeScript", "Voice AI"],
    liveLink: "https://interviewer.aayushmistri.space/",
    githubLink: "https://github.com/Aayush-Mistri/AI-interviewer",
  },
  {
    title: "Cohort",
    imageSrc: "/cohort.webp",
    description: "A full-stack community platform with events, scheduled messaging, stories, and Indian-language AI translation.",
    tags: ["React", "Node.js", "MongoDB"],
    liveLink: "https://cohort.aayushmistri.space",
    githubLink: "https://github.com/Aayush-Mistri/cohort-master",
  },
];

const GithubIcon = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5a10.4 10.4 0 0 0-8 0C5 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>;
const LinkedinIcon = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7H10v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;

const navItems = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

const workItems = projects.map((project) => ({
  image: project.imageSrc,
  title: project.title,
  subtitle: project.tags.slice(0, 2).join(" · "),
  accent: "#ffffff",
  url: project.liveLink ?? project.githubLink,
  alt: `${project.title} project preview`,
}));

export default function Home() {
  const [copied, setCopied] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 900px), (pointer: coarse)");
    const sync = () => setCompact(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const copyEmail = async (email: string) => {
    await navigator.clipboard.writeText(email);
    setCopied(email);
    window.setTimeout(() => setCopied(null), 1800);
  };

  return (
    <main className={styles.page}>
      <div className={styles.navDock}>
        <GooeyNav
          items={navItems}
          initialActiveIndex={0}
          color="#ffffff"
          activeTextColor="#0a0a0a"
          size="md"
          frame
          animationTime={620}
          particleCount={16}
          spread={62}
          gooeyness={0.55}
          wobble={0.5}
        />
      </div>

      <header className={styles.hero} id="top">
        <div className={styles.heroPrism} aria-hidden="true">
          <Prism
            animationType="rotate"
            timeScale={0.25}
            glow={1.15}
            scale={4}
            height={4.2}
            baseWidth={6}
            noise={0.02}
            resolution={0.42}
            interactive={false}
          />
        </div>
        <div className={styles.heroGlass}>
          <FluidGlass
            text={"Aayush\nMistri"}
            align="left"
            textColor="#e4e8f0"
            fontWeight={800}
            shape="lens"
            size={320}
            showGlass={!compact}
            position={[0.5, 0.44]}
            refraction={0.95}
            dispersion={0.4}
            shadow={0.55}
            elevation={0.5}
            interaction="follow"
            smoothness={0.35}
            maxDevicePixelRatio={1.25}
          />
        </div>
        <div className={styles.heroFoot}>
          <div className={styles.heroMeta}>
            <span>AI Engineer / Backend Developer</span>
            <span>Ahmedabad, IN</span>
          </div>
          <div className={styles.heroRow}>
            <p>
              I turn ambitious AI ideas into reliable products — from the systems underneath to the
              experience on top.
            </p>
            <a className={styles.primaryButton} href="#work">
              Explore selected work <ArrowDownRight size={18} />
            </a>
          </div>
        </div>
      </header>

      <section className={styles.section} id="work">
        <Reveal>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}><ShinyText text="SELECTED WORK" speed={6} /></p>
            <h2>Projects made to be used.</h2>
          </div>
        </Reveal>
        <div className={styles.workGrid}>
          <ChromaGrid
            items={workItems}
            columns={2}
            minCardWidth={330}
            gap={18}
            radius={560}
            softness={0.6}
            damping={0.4}
            aspectRatio="16 / 10"
            cardRadius={18}
            dim={0.35}
            glow={0.35}
            borderGlow={0.85}
          />
        </div>
      </section>

      <section className={`${styles.section} ${styles.about}`} id="about">
        <Reveal>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}><ShinyText text="ABOUT" speed={6} /></p>
            <h2>Systems-minded by default.</h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={styles.aboutContent}>
            <p className={styles.lead}>I’m an AI engineer with a backend foundation. I care about the unglamorous parts that make products dependable: sensible architecture, useful retrieval, clear interfaces, and practical decisions.</p>
            <div className={styles.detailGrid}>
              <div><span>FOCUS</span><p>LLMs, RAG, backend systems, product engineering</p></div>
              <div><span>TOOLKIT</span><p>Python, TypeScript, LangChain, Node.js, MongoDB, SQL</p></div>
              <div><span>LOCATION</span><p>Ahmedabad, India</p></div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={`${styles.section} ${styles.writing}`} id="writing">
        <Reveal>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}><ShinyText text="WRITING" speed={6} /></p>
            <h2>Research and ideas.</h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Link className={styles.writingCard} href="/writing/a2a-payments">
            <div className={styles.writingCover}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/a2a-payments-cover.webp"
                alt="Abstract sphere formed from a field of dots"
                loading="lazy"
              />
            </div>
            <div className={styles.writingTitle}>
              <span className={styles.writingTag}>RESEARCH PAPER</span>
              <h3>Paying Without Humans: Design and Simulation of Agent-to-Agent Payments</h3>
              <p className={styles.writingDescription}>Artificial intelligence agents can perform tasks and purchase services on behalf of users. However, most existing payment systems require direct human approval.</p>
              <time className={styles.writingDate} dateTime="2026-12-17">17 December 2026</time>
              <ArrowDownRight size={22} aria-hidden="true" />
            </div>
          </Link>
        </Reveal>
      </section>

      <footer className={styles.footer} id="contact">
        <div className={styles.laserStage} aria-hidden="true">
          {compact ? (
            <Grainient
              colors={["#0a0a0a", "#141416", "#1e1e22", "#2c2c32"]}
              type="radial"
              flow={1.1}
              scale={1.4}
              speed={0.35}
              silk={0.3}
              grainAmount={0.05}
              dpr={0.75}
              contrast={0.9}
              saturation={0}
              interactive={false}
              clickSwirl={false}
            />
          ) : (
            <LaserFlow
              surfaceRef={contactRef}
              beamPosition={0.42}
              color="#cfe0ff"
              intensity={1.9}
              beamWidth={1.6}
              flare={1.7}
              spread={1.6}
              spill={1.1}
              fog={0.28}
              dust={1.5}
              dpr={0.85}
            />
          )}
        </div>
        <div className={styles.footerInner}>
          <div className={styles.contactPanel} ref={contactRef}>
            <Reveal>
              <p className={styles.eyebrow}><ShinyText text="GET IN TOUCH" speed={6} /></p>
              <h2>Let’s make something <em>worth using.</em></h2>
            </Reveal>
            <Reveal delay={0.12}>
              <div className={styles.contactRow}>
                <div className={styles.emailButtons}>
                  {["aayushhmistri@gmail.com", "aayushkmistri@proton.me"].map((email) => (
                    <div key={email} className={styles.emailItem}>
                      <button onClick={() => copyEmail(email)} className={styles.emailButton}>
                        <Mail size={17} /> {copied === email ? "Email copied" : email} {copied === email ? <Check size={17} /> : <Copy size={16} />}
                      </button>
                      <a
                        className={styles.emailExternal}
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&body=${encodeURIComponent("you are hired!")}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open Gmail compose for ${email}`}
                        title="Open Gmail compose"
                      >
                        <ArrowUpRight size={17} />
                      </a>
                    </div>
                  ))}
                </div>
                <div className={styles.socials}>
                  <a href="https://github.com/Aayush-Mistri" target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
                  <a href="https://linkedin.com/in/aayush-mistri-9ba79334a" target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
                </div>
              </div>
            </Reveal>
          </div>
          <p className={styles.copyright}>© {new Date().getFullYear()} Aayush Mistri</p>
        </div>
      </footer>

      <div className={styles.cursorLayer} aria-hidden="true">
        <GhostCursor
          color="#e6eaf2"
          size={52}
          trailLength={40}
          inertia={0.45}
          turbulence={0.5}
          drift={0.25}
          bloomStrength={0.55}
          grainIntensity={0.04}
          maxDevicePixelRatio={1}
          targetPixels={350000}
        />
      </div>
    </main>
  );
}
