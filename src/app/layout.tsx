import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 2040: Plan A",
  description:
    "Plan A is a positive vision for how humanity can avoid an AI-driven existential catastrophe and reach a flourishing future.",
  openGraph: {
    title: "AI 2040: Plan A",
    description:
      "A scenario in which humanity delays superintelligence until 2040, makes all AI research public, and intentionally enters a regime of mutually assured compute destruction.",
    type: "article",
  },
  authors: [
    { name: "Thomas Larsen" },
    { name: "Romeo Dean" },
    { name: "Brendan Halstead" },
    { name: "Eli Lifland" },
    { name: "Ryan Greenblatt" },
    { name: "Daniel Kokotajlo" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
