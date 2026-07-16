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
  // Simplified, recognizable continents with red frontier AI dots
  return (
    <svg
      viewBox="0 0 220 140"
      className={styles.map}
      aria-hidden="true"
      role="img"
    >
      <title>World map with frontier AI locations</title>
      <defs>
        <pattern id="dots" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.5" fill="currentColor" opacity="0.2" />
        </pattern>
      </defs>
      <rect width="220" height="140" fill="url(#dots)" opacity="0.5" />

      {/* North America — more recognizable outline */}
      <path
        d="M12,42 L28,38 L45,22 L75,18 L95,25 L110,40 L105,58 L92,68 L78,70 L65,82 L52,88 L38,82 L28,72 L18,60 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.7"
      />
      {/* South America */}
      <path
        d="M72,88 L92,88 L105,100 L100,125 L88,135 L78,128 L70,110 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.7"
      />
      {/* Europe */}
      <path
        d="M142,40 L158,36 L168,45 L162,55 L148,58 L140,52 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.7"
      />
      {/* Africa */}
      <path
        d="M142,62 L160,62 L170,78 L165,105 L150,118 L138,108 L135,82 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.7"
      />
      {/* Asia */}
      <path
        d="M170,42 L190,35 L205,42 L210,62 L198,78 L180,75 L172,60 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.7"
      />

      {/* Red frontier dots — AI lab locations */}
      <circle cx="32" cy="48" r="2.5" className={styles.mapDot} />
      <circle cx="58" cy="55" r="2.5" className={styles.mapDot} />
      <circle cx="75" cy="62" r="2.5" className={styles.mapDot} />
      <circle cx="92" cy="46" r="2.5" className={styles.mapDot} />
      <circle cx="100" cy="52" r="2.5" className={styles.mapDot} />
      <circle cx="152" cy="48" r="2.5" className={styles.mapDot} />
      <circle cx="182" cy="58" r="2.5" className={styles.mapDot} />
      <circle cx="198" cy="50" r="2.5" className={styles.mapDot} />
    </svg>
  );
}

function PolicyGrid() {
  const rows = [
    { label: "Current Policy", cells: ["empty", "empty", "active", "empty", "empty"] },
    { label: "In Discussion", cells: ["empty", "discussion", "empty", "empty", "empty"] },
    { label: "Off the Table", cells: ["discussion", "empty", "empty", "empty", "empty"] },
  ];
  return (
    <div className={styles.policyGridWrap} aria-hidden="true">
      {rows.map((row, i) => (
        <div key={i} className={styles.policyRow}>
          <span className={styles.policyLabel}>{row.label}</span>
          <div className={styles.policyGrid}>
            {row.cells.map((cell, j) => (
              <div
                key={j}
                className={`${styles.policyCell} ${cell === "active" ? styles.active : ""} ${cell === "discussion" ? styles.discussion : ""}`}
              />
            ))}
          </div>
        </div>
      ))}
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
