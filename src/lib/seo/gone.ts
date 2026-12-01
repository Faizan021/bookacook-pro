/**
 * Registry of permanently retired/discontinued Speisely URLs that must return
 * HTTP 410 Gone per Google Search Central guidance (Nov 2026).
 *
 * Rules for paths added here:
 * 1. Returns HTTP 410 Gone (signals Google to recrawl less frequently than 404).
 * 2. Excluded automatically from /sitemap.xml.
 * 3. Must NEVER be blocked in public/robots.txt (Googlebot needs to crawl to see 410).
 * 4. Must NEVER redirect to the homepage / (Google treats that as a soft 404).
 */
export const RETIRED_GONE_PATHS: ReadonlySet<string> = new Set([
  // Add permanently discontinued product/partner/campaign paths here (lowercase, no trailing slash),
  // e.g. "/catering/retired-partner-slug"
]);

export function normalizeSeoPath(pathname: string): string {
  const lower = (pathname || "/").toLowerCase();
  if (lower.length > 1 && lower.endsWith("/")) {
    return lower.slice(0, -1);
  }
  return lower;
}

export function isGonePath(pathname: string): boolean {
  return RETIRED_GONE_PATHS.has(normalizeSeoPath(pathname));
}

export function renderGonePage(pathname: string): string {
  const safePath = pathname.replace(/[<>&"']/g, "");
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, follow" />
  <title>410 — Seite dauerhaft entfernt | Speisely</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #fbf8f1; color: #1a3c2f; margin: 0; display: grid; place-items: center; min-height: 100vh; padding: 24px; }
    .card { max-width: 520px; text-align: center; background: #fff; border: 1px solid #eadfce; border-radius: 24px; padding: 40px 32px; box-shadow: 0 10px 30px rgba(26,60,47,0.06); }
    .code { font-size: 56px; font-weight: 800; color: #b28a3c; line-height: 1; margin: 0 0 12px; }
    h1 { font-size: 22px; margin: 0 0 12px; }
    p { font-size: 15px; line-height: 1.6; color: #4a6359; margin: 0 0 24px; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
    a { text-decoration: none; font-weight: 600; font-size: 14px; padding: 12px 20px; border-radius: 999px; }
    .primary { background: #1a3c2f; color: #fbf8f1; }
    .secondary { background: #f2ebe0; color: #1a3c2f; }
  </style>
</head>
<body>
  <main class="card">
    <p class="code">410</p>
    <h1>Diese Seite wurde dauerhaft entfernt</h1>
    <p>Die angeforderte Seite (<code>${safePath}</code>) ist nicht mehr verfügbar. Entdecken Sie stattdessen unsere aktuellen Caterer und Restaurants.</p>
    <div class="actions">
      <a class="primary" href="/catering">Catering entdecken</a>
      <a class="secondary" href="/restaurants">Restaurants ansehen</a>
    </div>
  </main>
</body>
</html>`;
}
