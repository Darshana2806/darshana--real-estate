import Link from "next/link";
import TransactionCard from "@/components/transaction/TransactionCard";
import { getSoldTransactions } from "@/lib/integrations/mls";
import styles from "./FeaturedProperties.module.css";

export default async function SoldTransactions() {
  const transactions = await getSoldTransactions();

  return (
    <section className={styles.section} style={{ background: "var(--color-surface)" }}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <p className={styles.eyebrow}>Sold Transactions</p>
            <h2 className={styles.heading}>Recently closed.</h2>
          </div>
          <Link href="/transactions" className={styles.viewAll}>
            View All Transactions
          </Link>
        </div>
        <div className={styles.grid}>
          {transactions.slice(0, 3).map((transaction) => (
            <TransactionCard key={transaction.slug} transaction={transaction} />
          ))}
        </div>
      </div>
    </section>
  );
}
