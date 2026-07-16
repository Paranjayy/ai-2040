import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { IntroCallouts } from "@/components/IntroCallouts";
import { YearSection } from "@/components/YearSection";
import { PlanChooser } from "@/components/PlanChooser";
import { AnnotatedText } from "@/components/AnnotatedText";
import {
  introCallouts,
  planA,
  fivePlans2029,
} from "@/data/content";
import styles from "./page.module.css";

const yearLinks = [
  { y: "2027", label: "2027" },
  { y: "2028", label: "2028" },
  { y: "2029", label: "2029" },
  { y: "2030", label: "2030" },
  { y: "2031", label: "2031" },
  { y: "2032", label: "2032" },
  { y: "2033", label: "2033" },
  { y: "2034", label: "2034" },
  { y: "2035", label: "2035" },
  { y: "2036", label: "2036" },
  { y: "2037", label: "2037" },
  { y: "2038", label: "2038" },
  { y: "2039", label: "2039" },
  { y: "2040", label: "2040" },
];

export default function Page() {
  return (
    <>
      <SiteHeader />

      <main className={styles.shell}>
        <section className={styles.intro}>
          <p className={styles.lede}>
            <AnnotatedText source="AI companies are racing to build AIs that are smarter than humans in every way. In AI 2027[[1]], we predicted that this would result in either extinction or irreversible concentration of power." />
          </p>
          <p className={styles.lede}>
            Plan A is our positive vision for what should happen instead.
          </p>
          <p className={styles.lede}>
            In this scenario, humanity delays the development of
            superintelligence until 2040, makes all AI research public, allows
            dozens of companies globally to catch up to the frontier, and
            intentionally enters a regime of mutually assured compute
            destruction.
          </p>
        </section>

        <IntroCallouts callouts={introCallouts} />

        <nav className={styles.timeline} aria-label="Timeline">
          {yearLinks.map((l) => (
            <a key={l.y} href={`#y-${l.y.toLowerCase()}`}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Insert the 2029 plan-chooser right at the 2029: Choose a Path section. */}
        {planA.map((block, i) => {
          // After the first 2029 block (Choose a Path), embed the chooser.
          if (
            block.year === "2029" &&
            block.title === "Choose a Path" &&
            i < planA.length - 1
          ) {
            return (
              <div key={i}>
                <YearSection block={block} />
                <PlanChooser choices={fivePlans2029} />
              </div>
            );
          }
          return <YearSection key={i} block={block} />;
        })}
      </main>

      <SiteFooter />
    </>
  );
}
