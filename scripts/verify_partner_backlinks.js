#!/usr/bin/env node

/**
 * Speisely Partner Backlink & SSR HTML Health Watchdog
 *
 * Verifies that active partner & reference websites return HTTP 200 with
 * real server-rendered / pre-rendered <a href="...speisely.de..."> dofollow HTML
 * backlinks (never fooled by client-only SPAs or <head> JSON-LD strings).
 */

const PARTNERS = [
  {
    name: "Partyservice Küpper",
    url: "https://partyservicekuepper.de",
    expectedDomain: "speisely.de",
    required: true,
  },
  {
    name: "Haus Spaas Mönchengladbach",
    url: "https://haus-spaas.de",
    expectedDomain: "speisely.de",
    required: true,
  },
  {
    name: "Schnitzel Schmiede Mönchengladbach",
    url: "https://www.schnitzelschmiede-mg.de",
    expectedDomain: "speisely.de",
    required: true,
  },
  {
    name: "Techglanz",
    url: "https://techglanz.de",
    expectedDomain: "speisely.de",
    required: true,
  },
  {
    name: "Atelier Textiles",
    url: "https://ateliertextiles.com",
    expectedDomain: "speisely.de",
    required: true,
  },
];

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) SpeiselyBacklinkWatchdog/2.0",
    },
    redirect: "follow",
    signal: AbortSignal.timeout(10000),
  });
  const html = await res.text();
  return { status: res.status, html };
}

function extractSsrBacklinks(html, expectedDomain) {
  const escapedDomain = expectedDomain.replace(/\./g, "\\.");
  const anchorRegex = new RegExp(`<a\\b[^>]*href=["']https?:\\/\\/(?:www\\.)?${escapedDomain}[^"']*["'][^>]*>`, "gi");
  const allAnchors = html.match(anchorRegex) || [];
  const dofollowAnchors = allAnchors.filter((tag) => !/\brel=["'][^"']*nofollow/i.test(tag));
  const hasEmptySpaRoot = /<div\s+id=["']root["']\s*>\s*<\/div>/i.test(html);
  return {
    hasEmptySpaRoot,
    totalAnchors: allAnchors.length,
    dofollowCount: dofollowAnchors.length,
  };
}

async function runWatchdog() {
  console.log("╔══════════════════════════════════════════════════════╗");
  console.log("║  SPEISELY — Partner Backlink & SSR HTML Watchdog     ║");
  console.log("╚══════════════════════════════════════════════════════╝\n");

  let totalDofollow = 0;

  for (const partner of PARTNERS) {
    process.stdout.write(`  Checking ${partner.name} (${partner.url})... `);
    try {
      const { status, html } = await fetchHtml(partner.url);

      if (status !== 200) {
        console.log(`❌ FAILED (HTTP ${status})`);
        continue;
      }

      const { hasEmptySpaRoot, totalAnchors, dofollowCount } = extractSsrBacklinks(
        html,
        partner.expectedDomain,
      );
      totalDofollow += dofollowCount;

      if (hasEmptySpaRoot) {
        console.log(
          `⚠️ [CSR WARNING] (HTTP 200, empty <div id="root"></div> — only ${dofollowCount} SSR backlinks visible to Bing/AI)`,
        );
      } else if (dofollowCount > 0) {
        console.log(
          `✓ [PASS] (HTTP 200 SSR, ${dofollowCount} dofollow <a> backlink(s) active / ${totalAnchors} total)`,
        );
      } else if (totalAnchors > 0) {
        console.log(`⚠️ [NOFOLLOW ONLY] (HTTP 200 SSR, ${totalAnchors} nofollow anchor(s))`);
      } else {
        console.log(`⚠️ [NO ANCHOR] (HTTP 200, no <a href="...${partner.expectedDomain}"> found in raw HTML)`);
      }
    } catch (err) {
      console.log(`⚠️ [OFFLINE / UNREACHABLE]: ${err.message}`);
    }
  }

  console.log(`\n  Summary: ${totalDofollow} live dofollow SSR backlink(s) verified across ${PARTNERS.length} partner domains.`);
  console.log("──────────────────────────────────────────────────────");
  console.log("Watchdog check completed.\n");
}

runWatchdog();
