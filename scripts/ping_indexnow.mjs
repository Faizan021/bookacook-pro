/**
 * SPEISELY — Dynamic Sitemap-Diff IndexNow Pinger
 *
 * Fetches https://speisely.de/sitemap.xml live, extracts canonical <url> entries
 * (explicitly stripping <image:image> blocks so image URLs are never treated as pages),
 * diffs against docs/INDEXNOW_STATE.json, and submits ONLY newly added or updated
 * canonical URLs to IndexNow (Bing, Microsoft Copilot, Seznam, Yandex, Naver).
 *
 * Usage:
 *   node scripts/ping_indexnow.mjs               # Delta sync (only new / updated URLs)
 *   node scripts/ping_indexnow.mjs --dry-run     # Preview delta without network POST or state write
 *   node scripts/ping_indexnow.mjs --all         # Force submit every canonical sitemap URL
 *   node scripts/ping_indexnow.mjs --url=<url>   # Submit specific canonical URL(s)
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const KEY = "urq9kn2hg31y6jx3ahugbd466h393rv1";
const HOST = "speisely.de";
const BASE_URL = `https://${HOST}`;
const KEY_LOCATION = `${BASE_URL}/${KEY}.txt`;
const SITEMAP_URL = `${BASE_URL}/sitemap.xml`;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_BATCH_SIZE = 10000;
const STATE_PATH = path.join(process.cwd(), "docs", "INDEXNOW_STATE.json");

function decodeXmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function isValidCanonicalPageUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== "https:" || u.hostname !== HOST) return false;
    if (u.pathname.startsWith("/api/") || u.pathname === "/sitemap.xml" || u.pathname === "/robots.txt") {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function parseSitemapUrls(xml) {
  const entries = new Map();
  const urlBlocks = xml.matchAll(/<url>([\s\S]*?)<\/url>/gi);
  for (const match of urlBlocks) {
    // Strip <image:image> blocks first so <image:loc> is never captured as a page URL
    const withoutImages = match[1].replace(/<image:image>[\s\S]*?<\/image:image>/gi, "");
    const locMatch = withoutImages.match(/<loc>([\s\S]*?)<\/loc>/i);
    if (!locMatch) continue;

    const url = decodeXmlEntities(locMatch[1].trim());
    if (!isValidCanonicalPageUrl(url)) continue;

    const lastmodMatch = withoutImages.match(/<lastmod>([\s\S]*?)<\/lastmod>/i);
    const lastmod = lastmodMatch ? lastmodMatch[1].trim() : "";

    if (!entries.has(url)) {
      entries.set(url, lastmod);
    }
  }
  return entries;
}

function loadState() {
  if (!fs.existsSync(STATE_PATH)) {
    return { lastRun: null, totalSitemapUrls: 0, urls: {} };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(STATE_PATH, "utf8"));
    return {
      lastRun: parsed.lastRun || null,
      totalSitemapUrls: parsed.totalSitemapUrls || 0,
      urls: parsed.urls && typeof parsed.urls === "object" ? parsed.urls : {},
    };
  } catch {
    return { lastRun: null, totalSitemapUrls: 0, urls: {} };
  }
}

async function verifyKeyFile() {
  const res = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) {
    throw new Error(`IndexNow key file check failed: ${KEY_LOCATION} returned HTTP ${res.status}`);
  }
  const text = (await res.text()).trim();
  if (text !== KEY) {
    throw new Error(`IndexNow key mismatch at ${KEY_LOCATION}`);
  }
}

async function postIndexNowBatch(urlList) {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });

  if (res.status !== 200 && res.status !== 202) {
    const body = await res.text().catch(() => "");
    throw new Error(`IndexNow API responded HTTP ${res.status} ${res.statusText}: ${body.slice(0, 200)}`);
  }

  return { status: res.status, count: urlList.length };
}

export async function runIndexNowSync(options = {}) {
  const { dryRun = false, all = false, explicitUrls = [], silent = false } = options;
  const log = (...args) => {
    if (!silent) console.log(...args);
  };

  const sitemapRes = await fetch(SITEMAP_URL, { signal: AbortSignal.timeout(15000) });
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch ${SITEMAP_URL}: HTTP ${sitemapRes.status}`);
  }
  const sitemapXml = await sitemapRes.text();
  const liveEntries = parseSitemapUrls(sitemapXml);

  if (liveEntries.size === 0) {
    throw new Error(`Parsed 0 canonical URLs from ${SITEMAP_URL}; aborting IndexNow sync.`);
  }

  const prevState = loadState();
  const prevUrls = prevState.urls || {};

  let toSubmit = [];
  let newCount = 0;
  let updatedCount = 0;

  if (explicitUrls.length > 0) {
    const validExplicit = Array.from(new Set(explicitUrls)).filter(isValidCanonicalPageUrl);
    if (validExplicit.length === 0) {
      throw new Error(`No valid https://${HOST} URLs provided to --url`);
    }
    toSubmit = validExplicit;
  } else if (all) {
    toSubmit = Array.from(liveEntries.keys());
  } else {
    for (const [url, lastmod] of liveEntries.entries()) {
      if (!(url in prevUrls)) {
        newCount++;
        toSubmit.push(url);
      } else if (lastmod && prevUrls[url] !== lastmod) {
        updatedCount++;
        toSubmit.push(url);
      }
    }
  }

  log(
    `\n🔎 Sitemap inspected: ${liveEntries.size} canonical URLs | New: ${newCount} | Updated: ${updatedCount} | Queued: ${toSubmit.length}`,
  );

  if (toSubmit.length === 0) {
    log(`✅ IndexNow already up to date — 0 unchanged URLs spammed.\n`);
    return {
      status: "up_to_date",
      totalSitemapUrls: liveEntries.size,
      submitted: 0,
      newCount: 0,
      updatedCount: 0,
      urls: [],
    };
  }

  if (dryRun) {
    log(`🧪 [DRY RUN] Would submit ${toSubmit.length} URL(s) to IndexNow:`);
    for (const u of toSubmit.slice(0, 25)) log(`   • ${u}`);
    if (toSubmit.length > 25) log(`   ... and ${toSubmit.length - 25} more`);
    return {
      status: "dry_run",
      totalSitemapUrls: liveEntries.size,
      submitted: 0,
      newCount,
      updatedCount,
      urls: toSubmit,
    };
  }

  await verifyKeyFile();

  const batches = [];
  for (let i = 0; i < toSubmit.length; i += MAX_BATCH_SIZE) {
    batches.push(toSubmit.slice(i, i + MAX_BATCH_SIZE));
  }

  let lastHttpStatus = 200;
  for (const batch of batches) {
    const result = await postIndexNowBatch(batch);
    lastHttpStatus = result.status;
    log(`✅ IndexNow Accepted (HTTP ${result.status}): ${result.count} URLs pushed to Bing / Copilot / Seznam / Yandex`);
  }

  // Merge submitted state and prune URLs removed from sitemap.xml
  const nextUrls = {};
  for (const [url, liveLastmod] of liveEntries.entries()) {
    if (toSubmit.includes(url)) {
      nextUrls[url] = liveLastmod;
    } else if (url in prevUrls) {
      nextUrls[url] = prevUrls[url];
    }
  }
  for (const url of toSubmit) {
    if (!(url in nextUrls)) {
      nextUrls[url] = liveEntries.get(url) || "";
    }
  }

  const docsDir = path.dirname(STATE_PATH);
  if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });

  fs.writeFileSync(
    STATE_PATH,
    JSON.stringify(
      {
        lastRun: new Date().toISOString(),
        lastHttpStatus,
        totalSitemapUrls: liveEntries.size,
        lastSubmittedCount: toSubmit.length,
        urls: nextUrls,
      },
      null,
      2,
    ),
    "utf8",
  );

  return {
    status: "submitted",
    httpStatus: lastHttpStatus,
    totalSitemapUrls: liveEntries.size,
    submitted: toSubmit.length,
    newCount,
    updatedCount,
    urls: toSubmit,
  };
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isCli) {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const all = args.includes("--all");
  const explicitUrls = args
    .filter((a) => a.startsWith("--url="))
    .map((a) => a.slice("--url=".length).trim())
    .filter(Boolean);

  runIndexNowSync({ dryRun, all, explicitUrls }).catch((err) => {
    console.error(`❌ IndexNow Sync Failed:`, err.message);
    process.exit(1);
  });
}
