import { YearBlock } from "@/data/content";
import styles from "./TimelineRail.module.css";

interface TimelineRailProps {
  planA: YearBlock[];
}

function slugify(s: string) {
  return s.toLowerCase().replace(/\s+/g, "-");
}

export function TimelineRail({ planA }: TimelineRailProps) {
  return (
    <nav className={`${styles.rail} ${styles.timelineNav}`} aria-label="Timeline">
      <ol className={styles.list}>
        {planA.map((block) => (
          <li key={block.year} className={styles.item}>
            <a
              href={`#y-${slugify(block.year)}`}
              className={styles.link}
              title={block.title}
            >
              <span className={styles.year}>{block.year}</span>
              <span className={styles.title}>{block.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
