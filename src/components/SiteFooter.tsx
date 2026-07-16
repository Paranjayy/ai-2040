import Link from "next/link";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.shell}>
        <div className={styles.left}>
          <p className={styles.end}>
            You have reached the end of Plan A.
          </p>
          <p className={styles.tagline}>
            We hope the best ideas from Plan A will be adopted, and the worst
            ideas discarded.
          </p>
        </div>

        <div className={styles.right}>
          <p className={styles.eyebrow}>
            Plan A <span className={styles.subdued}> · verified slowdown</span>
          </p>
          <div className={styles.altPlans}>
            <a href="/?choices=plan-s-root" className={styles.altPlan}>
              <span className={styles.altPlanLetter}>S</span>
              Shut it all down
            </a>
            <a href="/?choices=plan-b-root" className={styles.altPlan}>
              <span className={styles.altPlanLetter}>B</span>
              Fight China
            </a>
            <a href="/?choices=plan-c-root" className={styles.altPlan}>
              <span className={styles.altPlanLetter}>C</span>
              Burn the Lead
            </a>
            <a href="/?choices=plan-d-root" className={styles.altPlan}>
              <span className={styles.altPlanLetter}>D</span>
              Race to ASI
            </a>
          </div>
        </div>
      </div>

      <div className={styles.credit}>
        <span>AI Futures Project</span>
        <span>·</span>
        <span>Design by Lightcone Infrastructure</span>
      </div>

      <div className={styles.bottomNav}>
        <Link href="https://ai-2027.com">AI 2027</Link>
        <Link href="https://www.aifuturesproject.com">AI Futures Project</Link>
        <Link href="https://github.com/ai-2040">GitHub</Link>
        <Link href="#about">About</Link>
        <Link href="#">
          AI 2040
          <svg
            viewBox="0 0 16 16"
            width="11"
            height="11"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            style={{ marginLeft: "0.3em" }}
          >
            <path d="M3 13L13 3M13 3H6M13 3v7" />
          </svg>
        </Link>
      </div>
    </footer>
  );
}
