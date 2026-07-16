import { authors } from "@/data/content";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>
        AI 2040
        <span className={styles.titleSub}>Plan A</span>
      </h1>
      <p className={styles.tagline}>
        A positive vision for how humanity can avoid an AI-driven existential
        catastrophe and reach a flourishing future.
      </p>
      <p className={styles.authors}>
        <strong>{authors.join(" · ")}</strong>
      </p>
      <p
        className={styles.authors}
        style={{ fontSize: "0.8rem", marginTop: "0.25rem" }}
      >
        AI Futures Project
      </p>
      <nav className={styles.nav} aria-label="Primary">
        <a href="#about">About</a>
        <a href="https://ai-2040.com/ai2040-plana.pdf">PDF</a>
        <a href="https://ai-2040.com/supplements.html">Supplements</a>
        <a href="https://www.aifuturesproject.com">AI Futures Project</a>
      </nav>
    </header>
  );
}
