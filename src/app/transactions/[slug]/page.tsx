import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { demoTransactions } from "@/data/transactions";
import { getTransactionBySlug, getSoldTransactions } from "@/lib/integrations/mls";
import TransactionCard from "@/components/transaction/TransactionCard";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/seo/JsonLd";
import { buildTransactionBreadcrumb } from "@/lib/seo/structuredData";
import styles from "./page.module.css";

export const instant = false;

export function generateStaticParams() {
  return demoTransactions.map((transaction) => ({ slug: transaction.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const transaction = await getTransactionBySlug(slug);
  if (!transaction) return {};
  return {
    title: `Sold in ${transaction.city}`,
    description: transaction.description,
    alternates: { canonical: `/transactions/${transaction.slug}` },
  };
}

export default async function TransactionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const transaction = await getTransactionBySlug(slug);

  if (!transaction) {
    notFound();
  }

  const all = await getSoldTransactions();
  const related = all.filter((t) => t.slug !== transaction.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={buildTransactionBreadcrumb(transaction)} />
      <div className={styles.gallery}>
        {transaction.isDemo && (
          <span className={`${styles.demoTag} demoBadge`}>Demo Transaction</span>
        )}
        <Image
          src={transaction.images[0]}
          alt={`Placeholder photo for sold property in ${transaction.city}`}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <section className={styles.body}>
        <div className="container">
          <span className={styles.statusBadge}>Sold</span>
          <h1 className={styles.city}>{transaction.city}</h1>
          <p className={styles.meta}>
            {transaction.propertyType} · Sold{" "}
            {new Date(transaction.soldDate).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>

          <p className={styles.description}>{transaction.description}</p>

          {transaction.clientFeedback && (
            <p className={styles.feedback}>&ldquo;{transaction.clientFeedback}&rdquo;</p>
          )}

          <div className={styles.ctaRow}>
            <Button href="/contact" variant="primary">
              Contact Me About a Similar Transaction
            </Button>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className={styles.relatedSection}>
          <div className="container">
            <h2 className={styles.relatedHeading}>Related Transactions</h2>
            <div className={styles.relatedGrid}>
              {related.map((t) => (
                <TransactionCard key={t.slug} transaction={t} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
