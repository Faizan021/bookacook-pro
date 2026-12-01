# Speisely — Mandatory Google Search Central Preflight Standard

> **Effective Date:** 2026-12-01  
> **Mandate (Rule 12 in `AGENTS.md`):** Before modifying ANY public route, metadata, sitemap, redirect, status code, structured data, media asset, multilingual route, ecommerce pricing, or AI-search surface, every agent MUST consult the applicable section(s) of Google Search Central (`https://developers.google.com/search/docs`) listed below.

---

## Master 27-Section Preflight Matrix & Speisely Audit

### Group A: Fundamentals & AI Search

| # | Section & Official Doc | Mandatory Preflight Check (Before Coding) | Current Speisely Audit & Strategic Action |
| :-: | :--- | :--- | :--- |
| 1 | **Introduction** (`search/docs`) | Confirm whether the task affects crawling, indexing, ranking, appearance, or monitoring before selecting implementation path. | 🟢 **Aligned:** `AGENTS.md` + `verify:graph` + GSC API telemetry in place. |
| 2 | **Search Essentials** (`essentials`) | Verify zero spam signals, zero scaled thin content, clean HTTP 200/301/404/410 semantics, and helpful primary content. | 🟢 **Fixed:** Eliminated empty fallback `/ort/` cities from sitemap and fixed soft-404 `/catering/$slug`. |
| 3 | **SEO Starter Guide** (`fundamentals/seo-starter-guide`) | Ensure descriptive URLs, logical internal linking hierarchy, clear headings (`H1`), and crawlable anchor links (`<a>`/`<Link>`). | 🟢 **Aligned:** TanStack Router clean semantic routes and `CityCrossLinks` / navbar links. |
| 4 | **Optimizing for Generative AI Search** (`fundamentals/ai-optimization-guide`) | Prioritize non-commodity first-hand content (verified visits, pricing, calculator) + `Google-Extended` / RAG accessibility. Do NOT build "GEO hacks" (`llms.txt` obsession, artificial text chunking, scaled keyword permutations). | 🟡 **Cleaned:** Stripped "AEO" bot jargon from UI components; keep focus on authentic first-hand stories & pricing transparency. |
| 5 | **How Google Search Works** (`fundamentals/how-search-works`) | Verify pages are discoverable via sitemap + internal links, renderable via SSR, and not accidentally `noindex`ed. | 🟢 **Aligned:**SSR via TanStack Start + Vercel Nitro, verified via GSC URL Inspection API. |
| 6 | **Do You Need an SEO?** (`fundamentals/do-i-need-seo`) | Audit any external SEO/GEO claims strictly against official Google documentation; reject "secret AI ranking metrics". | 🟢 **Aligned:** All analytics rely directly on verified Google Search Console API + PostHog. |

---

### Group B: Crawling, Indexing & Technical Routing

| # | Section & Official Doc | Mandatory Preflight Check (Before Coding) | Current Speisely Audit & Strategic Action |
| :-: | :--- | :--- | :--- |
| 7 | **Sitemaps** (`crawling-indexing/sitemaps/overview`) | Only include canonical `200 OK`, indexable URLs with real supply/content. Exclude `3XX`, `4XX`, `410`, and `noindex` pages. Include `<image:image>` extensions for high-res food photos. | 🟢 **Aligned:** Pruned empty `/ort/` fallback cities & umlaut duplicates; added `xmlns:image` Image Sitemap entries for caterers, restaurants, blogs & Speisely Visits. |
| 8 | **robots.txt** (`crawling-indexing/robots/intro`) | Allow `Googlebot` and `Google-Extended` on all public routes, including retired `404`/`410` URLs (Google must crawl them to see `404`/`410`). Block only `/admin`, `/api/`, `/_authenticated/`. | 🟢 **Aligned:** [`public/robots.txt`](../public/robots.txt) allows public crawling and AI search bots cleanly. |
| 9 | **Meta Tags** (`crawling-indexing/special-tags`) | Declare metadata exclusively in TanStack Router `Route.head` (never JSX `<head>`). Use `noindex, follow` for search/filter URLs and non-hub empty city pages; avoid `nosnippet` on commercial pages. | 🟢 **Aligned:** Enforced automatically by `verify:graph` Rule 8. |
| 10 | **Crawler Management** (`crawling-indexing/ask-google-to-recrawl`) | Submit updated canonical URLs via `sitemap.xml` / IndexNow (`npm run ping:indexnow`) after major launches; respect 7-day attribution before re-triggering edits. | 🟢 **Aligned:** IndexNow script + GSC API monitoring active. |
| 11 | **Removals & Control** (`crawling-indexing/control-what-you-share`) | For permanently retired pages/vendors: return **HTTP 410 Gone** via `src/lib/seo/gone.ts`, remove from sitemap, keep crawlable in `robots.txt`, and NEVER redirect to `/`. | 🟢 **Built:** `src/lib/seo/gone.ts` + `src/server.ts` 410 handler + `catering.$slug.tsx` 404 + `planner.$slug.tsx` 404. |
| 12 | **Canonicalization** (`crawling-indexing/consolidate-duplicate-urls`) | Every public page must have one exact self-referencing `<link rel="canonical">`. Normalize German umlauts (`ä→ae`, `ö→oe`, `ü→ue`, `ß→ss`) across slugs and canonicals. | 🟢 **Fixed:** Unified ASCII canonicals + `www` → apex 301 + umlaut → ASCII 301. |
| 13 | **Redirects** (`crawling-indexing/301-redirects`) | Use `301` permanent redirects only to true thematic replacements (`/order` → `/restaurants`). Never redirect retired pages to `/` (Soft 404 risk). | 🟢 **Fixed:** Updated `/order` redirect in `vercel.json` from `/` to `/restaurants`. |
| 14 | **JavaScript SEO** (`crawling-indexing/javascript/javascript-seo-basics`) | Critical text, headings, prices, FAQs, and `<a>` links must SSR-render in initial HTML without requiring clicks/scrolls or failing hydration. | 🟡 **Watch:** Client-only tabs/modals or lazy-loaded descriptions must keep primary menu/FAQ copy in SSR DOM. |

---

### Group C: Search Appearance & Rich Presentation

| # | Section & Official Doc | Mandatory Preflight Check (Before Coding) | Current Speisely Audit & Strategic Action |
| :-: | :--- | :--- | :--- |
| 15 | **Visual Elements Gallery** (`appearance/visual-elements-gallery`) | Design pages for clean visual result features: clear headings, structured price ranges, review stars, and high-contrast hero imagery. | 🟢 **Aligned:** Price hooks + visual menu grids across caterers and city hubs. |
| 16 | **Title Links** (`appearance/title-link`) | Concise, non-stuffed `<title>` tags (`<= 58` chars) matching visible `<h1>` intent with clear brand/value hook (`Speisely`). | 🟢 **Aligned:** Enforced by `verify:graph` Rule 11 + custom B2B titles deployed. |
| 17 | **Snippets** (`appearance/snippet`) | Unique meta descriptions (`<= 155` chars) containing concrete prices (`ab 14,50 €`), food specialties, and B2B trust hooks (never duplicate boilerplate). | 🟢 **Aligned:** Updated across `/catering/halal`, `/catering/fingerfood`, `/catering/events`, `/catering/$slug`, and Berlin meetings guide. |
| 18 | **Images** (`appearance/google-images`) | Always use semantic HTML `<img src="..." alt="...">` with descriptive German alt text and `width`/`height` attributes (never CSS `background-image` for key food visuals). | 🟡 **Check:** Ensure all editorial and partner cards keep `<img>` tags + descriptive `alt` + consider Image Sitemap tags. |
| 19 | **Videos** (`appearance/video`) | When embedding Reels/chef interviews/catering videos on site, use `<video>`/`<iframe>` with visible poster thumbnail, `preload="none"`, and `VideoObject` schema (no click-only injection). | 🟢 **Implemented:** Native `<video controls playsInline preload="none">` + `VideoObject` schema embedded on `Nadir Güllü München` & `Mandy Neukölln` Speisely Visits stories. |
| 20 | **Structured Data Gallery** (`appearance/structured-data/search-gallery`) | Keep `Organization` + `WebSite` at root, `FoodService` / `Restaurant` / `Service` + `Offer` + `BreadcrumbList` + `AggregateRating` on detail/city pages. | 🟢 **Aligned:** Verified by `verify:graph` Rule 12; zero fake ratings fabricated. |
| 21 | **Favicons** (`appearance/favicon-in-search`) | Home page must declare a square favicon that is a multiple of `48px` (e.g., `48x48` or `96x96` PNG/ICO + SVG + `180x180` Apple touch icon), crawlable and never blocked. | 🟢 **Fixed:** Generated crisp `favicon-48x48.png`, `favicon-96x96.png`, `favicon-192x192.png`, and `apple-touch-icon.png` from SVG & declared in `__root.tsx`. |

---

### Group D: SpecialtyVerticals & Growth Monitoring

| # | Section & Official Doc | Mandatory Preflight Check (Before Coding) | Current Speisely Audit & Strategic Action |
| :-: | :--- | :--- | :--- |
| 22 | **Ecommerce** (`specialty/ecommerce`) | Expose transparent pricing (`EUR`), clear delivery availability, valid review markup, and clean filter URLs (`noindex` on `?diet=`/`?sort=`). | 🟢 **Aligned:** Filter params marked `noindex, follow`; live per-person EUR prices + Calculator active. |
| 23 | **International & Multilingual** (`specialty/international`) | Never put `hreflang="en"` and `hreflang="de"` on the *same* URL using client-side JS language toggles. Only use `hreflang` when dedicated distinct language URLs exist (e.g., `/en/...`). | 🟢 **Fixed:** Removed conflicting `hreflang="en"`/`"de"`/`"x-default"` from `neumanns-cafe-berlin.tsx` so canonical German SSR remains clean. Add `/en/` routes later if targeting English SERPs. |
| 24 | **Identify Google Search Traffic** (`monitor-debug/identify-google-search-traffic`) | Track organic `google` referrer + Search Console query/page attribution cleanly without stripping referrers (`strict-origin-when-cross-origin` is safe). | 🟢 **Aligned:** `Referrer-Policy: strict-origin-when-cross-origin` in `vercel.json` + PostHog tracking. |
| 25 | **Debug Traffic Drops** (`monitor-debug/debugging-search-traffic-drops`) | When drops occur, diagnose via GSC API (`npm run report:gsc`) separating index/technical bugs, manual actions, algorithm tests, seasonality, and query-level shifts. | 🟢 **Aligned:** Automated snapshots in `docs/SEO_PERFORMANCE_HISTORY.json` + `SEO_PERFORMANCE_DASHBOARD.md`. |
| 26 | **Search Console + GA4 for SEO** (`monitor-debug/google-analytics-search-console`) | Combine pre-click GSC data (impressions, CTR, queries) with post-click behavior (Calculator starts, B2B lead submissions, revenue conversion) in Looker/analytics. | 🟡 **Opportunity:** Link Google Search Console + GA4 / Looker Studio alongside PostHog funnel conversion metrics. |
| 27 | **Analyze Social & Video Content** (`monitor-debug/analyze-social-video-content`) | Verify `@speisely` Instagram, TikTok, and YouTube accounts as Search Console Platform Properties to capture Google Search insights for Reels and partner visits. | 🟢 **Linked (Dec 1, 2026):** `@speisely` Instagram Platform Property (`sc-creator-profile:instagram.com/speisely`) verified with service-account Restricted access. Monitor Reels vs. Posts performance in GSC UI. |

---

### Group E: Extended Policies, Ranking Systems, Agentic Standards & Live Daily Feeds

| # | Section / Feed | Mandatory Preflight / Daily Check | Current Speisely Status & Focus |
| :-: | :--- | :--- | :--- |
| 28 | **Gen AI Attribution & Factuality** (`fundamentals/gen-ai-attribution-factuality`) | Ensure primary facts (prices, addresses, menus) are corroborated clearly on-page with strong ranking signals so Gemini selects Speisely as the cited grounding link. | 🟢 **Active:** `Mandy Neukölln` & 9 other URLs already surfaced (35 Beta AI impressions). |
| 29 | **Generative AI Controls** (`fundamentals/gen-ai-controls`) | Verify `Google-Extended` and upcoming 2027 `__usage_ai-training` controls match Speisely's growth goals (currently open for discovery & RAG links). | 🟢 **Open:** All public content crawlable for Search RAG & Gemini grounding. |
| 30 | **Helpful Content & Using Gen AI** (`fundamentals/creating-helpful-content`, `using-gen-ai-content`) | Reject generic AI prose; require original on-site tasting notes, real prices in €, local Berlin/Munich context, and human-verified photos. | 🟢 **Enforced:** Dual-agent Writer/Critic + Anti-AI scrubbing in `AGENTS.md` Rule 11. |
| 31 | **Spam Policies & Site Reputation** (`essentials/spam-policies`) | Audit sponsored/partner content & Mediadaten pages for genuine editorial oversight so partner spotlights never trigger Site Reputation or Scaled Content penalties. | 🟡 **Audit:** Keep independent editorial standards strict across `magazin/community/*`. |
| 32 | **Qualify Outbound Links** (`crawling-indexing/qualify-outbound-links`) | Mark paid commercial/sponsored outbound links with `rel="sponsored"` (or `rel="nofollow sponsored"`) while leaving natural editorial citations clean. | 🟡 **Check:** Enforce `rel="sponsored"` on paid Mediadaten ad spreads. |
| 33 | **Site Names & Publication Dates** (`appearance/site-names`, `publication-dates`) | Keep clean `WebSite` `name` (`Speisely`) and consistent visible + JSON-LD `datePublished` / `dateModified` on articles. | 🟢 **Aligned:** `WebSite` schema in `__root.tsx` + ISO dates in blog/magazine routes. |
| 34 | **Ranking Systems, Reviews & Core Web Vitals** (`appearance/ranking-systems-guide`, `reviews-system`, `core-web-vitals`) | Protect LCP, INP, CLS (`<350KB` image budget), honest first-hand reviews, and authentic `LocalBusiness` / `FoodService` metadata. | 🟢 **Enforced:** `verify:graph` Rule 16 + Playwright Visual QA gate. |
| 35 | **Daily Live Update Feeds** (`search/blog/feed.xml`, `search_docs_updates.rss`, `status.search.google.com/incidents.json`) | Run `npm run check:seo:daily` **every day** to track active Core/Spam rollouts, newly announced Search Console API capabilities (`webMultimodal`, `brandedClassification`), and policy shifts. | 🟢 **Automated:** Checked daily via `scripts/check_seo_daily.mjs` + daily daemon cron. |
