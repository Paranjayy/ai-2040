import Link from "next/link";
import { authors } from "@/data/content";
import { AnnotatedText } from "./AnnotatedText";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.shell}>
      <div className={styles.main}>
        <div className={styles.eyebrow}>
          <Link href="/" className={styles.eyebrowLink}>
            <span className={styles.eyebrowSubtitle}>AI 2027</span>
          </Link>
          <div className={styles.eyebrowLinks}>
            <Link href="#about">About</Link>
            <Link href="https://ai-2040.com/ai2040-plana.pdf">PDF</Link>
            <Link href="https://ai-2040.com/supplements.html">
              Supplements
            </Link>
          </div>
        </div>

        <h1 className={styles.title}>AI 2040</h1>
        <h2 className={styles.subtitle}>Plan A</h2>

        <div className={styles.lede}>
          <p>
            <AnnotatedText source="AI companies are racing to build AIs that are smarter than humans in every way. In AI 2027[[1]], we predicted that this would result in either extinction or irreversible concentration of power." />
          </p>
          <p>Plan A is our positive vision for what should happen instead.</p>
          <p>
            In this scenario, humanity delays the development of
            superintelligence until 2040, makes all AI research public, allows
            dozens of companies globally to catch up to the frontier, and
            intentionally enters a regime of mutually assured compute
            destruction.
          </p>
        </div>

        <p className={styles.authors}>
          <strong>{authors.join(" · ")}</strong>
        </p>
      </div>

      <aside className={styles.aside}>
        <nav className={styles.navTop} aria-label="Primary">
          <a
            href="#"
            className={styles.iconLink}
            aria-label="Listen to audio version"
            title="Listen"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
          </a>
          <a
            href="https://ai-2040.com/ai2040-plana.pdf"
            className={styles.iconLink}
            aria-label="Download PDF"
            title="PDF"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </a>
          <a
            href="https://ai-2040.com/supplements.html"
            className={styles.iconLink}
            aria-label="Supplements"
            title="Supplements"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </a>
          <a
            href="https://www.aifuturesproject.com"
            className={styles.iconLink}
            aria-label="AI Futures Project"
            title="AI Futures Project"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </nav>

        <p className={styles.asideBody}>
          <strong>AI Futures Project</strong>
          <br />
          Published 2026
        </p>
      </aside>
    </header>
  );
}
