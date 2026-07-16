import { YearBlock, Callout as CalloutType } from "@/data/content";
import { AnnotatedText } from "./AnnotatedText";
import { Callout } from "./Callout";
import styles from "./YearSection.module.css";

interface YearSectionProps {
  block: YearBlock;
}

function slugify(s: string) {
  return s.toLowerCase().replace(/\s+/g, "-");
}

export function YearSection({ block }: YearSectionProps) {
  return (
    <section
      className={styles.year}
      id={`y-${slugify(block.year)}`}
    >
      {block.year && block.title && (
        <h2 className={styles.heading}>
          <span className={styles.yearLabel}>{block.year}:</span>{" "}
          <span className={styles.titleText}>{block.title}</span>
        </h2>
      )}
      {!block.year && block.title && <h2 className={styles.heading}>{block.title}</h2>}

      {block.paragraphs.map((p, i) => {
        if (typeof p === "string") {
          const isStep =
            p.length < 80 &&
            (p.startsWith("Step ") || p.startsWith("Principle "));
          if (isStep) {
            // "Principle 1: Buy Time" — render the label larger
            if (p.startsWith("Principle ")) {
              return (
                <h3 key={i} className={styles.principle}>
                  {p}
                </h3>
              );
            }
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
