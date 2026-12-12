import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { realtor } from "@/config/realtor";
import styles from "./Introduction.module.css";

export default function Introduction() {
  return (
    <section className={styles.section}>
      <Reveal className={`container ${styles.grid}`}>
        <div className={styles.imageWrap}>
          <Image
            src={realtor.headshotSrc}
            alt="Placeholder agent portrait"
            fill
            sizes="420px"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div>
          <p className={styles.eyebrow}>Meet {realtor.fullName}</p>
          <h2 className={styles.heading}>A personal approach to real estate.</h2>
          <p className={styles.text}>{realtor.bio.short}</p>
          <p className={styles.text}>{realtor.bio.philosophy}</p>
          <Button href="/about" variant="secondary">
            About Me
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
