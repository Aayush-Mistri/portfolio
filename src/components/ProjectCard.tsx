import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  index: string;
  title: string;
  imageSrc: string;
  description: string;
  tags: string[];
  liveLink?: string;
  githubLink: string;
}

const GithubIcon = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5a10.4 10.4 0 0 0-8 0C5 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>;

export default function ProjectCard({ index, title, imageSrc, description, tags, liveLink, githubLink }: ProjectCardProps) {
  return (
    <article className={styles.cardWrap}>
      <SpotlightCard className={styles.card}>
        <div className={styles.preview} aria-label={`${title} project screenshot`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageSrc} alt={`${title} project preview`} />
        </div>
        <div className={styles.content}>
          <div className={styles.meta}><span>{index}</span><span>SELECTED PROJECT</span></div>
          <h3>{title}</h3>
          <p>{description}</p>
          <div className={styles.footer}>
            <div className={styles.tags}>{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className={styles.links}>
              {liveLink && <a href={liveLink} target="_blank" rel="noreferrer" aria-label={`Open ${title} live site`}><ArrowUpRight size={19} /></a>}
              <a href={githubLink} target="_blank" rel="noreferrer" aria-label={`Open ${title} on GitHub`}><GithubIcon /></a>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </article>
  );
}
