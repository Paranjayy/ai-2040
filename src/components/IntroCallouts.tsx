"use client";

import { useState } from "react";
import { Callout as CalloutType } from "@/data/content";
import { Callout } from "./Callout";
import styles from "./IntroCallouts.module.css";

interface Props {
  callouts: CalloutType[];
}

export function IntroCallouts({ callouts }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={styles.wrap} aria-label="About this scenario">
      <ul role="list" className={styles.list}>
        {callouts.map((c, i) => {
          const open = openIndex === i;
          return (
            <li key={i} className={styles.item}>
              <button
                type="button"
                className={styles.trigger}
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
              >
                <span className={styles.title}>{c.title}</span>
                <span className={styles.chev} aria-hidden="true">
                  {open ? "−" : "+"}
                </span>
              </button>
              {open && (
                <div className={styles.body}>
                  <Callout callout={c} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
