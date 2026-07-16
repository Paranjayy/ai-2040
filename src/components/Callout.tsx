import { Callout as CalloutType } from "@/data/content";
import { AnnotatedText } from "./AnnotatedText";
import styles from "./Callout.module.css";

export function Callout({ callout }: { callout: CalloutType }) {
  return (
    <aside className={styles.callout}>
      {callout.title && <div className={styles.title}>{callout.title}</div>}
      <div className={styles.body}>
        <AnnotatedText source={callout.body} />
      </div>
    </aside>
  );
}
