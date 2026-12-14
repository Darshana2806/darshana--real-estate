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
    city: "Los Altos",
    zip: "94022",
    bedrooms: 4,
    bathrooms: 3.5,
    squareFeet: 3200,
    propertyType: "Single Family",
    description:
      "(Demo listing) A sun-filled hillside retreat with sweeping foothill views, an open-concept living area, and a chef's kitchen built for entertaining. Walking distance to top-rated schools and downtown Los Altos.",
    features: ["Foothill view", "Chef's kitchen with island", "Primary suite with walk-in closet", "Three-car garage", "Landscaped backyard with patio"],
    images: ["/placeholders/property-hillside.svg"],
    listingAttribution: "(Demo) Listing courtesy of Alliance Bay Realty",
  },
  {
    slug: "demo-modern-foothill",
    isDemo: true,
    status: "Active",
    price: 2450000,
    addressLine: "48 Mission Ridge Road",
    city: "Fremont",
    zip: "94539",
    bedrooms: 5,
    bathrooms: 4,
    squareFeet: 4100,
    propertyType: "Single Family",
    description:
      "(Demo listing) A striking modern build in the Mission foothills, featuring floor-to-ceiling windows, an indoor-outdoor great room, and a rooftop deck with sweeping valley views.",
    features: ["Valley-view rooftop deck", "Floor-to-ceiling windows", "Smart home system", "Heated pool", "EV charging in garage"],
    images: ["/placeholders/property-coastal.svg"],
    listingAttribution: "(Demo) Listing courtesy of Alliance Bay Realty",
  },
  {
    slug: "demo-garden-townhome",
    isDemo: true,
    status: "Pending",
    price: 975000,
    addressLine: "77 Garden Court, Unit 3",
    city: "Pleasanton",
    zip: "94566",
    bedrooms: 3,
    bathrooms: 2.5,
    squareFeet: 1850,
    propertyType: "Townhouse",
    description:
      "(Demo listing) A move-in-ready townhome with a private garden patio, updated kitchen, and attached two-car garage — a great fit for first-time buyers moving up from a condo.",
    features: ["Private garden patio", "Updated kitchen", "Attached two-car garage", "In-unit laundry"],
    images: ["/placeholders/property-townhome.svg"],
    listingAttribution: "(Demo) Listing courtesy of Alliance Bay Realty",
  },
];
