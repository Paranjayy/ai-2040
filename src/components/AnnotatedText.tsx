"use client";

import { Fragment } from "react";
import { Footnote } from "./Footnote";
import { getFootnote } from "@/data/content";

/**
 * Parses a string and converts footnote markers into <Footnote> components.
 *
 * Supported syntax in source text:
 *   [[N]]            -> inline footnote with number N
 *   [[N|text]]       -> inline footnote showing the literal "text" as label
 *
 * Anything not matching the pattern is rendered as plain text.
 */
export function AnnotatedText({ source }: { source: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[\[(\d+)(?:\|([^\]]+))?\]\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = re.exec(source)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <Fragment key={key++}>{source.slice(lastIndex, match.index)}</Fragment>
      );
    }
    const id = Number(match[1]);
    const note = getFootnote(id);
    parts.push(
      <Footnote key={`fn-${id}-${key++}`} index={id} text={note?.text ?? ""} />
    );
    lastIndex = re.lastIndex;
  }
  if (lastIndex < source.length) {
    parts.push(<Fragment key={key++}>{source.slice(lastIndex)}</Fragment>);
  }

  return <>{parts}</>;
}
