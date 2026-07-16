import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { IntroCallouts } from "@/components/IntroCallouts";
import { YearSection } from "@/components/YearSection";
import { PlanChooser } from "@/components/PlanChooser";
import { TimelineRail } from "@/components/TimelineRail";
import {
  introCallouts,
  planA,
  fivePlans2029,
} from "@/data/content";
import styles from "./page.module.css";

export default function Page() {
  return (
    <>
      <SiteHeader />

      <main className={styles.page}>
        <div className={styles.intro}>
          <IntroCallouts callouts={introCallouts} />
        </div>

        <div className={styles.story}>
          <div className={styles.storyMain}>
            {planA.map((block, i) => {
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
          </div>

          <aside className={styles.rail}>
            <TimelineRail planA={planA} />
          </aside>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
