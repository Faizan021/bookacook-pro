/**
 * SPEISELY — Multi-Engine AEO, Query Fan-Out Schema & NLWeb Benchmark
 *
 * Audits live speisely.de money pages for JSON-LD Query Fan-Out completeness
 * and benchmarks high-basket B2B prompts against the live NLWeb /api/ask endpoint.
 * Writes docs/AEO_BENCHMARK_REPORT.md.
 */

import fs from "fs";
import path from "path";

const BASE_URL = "https://speisely.de";

const MONEY_PAGES = [
  { path: "/catering/halal", expectedTypes: ["Service", "Offer", "FAQPage"], priority: "B2B + Wedding Halal" },
  { path: "/catering/fingerfood", expectedTypes: ["Service", "Offer"], priority: "B2B Meetings" },
  { path: "/catering/rechner", expectedTypes: ["WebApplication", "FAQPage", "BreadcrumbList"], priority: "Funnel Calculator" },
  { path: "/catering/khan-baba", expectedTypes: ["FoodService", "OfferCatalog"], priority: "Berlin Flagship Caterer" },
  { path: "/catering/rustiko", expectedTypes: ["FoodService", "OfferCatalog"], priority: "Berlin Sicilian Caterer" },
  { path: "/catering/kampala-rolex-germany", expectedTypes: ["FoodService", "OfferCatalog"], priority: "Munich Spotlight Caterer" },
  { path: "/catering/partyservice-kuepper", expectedTypes: ["FoodService", "OfferCatalog"], priority: "NRW BBQ Partner" },
  { path: "/blog/catering-meetings-seminare-berlin", expectedTypes: ["Article", "FAQPage"], priority: "B2B Editorial Hub" },
  { path: "/magazin/community/neumanns-cafe-berlin", expectedTypes: ["VideoObject"], priority: "Multimodal Video Reel" },
];

const B2B_FANOUT_PROMPTS = [
  { query: "Halal Firmen Catering Berlin 50 Personen", category: "catering" },
  { query: "Sizilianisches Fingerfood Catering Firmenevent Berlin", category: "catering" },
  { query: "Event Catering München unter 25 EUR pro Person", category: "catering" },
  { query: "BBQ Catering Mönchengladbach Firmenfeier", category: "catering" },
  { query: "Halal Restaurant Berlin Wedding Biryani bestellen", category: "restaurant" },
  { query: "Hochzeitsplaner Deutschland Events", category: "planner" },
];

function collectJsonLdTypes(node, types = new Set()) {
  if (!node || typeof node !== "object") return types;
  if (Array.isArray(node)) {
    for (const item of node) collectJsonLdTypes(item, types);
    return types;
  }
  if (typeof node["@type"] === "string") {
    types.add(node["@type"]);
  } else if (Array.isArray(node["@type"])) {
    for (const t of node["@type"]) {
      if (typeof t === "string") types.add(t);
    }
  }
  for (const val of Object.values(node)) {
    if (val && typeof val === "object") collectJsonLdTypes(val, types);
  }
  return types;
}

function extractTypesFromHtml(html) {
  const types = new Set();
  const scripts = html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  for (const m of scripts) {
    try {
      const parsed = JSON.parse(m[1].trim());
      collectJsonLdTypes(parsed, types);
    } catch {}
  }
  return Array.from(types);
}

async function auditLiveMoneyPages() {
  const results = [];
  for (const page of MONEY_PAGES) {
    const url = `${BASE_URL}${page.path}`;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
      const html = res.ok ? await res.text() : "";
      const foundTypes = html ? extractTypesFromHtml(html) : [];
      const missingTypes = page.expectedTypes.filter((t) => !foundTypes.includes(t));
      results.push({
        path: page.path,
        priority: page.priority,
        status: res.status,
        foundTypes,
        missingTypes,
        ok: res.status === 200 && missingTypes.length === 0,
      });
    } catch (e) {
      results.push({
        path: page.path,
        priority: page.priority,
        status: "ERR",
        foundTypes: [],
        missingTypes: page.expectedTypes,
        ok: false,
        error: e.message,
      });
    }
  }
  return results;
}

async function auditNlWebEndpoint() {
  const results = [];
  for (const prompt of B2B_FANOUT_PROMPTS) {
    const endpoint = `${BASE_URL}/api/ask?query=${encodeURIComponent(prompt.query)}&category=${prompt.category}&limit=3`;
    try {
      const res = await fetch(endpoint, { signal: AbortSignal.timeout(12000) });
      if (!res.ok) {
        results.push({
          query: prompt.query,
          status: res.status,
          totalResults: 0,
          topMatch: "—",
          ok: false,
        });
        continue;
      }
      const data = await res.json();
      const first = data?.results?.[0];
      results.push({
        query: prompt.query,
        status: res.status,
        totalResults: data?.totalResults || 0,
        topMatch: first ? `${first.name} (score ${first.score})` : "0 Treffer",
        ok: (data?.totalResults || 0) > 0,
      });
    } catch (e) {
      results.push({
        query: prompt.query,
        status: "ERR",
        totalResults: 0,
        topMatch: e.message,
        ok: false,
      });
    }
  }
  return results;
}

async function main() {
  console.log("\n╔══════════════════════════════════════════════════════════════╗");
  console.log("║   SPEISELY — AEO Query Fan-Out & NLWeb Benchmark Audit      ║");
  console.log("╚══════════════════════════════════════════════════════════════╝\n");

  const [pageAudits, nlwebAudits] = await Promise.all([auditLiveMoneyPages(), auditNlWebEndpoint()]);

  console.log("🧩 Live Money-Page Schema Audit:");
  for (const p of pageAudits) {
    const gapText = p.missingTypes.length > 0 ? ` | Fehlend (für Post-08.12.): ${p.missingTypes.join(", ")}` : "";
    console.log(`   • ${p.path} [HTTP ${p.status}] -> Gefunden: [${p.foundTypes.join(", ")}]${gapText}`);
  }

  console.log("\n🤖 Live NLWeb (/api/ask) B2B Query Fan-Out Benchmark:");
  for (const n of nlwebAudits) {
    console.log(`   • "${n.query}" -> HTTP ${n.status} | ${n.totalResults} Treffer | Top: ${n.topMatch}`);
  }

  const today = new Date().toISOString().split("T")[0];
  const md = `# Speisely — AEO Query Fan-Out & NLWeb Benchmark (${today})

> Erzeugt via \`npm run benchmark:aeo\`. Bewertet Live-Schema-Struktur (ohne während des Core Updates bis **2026-12-08** bestehende HTML-Routen umzuschreiben) und NLWeb B2B-Grounding.

---

## 1. Live Money-Page JSON-LD Audit (\`speisely.de\`)

| Route | Fokus | HTTP | Gefundene \`@type\` | Fehlend (Pre-Built für **2026-12-08+**) |
| :--- | :--- | :---: | :--- | :--- |
${pageAudits
  .map(
    (p) =>
      `| \`${p.path}\` | ${p.priority} | **${p.status}** | ${p.foundTypes.map((t) => `\`${t}\``).join(", ") || "—"} | ${p.missingTypes.length > 0 ? p.missingTypes.map((t) => `\`${t}\``).join(", ") : "✅ Vollständig"} |`,
  )
  .join("\n")}

---

## 2. NLWeb (\`/api/ask\`) B2B Commercial Prompt Benchmark

| B2B Query Fan-Out Prompt | HTTP | Treffer | Top Grounded Match |
| :--- | :---: | :---: | :--- |
${nlwebAudits
  .map((n) => `| \`${n.query}\` | **${n.status}** | ${n.totalResults} | ${n.topMatch} |`)
  .join("\n")}
`;

  const docsDir = path.join(process.cwd(), "docs");
  if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });
  fs.writeFileSync(path.join(docsDir, "AEO_BENCHMARK_REPORT.md"), md, "utf8");
  console.log("\n📄 AEO Benchmark gespeichert: docs/AEO_BENCHMARK_REPORT.md\n");
}

main().catch((e) => {
  console.error("✗ AEO Benchmark fehlgeschlagen:", e.message);
  process.exit(1);
});
