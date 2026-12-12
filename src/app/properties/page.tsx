import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/ui/PageHero";
import PropertyFilters from "@/components/property/PropertyFilters";
import PropertyFiltersSkeleton from "@/components/property/PropertyFiltersSkeleton";
import { getActiveListings } from "@/lib/integrations/mls";
import styles from "@/styles/innerPageSection.module.css";

export const metadata: Metadata = {
  title: "Properties",
  description: "Search current property listings across the California markets served.",
  alternates: { canonical: "/properties" },
};

export default async function PropertiesPage() {
  const listings = await getActiveListings();

  return (
    <>
      <PageHero eyebrow="Properties" heading="Find your next property.">
        Search active listings by city, price, and property type.
      </PageHero>
      <section className={styles.section}>
        <div className="container">
          <Suspense fallback={<PropertyFiltersSkeleton count={listings.length} />}>
            <PropertyFilters properties={listings} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
