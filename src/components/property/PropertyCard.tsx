import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/data/properties/types";
import styles from "./PropertyCard.module.css";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/properties/${property.slug}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <span className={styles.status}>{property.status}</span>
        {property.isDemo && (
          <span className={`${styles.demoTag} demoBadge`} aria-label="Demo listing">
            Demo
          </span>
        )}
        <Image
          src={property.images[0]}
          alt={`Placeholder photo for ${property.addressLine}`}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.price}>{formatPrice(property.price)}</p>
        <p className={styles.address}>{property.addressLine}</p>
        <p className={styles.cityZip}>
          {property.city}, CA {property.zip}
        </p>
        <div className={styles.meta}>
          <span>{property.bedrooms} Bed</span>
          <span>{property.bathrooms} Bath</span>
          <span>{property.squareFeet.toLocaleString()} Sq Ft</span>
          <span>{property.propertyType}</span>
        </div>
      </div>
    </Link>
  );
}
