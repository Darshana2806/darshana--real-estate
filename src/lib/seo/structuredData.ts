import { realtor } from "@/config/realtor";
import { site } from "@/config/site";
import type { Property } from "@/data/properties/types";
import type { Transaction } from "@/data/transactions/types";

export function buildRealEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: realtor.fullName,
    url: site.url,
    telephone: realtor.phone,
    email: realtor.email,
    image: `${site.url}${realtor.headshotSrc}`,
    areaServed: realtor.serviceCities.map((city) => ({
      "@type": "City",
      name: city.name,
    })),
    worksFor: {
      "@type": "RealEstateOrganization",
      name: realtor.brokerage.name,
      address: realtor.brokerage.address,
      telephone: realtor.brokerage.phone,
    },
  };
}

export function buildPropertySchema(property: Property) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.addressLine,
    description: property.description,
    url: `${site.url}/properties/${property.slug}`,
    image: property.images.map((img) => `${site.url}${img}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: property.addressLine,
      addressLocality: property.city,
      addressRegion: "CA",
      postalCode: property.zip,
    },
    numberOfRooms: property.bedrooms,
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: "USD",
      availability:
        property.status === "Active"
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function buildTransactionBreadcrumb(transaction: Transaction) {
  return buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Transactions", path: "/transactions" },
    { name: transaction.city, path: `/transactions/${transaction.slug}` },
  ]);
}

export function buildPropertyBreadcrumb(property: Property) {
  return buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: property.addressLine, path: `/properties/${property.slug}` },
  ]);
}
