# AI 2040: Plan A

A faithful replication of [ai-2040.com/?choices=plan-a-root](https://ai-2040.com/?choices=plan-a-root) built with modern web tooling.

A positive AI-future scenario in which humanity delays superintelligence until 2040, makes all AI research public, allows dozens of companies globally to catch up to the frontier, and intentionally enters a regime of mutually assured compute destruction.

> Authors: Thomas Larsen · Romeo Dean · Brendan Halstead · Eli Lifland · Ryan Greenblatt · Daniel Kokotajlo
> AI Futures Project · Design by Lightcone Infrastructure

## Stack

- **Next.js 14** (App Router) + **TypeScript** — no UI library, clean semantic DOM
- **CSS Modules** with hand-tuned design tokens — matches the editorial academic style of the original
- **Zero client JS dependencies** for content rendering — only the footnote popovers and the intro callout accordion need `"use client"`
- **System font stack** for fast cold-load + offline reading
- **Dark mode** via `prefers-color-scheme`

## Project structure

```
src/
├── app/
│   ├── layout.tsx          root metadata + font stack
│   ├── page.tsx            composes the full scenario
│   ├── page.module.css     main column + timeline
│   └── globals.css         design tokens + reset
├── components/
│   ├── SiteHeader.tsx      AI 2040 · Plan A title + author byline + nav
│   ├── SiteFooter.tsx      "AI Futures Project" + "Design by Lightcone Infrastructure"
│   ├── IntroCallouts.tsx   expandable "What is Plan A?" / "Why?" / etc.
│   ├── Footnote.tsx        inline expandable <N> markers
│   ├── AnnotatedText.tsx   parses [[N]] markers into <Footnote> nodes
│   ├── Callout.tsx         highlighted "Why would China..." style boxes
│   ├── PlanChooser.tsx     A/B/C/D/S choice UI at 2029
│   └── YearSection.tsx     renders one year heading + paragraphs
└── data/
    └── content.ts          all scenario text + 70+ footnotes
```

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
pnpm build
pnpm start
```

## Deployment

Configured for Vercel out of the box. From the project root:

```bash
vercel        # first-time: link to or create the Vercel project
vercel --prod # production deploy
```

The `vercel.json` declares Next.js as the framework so the build command is detected automatically.

## Notes on fidelity

- **PlanChooser** is placed inline after the 2029 "Choose a Path" section, exactly where the original site shows it. Other plans (B, C, D, S) link to the corresponding routes on the original site.
- **Footnotes** are powered by a small `[[N]]` parser in `AnnotatedText.tsx`. Source strings stay readable; rendering inserts the live footnote popovers. Click the superscript to expand a popover with the full note.
- **Intro callouts** ("What is Plan A?", "Why a scenario?", "AI timelines?") are accordion sections with full text expandable from the heading — same affordance as the original.
- **Timeline nav** mirrors the top-of-page year strip in the original.
- **Callouts** with `<aside>` semantics and orange left border reproduce the original's accent-styled note blocks.

## License

Content © AI Futures Project. Replication built for educational purposes.
