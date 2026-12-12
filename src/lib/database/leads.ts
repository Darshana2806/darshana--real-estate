import { mkdir, appendFile } from "fs/promises";
import path from "path";
import type { LeadInput } from "@/lib/validation/leadSchema";

export interface LeadRecord {
  id: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  inquiryType: LeadInput["inquiryType"];
  preferredContactMethod: LeadInput["preferredContactMethod"];
  preferredContactTime: LeadInput["preferredContactTime"] | null;
  propertyLocation: string;
  budgetRange: string;
  propertySlug: string;
  message: string;
  consent: true;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const LEADS_FILE = path.join(DATA_DIR, "leads.jsonl");

/**
 * Demo persistence layer: appends leads to a local JSON-lines file.
 * Swap this implementation for a real database (Postgres, Supabase, etc.)
 * before production use — the LeadRecord shape is the contract to preserve.
 */
export async function saveLead(
  input: Omit<LeadInput, "website" | "formRenderedAt">
): Promise<LeadRecord> {
  const record: LeadRecord = {
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
    fullName: input.fullName,
    email: input.email,
    phone: input.phone ?? "",
    inquiryType: input.inquiryType,
    preferredContactMethod: input.preferredContactMethod,
    preferredContactTime: input.preferredContactTime ?? null,
    propertyLocation: input.propertyLocation ?? "",
    budgetRange: input.budgetRange ?? "",
    propertySlug: input.propertySlug ?? "",
    message: input.message,
    consent: true,
  };

  await mkdir(DATA_DIR, { recursive: true });
  await appendFile(LEADS_FILE, `${JSON.stringify(record)}\n`, "utf8");

  return record;
}
