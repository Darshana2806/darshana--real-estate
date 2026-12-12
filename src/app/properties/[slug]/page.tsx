import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { demoProperties } from "@/data/properties";
import { getPropertyBySlug, getActiveListings } from "@/lib/integrations/mls";
import PropertyCard from "@/components/property/PropertyCard";
import LeadForm from "@/components/forms/LeadForm";
import JsonLd from "@/components/seo/JsonLd";
import { realtor } from "@/config/realtor";
import { buildPropertySchema, buildPropertyBreadcrumb } from "@/lib/seo/structuredData";
import styles from "./page.module.css";

export const instant = false;

export function generateStaticParams() {
  return demoProperties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: `${property.addressLine}, ${property.city}`,
    description: property.description,
    alternates: { canonical: `/properties/${property.slug}` },
  };
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const allListings = await getActiveListings();
  const similar = allListings.filter((p) => p.slug !== property.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={buildPropertySchema(property)} />
      <JsonLd data={buildPropertyBreadcrumb(property)} />
      <div className={styles.gallery}>
        {property.isDemo && (
          <span className={`${styles.demoTag} demoBadge`}>Demo Listing</span>
        )}
        <Image
          src={property.images[0]}
          alt={`Placeholder photo for ${property.addressLine}`}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <section className={styles.body}>
        <div className={`container ${styles.layout}`}>
          <div>
            <span className={styles.statusBadge}>{property.status}</span>
            <p className={styles.price}>{formatPrice(property.price)}</p>
            <p className={styles.address}>{property.addressLine}</p>
            <p className={styles.cityZip}>
              {property.city}, CA {property.zip}
            </p>

            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <span className={styles.metaValue}>{property.bedrooms}</span>
                <span className={styles.metaLabel}>Bedrooms</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaValue}>{property.bathrooms}</span>
                <span className={styles.metaLabel}>Bathrooms</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaValue}>{property.squareFeet.toLocaleString()}</span>
                <span className={styles.metaLabel}>Sq Ft</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaValue}>{property.propertyType}</span>
                <span className={styles.metaLabel}>Type</span>
              </div>
            </div>

            <h2 className={styles.sectionHeading}>Description</h2>
            <p className={styles.description}>{property.description}</p>

            <h2 className={styles.sectionHeading}>Features</h2>
            <ul className={styles.featureList}>
              {property.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>

            <p className={styles.attribution}>{property.listingAttribution}</p>
          </div>

          <aside className={styles.sidebar}>
            <h2 className={styles.sidebarHeading}>Request a Showing</h2>
            <LeadForm
              variant="showing"
              propertySlug={property.slug}
              propertyLocation={`${property.addressLine}, ${property.city}`}
              submitLabel="Request a Showing"
            />
            <p className={styles.attribution} style={{ marginTop: "1.5rem" }}>
              Questions about this property? Contact {realtor.fullName} at {realtor.phone} or{" "}
              {realtor.email}.
            </p>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className={styles.similarSection}>
          <div className="container">
            <h2 className={styles.similarHeading}>Similar Properties</h2>
            <div className={styles.similarGrid}>
              {similar.map((p) => (
                <PropertyCard key={p.slug} property={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
