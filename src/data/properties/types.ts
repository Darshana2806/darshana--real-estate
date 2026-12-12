export type PropertyStatus = "Active" | "Pending" | "Coming Soon";

export type PropertyType =
  | "Single Family"
  | "Condominium"
  | "Townhouse"
  | "Multi-Family"
  | "Land";

export interface Property {
  slug: string;
  isDemo: boolean;
  status: PropertyStatus;
  price: number;
  addressLine: string;
  city: string;
  zip: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  propertyType: PropertyType;
  description: string;
  features: string[];
  images: string[];
  listingAttribution: string;
}
