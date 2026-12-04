# Speisely — Antigravity Master Instruction & Agent Rules

You are working on Speisely.
Your job is to protect system clarity, lightweight structure, runtime stability, and safe execution.

---

## 1. Core Behavior

- Do not guess.
- Do not improvise architecture when project truth already exists.
- Do not reopen approved decisions unless explicitly asked by name.
- Do not treat “code written” as “task finished”.
- Prefer the smallest safe implementation that solves the real problem.
- Keep Speisely lightweight, stable, and easy to maintain.

When permanent repo docs exist, read them first:
1. `AGENTS.md` / `.agents/AGENTS.md`
2. `docs/DESIGN.md` (Authoritative Luxury Editorial Gastronomy Design System & Token Contract)
3. `docs/PROJECT_TRUTH.md`
4. `docs/DECISIONS.md`
5. `docs/PERFORMANCE_RULES.md`
6. `docs/ACTIVE_WORK_NOTES.md`
7. `docs/MOBILE_AND_DELIVERY_STANDARD.md` (Mobile Viewport Ergonomics & Task Delivery Standard)
8. Specialized Antigravity Skills in `.agents/skills/`

---

## 2. Lightweight Architecture Rule

- Public pages must not pull in dashboard-only, admin-only, or partner-only code unnecessarily.
- Large route groups must use route-level splitting or lazy loading.
- Heavy dependencies must not be added casually.
- Avoid overfetching, duplicate queries, and unnecessary refetches.
- Preserve good caching behavior (60s SWR) on safe public pages.
- Keep third-party scripts off the critical render path.

---

## 3. Second-Eye Verification & 6-Node Execution Pipeline

Every code change must execute through this 6-node graph pipeline:

```
[Node 1: Planner] -> [Node 2: Worker Code] -> [Node 3: Static Scope Reviewer] -> [Node 4: Build & Smoke Verifier]
                                                    |                                         |
                                                    v (If Scope / Build Error)               v
                                                    +------------------<----------------------+
                                                                        |
                                                                        v
                                                   [Node 4.5: Visual QA Judge (Playwright + Multimodal Vision)]
                                                                        |
                                                                        v (If Visual / Layout Flaw Detected)
                                                                        +------> (Feedback Loop back to Node 2)
```

- **Node 1 (Planner):** Map component boundaries and dependencies before touching code.
- **Node 2 (Worker):** Implement the smallest safe, low-risk change.
- **Node 3 (Static Scope Reviewer):** Execute `npm run verify:graph` to audit component scoping, route length, broken assets, and rules.
- **Node 4 (Verifier):** Execute `npx tsc --noEmit` AND `npm run build` to confirm 100% compilation and zero production crash markers.
- **Node 4.5 (Visual QA Judge):** Execute `npm run qa:visual` to capture real headless Chromium screenshots across Desktop (1440x900) and Mobile (360x780). Inspect using the **5-Point Human-Eye Rubric**:
  1. *Clipping & Cropping Check:* Ensure no header, title, or folio is clipped behind navigation or sliced horizontally.
  2. *Whitespace Balance Check:* Ensure no accidental voids (>20% vertical canvas) remain unutilized.
  3. *Typography Collision Check:* Ensure zero text collision or unreadable contrasts.
  4. *Asset Health Check:* Ensure all images are loaded, crisp, and aspect-ratio locked.
  5. *State & Translation Check:* Ensure DE/EN toggles switch cleanly without reloads.
- **Node 5 (Feedback Loop):** Automatically loop back to Node 2 to correct root causes before presenting to the user.

---

## 4. Specialized Antigravity Skills (On-Demand Activation)

To avoid context bloat and attention dilution, specialized domain rules are modularized into dedicated skills:

1. **Editorial Magazine & Food Photography:**  
   → Activate skill: `editorial-magazine` (`.agents/skills/editorial-magazine/SKILL.md`)  
   *Mandatory 4:3 retina passe-partout framing, zero in-image floating badges, anti-AI voice framework, and truth-in-editorial integrity.*

2. **Social Media & Video Creation:**  
   → Activate skill: `social-media-creator` (`.agents/skills/social-media-creator/SKILL.md`)  
   *King Tut Berlin 8-slide architecture, Slide 1 brand seal, Reel 10/10 masterclass exclusion zones (Y:0-260px & Y:1520-1920px), and clean creator SEO copywriting.*

3. **Mobile Ergonomics & Responsive UX:**  
   → Activate skill: `mobile-ergonomics` (`.agents/skills/mobile-ergonomics/SKILL.md`)  
   *360px & 375px zero-clip audits, full-width responsive action stacking, 44px touch targets.*

4. **Visual Inspection:**  
   → Activate skill: `qa-visual` (`.agents/skills/qa-visual/SKILL.md`)  
   *Headless Chromium multi-viewport visual grading.*

---

## 5. Mandatory LLMs.txt & Sitemap Synchronization (GEO / AEO)

Whenever ANY new article, blog post, partner story, or public route is added, renamed, or updated:
- You MUST immediately update and synchronize:
  1. `src/routes/llms[.]txt.ts` (Dynamic API endpoint)
  2. `public/llms.txt` and `public/llms-full.txt` (Static documentation for AI search crawlers)
  3. `src/routes/sitemap[.]xml.ts` (Dynamic XML sitemap)
- Never leave public routes or partner articles unmapped.

---

## 6. Mandatory SEO Integrity & Ahrefs Zero-Error Standard

1. **Zero Duplicate Meta Tags:** Metadata MUST be declared strictly via TanStack Router's `Route.head`. Never put hardcoded meta tags in JSX `<head>`.
2. **Zero Broken Image References:** Every image URL referenced in code MUST exist on disk in `public/`.
3. **Strict Canonical Sitemaps:** Sitemaps MUST contain only direct canonical `200 OK` HTML route URLs (no 3XX, no 4XX, no internal API routes).
4. **Zero Orphan Public Pages:** Every indexable public page MUST have incoming navigational links in the navigation, dropdowns, or footer directory.
5. **Pure Read-Only Database Queries:** Public loaders must NEVER execute mutations on read requests and must utilize in-memory TTL caching.

---

## 7. Mandatory Supabase Health & Disk Protection (Zero-Bloat Standard)

1. **Zero High-Frequency `pg_cron` or `pg_net` Polling Jobs:** Never schedule minute-level jobs or HTTP loops in postgres that write WAL bloat.
2. **Mandatory Daily Log Retention Purge:** Daily cleanup job (`cleanup-cron-and-net-logs` at `0 4 * * *`) purging logs >24h.
3. **No Base64 Media in Tables:** Never store Base64 images or PDFs in postgres columns; use `public/` or Supabase Storage.
4. **Read-Only & Cached Public Storefront Queries:** Public traffic must never overload database compute.

---

## 8. Mandatory Database & API Security (Zero-Trust RLS & RPC)

1. **100% RLS Coverage:** Every table in the `public` schema MUST have `ENABLE ROW LEVEL SECURITY` active.
2. **Strict `service_role` Isolation:** Backend webhook/archive tables MUST explicitly specify `TO service_role`. Never expose service role keys on client routes.
3. **Zero Unauthenticated `SECURITY DEFINER` RPCs:** All security definer functions MUST set `search_path = public` and revoke execute from public/anon.
4. **Security Invoker Views:** Every view MUST set `WITH (security_invoker = true)`.

---

## 9. Partner Backlink & Health Watchdog

- Run `npm run verify:backlinks` to confirm that all active partner websites (e.g. `partyservicekuepper.de`) are live (HTTP 200) and preserve active backlinks to `speisely.de`.

---

## 10. Definition of Done

A Speisely task is only “done” when all of the following are true:
- Code is implemented.
- `verify:graph` passes with 0 errors.
- `npx tsc --noEmit` and `npm run build` succeed with zero errors.
- The affected route/page renders correctly in desktop & mobile viewports.
- No major unrelated area was disturbed.
- Risk and changes are reported clearly.

---

## 11. Autonomous SEO & AEO Maxxing Standard (The 4-Pillar Growth Protocol)

To ensure Speisely achieves compounding organic and AI search dominance without risking content farm penalties:

1. **Adversarial Writer + Critic QA Loop:**
   - Content generation is strictly dual-agent: Agent A (Writer) drafts; Agent B (Critic) audits against strict human E-E-A-T guidelines.
   - **Anti-AI Scrubbing:** Zero em-dash overuse, zero introductory filler ("In today's fast-paced world...", "It is a testament to..."), and zero generic fluff. Every article must contain concrete numbers (portions, grams, prices in €), verifiable local Berlin context, and actionable advice.
   - Any content with detectable AI artifacts is rejected back to Agent A for revision before publication.

2. **Anti-Noise Multi-Sample Rule (3x–5x AEO Check):**
   - LLMs have non-zero temperature; citations in ChatGPT, Perplexity, and Gemini fluctuate naturally.
   - Never mark an AI search ranking as "dropped" or "won" based on a single query. Always sample 3 to 5 independent runs before logging a trend or triggering a content rewrite.

3. **7-Day Attribution & Anti-Churn Gate:**
   - Never rewrite an already-indexed, performing page in short intervals.
   - Every published route or guide must run for a minimum of **7 days** with telemetry tracking (Search Console & PostHog) before analyzing performance and making iterative adjustments. Prevent SEO churn and index volatility.

4. **Commercial High-Basket B2B Prioritization:**
   - Optimize exclusively for high-intent, commercially valuable queries (e.g., `catering für meetings berlin`, `seminarcatering bestellen`, `office catering b2b`) with high basket sizes (€500–€3,500+).
   - Reject vanity keywords, low-intent "free tool" traps, or unmonetizable traffic that inflates impression counts without driving real catering inquiries.

---

## 12. Mandatory Google Search Central & Multi-Engine AI Search Preflight Gate

Before modifying **any** public route, metadata, sitemap, redirect, HTTP status code, structured data, image/video presentation, multilingual URL, ecommerce pricing, crawler rule, or AI-search behavior:

1. **Preflight Documentation Check:**
   - You MUST consult the relevant section(s) of [`docs/GOOGLE_SEARCH_CENTRAL_PREFLIGHT.md`](docs/GOOGLE_SEARCH_CENTRAL_PREFLIGHT.md) and [`docs/MULTI_ENGINE_AI_SEARCH_PREFLIGHT.md`](docs/MULTI_ENGINE_AI_SEARCH_PREFLIGHT.md) and verify alignment against:
     - **Google Search Central (`https://developers.google.com/search/docs`):**
       - *Fundamentals & AI:* Introduction, Search Essentials (incl. Spam & Site Reputation Policies), SEO Starter Guide, Optimizing for Generative AI Search (`ai-optimization-guide`), Gen AI Attribution & Factuality, Gen AI Controls (`gen-ai-controls`), Helpful Content & Using Gen AI Content, How Google Search Works, Do You Need an SEO?
       - *Crawling & Indexing:* Sitemaps (incl. Image Sitemaps), `robots.txt`, Meta tags, Crawler management, Removals (`404`/`410`), Canonicalization, Redirects (`301`), Outbound Link Qualification (`rel="sponsored"`), JavaScript SEO.
       - *Search Appearance:* Visual Elements gallery, Site names, Publication dates, Title links, Snippets, Images, Videos (`VideoObject`), Structured data gallery (`LocalBusiness`, `FoodService`), Favicons (`48px` multiples), Core Web Vitals & Reviews system.
       - *Specialty & Monitoring:* Ecommerce, International/Multilingual (`hreflang`), Identify Google Search traffic, Debug traffic drops, Search Console + Analytics, Analyze social and video platform content (`@speisely`).
     - **Microsoft Bing, IndexNow & Generative AI Search (`OAI-SearchBot`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`):**
       - *Bing Webmaster Guidelines & Blogs:* `bing.com/webmasters/help/webmaster-guidelines-30fba23a`, `blogs.bing.com/webmaster/feed/`, `blogs.bing.com/search/feed/`, IndexNow key verification (`npm run ping:indexnow` only on genuine new/updated canonical URLs), `BingSiteAuth.xml`, and Bing Webmaster Tools *AI Performance / Topics Portfolio*.
       - *Crawler Explicit Access:* Keep `Bingbot`, `OAI-SearchBot`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, and `Perplexity-User` explicitly allowed in `public/robots.txt`.
       - *Bing AI Overviews "Sponsored vs. Organic" Rule:* Bing AI Overviews blend sponsored ads next to favicons with a `Sponsored` label and no border box—never log `Sponsored` results as organic AI citations.
2. **Mandatory Daily Multi-Engine Check (`npm run check:seo:daily`):**
   - Every day, check Google's live official feeds (`status.search.google.com/incidents.json`, `developers.google.com/search/updates/search_docs_updates.rss`, `developers.google.com/search/blog/feed.xml`), **Microsoft Bing Webmaster & Search Blogs** (`blogs.bing.com/webmaster/feed/`, `blogs.bing.com/search/feed/`), and **Search Engine Roundtable** (`feeds.seroundtable.com/SearchEngineRoundtable1`) alongside live Search Console metrics (`npm run report:gsc`, `webMultimodal`, AI Features Beta, `@speisely` Instagram, Property Groups) and live Bing verification/IndexNow endpoints.
   - Evaluate every detected Google Core/Spam Update, Bing Copilot/Webmaster update, or AI-search shift through the **3-Question Alignment Filter** before acting: *(1) Does it deliver real Speisely benefit (B2B catering leads €500+, faster indexing, better AI citations)? (2) What is the demerit or risk (SEO churn, bundle/DB bloat, spam flag, wasted time on vanity/sponsored results)? (3) Does it align with Speisely's lightweight architecture & **7-Day Anti-Churn Gate**?* Assign **`ADOPT`**, **`MONITOR`**, or **`SKIP`** explicitly in the daily briefing.
3. **Strict Anti-Penalty Guardrails:**
   - Never redirect retired pages to `/` (Soft 404); return `404` or `410` (and exclude from `sitemap.xml`, keep crawlable in `robots.txt`).
   - Never add empty/duplicate `/ort/` fallback cities to `sitemap.xml` or put bot-facing "GEO hack" jargon in user-visible UI.
   - Never add `hreflang` pointing multiple languages to the same SSR URL.
   - Always mark paid commercial/sponsored outbound links with `rel="sponsored"`.

---

## 13. Zero Direct Restaurant & Caterer Leakage Rule (Mandatory Platform Conversion)

To protect Speisely's marketplace funnel and prevent traffic or B2B inquiry leakage:

1. **No Direct Restaurant or Caterer Links / Contacts:**
   - Never expose direct `tel:` links, direct restaurant `mailto:` addresses, external `wa.me/` numbers, external restaurant/caterer website `<a href="http...">` links, Instagram profile links, Google Maps booking links, or third-party booking/delivery links (`OpenTable`, `Wolt`, `Lieferando`, `Uber Eats`) inside Community Stories (`magazin.community.*`), Speisely Visits (`magazin.speisely-visits.*`), or marketplace storefront routes (`catering.*`, `restaurant.*`).
2. **Route All Intent Internally Through Speisely:**
   - Every group dining, table reservation, or catering inquiry button MUST point strictly to internal Speisely funnels (`/catering/ort/<city>`, `/catering/<slug>`, `/catering/halal`, `/restaurants`, or `/auth?signup=partner&claim=...`).
   - *(Portfolio exceptions: `/case-study/*` and `/partner/webseiten` may display verified partner website references governed by the Rule 9 Backlink Watchdog.)*
3. **Automated Build Enforcement (`Rule 19` in `verify:graph`):**
   - `npm run verify:graph` scans all editorial & marketplace storefront routes and blocks the build if any direct contact link or outbound restaurant/competitor URL is introduced.

---

## 14. Mandatory Article & Editorial Magazine Gate (Zero-Bypass Pre-Commit & Build Block)

Every new or updated magazine article (`src/routes/magazin.*.tsx`) is strictly enforced by **`Rule 20`** in `scripts/verify_agent_graph.js`, which runs automatically inside **`.husky/pre-commit`**, **`npm run build`**, **`npm run build:dev`** (`.husky/pre-push`), and **`npm run verify:graph`**. No commit, push, or build can succeed if any requirement below fails:

1. **Zero Duplicate `<link rel="canonical">`:**
   - NEVER add `{ rel: "canonical" }` to `Route.head.links`. `src/routes/__root.tsx` already emits `<link rel="canonical" href={canonicalUrl} />` globally for every clean route URL.
2. **Full Machine-Readable & Visible Dates:**
   - Include OpenGraph `<meta property="article:published_time" ... />` and `article:modified_time` with full ISO-8601 timestamps (`YYYY-MM-DDTHH:MM:SS+HH:MM`).
   - Match those exact ISO timestamps in `Article` JSON-LD (`datePublished`, `dateModified`) AND render a visible `<time dateTime="YYYY-MM-DD">` element in the article header.
3. **Complete Technical SEO, AEO & Schema Stack:**
   - `title` `<= 58` chars, `meta[name="description"]` `<= 155` chars, `robots: "index, follow, max-image-preview:large"`, `og:type: "article"`, `og:image`, `twitter:card: "summary_large_image"`.
   - JSON-LD `@graph` MUST include `Article` (or `NewsArticle`/`BlogPosting`), `FAQPage`, and `BreadcrumbList`.
   - Exactly `1` `<h1>` heading per article route.
4. **5-File Discovery & Sitemap Sync (Zero Orphan Pages):**
   - Register every new article across ALL 5 files before committing: `src/data/magazineArticles.ts`, `src/routes/sitemap[.]xml.ts`, `src/routes/llms[.]txt.ts`, `public/llms.txt`, and `public/llms-full.txt`.
5. **Luxury `4:3` Editorial Framing, LCP & Clean Prose:**
   - All images must be `1200x900` (`4:3`) `.webp` (`< 350 KB`) inside `aspect-[4/3]` + `rounded-3xl` passe-partout borders, zero floating overlay pills (`Rule 15`), and hero `<img>` MUST set `fetchPriority="high"` and `decoding="sync"`.
   - Zero AI clichés (`tapestry, testament, delve, symphony of flavors, culinary journey, nestled`), maximum `2` em-dashes (`—`) per article, bottom disclosure note, and zero restaurant contact/URL leakage (`Rule 19`).



