import { demoProperties } from "@/data/properties";
import { demoTransactions } from "@/data/transactions";
import type { Property } from "@/data/properties/types";
import type { Transaction } from "@/data/transactions/types";

/**
 * Integration seam for a licensed MLS/IDX data feed.
 *
 * Currently returns local demo fixtures. To go live:
 * 1. Obtain MLS/IDX credentials and broker authorization.
 * 2. Replace the bodies below with calls to the licensed feed
 *    (e.g. RESO Web API / vendor SDK), respecting display rules,
 *    refresh intervals, attribution, and status rules.
 * 3. Remove demo fixtures from src/data once real data is wired in.
 */

export async function getActiveListings(): Promise<Property[]> {
  return demoProperties;
}

export async function getPropertyBySlug(slug: string): Promise<Property | undefined> {
  return demoProperties.find((p) => p.slug === slug);
}

export async function getSoldTransactions(): Promise<Transaction[]> {
  return demoTransactions;
}

export async function getTransactionBySlug(slug: string): Promise<Transaction | undefined> {
  return demoTransactions.find((t) => t.slug === slug);
}
