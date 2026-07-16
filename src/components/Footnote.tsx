"use client";

import { useState, useRef, useEffect } from "react";
import { Footnote as FootnoteType } from "@/data/content";
import styles from "./Footnote.module.css";

interface FootnoteProps {
  index: number;
  text: string;
}

export function Footnote({ index, text }: FootnoteProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  return (
    <span ref={ref} className={styles.footnote}>
      <a
        href={`#footnote-${index}`}
        className={styles.marker}
        onClick={(e) => {
          e.preventDefault();
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-label={`Footnote ${index}`}
      >
        {index}
      </a>
      {open && (
        <span role="tooltip" className={styles.popover}>
          <span className={styles.idx}>{index}.</span>
          {text}
        </span>
      )}
    </span>
  );
}
