import Link from "next/link";
import PropertyCard from "@/components/property/PropertyCard";
import Reveal from "@/components/ui/Reveal";
import { getActiveListings } from "@/lib/integrations/mls";
import styles from "./FeaturedProperties.module.css";

export default async function FeaturedProperties() {
  const listings = await getActiveListings();

  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal className={styles.headerRow}>
          <div>
            <p className={styles.eyebrow}>Featured Properties</p>
            <h2 className={styles.heading}>Current listings.</h2>
          </div>
          <Link href="/properties" className={styles.viewAll}>
            View All Properties
          </Link>
        </Reveal>
        <Reveal delay={120} className={styles.grid}>
          {listings.slice(0, 3).map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
