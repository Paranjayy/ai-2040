import { YearBlock, Callout as CalloutType } from "@/data/content";
import { AnnotatedText } from "./AnnotatedText";
import { Callout } from "./Callout";
import styles from "./YearSection.module.css";

interface YearSectionProps {
  block: YearBlock;
}

export function YearSection({ block }: YearSectionProps) {
  return (
    <section
      className={styles.year}
      id={`y-${block.year.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {block.year && (
        <span className={styles.yearLabel}>{block.year}</span>
      )}
      {block.title && <h2 className={styles.heading}>{block.title}</h2>}

      {block.paragraphs.map((p, i) => {
        if (typeof p === "string") {
          // Heuristic: short lines starting with "Step " or "Principle " are dividers
          const isStep =
            p.length < 80 &&
            (p.startsWith("Step ") || p.startsWith("Principle "));
          if (isStep) {
            return (
              <h3 key={i} className={styles.divider}>
                {p}
              </h3>
            );
          }
          return (
            <p key={i} className={styles.paragraph}>
              <AnnotatedText source={p} />
            </p>
          );
        }
        if (p.kind === "callout") {
          return <Callout key={i} callout={p.callout as CalloutType} />;
        }
        return null;
      })}
    </section>
  );
}
