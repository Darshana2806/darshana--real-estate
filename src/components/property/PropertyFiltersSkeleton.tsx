import { PAGE_SIZE } from "./PropertyFilters";
import filterStyles from "./PropertyFilters.module.css";
import cardStyles from "./PropertyCard.module.css";

const FIELD_LABELS = [
  "City or ZIP",
  "Property Type",
  "Status",
  "Min Price",
  "Max Price",
  "Min Bedrooms",
  "Min Bathrooms",
  "Sort By",
];

// Mirrors PropertyFilters' real markup (same CSS classes) with inert placeholders,
// so the Suspense fallback reserves the same height as the hydrated content and
// avoids the layout shift a `null`/empty fallback would cause once it streams in.
export default function PropertyFiltersSkeleton({ count }: { count: number }) {
  const cardCount = Math.min(count, PAGE_SIZE);

  return (
    <div aria-hidden="true">
      <div className={filterStyles.bar}>
        {FIELD_LABELS.map((label) => (
          <div className={filterStyles.field} key={label}>
            <span className={filterStyles.label}>{label}</span>
            <div className={filterStyles.input} style={{ height: "2.6em" }} />
          </div>
        ))}
      </div>

      <div className={filterStyles.resultRow}>
        <span>{count} properties found</span>
        <span className={filterStyles.resetButton}>Reset Filters</span>
      </div>

      <div className={filterStyles.grid}>
        {Array.from({ length: cardCount }).map((_, index) => (
          <div className={cardStyles.card} key={index}>
            <div className={cardStyles.imageWrap} />
            <div className={cardStyles.body}>
              <p className={cardStyles.price}>&nbsp;</p>
              <p className={cardStyles.address}>&nbsp;</p>
              <p className={cardStyles.cityZip}>&nbsp;</p>
              <div className={cardStyles.meta}>
                <span>&nbsp;</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
