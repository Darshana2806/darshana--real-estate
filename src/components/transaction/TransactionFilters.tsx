"use client";

import { useMemo, useState } from "react";
import type { Transaction } from "@/data/transactions/types";
import type { PropertyType } from "@/data/properties/types";
import TransactionCard from "./TransactionCard";
import Reveal from "@/components/ui/Reveal";
import styles from "./TransactionFilters.module.css";

const propertyTypes: PropertyType[] = [
  "Single Family",
  "Condominium",
  "Townhouse",
  "Multi-Family",
  "Land",
];

export default function TransactionFilters({ transactions }: { transactions: Transaction[] }) {
  const [city, setCity] = useState("");
  const [propertyType, setPropertyType] = useState("");

  const cities = useMemo(
    () => Array.from(new Set(transactions.map((t) => t.city))).sort(),
    [transactions]
  );

  const filtered = useMemo(() => {
    return transactions
      .filter((t) => (city ? t.city === city : true))
      .filter((t) => (propertyType ? t.propertyType === propertyType : true))
      .sort((a, b) => new Date(b.soldDate).getTime() - new Date(a.soldDate).getTime());
  }, [transactions, city, propertyType]);

  return (
    <>
      <div className={styles.bar}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="city">
            City
          </label>
          <select id="city" className={styles.select} value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">Any</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="propertyType">
            Property Type
          </label>
          <select
            id="propertyType"
            className={styles.select}
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
          >
            <option value="">Any</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.resultRow}>
        <span>
          {filtered.length} {filtered.length === 1 ? "transaction" : "transactions"} found
        </span>
        <button
          type="button"
          className={styles.resetButton}
          onClick={() => {
            setCity("");
            setPropertyType("");
          }}
        >
          Reset Filters
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className={styles.empty}>No transactions match your filters.</p>
      ) : (
        <Reveal className={styles.grid}>
          {filtered.map((transaction) => (
            <TransactionCard key={transaction.slug} transaction={transaction} />
          ))}
        </Reveal>
      )}
    </>
  );
}
