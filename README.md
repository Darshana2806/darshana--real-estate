Luxury California Realtor personal brand site. Next.js App Router, TypeScript, CSS Modules on a hand-rolled design token system (`src/styles/tokens.css`).

## Development

```bash
npm run dev
```

## Status

Phase 1-3 of the build complete: project scaffold, design tokens, global header/footer, homepage (all 10 sections). Inner routes (`/about`, `/buy`, `/sell`, `/properties`, `/transactions`, `/testimonials`, `/faq`, `/contact`, `/privacy-policy`, `/accessibility`), lead form backend, SEO metadata, and final QA pass are not yet built.

## Before production launch

All business facts are placeholders and must be filled in with real, verified information:

- `src/config/realtor.ts` — Realtor name, CA DRE license number, brokerage name/license/address, bio copy, service cities.
- `src/config/site.ts` — site URL, description.
- `src/data/properties/`, `src/data/transactions/`, `src/data/testimonials/` — all records are demo fixtures (`isDemo: true`) and display a "Demo Data" badge. Replace by wiring a licensed MLS/IDX feed into `src/lib/integrations/mls.ts`.
- `public/placeholders/` — all imagery is a generated placeholder graphic, not real photography.

Do not remove the demo/placeholder labeling from any of the above until it is backed by real, verified data.
