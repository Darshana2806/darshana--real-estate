"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Property, PropertyStatus, PropertyType } from "@/data/properties/types";
import { realtor } from "@/config/realtor";
import PropertyCard from "./PropertyCard";
import Reveal from "@/components/ui/Reveal";
import styles from "./PropertyFilters.module.css";

type SortOption = "price-asc" | "price-desc" | "beds-desc" | "sqft-desc";

export const PAGE_SIZE = 6;

const propertyTypes: PropertyType[] = [
  "Single Family",
  "Condominium",
  "Townhouse",
  "Multi-Family",
  "Land",
];

const statuses: PropertyStatus[] = ["Active", "Pending", "Coming Soon"];

function resolveInitialCity(citySlug: string | null): string {
  if (!citySlug) return "";
  const match = realtor.serviceCities.find((city) => city.slug === citySlug);
  return match?.name ?? "";
}

export default function PropertyFilters({ properties }: { properties: Property[] }) {
  const searchParams = useSearchParams();
  const [cityOrZip, setCityOrZip] = useState(() => resolveInitialCity(searchParams.get("city")));
  const [propertyType, setPropertyType] = useState("");
  const [status, setStatus] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [sort, setSort] = useState<SortOption>("price-asc");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const query = cityOrZip.trim().toLowerCase();

    const results = properties.filter((property) => {
      if (query && !`${property.city} ${property.zip}`.toLowerCase().includes(query)) {
        return false;
      }
      if (propertyType && property.propertyType !== propertyType) return false;
      if (status && property.status !== status) return false;
      if (minPrice && property.price < Number(minPrice)) return false;
      if (maxPrice && property.price > Number(maxPrice)) return false;
      if (bedrooms && property.bedrooms < Number(bedrooms)) return false;
      if (bathrooms && property.bathrooms < Number(bathrooms)) return false;
      return true;
    });

    const sorted = [...results].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "beds-desc":
          return b.bedrooms - a.bedrooms;
        case "sqft-desc":
          return b.squareFeet - a.squareFeet;
        default:
          return 0;
      }
    });

    return sorted;
  }, [properties, cityOrZip, propertyType, status, minPrice, maxPrice, bedrooms, bathrooms, sort]);

  function resetFilters() {
    setCityOrZip("");
    setPropertyType("");
    setStatus("");
    setMinPrice("");
    setMaxPrice("");
    setBedrooms("");
    setBathrooms("");
    setSort("price-asc");
    setVisibleCount(PAGE_SIZE);
  }

  const visible = filtered.slice(0, visibleCount);

  return (
    <>
      <div className={styles.bar}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="cityOrZip">
            City or ZIP
          </label>
          <input
            id="cityOrZip"
            className={styles.input}
            value={cityOrZip}
            onChange={(e) => setCityOrZip(e.target.value)}
            placeholder="Search city or ZIP"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="propertyType">
            Property Type
          </label>
          <select
            id="propertyType"
            className={styles.select}
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
          >
            <option value="">Any</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="status">
            Status
          </label>
          <select
            id="status"
            className={styles.select}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">Any</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="minPrice">
            Min Price
          </label>
          <input
            id="minPrice"
            type="number"
            className={styles.input}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="maxPrice">
            Max Price
          </label>
          <input
            id="maxPrice"
            type="number"
            className={styles.input}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="bedrooms">
            Min Bedrooms
          </label>
          <input
            id="bedrooms"
            type="number"
            min="0"
            className={styles.input}
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="bathrooms">
            Min Bathrooms
          </label>
          <input
            id="bathrooms"
            type="number"
            min="0"
            step="0.5"
            className={styles.input}
            value={bathrooms}
            onChange={(e) => setBathrooms(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="sort">
            Sort By
          </label>
          <select
            id="sort"
            className={styles.select}
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
          >
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="beds-desc">Bedrooms: Most</option>
            <option value="sqft-desc">Square Feet: Most</option>
          </select>
        </div>
      </div>

      <div className={styles.resultRow}>
        <span>
          {filtered.length} {filtered.length === 1 ? "property" : "properties"} found
        </span>
        <button type="button" className={styles.resetButton} onClick={resetFilters}>
          Reset Filters
        </button>
      </div>

      {visible.length === 0 ? (
        <p className={styles.empty}>No properties match your search. Try adjusting filters.</p>
      ) : (
        <Reveal className={styles.grid}>
          {visible.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </Reveal>
      )}

      {visibleCount < filtered.length && (
        <div className={styles.loadMoreRow}>
          <button
            type="button"
            className={styles.loadMoreButton}
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
          >
            Load More
          </button>
        </div>
      )}
    </>
  );
}
