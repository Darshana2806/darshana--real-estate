import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import TransactionFilters from "@/components/transaction/TransactionFilters";
import { getSoldTransactions } from "@/lib/integrations/mls";
import styles from "@/styles/innerPageSection.module.css";

export const metadata: Metadata = {
  title: "Sold Transactions",
  description: "A portfolio of completed real estate transactions.",
  alternates: { canonical: "/transactions" },
};

export default async function TransactionsPage() {
  const transactions = await getSoldTransactions();

  return (
    <>
      <PageHero eyebrow="Transactions" heading="A record of closed transactions.">
        A portfolio of recently completed buyer and seller transactions.
      </PageHero>
      <section className={styles.section}>
        <div className="container">
          <TransactionFilters transactions={transactions} />
        </div>
      </section>
    </>
  );
}
