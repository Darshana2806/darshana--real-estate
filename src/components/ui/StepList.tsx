import Reveal from "@/components/ui/Reveal";
import styles from "./StepList.module.css";

export interface Step {
  title: string;
  text: string;
}

export default function StepList({ steps }: { steps: Step[] }) {
  return (
    <Reveal>
      <ol className={styles.list}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
