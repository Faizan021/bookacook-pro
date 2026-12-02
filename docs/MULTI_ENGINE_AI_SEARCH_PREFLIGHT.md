# Multi-Engine & AI Search Preflight Gate (Bing, Copilot, OpenAI, Perplexity, Anthropic)

> Companion standard to [`GOOGLE_SEARCH_CENTRAL_PREFLIGHT.md`](./GOOGLE_SEARCH_CENTRAL_PREFLIGHT.md) and [`AGENTS.md`](../AGENTS.md) Section 12.  
> Monitored automatically every day via `npm run check:seo:daily`.

---

## 1. Monitored Official Docs & Live Feeds

| Engine / Source | Official Resource / Live URL | Verified Status | Purpose for Speisely |
| :--- | :--- | :---: | :--- |
| **Bing Webmaster Guidelines** | [`bing.com/webmasters/help/webmaster-guidelines-30fba23a`](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) | `HTTP 200` | Crawlability, clean URLs, Bingbot & Copilot grounding eligibility |
| **Bing Webmaster Blog RSS** | [`blogs.bing.com/webmaster/feed/`](https://blogs.bing.com/webmaster/feed/) | `HTTP 200 XML` | Bing AI Performance Dashboard, Topics Portfolio (Beta), IndexNow, Webmaster updates |
| **Bing Search Blog RSS** | [`blogs.bing.com/search/feed/`](https://blogs.bing.com/search/feed/) | `HTTP 200 XML` | Consumer & Copilot product announcements + Bing AI Overview UX shifts |
| **OpenAI Search & Crawlers** | [`developers.openai.com/api/docs/bots`](https://developers.openai.com/api/docs/bots) | `HTTP 200` | Ensure `OAI-SearchBot` & `ChatGPT-User` stay allowed in `robots.txt` & WAF |
| **Perplexity Crawlers** | [`docs.perplexity.ai/docs/resources/perplexity-crawlers`](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) | `HTTP 200` | Ensure `PerplexityBot` & `Perplexity-User` are never blocked |
| **Anthropic / Claude Search** | [`support.anthropic.com`](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | Verified | Separate `Claude-SearchBot` & `Claude-User` vs `ClaudeBot` |
| **Search Engine Roundtable RSS** | [`feeds.seroundtable.com/SearchEngineRoundtable1`](http://feeds.seroundtable.com/SearchEngineRoundtable1) | `HTTP 200 XML` | Real-time tracking of Bing/Google SERP & AI Overview layout shifts (e.g. blended Sponsored labels) |

---

## 2. Speisely Technical Readiness & Verification Checklist

1. **Bing Verification & IndexNow Active:**
   - [`public/BingSiteAuth.xml`](../public/BingSiteAuth.xml) verified live at `https://speisely.de/BingSiteAuth.xml` (`HTTP 200`).
   - [`scripts/ping_indexnow.mjs`](../scripts/ping_indexnow.mjs) + key file [`public/urq9kn2hg31y6jx3ahugbd466h393rv1.txt`](../public/urq9kn2hg31y6jx3ahugbd466h393rv1.txt) notify **Bing, Microsoft Copilot, Seznam & Yandex** immediately on substantive new/updated URLs.
2. **Explicit Multi-Engine Search Bots in `public/robots.txt`:**
   - Explicitly allow `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, plus opt-in AI visibility (`Google-Extended`, `GPTBot`, `ClaudeBot`, `Applebot-Extended`, `meta-externalagent`).
3. **Bing AI Overviews "Sponsored vs. Organic" Audit Rule:**
   - Since **2026-11-26**, Bing AI Overviews removed the visual border box around sponsored results, placing the favicon and brand name next to a small **Sponsored** label blended near the organic answer.
   - **Rule:** Whenever auditing Speisely’s citation share or competitor visibility in Bing AI Overviews / Copilot, **verify and exclude `Sponsored` entries** before logging a competitor as an organic citation.
4. **Bing Webmaster Tools → AI Performance & Topics Portfolio (Manual Check):**
   - Check `bing.com/webmasters` (**AI Performance** + **Topics Portfolio (Beta)**) weekly alongside Google Search Console *Generative AI features* to spot grounding query gaps across both engines.
