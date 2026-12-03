import fs from "fs";
import path from "path";
import crypto from "crypto";
import { runIndexNowSync } from "./ping_indexnow.mjs";

// =============================================================================
// SPEISELY — Daily Google Search Central, Status & GSC Action Monitor
// =============================================================================
// Checks:
//   1. Google Search Status Dashboard (Active Core/Spam/Indexing updates)
//   2. Google Search Central Documentation Updates RSS
//   3. Google Search Central Official Blog RSS
//   4. Live GSC Web + Multimodal (Google Lens) + Branded metrics
//   5. Live HTTP status spot-checks on speisely.de (sitemap, robots, 404/soft-404)
// Generates: docs/SEO_DAILY_BRIEF.md
// =============================================================================

function findKeyFile() {
  const root = process.cwd();
  for (const name of ["gsc-service-account.json", "service-account.json"]) {
    const p = path.join(root, name);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function base64UrlEncode(str) {
  return Buffer.from(str)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getAccessToken(clientEmail, privateKey) {
  const now = Math.floor(Date.now() / 1000);
  const encodedHeader = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const encodedClaim = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }),
  );
  const sigInput = `${encodedHeader}.${encodedClaim}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(sigInput);
  const sig = signer
    .sign(privateKey, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${sigInput}.${sig}`,
    }),
  });
  if (!res.ok) throw new Error(`OAuth failed: ${res.status}`);
  const data = await res.json();
  return data.access_token;
}

async function queryGsc(token, site, payload) {
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12000),
    },
  );
  if (!res.ok) return null;
  return res.json();
}

async function inspectGscUrl(token, siteUrl, inspectionUrl) {
  const res = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ inspectionUrl, siteUrl, languageCode: "en-US" }),
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    return { url: inspectionUrl, status: res.status, error: res.statusText };
  }
  const data = await res.json();
  const idx = data?.inspectionResult?.indexStatusResult || {};
  return {
    url: inspectionUrl,
    status: 200,
    verdict: idx.verdict || "UNKNOWN",
    coverageState: idx.coverageState || "Unknown",
    lastCrawlTime: idx.lastCrawlTime ? idx.lastCrawlTime.split("T")[0] : "—",
    canonicalMatch:
      idx.googleCanonical && idx.userCanonical ? idx.googleCanonical === idx.userCanonical : null,
  };
}

function readLocalEnvVar(key) {
  if (process.env[key]) return process.env[key].trim();
  for (const fname of [".env.local", ".env"]) {
    const fpath = path.join(process.cwd(), fname);
    if (!fs.existsSync(fpath)) continue;
    const lines = fs.readFileSync(fpath, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(new RegExp(`^${key}\\s*=\\s*(.+)$`));
      if (m) {
        return m[1].trim().replace(/^["']|["']$/g, "");
      }
    }
  }
  return "";
}

function parseMsJsonDate(raw) {
  const m = String(raw || "").match(/\/Date\((-?\d+)/);
  if (!m) return "";
  const d = new Date(Number(m[1]));
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().split("T")[0];
}

async function fetchBingWebmasterSummary(apiKey, fallbackSiteUrl = "https://speisely.de/") {
  const callBing = async (method, targetSiteUrl = null) => {
    const queryParts = [`apikey=${encodeURIComponent(apiKey)}`];
    if (targetSiteUrl) queryParts.unshift(`siteUrl=${encodeURIComponent(targetSiteUrl)}`);
    const endpoint = `https://ssl.bing.com/webmaster/api.svc/json/${method}?${queryParts.join("&")}`;
    const res = await fetch(endpoint, { signal: AbortSignal.timeout(12000) });
    if (!res.ok) {
      throw new Error(`Bing ${method} HTTP ${res.status}`);
    }
    const json = await res.json();
    return Array.isArray(json?.d) ? json.d : [];
  };

  let resolvedSiteUrl = fallbackSiteUrl;
  try {
    const sites = await callBing("GetUserSites");
    const matched = sites.find((s) => String(s?.Url || "").toLowerCase().includes("speisely.de"));
    if (matched?.Url) resolvedSiteUrl = matched.Url;
  } catch {}

  const [trafficRows, queryRows, crawlRows] = await Promise.all([
    callBing("GetRankAndTrafficStats", resolvedSiteUrl),
    callBing("GetQueryStats", resolvedSiteUrl),
    callBing("GetCrawlStats", resolvedSiteUrl),
  ]);

  const cutoffMs = Date.now() - 28 * 86400000;
  const recentTraffic = trafficRows.filter((r) => {
    const dStr = parseMsJsonDate(r.Date);
    return dStr ? new Date(dStr).getTime() >= cutoffMs : true;
  });

  const clicks28d = recentTraffic.reduce((s, r) => s + (Number(r.Clicks) || 0), 0);
  const impr28d = recentTraffic.reduce((s, r) => s + (Number(r.Impressions) || 0), 0);

  const queryAgg = new Map();
  for (const q of queryRows) {
    const key = q.Query || "";
    if (!key) continue;
    const prev = queryAgg.get(key) || { query: key, clicks: 0, impressions: 0 };
    prev.clicks += Number(q.Clicks) || 0;
    prev.impressions += Number(q.Impressions) || 0;
    queryAgg.set(key, prev);
  }
  const topQueries = Array.from(queryAgg.values())
    .sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks)
    .slice(0, 5);

  const sortedCrawl = [...crawlRows].sort((a, b) =>
    parseMsJsonDate(b.Date).localeCompare(parseMsJsonDate(a.Date)),
  );
  const latestCrawl = sortedCrawl.length > 0 ? sortedCrawl[0] : null;
  return {
    siteUrl: resolvedSiteUrl,
    clicks28d,
    impr28d,
    topQueries,
    inIndex: latestCrawl?.InIndex ?? null,
    crawledPages: latestCrawl?.CrawledPages ?? null,
    crawlErrors: latestCrawl?.CrawlErrors ?? null,
    crawlDate: latestCrawl ? parseMsJsonDate(latestCrawl.Date) : "",
  };
}

function decodeBasicEntities(str) {
  return str
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function parseRssItems(xml, limit = 5) {
  const tag = xml.includes("<entry>") ? "entry" : "item";
  const regex = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "gi");
  return [...xml.matchAll(regex)].slice(0, limit).map((m) => {
    const block = m[1];
    const title = decodeBasicEntities(
      ((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "")
        .replace(/<!\[CDATA\[|\]\]>/g, "")
        .replace(/<[^>]+>/g, ""),
    )
      .replace(/\s+/g, " ")
      .trim();
    const linkMatch =
      block.match(/<link[^>]+href="([^"]+)"/i) || block.match(/<link>([\s\S]*?)<\/link>/i);
    const link = (linkMatch ? linkMatch[1] : "").trim();
    const pubDate = (
      (block.match(/<(?:pubDate|updated|published)[^>]*>([\s\S]*?)<\/(?:pubDate|updated|published)>/i) ||
        [])[1] || ""
    ).trim();
    const parsedDate = pubDate ? new Date(pubDate) : null;
    const dateShort = parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toISOString().split("T")[0] : "";
    const descRaw = (
      (block.match(/<(?:description|summary)[^>]*>([\s\S]*?)<\/(?:description|summary)>/i) || [])[1] || ""
    ).replace(/<!\[CDATA\[|\]\]>/g, "");
    const summaryClean = decodeBasicEntities(descRaw)
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const summary = summaryClean.length > 350 ? `${summaryClean.slice(0, 347)}...` : summaryClean;
    return { title, link, date: dateShort || pubDate, summary };
  });
}

async function safeFetchText(url) {
  const res = await fetch(url, { headers: { "User-Agent": "Speisely-SEO-Monitor/1.0" } });
  if (!res.ok) throw new Error(`${url} returned ${res.status}`);
  return res.text();
}

async function fetchBlogExcerpt(url) {
  try {
    const html = await safeFetchText(url);
    const bodyIdx = html.indexOf("devsite-article-body");
    const raw = bodyIdx >= 0 ? html.slice(bodyIdx, bodyIdx + 12000) : html;
    const endIdx = raw.indexOf("devsite-content-footer");
    const scoped = endIdx > 0 ? raw.slice(0, endIdx) : raw;
    const paragraphs = [...scoped.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) =>
        m[1]
          .replace(/<[^>]+>/g, " ")
          .replace(/&#39;/g, "'")
          .replace(/&quot;/g, '"')
          .replace(/&amp;/g, "&")
          .replace(/&ndash;/g, "-")
          .replace(/&nbsp;/g, " ")
          .replace(/\s+/g, " ")
          .trim(),
      )
      .filter((p) => p.length > 45 && !/^Monday|^Tuesday|^Wednesday|^Thursday|^Friday|^Saturday|^Sunday/i.test(p));
    return paragraphs.slice(0, 3).join(" ");
  } catch {
    return "";
  }
}

async function main() {
  const today = new Date().toISOString().split("T")[0];
  console.log(`\n╔══════════════════════════════════════════════════════════════╗`);
  console.log(`║   SPEISELY — Daily Search Central & GSC Action Brief (${today}) ║`);
  console.log(`╚══════════════════════════════════════════════════════════════╝\n`);

  // 1. Live Google, Bing & Industry Feeds
  const [incidentsRes, docUpdatesRes, blogFeedRes, bingWebmasterRes, bingSearchRes, seRoundtableRes] =
    await Promise.allSettled([
      safeFetchText("https://status.search.google.com/incidents.json").then((t) => JSON.parse(t)),
      safeFetchText("https://developers.google.com/search/updates/search_docs_updates.rss"),
      safeFetchText("https://developers.google.com/search/blog/feed.xml"),
      safeFetchText("https://blogs.bing.com/webmaster/feed/"),
      safeFetchText("https://blogs.bing.com/search/feed/"),
      safeFetchText("http://feeds.seroundtable.com/SearchEngineRoundtable1"),
    ]);

  const incidents = incidentsRes.status === "fulfilled" ? incidentsRes.value.slice(0, 4) : [];
  const activeUpdates = incidents.filter((i) => !i.end);
  const docUpdates = docUpdatesRes.status === "fulfilled" ? parseRssItems(docUpdatesRes.value, 5) : [];
  const blogPosts = blogFeedRes.status === "fulfilled" ? parseRssItems(blogFeedRes.value, 5) : [];
  const bingWebmasterPosts =
    bingWebmasterRes.status === "fulfilled"
      ? parseRssItems(bingWebmasterRes.value, 3).map((p) => ({ ...p, source: "Bing Webmaster Blog" }))
      : [];
  const bingSearchPosts =
    bingSearchRes.status === "fulfilled"
      ? parseRssItems(bingSearchRes.value, 3).map((p) => ({ ...p, source: "Bing Search Blog" }))
      : [];
  const bingPosts = [...bingWebmasterPosts, ...bingSearchPosts].sort((a, b) =>
    (b.date || "").localeCompare(a.date || ""),
  );
  const industryPosts =
    seRoundtableRes.status === "fulfilled"
      ? parseRssItems(seRoundtableRes.value, 5).map((p) => ({ ...p, source: "Search Engine Roundtable" }))
      : [];

  // Fetch clean excerpts of the 2 newest Google Search Central Blog posts so we read them daily
  await Promise.all(
    blogPosts.slice(0, 2).map(async (b) => {
      if (b.link) b.excerpt = await fetchBlogExcerpt(b.link);
    }),
  );

  // 1b. Compare against previous seen items (New Updates / Blogs / Rollouts since last check)
  const docsDir = path.join(process.cwd(), "docs");
  if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });
  const statePath = path.join(docsDir, "SEO_DAILY_STATE.json");
  let prevState = { seenBlogs: [], seenDocs: [], seenIncidents: [], seenBingPosts: [], seenIndustryPosts: [] };
  if (fs.existsSync(statePath)) {
    try {
      prevState = JSON.parse(fs.readFileSync(statePath, "utf8"));
    } catch {}
  }
  const newBlogs = blogPosts.filter((b) => b.link && !prevState.seenBlogs?.includes(b.link));
  const newDocs = docUpdates.filter((d) => !prevState.seenDocs?.includes(`${d.date}|${d.title}`));
  const newIncidents = incidents.filter((i) => i.id && !prevState.seenIncidents?.includes(i.id));
  const newBingPosts = bingPosts.filter((b) => b.link && !prevState.seenBingPosts?.includes(b.link));
  const newIndustryPosts = industryPosts.filter((i) => i.link && !prevState.seenIndustryPosts?.includes(i.link));

  fs.writeFileSync(
    statePath,
    JSON.stringify(
      {
        lastRun: new Date().toISOString(),
        seenBlogs: Array.from(new Set([...(prevState.seenBlogs || []), ...blogPosts.map((b) => b.link).filter(Boolean)])).slice(-50),
        seenDocs: Array.from(new Set([...(prevState.seenDocs || []), ...docUpdates.map((d) => `${d.date}|${d.title}`)])).slice(-50),
        seenIncidents: Array.from(new Set([...(prevState.seenIncidents || []), ...incidents.map((i) => i.id).filter(Boolean)])).slice(-30),
        seenBingPosts: Array.from(new Set([...(prevState.seenBingPosts || []), ...bingPosts.map((b) => b.link).filter(Boolean)])).slice(-50),
        seenIndustryPosts: Array.from(new Set([...(prevState.seenIndustryPosts || []), ...industryPosts.map((i) => i.link).filter(Boolean)])).slice(-50),
      },
      null,
      2,
    ),
    "utf8",
  );

  console.log("🚦 Google Search Ranking / Incident Status:");
  if (activeUpdates.length > 0) {
    activeUpdates.forEach((u) =>
      console.log(`   ⚠️ ACTIVE: ${u.external_desc} (seit ${u.begin?.split("T")[0]})`),
    );
  } else {
    console.log("   🟢 Keine aktiven Core/Spam-Rollouts gemeldet.");
  }

  console.log("\n📘 Neueste Search Central Doku-Updates:");
  docUpdates.forEach((d) => console.log(`   • [${d.date}] ${d.title}`));

  console.log("\n📰 Neueste Search Central Blog-Beiträge:");
  blogPosts.forEach((b) => {
    console.log(`   • [${b.date}] ${b.title}`);
    if (b.excerpt) console.log(`     ↳ ${b.excerpt.slice(0, 280)}...`);
  });

  // 2. GSC Live Metrics + Multimodal + Branded
  let gscSummary = null;
  const keyPath = findKeyFile();
  if (keyPath) {
    try {
      const keyData = JSON.parse(fs.readFileSync(keyPath, "utf8"));
      const token = await getAccessToken(keyData.client_email, keyData.private_key);
      const now = new Date();
      const endDate = new Date(now.setDate(now.getDate() - 2)).toISOString().split("T")[0];
      const startDate = new Date(now.setDate(now.getDate() - 28)).toISOString().split("T")[0];
      const site = "sc-domain:speisely.de";

      const [pageData, deviceData, multimodalData, brandedData, instaData] = await Promise.all([
        queryGsc(token, site, { startDate, endDate, dimensions: ["page"], rowLimit: 25 }),
        queryGsc(token, site, { startDate, endDate, dimensions: ["device"], rowLimit: 5 }),
        queryGsc(token, site, { startDate, endDate, type: "webMultimodal", rowLimit: 10 }),
        queryGsc(token, site, {
          startDate,
          endDate,
          dimensions: ["brandedClassification"],
          rowLimit: 5,
        }),
        queryGsc(token, "sc-creator-profile:instagram.com/speisely", {
          startDate,
          endDate,
          dimensions: ["page"],
          rowLimit: 10,
        }),
      ]);

      const pages = pageData?.rows || [];
      const totalClicks = pages.reduce((s, r) => s + (r.clicks || 0), 0);
      const totalImpr = pages.reduce((s, r) => s + (r.impressions || 0), 0);
      const mmRows = multimodalData?.rows || [];
      const mmImpr = mmRows.reduce((s, r) => s + (r.impressions || 0), 0);
      const mmClicks = mmRows.reduce((s, r) => s + (r.clicks || 0), 0);
      const igRows = instaData?.rows || [];
      const igImpr = igRows.reduce((s, r) => s + (r.impressions || 0), 0);
      const igClicks = igRows.reduce((s, r) => s + (r.clicks || 0), 0);

      gscSummary = {
        startDate,
        endDate,
        totalClicks,
        totalImpr,
        devices: deviceData?.rows || [],
        multimodal: { clicks: mmClicks, impressions: mmImpr },
        brandedRows: brandedData?.rows || [],
        instagram: { clicks: igClicks, impressions: igImpr, available: instaData !== null },
      };
      console.log(
        `\n📊 GSC (28d ${startDate}..${endDate}): ${totalClicks} Klicks | ${totalImpr} Impr. | Multimodal (Lens): ${mmClicks} Klicks / ${mmImpr} Impr. | @speisely IG: ${igClicks} Klicks / ${igImpr} Impr.`,
      );

      const coreInspectUrls = [
        "https://speisely.de/",
        "https://speisely.de/catering/halal",
        "https://speisely.de/catering/rechner",
        "https://speisely.de/catering/ort/berlin",
        "https://speisely.de/catering/ort/muenchen",
        "https://speisely.de/blog/catering-meetings-seminare-berlin",
      ];
      const inspected = await Promise.all(coreInspectUrls.map((u) => inspectGscUrl(token, site, u)));
      gscSummary.inspections = inspected;
      const forbiddenCount = inspected.filter((r) => r.status === 403).length;
      if (forbiddenCount === inspected.length) {
        console.log(
          `🔍 URL Inspection API: GSC Service Account aktuell auf 'Restricted' (HTTP 403) — für Index-Checks auf 'Full' hochstufen.`,
        );
      } else {
        console.log(
          `🔍 URL Inspection API: ${inspected.filter((r) => r.verdict === "PASS").length}/${inspected.length} Money Pages indexed PASS.`,
        );
      }
    } catch (err) {
      console.warn(`\n⚠️ GSC API Abfrage übersprungen: ${err.message}`);
    }
  }

  // 2b. Bing Webmaster JSON API (if BING_WEBMASTER_API_KEY configured)
  const bingApiKey = readLocalEnvVar("BING_WEBMASTER_API_KEY");
  let bingTelemetry = { configured: Boolean(bingApiKey), data: null, error: null };
  if (bingApiKey) {
    try {
      bingTelemetry.data = await fetchBingWebmasterSummary(bingApiKey, "https://speisely.de/");
      console.log(
        `🟦 Bing Webmaster (28d): ${bingTelemetry.data.clicks28d} Klicks | ${bingTelemetry.data.impr28d} Impr. | Index: ${bingTelemetry.data.inIndex ?? "—"} Seiten`,
      );
    } catch (err) {
      bingTelemetry.error = err.message;
      console.warn(`⚠️ Bing Webmaster API Fehler: ${err.message}`);
    }
  } else {
    console.log(
      `🟦 Bing Webmaster API: Noch kein BING_WEBMASTER_API_KEY in .env.local hinterlegt (BingSiteAuth & IndexNow aktiv).`,
    );
  }

  // 3. Live Technical Health Spot-Check on speisely.de
  const spotChecks = [
    { url: "https://speisely.de/robots.txt", label: "robots.txt", expected: 200 },
    { url: "https://speisely.de/sitemap.xml", label: "sitemap.xml", expected: 200 },
    { url: "https://speisely.de/BingSiteAuth.xml", label: "BingSiteAuth.xml", expected: 200 },
    { url: "https://speisely.de/urq9kn2hg31y6jx3ahugbd466h393rv1.txt", label: "IndexNow Key File", expected: 200 },
    { url: "https://speisely.de/catering/non-existent-health-check", label: "catering slug 404 check", expected: 404 },
    { url: "https://speisely.de/catering/ort/non-existent-city-xyz", label: "catering city 404 check", expected: 404 },
    { url: "https://speisely.de/planner/non-existent-health-check", label: "planner slug 404 check", expected: 404 },
    { url: "https://speisely.de/restaurants/non-existent-health-check", label: "restaurant slug 404 check", expected: 404 },
    { url: "https://speisely.de/order", label: "/order redirect check", expected: 308 },
    { url: "https://haus-spaas.speisely.de/", label: "Subdomain home HTTP check", expected: 200 },
    { url: "https://haus-spaas.speisely.de/impressum", label: "Subdomain off-tenant 301 check", expected: 301 },
    { url: "https://osteria-del-sole.speisely.de/", label: "Fallback subdomain HTTP check", expected: 200 },
    { url: "https://speisely.de/magazin/edition.html", label: "Magazin edition.html HTTP check", expected: 200 },
    { url: "https://speisely.de/restaurant/ort/berlin", label: "City hub Berlin HTTP check", expected: 200 },
  ];
  const liveChecks = [];
  for (const check of spotChecks) {
    try {
      const r = await fetch(check.url, { redirect: "manual" });
      liveChecks.push({
        label: check.label,
        url: check.url,
        status: r.status,
        expected: check.expected,
        ok: r.status === check.expected,
        location: r.headers.get("location"),
      });
    } catch (e) {
      liveChecks.push({
        label: check.label,
        url: check.url,
        status: "ERR",
        expected: check.expected,
        ok: false,
        location: e.message,
      });
    }
  }
  console.log("\n🩺 Live Technical Spot-Checks:");
  liveChecks.forEach((c) => {
    const badge = c.ok ? "✅" : `⚠️ (Erwartet ${c.expected})`;
    console.log(
      `   • ${c.label}: HTTP ${c.status} ${badge}${c.location ? ` -> ${c.location}` : ""}`,
    );
  });

  // 3a. Deep Live Guards: Subdomain relative-link check, edition.html links, city hub relative <img> check
  const deepChecks = [];
  try {
    const subRes = await fetch("https://haus-spaas.speisely.de/", { signal: AbortSignal.timeout(10000) });
    if (subRes.ok) {
      const subHtml = await subRes.text();
      const badRelHrefs = [];
      for (const m of subHtml.matchAll(/<a\b[^>]*?\bhref=["'](\/[^"']*)["']/gi)) {
        const p = m[1].split(/[?#]/)[0];
        if (p !== "/" && p !== "/links" && p !== "/links/" && !p.startsWith("/assets/")) {
          badRelHrefs.push(m[1]);
        }
      }
      deepChecks.push({
        label: "Subdomain Relative-Link Guard",
        status: badRelHrefs.length === 0 ? "0 bad rel links" : `${badRelHrefs.length} rel links`,
        ok: badRelHrefs.length === 0,
        detail: badRelHrefs.length === 0 ? "Alle Marketplace-Links auf https://speisely.de/..." : `Beispiele: ${[...new Set(badRelHrefs)].slice(0, 3).join(", ")}`,
      });
    }
  } catch (e) {
    deepChecks.push({ label: "Subdomain Relative-Link Guard", status: "ERR", ok: false, detail: e.message });
  }

  try {
    const edRes = await fetch("https://speisely.de/magazin/edition.html", { signal: AbortSignal.timeout(10000) });
    if (edRes.ok) {
      const edHtml = await edRes.text();
      const internalLinks = [...new Set([...edHtml.matchAll(/href=["'](https:\/\/speisely\.de[^"'#]+)["']/gi)].map((m) => m[1]))];
      const badEdLinks = [];
      for (const link of internalLinks) {
        try {
          const lr = await fetch(link, { method: "GET", redirect: "manual", signal: AbortSignal.timeout(8000) });
          if (lr.status !== 200) badEdLinks.push(`${lr.status} ${link}`);
        } catch {
          badEdLinks.push(`ERR ${link}`);
        }
      }
      deepChecks.push({
        label: "edition.html Internal Links",
        status: badEdLinks.length === 0 ? `${internalLinks.length}/${internalLinks.length} HTTP 200` : `${badEdLinks.length} broken/3xx`,
        ok: badEdLinks.length === 0,
        detail: badEdLinks.length === 0 ? "Keine 404/3xx Hotspots in edition.html" : badEdLinks.slice(0, 3).join(" | "),
      });
    }
  } catch (e) {
    deepChecks.push({ label: "edition.html Internal Links", status: "ERR", ok: false, detail: e.message });
  }

  try {
    const cityRes = await fetch("https://speisely.de/restaurant/ort/berlin", { signal: AbortSignal.timeout(10000) });
    if (cityRes.ok) {
      const cityHtml = await cityRes.text();
      const bareImgs = [...cityHtml.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)]
        .map((m) => m[1].trim())
        .filter((s) => s && !s.startsWith("/") && !s.startsWith("http://") && !s.startsWith("https://") && !s.startsWith("data:"));
      deepChecks.push({
        label: "City Hub Relative-Img Guard",
        status: bareImgs.length === 0 ? "0 bare keys" : `${bareImgs.length} bare img src`,
        ok: bareImgs.length === 0,
        detail: bareImgs.length === 0 ? "Alle Vendor-Bilder mit absolutem Pfad/URL" : bareImgs.slice(0, 2).join(", "),
      });
    }
  } catch (e) {
    deepChecks.push({ label: "City Hub Relative-Img Guard", status: "ERR", ok: false, detail: e.message });
  }

  deepChecks.forEach((c) => {
    console.log(`   • ${c.label}: ${c.status} ${c.ok ? "✅" : "⚠️"} (${c.detail})`);
  });

  // 3b. AI Overviews Eligibility & Date-Integrity Code Audit
  const routesDir = path.join(process.cwd(), "src", "routes");
  const routeFiles = fs.existsSync(routesDir)
    ? fs.readdirSync(routesDir).filter((f) => f.endsWith(".tsx") || f.endsWith(".ts"))
    : [];
  const snippetBlockedFiles = routeFiles.filter((f) => {
    const txt = fs.readFileSync(path.join(routesDir, f), "utf8");
    return /nosnippet|max-snippet:\s*[0-9]{1,2}\b|data-nosnippet/i.test(txt);
  });
  const rootSrc = fs.existsSync(path.join(routesDir, "__root.tsx"))
    ? fs.readFileSync(path.join(routesDir, "__root.tsx"), "utf8")
    : "";
  const sitemapSrc = fs.existsSync(path.join(routesDir, "sitemap[.]xml.ts"))
    ? fs.readFileSync(path.join(routesDir, "sitemap[.]xml.ts"), "utf8")
    : "";
  const hasFakeRootDate = /dateModified:\s*new Date\(\)/.test(rootSrc);
  const hasFakeSitemapToday = /const today\s*=\s*new Date\(\)/.test(sitemapSrc);

  console.log("\n🤖 AI Overviews & Date-Integrity Audit:");
  console.log(
    `   • Snippet-Eligibility (zero nosnippet/tight max-snippet): ${snippetBlockedFiles.length === 0 ? "✅ OK" : `⚠️ Blockiert in ${snippetBlockedFiles.join(", ")}`}`,
  );
  console.log(
    `   • Keine Fake-Dates in Root-Schema / Sitemap: ${!hasFakeRootDate && !hasFakeSitemapToday ? "✅ OK" : "⚠️ Runtime new Date() gefunden"}`,
  );

  // 3c. Automatic IndexNow Delta Sync (only new/updated sitemap.xml URLs; zero unchanged spam)
  let indexNowResult = null;
  try {
    indexNowResult = await runIndexNowSync({ silent: true });
    console.log(
      indexNowResult.submitted > 0
        ? `\n🚀 IndexNow Delta Sync: ${indexNowResult.submitted} neue/aktualisierte URL(s) von ${indexNowResult.totalSitemapUrls} Sitemap-URLs gepusht (HTTP ${indexNowResult.httpStatus}).`
        : `\n🚀 IndexNow Delta Sync: ${indexNowResult.totalSitemapUrls} Sitemap-URLs aktuell (0 unveränderte URLs gespammt).`,
    );
  } catch (e) {
    indexNowResult = { status: "error", error: e.message };
    console.warn(`\n⚠️ IndexNow Delta Sync übersprungen: ${e.message}`);
  }

  // 4. Write Daily Brief Markdown
  let md = `# Speisely — Daily Search Central & Growth Action Brief (${today})

> **Automatisiert erzeugt durch:** \`npm run check:seo:daily\`  
> **Mandat:** Tägliche Prüfung gemäß \`AGENTS.md\` Abschnitt 12

---

## 0. Neu seit letztem Check

${
  newBlogs.length + newDocs.length + newIncidents.length + newBingPosts.length + newIndustryPosts.length === 0
    ? "- ✅ Keine neuen Google-, Bing- oder Industry-Meldungen seit dem letzten Lauf."
    : [
        ...newIncidents.map((i) => `- 🚨 **Neuer Search Status:** ${i.external_desc} (\`${i.begin?.split("T")[0]}\`)`),
        ...newBlogs.map((b) => `- 🆕 **Neuer Google Blog-Post:** [${b.title}](${b.link}) (\`${b.date}\`)`),
        ...newDocs.map((d) => `- 🆕 **Neues Google Doku-Update:** [${d.title}](${d.link}) (\`${d.date}\`)`),
        ...newBingPosts.map((b) => `- 🆕 **${b.source}:** [${b.title}](${b.link}) (\`${b.date}\`)`),
        ...newIndustryPosts.map((p) => `- 🆕 **${p.source}:** [${p.title}](${p.link}) (\`${p.date}\`)`),
      ].join("\n")
}

## 0b. Update-Entscheidungsmatrix (Benefit · Demerit · System-Alignment)

${
  newBlogs.length + newDocs.length + newIncidents.length + newBingPosts.length + newIndustryPosts.length === 0
    ? "- ✅ Keine neuen Meldungen zu bewerten — bestehende Architektur & **7-Tage Anti-Churn Gate** laufen stabil."
    : `> Pflichtprüfung vor jeder Umsetzung gemäß \`AGENTS.md\` §12 (kein blindes Kopieren von Trends):

| Update | Nützlicher Benefit für Speisely? | Demerit / Risiko (Churn, Bloat, Spam)? | System-Alignment Urteil |
| :--- | :--- | :--- | :---: |
${[
  ...newIncidents.map((i) => `| 🚨 Search Status: ${i.external_desc} | Ranking-Volatilität einordnen | Panik-Rewrites zerstören Attribution | **MONITOR (Anti-Churn)** |`),
  ...newBlogs.map((b) => `| 📘 Google Blog: [${b.title}](${b.link}) | Prüfen: Bringt B2B-Leads / AI-Klicks? | Prüfen: Verletzt §2 Leichtgewicht oder §11 7-Tage-Gate? | **PRÜFEN (ADOPT / SKIP)** |`),
  ...newDocs.map((d) => `| 📄 Google Docs: [${d.title}](${d.link}) | Technische Search-Central Regel prüfen | Soft-404 / Schema / Meta Regression vermeiden | **PRÜFEN (ADOPT / SKIP)** |`),
  ...newBingPosts.map((b) => `| 🟦 ${b.source}: [${b.title}](${b.link}) | Copilot / Bing Citations / IndexNow Hebel prüfen | Keine Paid/Sponsored-Falle mit Organic verwechseln | **PRÜFEN (ADOPT / SKIP)** |`),
  ...newIndustryPosts.map((p) => `| 📰 ${p.source}: [${p.title}](${p.link}) | Früherkennung von SERP-/AI-Overview Shifts | Drittanbieter-Hype gegen offizielle Doku verifizieren | **PRÜFEN (MONITOR / SKIP)** |`),
].join("\n")}`
}

---

## 1. Google Search Status & Aktive Updates

${
  activeUpdates.length > 0
    ? activeUpdates
        .map(
          (u) =>
            `- ⚠️ **AKTIVES UPDATE:** **${u.external_desc}** (Beginn: \`${u.begin?.split("T")[0]}\`) — *Während aktiver Core Updates gilt strikte Anti-Churn-Disziplin!*`,
        )
        .join("\n")
    : "- 🟢 **Keine aktiven Ranking-/Spam-Rollouts** auf `status.search.google.com`."
}

Letzte abgeschlossene Updates:
${incidents
  .filter((i) => i.end)
  .slice(0, 3)
  .map((i) => `- **${i.external_desc}** (\`${i.begin?.split("T")[0]}\` bis \`${i.end?.split("T")[0]}\`)`)
  .join("\n")}

---

## 2. Neueste Google Search Central Dokumentations-Updates

${docUpdates.map((d) => `- \`${d.date}\` — [${d.title}](${d.link})`).join("\n")}

## 3. Neueste Google Search Central Blog-Meldungen (inkl. Zusammenfassung)

${blogPosts
  .map((b) => `- \`${b.date}\` — [${b.title}](${b.link})${b.excerpt ? `\n  > ${b.excerpt}` : ""}`)
  .join("\n")}

## 3b. Bing Webmaster & Bing Search Updates (Copilot / IndexNow)

${
  bingPosts.length > 0
    ? bingPosts
        .map(
          (b) =>
            `- \`${b.date}\` (**${b.source}**) — [${b.title}](${b.link})${b.summary ? `\n  > ${b.summary}` : ""}`,
        )
        .join("\n")
    : "- ⚠️ Keine Bing RSS-Einträge geladen."
}

## 3c. AI Search & Industry News (Search Engine Roundtable)

${
  industryPosts.length > 0
    ? industryPosts
        .map((p) => `- \`${p.date}\` — [${p.title}](${p.link})${p.summary ? `\n  > ${p.summary}` : ""}`)
        .join("\n")
    : "- ⚠️ Keine Search Engine Roundtable RSS-Einträge geladen."
}

---

## 4. Live Search Console Telemetry

${
  gscSummary
    ? `- **Zeitraum:** \`${gscSummary.startDate}\` bis \`${gscSummary.endDate}\`
- **Web Search Gesamt:** **${gscSummary.totalClicks} Klicks** | **${gscSummary.totalImpr} Impressionen**
- **Multimodal / Google Lens (\`webMultimodal\`):** **${gscSummary.multimodal.clicks} Klicks** | **${gscSummary.multimodal.impressions} Impressionen**
- **Instagram Platform Property (\`@speisely\`):** ${
        gscSummary.instagram.available
          ? `**${gscSummary.instagram.clicks} Klicks** | **${gscSummary.instagram.impressions} Impressionen**`
          : "Verknüpft / Daten erscheinen binnen ~48h"
      }
- **Branded vs. Non-Branded:** ${
        gscSummary.brandedRows.length > 0
          ? gscSummary.brandedRows
              .map((r) => `${r.keys[0]}: ${r.clicks} Klicks / ${r.impressions} Impr.`)
              .join(" · ")
          : "Noch nicht für diese Domain freigeschaltet (abwarten)"
      }`
    : "- ⚠️ Keine GSC API Daten geladen."
}

## 4b. Live Bing Webmaster Telemetry

${
  !bingTelemetry.configured
    ? `- **Status:** Noch nicht gekoppelt — in Bing Webmaster Tools (*Settings → API Access*) Key erzeugen und als \`BING_WEBMASTER_API_KEY=...\` in \`.env.local\` speichern (REST JSON API aktiv; \`BingSiteAuth.xml\` & IndexNow laufen bereits).`
    : bingTelemetry.error
      ? `- ⚠️ **Bing API Fehler:** ${bingTelemetry.error}`
      : `- **28d Traffic:** **${bingTelemetry.data.clicks28d} Klicks** | **${bingTelemetry.data.impr28d} Impressionen**
- **Index & Crawl (${bingTelemetry.data.crawlDate || "aktuell"}):** ${bingTelemetry.data.inIndex ?? "—"} Seiten im Index · ${bingTelemetry.data.crawledPages ?? "—"} gecrawlt · ${bingTelemetry.data.crawlErrors ?? "—"} Crawl-Fehler
- **Top Queries:** ${
          bingTelemetry.data.topQueries.length > 0
            ? bingTelemetry.data.topQueries
                .map((q) => `\`${q.query}\` (${q.clicks}K / ${q.impressions}I)`)
                .join(", ")
            : "Noch keine Query-Daten im API-Fenster"
        }`
}

## 4c. Google URL Inspection (Core Money Pages)

${
  gscSummary?.inspections?.length
    ? gscSummary.inspections.every((i) => i.status === 403)
      ? "- ℹ️ **Berechtigungshinweis:** Service Account hat aktuell `Restricted`-Zugriff in GSC (`HTTP 403` auf URL Inspection API). In Search Console *Einstellungen → Nutzer & Berechtigungen* auf `Full` setzen, um tägliche Index- & Canonical-Verdicts pro Money-Page automatisch zu loggen."
      : `| URL | Verdict | Coverage State | Letzter Crawl | Canonical OK |
| :--- | :---: | :--- | :---: | :---: |
${gscSummary.inspections
  .map((i) =>
    i.status === 200
      ? `| \`${i.url.replace("https://speisely.de", "") || "/"}\` | **${i.verdict}** | ${i.coverageState} | \`${i.lastCrawlTime}\` | ${i.canonicalMatch === true ? "✅" : i.canonicalMatch === false ? "⚠️ Mismatch" : "—"} |`
      : `| \`${i.url.replace("https://speisely.de", "") || "/"}\` | **HTTP ${i.status}** | ${i.error || "Fehler"} | — | — |`,
  )
  .join("\n")}`
    : "- ⚠️ Keine URL Inspection Daten geladen."
}

---

## 5. Live Technical & AI-Overview Health Checks (\`speisely.de\`)

| Check | Status | Bewertung | Details |
| :--- | :---: | :---: | :--- |
${liveChecks
  .map(
    (c) =>
      `| \`${c.label}\` | **HTTP ${c.status}** | ${c.ok ? "✅ OK" : `⚠️ Erwartet HTTP ${c.expected}`} | ${c.location ? `Ziel: \`${c.location}\`` : "Direkte Antwort"} |`,
  )
  .join("\n")}
${deepChecks
  .map(
    (c) =>
      `| \`${c.label}\` | **${c.status}** | ${c.ok ? "✅ OK" : "⚠️ Prüfen"} | ${c.detail} |`,
  )
  .join("\n")}
| \`Snippet Controls (AI Overviews)\` | **${snippetBlockedFiles.length === 0 ? "Unrestricted" : "Restricted"}** | ${snippetBlockedFiles.length === 0 ? "✅ OK" : "⚠️ Prüfen"} | ${snippetBlockedFiles.length === 0 ? "Kein `nosnippet` / enges `max-snippet`" : snippetBlockedFiles.join(", ")} |
| \`Echte Änderungsdaten (No Fake Dates)\` | **${!hasFakeRootDate && !hasFakeSitemapToday ? "Statisch/Echt" : "Dynamisch"}** | ${!hasFakeRootDate && !hasFakeSitemapToday ? "✅ OK" : "⚠️ Fake-Date"} | Root Schema & \`sitemap.xml\` ohne \`new Date()\`-Churn |
| \`IndexNow Sitemap Sync (Bing/Copilot)\` | **${indexNowResult?.status === "error" ? "ERR" : indexNowResult?.submitted > 0 ? `HTTP ${indexNowResult.httpStatus}` : "In Sync"}** | ${indexNowResult?.status === "error" ? "⚠️ Fehler" : "✅ OK"} | ${indexNowResult?.status === "error" ? indexNowResult.error : indexNowResult?.submitted > 0 ? `${indexNowResult.submitted} neu/geändert von ${indexNowResult.totalSitemapUrls} URLs gepusht` : `${indexNowResult?.totalSitemapUrls || 0} Sitemap-URLs aktuell (0 Spam)`} |

---

## 6. Heutige Action Items (Head of AI Marketing)

1. ${
    activeUpdates.length > 0
      ? `**Core Update Ruhe bewahren:** Keine optimierten Zielseiten (\`/catering/halal\`, \`/catering/ort/muenchen\`, \`/blog/catering-meetings-seminare-berlin\`) umschreiben — Google evaluiert unsere Updates vom 30.11./01.12. bis mindestens **08.12.2026**.`
      : `**7-Tage Attributionsfenster prüfen:** Gewinnerseiten weiter beobachten.`
  }
2. **Echte Updates statt Datum-Kosmetik:** \`dateModified\` / \`lastmod\` nur nach substanziellen inhaltlichen Erweiterungen anpassen.
3. **Breiteres Prompt-Tracking (AI Personalization):** Bei AI Overviews & ChatGPT mehrere B2B-Prompt-Varianten im Multi-Sample (3x–5x) testen statt einzelner Abfragen.
4. **Neuen Original-Content liefern:** Nächsten verifizierten *Speisely Visits* Restaurant-/Caterer-Bericht mit echten Preisen & Video-Reel vorbereiten (das stärkste Signal für Google Generative AI).
5. **Manuelle UI-Kontrollen (alle 2–3 Tage):** In Google Search Console *Generative AI features (Beta)* & \`@speisely\` Instagram Platform Property prüfen; in Bing Webmaster Tools *AI Performance / Topics Portfolio* prüfen und bei Bing AI Overviews **Sponsored vs. Organic** (Favicon + *Sponsored*-Label ohne Box) strikt trennen.
`;

  fs.writeFileSync(path.join(docsDir, "SEO_DAILY_BRIEF.md"), md, "utf8");
  console.log(`\n📄 Tagesbriefing gespeichert: docs/SEO_DAILY_BRIEF.md\n`);
}

main().catch((e) => {
  console.error("✗ Daily SEO Check fehlgeschlagen:", e.message);
  process.exit(1);
});
