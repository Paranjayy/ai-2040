import { Choice } from "@/data/content";
import styles from "./PlanChooser.module.css";

interface PlanChooserProps {
  choices: Choice[];
}

export function PlanChooser({ choices }: PlanChooserProps) {
  return (
    <div className={styles.wrap} aria-label="Choose your plan">
      <div className={styles.choices}>
        {choices.map((c) => (
          <a key={c.letter} href={c.href} className={styles.choice}>
            <span className={styles.letter} aria-hidden="true">
              {c.letter}
            </span>
            <span>
              <span className={styles.label}>
                {c.label}
                {c.status === "recommended" && (
                  <span className={styles.current}>Current</span>
                )}
              </span>
              <span className={styles.description}>{c.description}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
