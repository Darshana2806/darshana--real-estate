import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { demoProperties } from "@/data/properties";
import { demoTransactions } from "@/data/transactions";

const staticRoutes = [
  "",
  "/about",
  "/buy",
  "/sell",
  "/properties",
  "/transactions",
  "/testimonials",
  "/faq",
  "/contact",
  "/privacy-policy",
  "/accessibility",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticRoutes.map((route) => ({
    url: `${site.url}${route}`,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : 0.6,
  }));

  const propertyEntries = demoProperties.map((property) => ({
    url: `${site.url}/properties/${property.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const transactionEntries = demoTransactions.map((transaction) => ({
    url: `${site.url}/transactions/${transaction.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticEntries, ...propertyEntries, ...transactionEntries];
}
