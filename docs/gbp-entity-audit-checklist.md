# GBP & entity audit — yourdivorcerealtor.com (Pass A)

**Goal:** One NAP + one primary phone everywhere Google and AI systems crawl, so answers like “divorce real estate agent Las Vegas” cite **(702) 500-1955** and CDRE-first positioning — not legacy numbers (e.g. **702-523-2313** seen in AI Overviews).

## Canonical (must match site)

| Field | Value |
|-------|--------|
| Name | Dr. Jan Duffy |
| Business / site | yourdivorcerealtor.com |
| Phone (client CTA) | **(702) 500-1955** |
| License | Nevada S.0197614.LLC |
| Brokerage | Berkshire Hathaway HomeServices Nevada Properties |
| Address | 601 N. Pecos, Family Courts and Services Center, Las Vegas, NV 89155 |

Source of truth in repo: `src/lib/site-contact.ts`, JSON-LD in `src/lib/schema.ts`.

## Google Business Profile (manual)

- [ ] Primary phone = **500-1955**; remove or demote any other tracking numbers from GBP public fields unless intentionally mapped in FUB.
- [ ] Business description **leads with**: divorce real estate specialist, **CDRE-trained**, neutral listings — then luxury/high-value if space allows.
- [ ] Categories: Real estate agent (+ any GBP-allowed specialty).
- [ ] Website URL = `https://www.yourdivorcerealtor.com`
- [ ] Hours, attributes, and service areas match site footer / `VisibleNapBlock`.
- [ ] Upload or feature CDRE / divorce specialist photos; post monthly with same NAP.

## Off-site listings (search and fix)

Search each and correct phone + URL + brokerage:

- [ ] Zillow agent profile  
- [ ] Realtor.com  
- [ ] BHHS Nevada bio  
- [ ] LinkedIn (headline + contact)  
- [ ] Facebook / Instagram business contact  
- [ ] Yelp / BBB if claimed  
- [ ] Any legacy microsites or press releases  

**Flag for removal/update:** any page showing **523-2313** or old Duffy numbers not approved in `site-contact.ts`.

## On-site (automated)

- `npm run check:marketing-phone` — meta descriptions use GBP phone  
- `npm run check:marketing-nap` — no hardcoded stray addresses  
- `npm run check:seo-all` — production probes after deploy  

## After cleanup

1. Request indexing for `/divorce-real-estate-agent-las-vegas` and `/certified-divorce-real-estate-expert` (see `docs/gsc-indexing-request-list.md`).  
2. Re-check AI Overview in 2–4 weeks; log in `docs/gsc-performance-log.md`.  
3. Optional: Google Search Console → Removals only if a duplicate URL with wrong NAP cannot be edited at source.