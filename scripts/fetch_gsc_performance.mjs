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

  const possibleSites = [...new Set([...authorizedSites, ...fallbackSites])];

  const now = new Date();
  const endDate = new Date(now.setDate(now.getDate() - 2)).toISOString().split("T")[0]; // GSC has ~2-day lag
  const startDate = new Date(now.setDate(now.getDate() - 28)).toISOString().split("T")[0]; // 28 days back

  let queryData = null;
  let pageData = null;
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
      verifiedSite = site;
      break;
    } catch (e) {
      // Try next format
    }
  }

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

  // Overall totals
  const queryRows = queryData.rows || [];
  const pageRows = pageData.rows || [];

  const totalClicks = queryRows.reduce((sum, r) => sum + (r.clicks || 0), 0);
  const totalImpressions = queryRows.reduce((sum, r) => sum + (r.impressions || 0), 0);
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
}

main().catch((err) => {
  console.error("\n✗ Fehler beim Ausführen des GSC Reporters:", err.message);
  process.exit(1);
});
