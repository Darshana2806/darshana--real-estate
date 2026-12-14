# Production Readiness

Status snapshot for this Next.js build. This is implementation documentation, not a legal or compliance certification — final review by the responsible broker / counsel is still required (see "Compliance review" below).

## 1. Environment variables

None are required for local development or `npm run build`. For production lead-notification emails, set:

| Variable | Required | Purpose |
|---|---|---|
| `LEAD_NOTIFICATION_WEBHOOK_URL` | No | Endpoint `src/lib/email/sendLeadNotification.ts` POSTs new leads to (e.g. a Resend/SendGrid webhook, or an internal relay). |
| `LEAD_NOTIFICATION_EMAIL` | No | Destination inbox address passed to that webhook. |

Without both set, lead submission still succeeds (the lead is persisted) — only the email notification step is skipped, and it logs that it did so.

## 2. Data sources that must be replaced before launch

All currently backed by local fixtures, each flagged `isDemo: true` and shown with a "Demo Data" badge in the UI:

- **Business facts** — `src/config/realtor.ts` and `src/config/site.ts` have been filled with presentable dummy content (name "Payal Patel", bio, brokerage name, address, service cities, social links) so the site looks finished for client preview — still not real, still needs the actual business's real facts before launch. Two fields were deliberately left as `[EDIT ME]` rather than fabricated: `dreLicenseNumber` and `brokerDreLicenseNumber` — these are real CA legal compliance fields (see section 6), not cosmetic placeholders, and the code explicitly warns against inventing them.
- **Property listings / sold transactions** — `src/data/properties/`, `src/data/transactions/` now have realistic-sounding dummy addresses/features/descriptions (still `isDemo: true`, still flagged). Swap point is `src/lib/integrations/mls.ts` (`getActiveListings`, `getPropertyBySlug`, `getSoldTransactions`, `getTransactionBySlug`) — replace the function bodies with calls to a licensed MLS/IDX feed and delete the demo fixtures once live.
- **Testimonials** — `src/data/testimonials/`. Still untouched placeholder text (`[DEMO] Client Name`, generic quote) — unlike the items above, the code has its own explicit warning here ("Never fabricate names, quotes, or star ratings"), since fake-looking testimonials are a separate legal/ethical risk from cosmetic dummy copy. Replace with authentic, permissioned client quotes.
- **Imagery** — `public/placeholders/*.svg` are generated placeholder graphics, not real photography — now distinct illustrated house graphics per property type (hillside/coastal/townhome) instead of one shared generic box, but still not real photos. Replace referenced paths in `realtor.ts` / data fixtures with real, licensed images.

## 3. Lead capture backend

- `POST /api/leads` (`src/app/api/leads/route.ts`) validates with the shared zod schema (`src/lib/validation/leadSchema.ts`), checks a hidden honeypot field and a minimum-fill-time heuristic (both fail silently with a generic success response, so scripted submitters get no signal), and rate-limits at 5 requests / 10 minutes per IP (`src/lib/rateLimit.ts`).
- Persistence (`src/lib/database/leads.ts`) currently appends JSON Lines to `.data/leads.jsonl` on the server filesystem — adequate for a single-instance demo, **not** for a multi-instance or serverless production deployment (the filesystem isn't shared/durable there). Replace with a real database (Postgres, Supabase, etc.) before launch; the `LeadRecord` shape in that file is the contract to preserve.
- The in-memory rate limiter (`src/lib/rateLimit.ts`) resets on restart and is per-instance only. Replace with a durable store (Redis, etc.) for multi-instance production.

## 4. SEO

- `src/app/sitemap.ts` and `src/app/robots.ts` are wired and derive URLs from `site.url` — update that one value and both regenerate correctly.
- Every route has a unique `title`/`description` and `alternates.canonical`; Open Graph/Twitter card defaults are set in the root layout.
- JSON-LD structured data: a site-wide `RealEstateAgent` schema (root layout) and `RealEstateListing` + `BreadcrumbList` schema on property/transaction detail pages (`src/lib/seo/structuredData.ts`). These currently emit the placeholder business facts — verify they reflect real data once `realtor.ts` is filled in.

## 5. Accessibility

- Skip-to-content link, visible focus states (`:focus-visible`), semantic headings, labeled form fields with `aria-invalid`/`aria-describedby`, accessible mobile nav (`aria-expanded`, `aria-controls`, Escape-to-close with focus return), native `<details>`-based FAQ accordion, and `prefers-reduced-motion` support are implemented.
- Color contrast was audited against the brand palette: the base `--color-accent` gold fails WCAG AA as small text on light backgrounds; a darker `--color-accent-strong` token was added and applied everywhere gold is used as text on a light surface. Gold text on the dark primary background, and gold used only as a border/decorative element, were left on the original token since those already pass. The palette was later deepened for a richer look (see `src/styles/tokens.css` — current values: `--color-primary: #171f1a`, `--color-accent: #c9a456`, `--color-accent-strong: #6a4f1e`, `--color-text-secondary: #57524a`, backgrounds `--color-secondary: #ece0cc` / `--color-surface: #e4d7bd`); both text tokens were recomputed to clear 4.5:1 against all three light backgrounds in use, confirmed via the axe-core suite below and a manual contrast check.
- An automated axe-core sweep (`e2e/accessibility.spec.ts`, run via `npm run test:e2e`) now checks WCAG 2.1 A/AA rules across all 11 routes plus the open mobile-nav panel (12 checks) — zero violations. This is still not a full WCAG 2.2 AA audit with assistive-technology testing (screen reader walkthroughs, zoom/reflow testing, keyboard-only walkthroughs beyond what's covered by the nav e2e tests) — budget for that before launch.

## 6. Compliance review (required before launch)

Everything in `src/config/realtor.ts`'s footer disclosure (DRE license numbers, responsible broker name, brokerage address, Equal Housing Opportunity statement) is a placeholder. Per California DRE advertising rules (B&P Code §10140.6, §10140.8; 10 CCR §2773), this copy must be reviewed and approved by the responsible broker or qualified California real estate compliance counsel before the site goes live — nothing here should be treated as pre-cleared legal text.

## 7. Deployment

Standard Next.js 16 App Router app, no non-standard build steps.

```bash
npm install
npm run build
npm start      # or deploy the .next output to your platform (Vercel, etc.)
```

- Node.js runtime required for `/api/leads` (uses `fs` for the demo lead store) — don't deploy that route to an edge runtime without first swapping in a real database.
- Set `site.url` in `src/config/site.ts` to the real production domain before deploying — it feeds `metadataBase`, canonical URLs, the sitemap, and robots.txt.

**Currently deployed:** this project is live on Vercel's free Hobby plan at https://realator-site.vercel.app (Vercel project `darshana13/realator-site`), connected to the GitHub repo `Darshana2806/darshana--real-estate` — every push to `main` auto-builds and redeploys. This is a client-preview deployment on a `*.vercel.app` domain, not the final production setup: `site.url` is still the `example.com` placeholder, so sitemap/canonical URLs/metadata don't yet point at a real domain. Swap in a real custom domain (and update `site.url` to match) before treating this as the real launch.

## 8. Known gaps / not yet done

- Full cross-browser responsive QA pass at the 8 target breakpoints (360–1920px) — no browser automation tool was available this session, so most of this build was verified via build/lint output, curl-based route checks, and manual code review only. A static CSS audit caught 4 real overflow bugs at narrow widths (nowrap button labels, filter-bar grids with no single-column mobile base, two unwrapped meta rows on property cards/detail pages) — all fixed. The user then manually verified in Chrome DevTools across all 11 routes (`/`, `/about`, `/buy`, `/sell`, `/properties`, a property detail page, `/transactions`, a transaction detail page, `/testimonials`, `/faq`, `/contact`), including the mobile menu, at 360px, 390px, 430px, and 768px — no issues found at any of the four (a native select-dropdown arrow with no right-side spacing was caught and fixed along the way — custom chevron + proper padding now applied to every `<select>` site-wide). The remaining 4 breakpoints (1024, 1280, 1440, 1920px) have since been verified via an automated headless-browser sweep (Playwright + Chromium) across all 11 routes at each width (44 checks) — no overflow or layout bugs found. The sweep did surface two pre-existing issues identical at all 4 widths (so unrelated to breakpoint sizing): a duplicate React key on the property detail page's features list (`src/app/properties/[slug]/page.tsx`), caused by demo fixture data repeating the same placeholder string — fixed by switching to an index-based key; and a Next.js 16 dev-mode advisory ("params/searchParams accessed outside `<Suspense>`") on both detail pages. Since every piece of content on these pages (price, images, meta, features) depends on the route param, there's no meaningful shared shell to stream around — per Next's own guidance, the route genuinely needs URL data high in the tree, so `export const instant = false` was added to both `page.tsx` files to opt them out of instant-navigation validation. Re-verified in browser: no console errors on either page.
- Automated end-to-end tests now cover the three key user journeys (Playwright, `e2e/`, run via `npm run test:e2e`): contact form submission (valid submit + persisted lead record, too-fast/honeypot anti-spam rejection, inline validation errors), property filtering (type/price filters narrow results, reset restores the full list), and navigation (desktop header links, mobile menu open/close/Escape/navigate-away). Writing the contact-form test surfaced a real production bug: `LeadForm.tsx`'s submit handler read `event.currentTarget` after an `await`, which React nulls out once the handler yields — so `event.currentTarget.reset()` threw on every successful submission, and the UI showed "Network error" to the user even though the lead was saved correctly server-side. Fixed by capturing the form reference before the first `await`. All 13 tests pass.
- Lighthouse (desktop preset, production build) has been run against 4 key routes (`/`, `/properties`, a property detail page, `/contact`). All 4 now score 100/100/100/100 (Performance/Accessibility/Best Practices/SEO), LCP 0.2s, CLS 0, TBT 0ms. Two real issues were caught and fixed along the way:
  - **CLS on `/properties` (0.163 → 0):** `PropertyFilters` reads `useSearchParams()` and was wrapped in `<Suspense fallback={null}>` so Next could satisfy the client-hook prerender requirement — but a `null` fallback meant the entire filter bar + results grid rendered with zero height on first paint, then popped in after hydration, shoving the footer down. Fixed by giving the fallback a sized skeleton (`PropertyFiltersSkeleton.tsx`) that reuses the real component's CSS classes so it reserves the same space.
  - **Color contrast (`color-contrast` audit, home hero):** the hero's eyebrow/supporting text measured just under the 4.5:1 AA threshold against `--color-secondary`, despite the section 5 audit's claim both tokens passed on light backgrounds. Checking the actual worst-case background in use (`--color-surface`) showed they were failing there too, not previously caught. Both tokens were darkened to clear 4.5:1 against all three light backgrounds they're used over (white/surface/secondary) — see section 5 for current values (superseded again by the later palette-deepening pass).
- Scroll-reveal entrance animations added site-wide (`src/components/ui/Reveal.tsx` — already scaffolded in the codebase but unused until now) plus a richer cubic-bezier easing on all existing hover transitions. Re-verified clean: Lighthouse 100/100/100/100 on `/`, `/about`, `/properties`, `/contact` (no LCP/CLS regression from the opacity-based reveals), all 25 e2e tests pass. Caught two things along the way: the About page's headshot image wasn't marked `priority` despite being its LCP element (fixed); and the accessibility test suite needed `reducedMotion: "reduce"` emulation so axe-core scans the settled DOM state rather than mid-transition opacity (a test-timing fix, not a real contrast bug — reduced-motion users already see zero animation via existing global CSS).
