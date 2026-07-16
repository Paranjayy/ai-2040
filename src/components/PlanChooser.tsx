import { Choice } from "@/data/content";
import styles from "./PlanChooser.module.css";

interface PlanChooserProps {
  choices: Choice[];
}

const topRowQuotes = [
  {
    text: "Race through the intelligence explosion by having AIs self-improve and putting them in charge of more things (datacenters, factories, weapons) faster than China can?",
    italic: false,
  },
  {
    text: "“Yes, and that's good actually and/or we have no choice.”",
    italic: true,
  },
  {
    text: "“What? No, that's crazy!”",
    italic: true,
  },
  {
    text: "Slow down at least a bit for safety and governance?",
    italic: false,
  },
  {
    text: "“Nope”",
    italic: true,
  },
  {
    text: "“Yes”",
    italic: true,
  },
  {
    text: "Let's make a deal with China. But what?",
    italic: false,
  },
  {
    text: "“Yes, and slow down China too.” (Two of many possible deals)",
    italic: true,
  },
];

export function PlanChooser({ choices }: PlanChooserProps) {
  // First 3 quotes go in the top row, last 2 above the next 2 plans etc.
  // Per the original layout, the top-row boxes are questions/quotes that
  // feed into the bottom-row plan boxes.
  // We'll structure it as: 3 question boxes → 3 connectors → 5 plan boxes
  const qRow = topRowQuotes.slice(0, 3);
  const quoteRow = topRowQuotes.slice(3);

  return (
    <section className={styles.chooser} aria-label="Choose a plan">
      <h3 className={styles.heading}>Choose a path</h3>

      <div className={styles.grid}>
        {/* Top: 3 question boxes */}
        {qRow.map((q, i) => (
          <div
            key={`q-${i}`}
            className={`${styles.qbox} ${q.italic ? styles.italic : ""}`}
          >
            {q.text}
          </div>
        ))}

        {/* Middle: 3 connectors (svg) */}
        {[0, 1, 2].map((i) => (
          <div key={`c-${i}`} className={styles.connector}>
            <svg viewBox="0 0 100 40" preserveAspectRatio="none">
              <line
                x1="50"
                y1="0"
                x2="50"
                y2="32"
                stroke="currentColor"
                strokeWidth="1.2"
                style={{ color: "var(--color-fg)" }}
              />
              <polyline
                points="44,28 50,36 56,28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                style={{ color: "var(--color-fg)" }}
              />
            </svg>
          </div>
        ))}

        {/* Bottom: 5 plan boxes */}
        {choices.map((c) => (
          <a
            key={c.letter}
            href={c.href}
            className={`${styles.planBox} ${
              c.status === "recommended" ? styles.current : ""
            }`}
          >
            <span className={styles.planTag}>Plan</span>
            <span className={styles.planLetter}>{c.letter}</span>
            <span className={styles.planLabel}>{c.label}</span>
          </a>
        ))}
      </div>

      <div className={styles.downArrow} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      {/* Below the chooser: italic quote attribution and link to Plan A content */}
      <p
        style={{
          textAlign: "center",
          fontStyle: "italic",
          fontFamily: "var(--font-serif)",
          color: "var(--color-fg-muted)",
          margin: "0 0 0.5rem",
        }}
      >
        “Trust, but verify” — Ronald Reagan
      </p>
    </section>
  );
}
