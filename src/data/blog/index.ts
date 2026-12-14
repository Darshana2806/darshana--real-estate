import type { BlogPost } from "./types";

/**
 * DEMO DATA ONLY. Each post's `blocks` array mixes text, image, and video
 * content in any order/combination — the renderer in BlogContent walks the
 * array and dispatches per block `type`. Replace with real posts before
 * production use.
 */
export const demoBlogPosts: BlogPost[] = [
  {
    slug: "demo-first-time-buyer-checklist",
    isDemo: true,
    title: "A First-Time Buyer's Checklist for California",
    excerpt:
      "(Demo post) The steps I walk every first-time buyer through, from pre-approval to closing day.",
    category: "Buying",
    author: "Payal Patel",
    publishedAt: "2026-11-02",
    readTimeMinutes: 6,
    coverImage: "/placeholders/property-generic.svg",
    blocks: [
      {
        type: "text",
        heading: "Start with pre-approval, not listings",
        paragraphs: [
          "(Demo content) Before browsing listings, get a lender pre-approval letter. It tells you your real budget and makes offers competitive in a fast-moving market.",
          "Most buyers skip this step and fall in love with homes outside their range. Pre-approval keeps the search focused.",
        ],
      },
      {
        type: "image",
        src: "/placeholders/property-hillside.svg",
        alt: "Placeholder image of a hillside home exterior",
        caption: "(Demo image) Example listing photo placeholder.",
      },
      {
        type: "text",
        heading: "Budget for more than the sticker price",
        paragraphs: [
          "Closing costs, inspections, and moving expenses typically add 2-5% on top of the purchase price. Plan for them early so closing week has no surprises.",
        ],
      },
    ],
  },
  {
    slug: "demo-staging-walkthrough-video",
    isDemo: true,
    title: "Staging Walkthrough: What Buyers Notice First",
    excerpt:
      "(Demo post) A quick video walkthrough of staging choices that consistently help a listing sell faster.",
    category: "Selling",
    author: "Payal Patel",
    publishedAt: "2026-10-18",
    readTimeMinutes: 4,
    coverImage: "/placeholders/hero-architecture.svg",
    blocks: [
      {
        type: "text",
        paragraphs: [
          "(Demo content) In this walkthrough, I cover the three staging changes that showed up most often in buyer feedback this year.",
        ],
      },
      {
        type: "video",
        url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        caption: "(Demo video) Placeholder embed — swap for a real walkthrough video.",
      },
      {
        type: "text",
        heading: "Key takeaway",
        paragraphs: [
          "Buyers decide in the first seven seconds. Lead with light, open sightlines, and a decluttered entry.",
        ],
      },
    ],
  },
  {
    slug: "demo-market-update-fall",
    isDemo: true,
    title: "Local Market Update: What's Changing This Season",
    excerpt:
      "(Demo post) A short recap of inventory, pricing, and pace-of-sale trends in the local market.",
    category: "Market Trends",
    author: "Payal Patel",
    publishedAt: "2026-09-30",
    readTimeMinutes: 5,
    coverImage: "/placeholders/property-coastal.svg",
    blocks: [
      {
        type: "text",
        heading: "Inventory is up, but so is buyer interest",
        paragraphs: [
          "(Demo content) New listings rose this quarter, giving buyers more options without cooling demand in well-priced homes.",
        ],
      },
      {
        type: "video",
        url: "/placeholders/market-update-demo.mp4",
        caption: "(Demo video) Placeholder self-hosted video file — swap for a real clip.",
      },
    ],
  },
];
