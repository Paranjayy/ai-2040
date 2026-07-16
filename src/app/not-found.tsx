import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        maxWidth: "38rem",
        margin: "0 auto",
        padding: "6rem 1.5rem",
        textAlign: "center",
        fontFamily: "var(--font-serif)",
      }}
    >
      <h1
        style={{
          fontSize: "2rem",
          fontFamily: "var(--font-sans)",
          marginBottom: "1rem",
        }}
      >
        Page not found
      </h1>
      <p style={{ color: "var(--color-fg-muted)", marginBottom: "2rem" }}>
        We couldn't find what you were looking for. Try the main page.
      </p>
      <Link
        href="/"
        style={{
          color: "var(--color-link)",
          fontFamily: "var(--font-sans)",
          fontWeight: 500,
        }}
      >
        ← Back to AI 2040: Plan A
      </Link>
    </main>
  );
}
