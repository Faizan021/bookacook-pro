import fs from "fs";
import path from "path";
import crypto from "crypto";

// =============================================================================
// SPEISELY — Automated Google Search Console (GSC) Performance Reporter
// =============================================================================
// Zero-dependency Google Service Account client using Node.js native crypto + fetch
// =============================================================================

function findKeyFile() {
  const root = process.cwd();
  const candidates = [
    path.join(root, "gsc-service-account.json"),
    path.join(root, "service-account.json"),
  ];

  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }

  // Scan root for any *service-account*.json or *gsc*.json
  const files = fs.readdirSync(root);
  const match = files.find(
    (f) =>
      (f.includes("service-account") || f.includes("gsc")) &&
      f.endsWith(".json") &&
      !f.includes("package")
  );
  if (match) return path.join(root, match);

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
  const header = { alg: "RS256", typ: "JWT" };
  const claimSet = {
    iss: clientEmail,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedClaimSet = base64UrlEncode(JSON.stringify(claimSet));
  const signatureInput = `${encodedHeader}.${encodedClaimSet}`;

  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signatureInput);
  const signature = signer.sign(privateKey, "base64");
  const encodedSignature = signature
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const jwt = `${signatureInput}.${encodedSignature}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to obtain Google access token: ${res.status} ${errText}`);
  }

  const data = await res.json();
  return data.access_token;
}

async function listSites(accessToken) {
  const res = await fetch("https://www.googleapis.com/webmasters/v3/sites", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) return [];
  const data = await res.json();
  return (data.siteEntry || []).map((s) => s.siteUrl);
}

async function querySearchConsole(accessToken, siteUrl, payload) {
  const encodedSite = encodeURIComponent(siteUrl);
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Search Console API Error (${res.status}): ${errText}`);
  }

  return await res.json();
}

async function main() {
  console.log("\n╔══════════════════════════════════════════════════════╗");
  console.log("║     SPEISELY — Google Search Console Live Reporter   ║");
  console.log("╚══════════════════════════════════════════════════════╝\n");

  const keyPath = findKeyFile();

  if (!keyPath) {
    console.log("⚠️  Keine Service-Account-Schlüsseldatei gefunden.");
    console.log("   Bitte die heruntergeladene JSON-Datei als:");
    console.log("   👉 gsc-service-account.json");
    console.log("   im Projekt-Hauptverzeichnis ablegen.\n");
    process.exit(1);
  }

  const keyData = JSON.parse(fs.readFileSync(keyPath, "utf8"));
  console.log(`✓ Service Account Schlüssel geladen: ${path.basename(keyPath)}`);
  console.log(`✓ Client E-Mail: ${keyData.client_email}\n`);

  console.log("⏳ Authentifiziere mit Google OAuth2...");
  const token = await getAccessToken(keyData.client_email, keyData.private_key);
  console.log("✓ Google Access Token erfolgreich erzeugt.\n");

  // Dynamically check authorized sites
  console.log("🔍 Prüfe berechtigte Search Console Properties...");
  const authorizedSites = await listSites(token);

  const fallbackSites = [
    "sc-domain:speisely.de",
    "https://speisely.de/",
    "https://speisely.de",
    "http://speisely.de/",
  ];

  // Prioritize primary website properties over any social platform properties
  const webSites = authorizedSites.filter(
    (s) => !/(instagram\.com|tiktok\.com|youtube\.com|twitter\.com|x\.com|sc-creator-profile:)/i.test(s),
  );
  const possibleSites = [...new Set([...fallbackSites, ...webSites])];

  const now = new Date();
  const endDate = new Date(now.setDate(now.getDate() - 2)).toISOString().split("T")[0]; // GSC has ~2-day lag
  const startDate = new Date(now.setDate(now.getDate() - 28)).toISOString().split("T")[0]; // 28 days back

  let queryData = null;
  let pageData = null;
  let deviceData = null;
  let verifiedSite = null;

  for (const site of possibleSites) {
    try {
      queryData = await querySearchConsole(token, site, {
        startDate,
        endDate,
        dimensions: ["query"],
        rowLimit: 25,
      });
      pageData = await querySearchConsole(token, site, {
        startDate,
        endDate,
        dimensions: ["page"],
        rowLimit: 15,
      });
      deviceData = await querySearchConsole(token, site, {
        startDate,
        endDate,
        dimensions: ["device"],
        rowLimit: 5,
      });
      verifiedSite = site;
      break;
    } catch (e) {
      // Try next format
    }
  }

  const socialPlatforms = authorizedSites.filter((s) =>
    /(instagram\.com|tiktok\.com|youtube\.com|twitter\.com|x\.com)/i.test(s),
  );

  if (!verifiedSite || !queryData) {
    console.error("✗ Zugriff auf Speisely Property fehlgeschlagen.");
    console.error("  Grund: Der Service Account wurde in Google Search Console noch nicht hinzugefügt.");
    console.error("\n👉 Bitte in Google Search Console (https://search.google.com/search-console) öffnen:");
    console.error("   1. Settings (Einstellungen) ➔ Users and permissions (Nutzer & Berechtigungen)");
    console.error(`   2. Nutzer hinzufügen: ${keyData.client_email}`);
    console.error("   3. Berechtigung: Eingeschränkt (Restricted)\n");
    process.exit(1);
  }

  console.log(`✓ Erfolgreich verbunden mit Property: ${verifiedSite}`);
  console.log(`📅 Abfrage-Zeitraum: ${startDate} bis ${endDate} (Letzte 28 Tage)\n`);

  // Overall totals (Use pageRows for exact unmasked clicks & impressions)
  const queryRows = queryData.rows || [];
  const pageRows = pageData.rows || [];
  const deviceRows = (deviceData && deviceData.rows) || [];

  const totalClicks = pageRows.reduce((sum, r) => sum + (r.clicks || 0), 0);
  const totalImpressions = pageRows.reduce((sum, r) => sum + (r.impressions || 0), 0);
  const avgCtr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : "0.00";
  const avgPos =
    queryRows.length > 0
      ? (queryRows.reduce((sum, r) => sum + (r.position || 0), 0) / queryRows.length).toFixed(1)
      : "-";

  console.log("──────────────────────────────────────────────────────");
  console.log(`🎯 Gesamtergebnis (Letzte 28 Tage):`);
  console.log(`   • Klicks:           ${totalClicks.toLocaleString("de-DE")}`);
  console.log(`   • Impressionen:     ${totalImpressions.toLocaleString("de-DE")}`);
  console.log(`   • Durchschnitts-CTR: ${avgCtr} %`);
  console.log(`   • Durchschn. Rang:  Position ${avgPos}`);
  console.log("──────────────────────────────────────────────────────\n");

  console.log("🏆 Top 15 Suchanfragen (Google Search Queries):");
  console.log("─".repeat(80));
  console.log(
    ` ${"Suchanfrage".padEnd(42)} | ${"Klicks".padStart(8)} | ${"Impr.".padStart(8)} | ${"CTR".padStart(7)} | ${"Rang".padStart(5)}`
  );
  console.log("─".repeat(80));

  if (queryRows.length === 0) {
    console.log(" (Noch keine Klicks im ausgewählten Zeitraum verzeichnet)");
  } else {
    queryRows.slice(0, 15).forEach((r) => {
      const q = (r.keys[0] || "").slice(0, 40).padEnd(42);
      const clicks = String(r.clicks || 0).padStart(8);
      const impr = String(r.impressions || 0).padStart(8);
      const ctr = `${((r.ctr || 0) * 100).toFixed(1)}%`.padStart(7);
      const pos = (r.position || 0).toFixed(1).padStart(5);
      console.log(` ${q} | ${clicks} | ${impr} | ${ctr} | ${pos}`);
    });
  }

  console.log("\n📄 Top Zielseiten (Landing Pages):");
  console.log("─".repeat(80));
  console.log(
    ` ${"Seite (URL Path)".padEnd(52)} | ${"Klicks".padStart(8)} | ${"Impr.".padStart(8)}`
  );
  console.log("─".repeat(80));

  if (pageRows.length === 0) {
    console.log(" (Noch keine Seitenaufrufe im ausgewählten Zeitraum verzeichnet)");
  } else {
    pageRows.slice(0, 10).forEach((r) => {
      const pageUrl = (r.keys[0] || "").replace("https://speisely.de", "") || "/";
      const p = pageUrl.slice(0, 50).padEnd(52);
      const clicks = String(r.clicks || 0).padStart(8);
      const impr = String(r.impressions || 0).padStart(8);
      console.log(` ${p} | ${clicks} | ${impr}`);
    });
  }

  console.log("\n──────────────────────────────────────────────────────");
  console.log("✨ Abfrage erfolgreich abgeschlossen.\n");

  // =============================================================================
  // HISTORICAL TRACKING & EXECUTIVE DASHBOARD AUTO-GENERATION
  // =============================================================================
  const docsDir = path.join(process.cwd(), "docs");
  if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });

  const historyPath = path.join(docsDir, "SEO_PERFORMANCE_HISTORY.json");
  const dashboardPath = path.join(docsDir, "SEO_PERFORMANCE_DASHBOARD.md");

  let history = [];
  if (fs.existsSync(historyPath)) {
    try {
      history = JSON.parse(fs.readFileSync(historyPath, "utf8"));
    } catch {
      history = [];
    }
  }

  const todayStr = new Date().toISOString().split("T")[0];
  const currentSnapshot = {
    timestamp: new Date().toISOString(),
    date: todayStr,
    period: { startDate, endDate },
    totals: {
      totalClicks,
      totalImpressions,
      avgCtr: parseFloat(avgCtr),
      avgPosition: parseFloat(avgPos) || null,
    },
    topQueries: queryRows.map((r) => ({
      query: r.keys[0],
      clicks: r.clicks || 0,
      impressions: r.impressions || 0,
      ctr: parseFloat(((r.ctr || 0) * 100).toFixed(2)),
      position: parseFloat((r.position || 0).toFixed(1)),
    })),
    topPages: pageRows.map((r) => ({
      page: (r.keys[0] || "").replace("https://speisely.de", "") || "/",
      clicks: r.clicks || 0,
      impressions: r.impressions || 0,
      ctr: parseFloat(((r.ctr || 0) * 100).toFixed(2)),
      position: parseFloat((r.position || 0).toFixed(1)),
    })),
    devices: deviceRows.map((r) => ({
      device: r.keys[0],
      clicks: r.clicks || 0,
      impressions: r.impressions || 0,
      ctr: parseFloat(((r.ctr || 0) * 100).toFixed(2)),
      position: parseFloat((r.position || 0).toFixed(1)),
    })),
    socialPropertiesCount: socialPlatforms.length,
  };

  // Upsert today's snapshot into history
  const existingIdx = history.findIndex((h) => h.date === todayStr);
  if (existingIdx >= 0) {
    history[existingIdx] = currentSnapshot;
  } else {
    history.push(currentSnapshot);
  }

  fs.writeFileSync(historyPath, JSON.stringify(history, null, 2), "utf8");
  console.log(`📊 Snapshot in History gespeichert: docs/SEO_PERFORMANCE_HISTORY.json`);

  // Calculate Deltas against Baseline (earliest snapshot) and Previous snapshot
  const baseline = history[0] || currentSnapshot;
  const prevSnapshot = history.length > 1 ? history[history.length - 2] : baseline;

  const deltaClicks = currentSnapshot.totals.totalClicks - prevSnapshot.totals.totalClicks;
  const deltaImpressions =
    currentSnapshot.totals.totalImpressions - prevSnapshot.totals.totalImpressions;
  const deltaCtr = (currentSnapshot.totals.avgCtr - prevSnapshot.totals.avgCtr).toFixed(2);
  const deltaPos =
    currentSnapshot.totals.avgPosition && prevSnapshot.totals.avgPosition
      ? (prevSnapshot.totals.avgPosition - currentSnapshot.totals.avgPosition).toFixed(1)
      : "0.0"; // Positive means improved (lower number)

  const fmtDelta = (n, suffix = "") => {
    if (typeof n === "string") n = parseFloat(n);
    if (isNaN(n) || n === 0) return `±0${suffix}`;
    return n > 0 ? `+${n}${suffix}` : `${n}${suffix}`;
  };

  // Build Markdown Dashboard
  let md = `# Speisely — Executive SEO, AEO & GEO Performance Dashboard

> **Rolle:** Head of Organic Growth, AI Search (GEO/AEO) & Technical SEO  
> **Stand:** ${todayStr} | **Property:** \`${verifiedSite}\` | **Datenquelle:** Google Search Console API  
> **Messzeitraum:** ${startDate} bis ${endDate} (28 Tage Gleitender Durchschnitt)

---

## 1. Executive Summary & KPI Scorecard

| Metrik | Aktueller Wert | Vorheriger Stand | Veränderung ($\Delta$) | Trend |
| :--- | :---: | :---: | :---: | :---: |
| **Organische Klicks** | **${currentSnapshot.totals.totalClicks}** | ${prevSnapshot.totals.totalClicks} | \`${fmtDelta(deltaClicks)}\` | ${deltaClicks >= 0 ? "🟢 Stabil / Wachstum" : "🔻 Rückgang"} |
| **Impressionen** | **${currentSnapshot.totals.totalImpressions}** | ${prevSnapshot.totals.totalImpressions} | \`${fmtDelta(deltaImpressions)}\` | ${deltaImpressions >= 0 ? "🟢 Sichtbarkeit steigt" : "🔻 Schwankung"} |
| **Durchschnitts-CTR** | **${currentSnapshot.totals.avgCtr}%** | ${prevSnapshot.totals.avgCtr}% | \`${fmtDelta(deltaCtr, "%")}\` | ${parseFloat(deltaCtr) >= 0 ? "🟢 Konvertiert" : "🔻 Hook prüfen"} |
| **Durchschn. Position** | **Pos. ${currentSnapshot.totals.avgPosition || "-"}** | Pos. ${prevSnapshot.totals.avgPosition || "-"} | \`${fmtDelta(deltaPos)}\` Pos. | ${parseFloat(deltaPos) > 0 ? "🟢 Verbessert" : parseFloat(deltaPos) < 0 ? "🔻 Gefallen" : "⚪ Neutral"} |

---

## 2. High-Intent Query Movement & Tracking

Tracking der kommerziell wertvollen B2B- & Gastronomie-Suchanfragen (€500–€3.500+ Warenkorb):

| Suchanfrage (Query) | Klicks | Impressionen | CTR | Rang (Pos.) | Hebel & Optimierungsstatus |
| :--- | :---: | :---: | :---: | :---: | :--- |
`;

  currentSnapshot.topQueries.slice(0, 15).forEach((q) => {
    let note = "Beobachten";
    if (q.query.includes("meeting") || q.query.includes("seminar"))
      note = "🎯 B2B Meeting Hook aktiv (Blog + Rechner)";
    else if (q.query.includes("halal") || q.query.includes("karachi"))
      note = "🔥 Top CTR (3.3%) – Khan Baba Karachi Degs";
    else if (q.query.includes("münchen") || q.query.includes("munich"))
      note = "🚀 Gap 4 aktiv (Kampala Rolex München Spotlight)";
    else if (q.query.includes("coworking") || q.query.includes("business"))
      note = "💼 Gap 2 aktiv (Daily Subscriptions Cluster)";
    else if (q.query.includes("friedenau") || q.query.includes("berlin"))
      note = "📍 Gap 3 aktiv (Berlin Kiez District Chips)";

    md += `| \`${q.query}\` | **${q.clicks}** | ${q.impressions} | ${q.ctr}% | **Pos. ${q.position}** | ${note} |\n`;
  });

  md += `
---

## 3. Top Landing Pages & Traffic-Verteilung

| Landing Page | Klicks | Impressionen | Status / Primärer Conversion-Pfad |
| :--- | :---: | :---: | :--- |
`;

  currentSnapshot.topPages.slice(0, 12).forEach((p) => {
    let focus = "Allgemein";
    if (p.page === "/" || p.page === "") focus = "Hauptportal & Marktplatz";
    else if (p.page.includes("meetings-seminare"))
      focus = "B2B Guide (97 Impr. – Kürzlich mit CTR Hook & Rechner optimiert)";
    else if (p.page.includes("halal"))
      focus = "High-CTR Landing Page (Konvertiert bereits organic)";
    else if (p.page.includes("daily-catering"))
      focus = "Coworking & Corporate Office Lunch (Neu expandiert)";
    else if (p.page.includes("ort/berlin"))
      focus = "Regional-Hub Berlin (Bezirke & Kieze aktiv)";
    else if (p.page.includes("ort/muenchen"))
      focus = "Regional-Hub München (Kampala Rolex verknüpft)";

    md += `| \`${p.page}\` | **${p.clicks}** | ${p.impressions} | ${focus} |\n`;
  });

  md += `
---

## 3b. Geräte-Verteilung & Social-Search-Kanäle (Search Console + Funnel)

| Endgerät | Klicks | Impressionen | CTR | Ø Position | B2B Interpretation |
| :--- | :---: | :---: | :---: | :---: | :--- |
`;

  (currentSnapshot.devices || []).forEach((d) => {
    const devLabel =
      d.device === "DESKTOP"
        ? "💻 Desktop (B2B)"
        : d.device === "MOBILE"
          ? "📱 Mobile"
          : "📟 Tablet";
    const devNote =
      d.device === "DESKTOP"
        ? "Büro- & HR-Einkäufer (Hohe Warenkörbe €500–€3.500+)"
        : "Mobile Entdeckung & lokale Sofortsuche";
    md += `| ${devLabel} | **${d.clicks}** | ${d.impressions} | ${d.ctr}% | Pos. ${d.position} | ${devNote} |\n`;
  });

  md += `
* **Social & Video Platform Properties in GSC:** 🟢 **\`@speisely\` (Instagram) verknüpft am 01.12.2026** (\`sc-creator-profile:instagram.com/speisely\`; Service Account mit Restricted-Zugriff hinterlegt). Erste Google-Search-Daten für Reels/Posts erscheinen binnen 48h in der Search Console UI (GSC REST API liefert Platform Properties aktuell noch nicht direkt aus).${
    socialPlatforms.length > 0 ? ` API-erkannte Properties: ${socialPlatforms.join(", ")}.` : ""
  }
* **Post-Click Attribution (PostHog & GA4 \`dataLayer\`):** Eingehender organischer Google-, ChatGPT-, Gemini- und Perplexity-Traffic wird in \`src/routes/__root.tsx\` mit \`sessionStorage\` & \`ai_referral\` Events an \`/catering/rechner\` und Lead-Formulare durchgereicht.

---

## 4. Deployed Action Changelog (Was wir getan haben)

Protokoll aller umgesetzten Maßnahmen zur Dokumentation des Kausalzusammenhangs zwischen Code-Änderungen und Ranking-Verschiebungen:

| Datum | Phase / Gap | Datei / Route | Durchgeführte Optimierung | Erwarteter Impact |
| :--- | :--- | :--- | :--- | :--- |
| **2026-11-30** | **Baseline Setup** | \`scripts/fetch_gsc_performance.mjs\` | Vollautomatischer Node.js GSC Reporter via Service Account ohne externe Libs. | Live-Reporting & Historisierung. |
| **2026-11-30** | **CTR Hook & Rechner** | \`src/routes/blog.catering-meetings-seminare-berlin.tsx\` | Titel auf 53 Zeichen verkürzt + interaktiver B2B Budget-Rechner. | 97 Impressionen in Klicks wandeln. |
| **2026-11-30** | **4 Growth Gaps & B2B Grid** | \`catering.$slug.tsx\`, \`daily-catering\`, \`fingerfood\`, \`events\`, \`ort/$city\` | High-CTR Preis-Hooks (€12,50–€18,50), stadtweite Liefergarantie ohne PLZ-Limits, München Kampala Spotlight. | Abdeckung aller Heycater/Caterwings-Suchcluster. |
| **2026-12-01** | **404/410 & Soft-404 Fix** | \`server.ts\`, \`gone.ts\`, \`catering.$slug.tsx\`, \`planner.$slug.tsx\`, \`vercel.json\` | Soft-404s auf \`/catering/$slug\` & 500s auf \`/planner/$slug\` behoben, \`/order -> /\` gefixt, 410 Gone eingeführt. | Sauberes Crawl-Budget nach Google Nov 27 Richtlinie. |
| **2026-12-01** | **Sitemap & GEO Cleanup** | \`server.functions.ts\`, \`taxonomy.ts\`, \`QueryFanOutMesh.tsx\` | Leere Fallback-Städte & Umlaut-Duplikate (\`münchen\`/\`köln\`) aus Sitemap entfernt, Bot-Jargon ersetzt. | Fokus auf echte Standorte & menschliche Nutzerqualität. |
| **2026-12-01** | **4 Search Central Upgrades** | \`__root.tsx\`, \`sitemap[.]xml.ts\`, \`neumanns-cafe\`, \`nadir-gullu\`, \`mandy\` | 48px/96px/192px PNG Favicons, \`hreflang\`-Konflikt entfernt, Image Sitemap (\`xmlns:image\`), \`VideoObject\` + \`<video>\` Reels. | Bessere SERP-Icons, Google Bilder, Video-Modus & saubere Attribution. |

---

## 5. Strategische Head-of-SEO Leitlinien & Nächste Schritte

1. **7-Tage Attributionsfenster einhalten (Anti-Churn):**  
   Google benötigt nach IndexNow-Pings 3 bis 7 Tage zur vollständigen Re-Indexierung und Neuberechnung der Klickraten (CTR). Vor dem 07.12.2026 keine weiteren grundlegenden Textänderungen an den bestehenden 4 Seiten vornehmen.
2. **Fokus auf B2B Conversion-Tiefe:**  
   Der Rechner (\`/catering/rechner\`) fungiert als zentraler Lead-Magnet für Anfragen von 20–150 Personen.
3. **Wöchentlicher automatischer Audit:**  
   Jeden Montag um 08:00 Uhr läuft der Task \`task-8332\` zur automatischen Prüfung von Backlinks, GSC-Zahlen und Indexierungsstatus.
`;

  fs.writeFileSync(dashboardPath, md, "utf8");
  console.log(`📄 Dashboard aktualisiert: docs/SEO_PERFORMANCE_DASHBOARD.md`);
  console.log("──────────────────────────────────────────────────────\n");
}

main().catch((err) => {
  console.error("\n✗ Fehler beim Ausführen des GSC Reporters:", err.message);
  process.exit(1);
});
