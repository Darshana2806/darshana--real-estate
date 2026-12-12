import type { PropertyType } from "../properties/types";

export interface Transaction {
  slug: string;
  isDemo: boolean;
  city: string;
  propertyType: PropertyType;
  status: "Sold";
  soldDate: string;
  soldPrice: number | null;
  description: string;
  images: string[];
  clientFeedback: string | null;
}
