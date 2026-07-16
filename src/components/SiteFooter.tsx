import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p className={styles.tagline}>
        You've reached the end of Plan A. We hope the best ideas here are
        adopted, and the worst discarded.
      </p>

      <div className={styles.credits}>
        <strong>AI Futures Project</strong>
        <span>Design by Lightcone Infrastructure</span>
      </div>

      <nav className={styles.links} aria-label="Footer">
        <a href="https://www.aifuturesproject.com">AI Futures Project</a>
        <a href="https://www.aifuturesproject.com/about">About</a>
        <a href="https://github.com/ai-2040">GitHub</a>
        <a href="https://ai-2027.com">AI 2027</a>
      </nav>
    </footer>
  );
}
