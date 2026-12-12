import Image from "next/image";
import Link from "next/link";
import type { Transaction } from "@/data/transactions/types";
import styles from "./TransactionCard.module.css";

export default function TransactionCard({ transaction }: { transaction: Transaction }) {
  return (
    <Link href={`/transactions/${transaction.slug}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <span className={styles.status}>Sold</span>
        {transaction.isDemo && (
          <span className={`${styles.demoTag} demoBadge`} aria-label="Demo transaction">
            Demo
          </span>
        )}
        <Image
          src={transaction.images[0]}
          alt={`Placeholder photo for sold property in ${transaction.city}`}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.city}>{transaction.city}</p>
        <p className={styles.meta}>
          {transaction.propertyType} · Sold{" "}
          {new Date(transaction.soldDate).toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>
    </Link>
  );
}
