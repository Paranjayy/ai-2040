"use client";

import { useEffect, useState } from "react";
import { YearBlock } from "@/data/content";
import styles from "./TimelineRail.module.css";

interface TimelineRailProps {
  planA: YearBlock[];
}

function slugify(s: string) {
  return s.toLowerCase().replace(/\s+/g, "-");
}

function WorldMap() {
  // Stylized dot-map of the Americas / Atlantic world with red dots
  return (
    <svg
      viewBox="0 0 200 160"
      className={styles.map}
      aria-hidden="true"
      role="img"
    >
      <title>World map with frontier AI locations</title>
      <defs>
        <pattern id="dots" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.6" fill="currentColor" opacity="0.25" />
        </pattern>
      </defs>
      <rect width="200" height="160" fill="url(#dots)" opacity="0.6" />
      {/* North America */}
      <path
        d="M20,60 Q40,30 70,35 Q100,25 120,45 Q130,60 120,80 Q110,95 90,100 Q70,105 50,95 Q30,85 20,60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.7"
      />
      {/* South America */}
      <path
        d="M75,105 Q95,105 105,120 Q110,140 95,155 Q80,150 75,135 Q70,120 75,105"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.7"
      />
      {/* Europe/Africa */}
      <path
        d="M130,50 Q150,45 165,55 Q170,75 160,90 Q150,110 135,115 Q130,100 135,80 Q140,65 130,50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.7"
      />
      {/* Red frontier dots */}
      <circle cx="45" cy="55" r="2.5" className={styles.mapDot} />
      <circle cx="95" cy="60" r="2.5" className={styles.mapDot} />
      <circle cx="105" cy="65" r="2.5" className={styles.mapDot} />
      <circle cx="115" cy="58" r="2.5" className={styles.mapDot} />
      <circle cx="85" cy="52" r="2.5" className={styles.mapDot} />
      <circle cx="155" cy="62" r="2.5" className={styles.mapDot} />
      <circle cx="148" cy="70" r="2.5" className={styles.mapDot} />
    </svg>
  );
}

function PolicyGrid() {
  return (
    <div className={styles.policyGrid} aria-hidden="true">
      <div className={`${styles.policyCell} ${styles.active}`}>A</div>
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={`${styles.policyCell} ${styles.discussion}`} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
      <div className={styles.policyCell} />
    </div>
  );
}

export function TimelineRail({ planA }: TimelineRailProps) {
  const [activeYear, setActiveYear] = useState<string>(planA[0]?.year ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const handle = (id: string) => (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          setActiveYear(id);
        }
      });
    };

    planA.forEach((block) => {
      const el = document.getElementById(`y-${slugify(block.year)}`);
      if (!el) return;
      const obs = new IntersectionObserver(handle(block.year), {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      });
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [planA]);

  return (
    <div className={styles.rail}>
      {/* Current year badge */}
      <div className={styles.yearBadge} aria-label="Current year">
        <span className={styles.yearBadgeLabel}>2026</span>
      </div>

      {/* Visual: world map + policy grid */}
      <div className={styles.visualCard}>
        <WorldMap />
        <div className={styles.visualMeta}>
          <div className={styles.metaLine}>
            <span className={styles.metaDot} />
            <span>Reliable Agent</span>
          </div>
          <div className={styles.metaRow}>
            <div className={styles.metaGroup}>
              <span className={styles.metaValue}>62%</span>
              <span className={styles.metaLabel}>Employment</span>
            </div>
            <div className={styles.metaGroup}>
              <span className={styles.metaValue}>$47K</span>
              <span className={styles.metaLabel}>Median Income</span>
            </div>
          </div>
          <PolicyGrid />
        </div>
      </div>

      {/* Timeline nav */}
      <nav className={styles.timeline} aria-label="Timeline">
        <div className={styles.timelineHeading}>Timeline</div>
        <ol className={styles.list} role="list">
          {planA.map((block) => {
            const isActive = block.year === activeYear;
            return (
              <li
                key={block.year}
                className={`${styles.item} ${isActive ? styles.active : ""}`}
              >
                <a
                  href={`#y-${slugify(block.year)}`}
                  className={styles.link}
                  title={block.title}
                >
                  <span className={styles.year}>{block.year}</span>
                  <span className={styles.title}>{block.title}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
