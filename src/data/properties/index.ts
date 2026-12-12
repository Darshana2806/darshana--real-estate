import type { Property } from "./types";

/**
 * DEMO DATA ONLY. These records are sample fixtures for layout/design
 * purposes and are not real listings. Replace via a licensed MLS/IDX
 * feed through src/lib/integrations/mls.ts before production use.
 */
export const demoProperties: Property[] = [
  {
    slug: "demo-hillside-retreat",
    isDemo: true,
    status: "Active",
    price: 1850000,
    addressLine: "1200 Hillside Terrace",
    city: "Pasadena",
    zip: "91105",
    bedrooms: 4,
    bathrooms: 3.5,
    squareFeet: 3200,
    propertyType: "Single Family",
    description:
      "(Demo listing) A sun-filled hillside retreat with sweeping canyon views, an open-concept living area, and a chef's kitchen built for entertaining. Walking distance to top-rated schools and the Rose Bowl.",
    features: ["Canyon view", "Chef's kitchen with island", "Primary suite with walk-in closet", "Three-car garage", "Landscaped backyard with patio"],
    images: ["/placeholders/property-hillside.svg"],
    listingAttribution: "(Demo) Listing courtesy of Golden State Realty Group",
  },
  {
    slug: "demo-coastal-modern",
    isDemo: true,
    status: "Active",
    price: 2450000,
    addressLine: "48 Coastal Bluff Road",
    city: "Santa Monica",
    zip: "90402",
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 4100,
    propertyType: "Single Family",
    description:
      "(Demo listing) A striking modern build moments from the beach, featuring floor-to-ceiling windows, an indoor-outdoor great room, and a rooftop deck with ocean views.",
    features: ["Ocean-view rooftop deck", "Floor-to-ceiling windows", "Smart home system", "Heated pool", "EV charging in garage"],
    images: ["/placeholders/property-coastal.svg"],
    listingAttribution: "(Demo) Listing courtesy of Golden State Realty Group",
  },
  {
    slug: "demo-garden-townhome",
    isDemo: true,
    status: "Pending",
    price: 975000,
    addressLine: "77 Garden Court, Unit 3",
    city: "Glendale",
    zip: "91206",
    bedrooms: 3,
    bathrooms: 2.5,
    squareFeet: 1850,
    propertyType: "Townhouse",
    description:
      "(Demo listing) A move-in-ready townhome with a private garden patio, updated kitchen, and attached two-car garage — a great fit for first-time buyers moving up from a condo.",
    features: ["Private garden patio", "Updated kitchen", "Attached two-car garage", "In-unit laundry"],
    images: ["/placeholders/property-townhome.svg"],
    listingAttribution: "(Demo) Listing courtesy of Golden State Realty Group",
  },
];
