import fs from 'fs';
import path from 'path';

// =============================================================================
// SPEISELY AGENT GRAPH — Node 3: Static Scope & Safety Reviewer
// =============================================================================
// Runs BEFORE vite build. If this fails, the build is blocked.
// Rules enforced:
//   1. No hardcoded caterer subdomain links (legacy bug guard)
//   2. No localhost URLs hardcoded in src/
//   3. No `as any` TypeScript casts in route files (type safety)
//   4. No bare console.log() in production route files
//   5. Print boundary rule: catering_bookings must never appear in print code
//   6. Smoke test coverage: every public route file has a smoke test entry
//   7. No TODO / FIXME / HACK comments left in route files
// =============================================================================

const SRC_DIR  = 'src';
const ROUTES_DIR = path.join(SRC_DIR, 'routes');
const SMOKE_TEST_FILE = 'scripts/smoke-test.mjs';
const PRINT_API_FILE  = path.join(SRC_DIR, 'routes', 'api.print.star.ts');

let errorsFound   = 0;
let warningsFound = 0;

const red    = (s) => `\x1b[31m${s}\x1b[0m`;
const yellow = (s) => `\x1b[33m${s}\x1b[0m`;
const green  = (s) => `\x1b[32m${s}\x1b[0m`;
const bold   = (s) => `\x1b[1m${s}\x1b[0m`;
const dim    = (s) => `\x1b[2m${s}\x1b[0m`;

function fail(rule, file, detail) {
  console.error(red(`  ✗ [FAIL] Rule ${rule} | ${file}`));
  console.error(red(`        → ${detail}`));
  errorsFound++;
}

function warn(rule, file, detail) {
  console.warn(yellow(`  ⚠ [WARN] Rule ${rule} | ${file}`));
  console.warn(yellow(`        → ${detail}`));
  warningsFound++;
}

function pass(rule, detail) {
  console.log(green(`  ✓ [PASS] Rule ${rule}`) + dim(` — ${detail}`));
}

// Recursively collect all .ts/.tsx files under a directory
function collectFiles(dir, exts = ['.ts', '.tsx']) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { recursive: true })) {
    if (typeof entry !== 'string') continue;
    if (exts.some(e => entry.endsWith(e))) {
      results.push(path.join(dir, entry));
    }
  }
  return results;
}

// =============================================================================
// RULE 1 — No hardcoded caterer subdomain links
// =============================================================================
function rule1_HardcodedSubdomains() {
  const files = collectFiles(ROUTES_DIR);
  let ruleErrors = 0;
  for (const fullPath of files) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const matches = content.match(/href=\{["'`]https:\/\/\$\{caterer\.slug\}\.speisely\.de["'`]\}/g);
    if (matches) {
      fail('1', path.relative('.', fullPath), `Hardcoded caterer subdomain link found (${matches.length}x). Use /catering/$slug instead.`);
      ruleErrors++;
    }
  }
  if (ruleErrors === 0) pass('1', 'No hardcoded caterer subdomain links');
}

// =============================================================================
// RULE 2 — No localhost URLs hardcoded as primary values in src/
// =============================================================================
// Allows: process.env.X || "http://localhost:5173"  (valid dev fallback)
// Blocks: fetch("http://localhost:3000/api/...")     (hardcoded primary value)
// =============================================================================
function rule2_NoLocalhost() {
  const files = collectFiles(SRC_DIR);
  let ruleErrors = 0;
  for (const fullPath of files) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, i) => {
      const trimmed = line.trim();
      // Skip comment lines
      if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;
      // Skip lines where localhost is used only as a fallback default (|| "http://localhost...")
      if (/\|\|\s*["'`]https?:\/\/localhost/.test(line)) return;
      // Flag localhost as a primary / non-fallback value
      if (/https?:\/\/localhost[:/]/.test(line) && !/\|\|/.test(line)) {
        fail('2', `${path.relative('.', fullPath)}:${i + 1}`, `Hardcoded localhost URL as primary value. Use env var or relative path.`);
        ruleErrors++;
      }
    });
  }
  if (ruleErrors === 0) pass('2', 'No hardcoded localhost URLs as primary values in src/');
}


// =============================================================================
// RULE 3 — Warn on `as any` TypeScript casts in route files
// =============================================================================
// Pre-existing `as any` usage is widespread (90+ occurrences) — treated as a
// warning so it is visible in the report without blocking every build.
// New violations added in a PR will be caught by the pre-commit ESLint rule
// (no-explicit-any) which IS a hard block.
// =============================================================================
function rule3_NoAsAny() {
  const files = collectFiles(ROUTES_DIR);
  let ruleWarnings = 0;
  for (const fullPath of files) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, i) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;
      if (/\bas any\b/.test(line) && !line.includes('eslint-disable')) {
        const rel = path.relative('.', fullPath);
        if (!rel.includes('api.') && !rel.includes('.functions.')) {
          warn('3', `${rel}:${i + 1}`, `\`as any\` cast (pre-existing debt). Pre-commit ESLint blocks NEW occurrences.`);
          ruleWarnings++;
        }
      }
    });
  }
  if (ruleWarnings === 0) pass('3', 'No bare `as any` casts in route files');
}

// =============================================================================
// RULE 4 — No bare console.log() in production route files
// =============================================================================
function rule4_NoConsoleLogs() {
  const files = collectFiles(ROUTES_DIR);
  let ruleWarnings = 0;
  for (const fullPath of files) {
    // Skip API routes — console.log is acceptable for server-side logging
    if (path.basename(fullPath).startsWith('api.')) continue;
    const content = fs.readFileSync(fullPath, 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, i) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;
      if (/\bconsole\.log\(/.test(line)) {
        warn('4', `${path.relative('.', fullPath)}:${i + 1}`, `console.log() in production route. Use console.error() or remove.`);
        ruleWarnings++;
      }
    });
  }
  if (ruleWarnings === 0) pass('4', 'No bare console.log() in route files');
}

// =============================================================================
// RULE 5 — Print boundary: catering_bookings must never appear in print CODE
// =============================================================================
function rule5_PrintBoundary() {
  if (!fs.existsSync(PRINT_API_FILE)) {
    pass('5', 'Print API file not found — skipped');
    return;
  }
  const content = fs.readFileSync(PRINT_API_FILE, 'utf8');
  // Only scan non-comment lines to avoid false positives on documentation
  const codeLines = content.split('\n').filter(line => {
    const t = line.trim();
    return !t.startsWith('//') && !t.startsWith('*') && !t.startsWith('/*');
  });
  const codeOnly = codeLines.join('\n');
  if (codeOnly.includes('catering_bookings') || codeOnly.includes('event_bookings')) {
    fail('5', path.relative('.', PRINT_API_FILE),
      'Print API code references catering_bookings or event_bookings. ' +
      'Print scope is restaurant_orders ONLY. See migration 20260715003000.');
  } else {
    pass('5', 'Print boundary intact — no catering/event booking refs in print API code');
  }
}

// =============================================================================
// RULE 6 — Smoke test coverage: public routes must have a smoke test entry
// =============================================================================
function rule6_SmokeTestCoverage() {
  // Public routes that must be in the smoke test
  const REQUIRED_IN_SMOKE = [
    '/',
    '/catering',
    '/planner',
    '/restaurants',
    '/contact',
    '/auth',
    '/partners',
    '/about',
    '/blog',
    '/faq',
  ];

  if (!fs.existsSync(SMOKE_TEST_FILE)) {
    warn('6', SMOKE_TEST_FILE, 'Smoke test file not found. Run: node scripts/smoke-test.mjs');
    return;
  }

  const smokeContent = fs.readFileSync(SMOKE_TEST_FILE, 'utf8');
  let missingCount = 0;

  for (const route of REQUIRED_IN_SMOKE) {
    // Check that the path string appears in the smoke test routes array
    const pattern = new RegExp(`path:\\s*["'\`]${route.replace('/', '\\/')}["'\`]`);
    if (!pattern.test(smokeContent)) {
      fail('6', SMOKE_TEST_FILE, `Route "${route}" is not covered by the smoke test.`);
      missingCount++;
    }
  }

  if (missingCount === 0) {
    pass('6', `All ${REQUIRED_IN_SMOKE.length} required public routes have smoke test coverage`);
  }
}

// =============================================================================
// RULE 7 — No TODO / FIXME / HACK / XXX in route files
// =============================================================================
function rule7_NoTodoHack() {
  const files = collectFiles(ROUTES_DIR);
  let ruleWarnings = 0;
  const markers = ['TODO', 'FIXME', 'HACK', 'XXX'];
  for (const fullPath of files) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, i) => {
      for (const marker of markers) {
        if (line.includes(marker)) {
          warn('7', `${path.relative('.', fullPath)}:${i + 1}`, `Unresolved ${marker} comment left in production route.`);
          ruleWarnings++;
        }
      }
    });
  }
  if (ruleWarnings === 0) pass('7', 'No TODO/FIXME/HACK markers in route files');
}

// =============================================================================
// RULE 8 — No hardcoded / duplicate meta tags in JSX `<head>`
// =============================================================================
function rule8_NoHardcodedJSXMeta() {
  const rootFile = path.join(ROUTES_DIR, '__root.tsx');
  if (!fs.existsSync(rootFile)) return;
  const content = fs.readFileSync(rootFile, 'utf8');
  
  // Look for <meta name="description" or <meta property="og: inside JSX return
  const jsxHeadMatch = content.match(/<head>([\s\S]*?)<\/head>/);
  if (jsxHeadMatch) {
    const headContent = jsxHeadMatch[1];
    if (/<meta\s+name=["']description["']/i.test(headContent)) {
      fail('8', '__root.tsx', 'Hardcoded <meta name="description"> in JSX <head> detected. Use Route.head.meta instead to prevent duplicates.');
      return;
    }
    if (/<meta\s+property=["']og:title["']/i.test(headContent)) {
      fail('8', '__root.tsx', 'Hardcoded <meta property="og:title"> in JSX <head> detected. Use Route.head.meta instead.');
      return;
    }
  }
  pass('8', 'No duplicate / hardcoded meta tags in JSX <head>');
}

// =============================================================================
// RULE 9 — Public Asset & Image Integrity (Zero Broken Images)
// =============================================================================
function rule9_PublicAssetIntegrity() {
  const srcFiles = collectFiles(SRC_DIR);
  let missingCount = 0;
  for (const fullPath of srcFiles) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const matches = content.matchAll(/["'](\/(?:magazin|images|icons|assets|branding)?[a-zA-Z0-9_\-\.\/]+\.(?:webp|jpg|jpeg|png|svg|gif))(?:\?[^"']*)?["']/g);
    for (const m of matches) {
      const assetPath = m[1];
      if (assetPath.startsWith('/api') || assetPath.includes('schema.org')) continue;
      const onDisk = path.join('public', assetPath.replace(/^\//, ''));
      if (!fs.existsSync(onDisk)) {
        fail('9', `${path.relative('.', fullPath)}`, `Broken public asset reference: "${assetPath}" does not exist in public/`);
        missingCount++;
      }
    }
  }
  if (missingCount === 0) {
    pass('9', 'All referenced public assets and images exist on disk (zero broken images)');
  }
}

// =============================================================================
// RULE 10 — Sitemap & Canonical URL Integrity
// =============================================================================
function rule10_SitemapIntegrity() {
  const sitemapFile = path.join(ROUTES_DIR, 'sitemap[.]xml.ts');
  if (!fs.existsSync(sitemapFile)) return;
  const content = fs.readFileSync(sitemapFile, 'utf8');
  
  if (content.includes('path: "/api/')) {
    fail('10', 'sitemap[.]xml.ts', 'API routes (e.g. /api/...) must never be listed in sitemap XML.');
    return;
  }
  if (content.includes('/caterer/ort/')) {
    fail('10', 'sitemap[.]xml.ts', 'Found "/caterer/ort/" instead of canonical "/catering/ort/" in sitemap.');
    return;
  }
  pass('10', 'Sitemap clean: no API paths and canonical URLs enforced');
}

// =============================================================================
// RULE 11 — Meta Title and Description SERP Length Standards
// =============================================================================
function rule11_MetaLengthStandards() {
  const routeFiles = collectFiles(ROUTES_DIR);
  let lengthErrors = 0;
  for (const fullPath of routeFiles) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const tMatch = content.match(/title:\s*['"`]([^'"`]+)['"`]/);
    if (tMatch && tMatch[1].length > 58) {
      fail('11', path.relative('.', fullPath), `Meta title too long (${tMatch[1].length} chars > 58 max): "${tMatch[1]}"`);
      lengthErrors++;
    }
    const dMatches = content.matchAll(/name:\s*['"`]description['"`],\s*content:\s*['"`]([^'"`]+)['"`]/g);
    for (const dm of dMatches) {
      if (dm[1].length > 155) {
        fail('11', path.relative('.', fullPath), `Meta description too long (${dm[1].length} chars > 155 max): "${dm[1]}"`);
        lengthErrors++;
      }
    }
  }
  if (lengthErrors === 0) {
    pass('11', 'All route titles (<= 58) and descriptions (<= 155) comply with SERP standards');
  }
}

// =============================================================================
// RULE 12 — Global JSON-LD Schema Validation
// =============================================================================
function rule12_GlobalSchemaValidation() {
  const rootFile = path.join(ROUTES_DIR, '__root.tsx');
  if (!fs.existsSync(rootFile)) return;
  const content = fs.readFileSync(rootFile, 'utf8');
  if (content.includes('"FAQPage"')) {
    fail('12', '__root.tsx', 'Global FAQPage schema detected in __root.tsx. FAQPage schema must only exist on /faq route.');
    return;
  }
  pass('12', 'Root JSON-LD schema clean (Organization & WebSite only, no global FAQPage leaks)');
}

// =============================================================================
// RULE 13 — Supabase Disk & Health Protection (Zero-Bloat Guardrail)
// =============================================================================
function rule13_SupabaseDiskProtection() {
  const migrationsDir = path.resolve('supabase/migrations');
  if (!fs.existsSync(migrationsDir)) return;
  const sqlFiles = fs.readdirSync(migrationsDir).filter((f) => f.endsWith('.sql'));
  let bloatErrors = 0;
  let hasRetentionCleanup = false;

  for (const file of sqlFiles) {
    const fullPath = path.join(migrationsDir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    // Strip SQL line comments (-- ...) so commented explanations don't false-positive
    const uncommented = raw
      .split('\n')
      .filter((line) => !line.trim().startsWith('--'))
      .join('\n');

    if (uncommented.includes("'cleanup-cron-and-net-logs'")) {
      hasRetentionCleanup = true;
    }

    // Block every-minute ('* * * * *') or sub-minute cron.schedule calls
    if (/cron\.schedule\s*\([\s\S]*?['"]\* \* \* \* \*['"]/i.test(uncommented)) {
      fail(
        '13',
        `supabase/migrations/${file}`,
        'Forbidden every-minute ("* * * * *") pg_cron job detected. Causes disk & WAL exhaustion on Supabase.'
      );
      bloatErrors++;
    }

    // Block net.http_post / net.http_get inside cron.schedule
    if (/cron\.schedule\s*\([\s\S]*?net\.http_(post|get)\s*\(/i.test(uncommented)) {
      fail(
        '13',
        `supabase/migrations/${file}`,
        'Forbidden pg_net (net.http_post/http_get) loop inside cron.schedule. Causes unbounded net._http_response disk bloat.'
      );
      bloatErrors++;
    }
  }

  if (!hasRetentionCleanup) {
    fail(
      '13',
      'supabase/migrations',
      'Missing mandatory "cleanup-cron-and-net-logs" daily retention schedule to protect Supabase disk space.'
    );
    bloatErrors++;
  }

  if (bloatErrors === 0) {
    pass('13', 'Supabase Disk & Health Protection intact (zero minute-cron loops, daily log retention active)');
  }
}

// =============================================================================
// RULE 14 — Database & API Security Safeguards (Zero-Trust RLS & RPC Standard)
// =============================================================================
function rule14_DatabaseSecuritySafeguards() {
  const migrationsDir = path.resolve('supabase/migrations');
  if (!fs.existsSync(migrationsDir)) return;
  let secErrors = 0;

  // 1. Verify baseline security hardening migration exists and is intact
  const baselineFile = '20261012124500_harden_rls_and_security_definer.sql';
  const baselinePath = path.join(migrationsDir, baselineFile);
  if (!fs.existsSync(baselinePath)) {
    fail('14', 'supabase/migrations', `Missing mandatory security hardening migration: ${baselineFile}`);
    secErrors++;
  } else {
    const baselineSql = fs.readFileSync(baselinePath, 'utf8');
    if (
      !baselineSql.includes('ENABLE ROW LEVEL SECURITY') ||
      !baselineSql.includes('security_invoker = true') ||
      !baselineSql.includes('TO service_role') ||
      !baselineSql.includes('REVOKE EXECUTE ON FUNCTION public.decrement_surplus_stock')
    ) {
      fail('14', `supabase/migrations/${baselineFile}`, 'Baseline RLS & SECURITY DEFINER hardening statements were tampered with or removed.');
      secErrors++;
    }
  }

  // 2. Audit any new migrations (> baselineFile) for mandatory RLS & SECURITY DEFINER locks
  const sqlFiles = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql') && f > baselineFile);

  for (const file of sqlFiles) {
    const raw = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
    const uncommented = raw
      .split('\n')
      .filter((line) => !line.trim().startsWith('--'))
      .join('\n');

    if (/CREATE\s+TABLE/i.test(uncommented) && !/ENABLE\s+ROW\s+LEVEL\s+SECURITY/i.test(uncommented)) {
      fail('14', `supabase/migrations/${file}`, 'New CREATE TABLE migration is missing mandatory ENABLE ROW LEVEL SECURITY.');
      secErrors++;
    }

    if (/SECURITY\s+DEFINER/i.test(uncommented)) {
      if (!/search_path/i.test(uncommented) || !/REVOKE\s+EXECUTE/i.test(uncommented)) {
        fail('14', `supabase/migrations/${file}`, 'New SECURITY DEFINER function must set search_path = public and REVOKE EXECUTE FROM PUBLIC, anon.');
        secErrors++;
      }
    }
  }

  // 3. Ensure client components never reference SUPABASE_SERVICE_ROLE_KEY or supabaseAdmin,
  //    and non-API routes never have static top-level supabaseAdmin imports or .select("*") leaks
  const componentFiles = collectFiles(path.join(SRC_DIR, 'components'));
  for (const file of componentFiles) {
    const content = fs.readFileSync(file, 'utf8');
    if (content.includes('SUPABASE_SERVICE_ROLE_KEY') || /\bsupabaseAdmin\b/.test(content)) {
      fail('14', path.relative('.', file), 'Client component must NEVER reference SUPABASE_SERVICE_ROLE_KEY or supabaseAdmin.');
      secErrors++;
    }
  }

  const routeFiles = collectFiles(ROUTES_DIR).filter(
    (f) => !path.basename(f).startsWith('api.') && !f.includes(`${path.sep}api${path.sep}`) && !f.includes('/api/')
  );
  for (const file of routeFiles) {
    const content = fs.readFileSync(file, 'utf8');
    if (content.includes('SUPABASE_SERVICE_ROLE_KEY')) {
      fail('14', path.relative('.', file), 'Route file must NEVER directly reference SUPABASE_SERVICE_ROLE_KEY.');
      secErrors++;
    }
    if (/^import\s+.*supabaseAdmin/m.test(content)) {
      fail('14', path.relative('.', file), 'Route file must NEVER use static top-level import of supabaseAdmin (use dynamic import inside createServerFn only).');
      secErrors++;
    }
    if (/supabaseAdmin[\s\S]{0,120}\.select\(\s*['"`]\*['"`]\s*\)/.test(content)) {
      fail('14', path.relative('.', file), 'Forbidden supabaseAdmin .select("*") in route file (data leak risk — select explicit safe columns only).');
      secErrors++;
    }
  }

  if (secErrors === 0) {
    pass('14', 'Zero-Trust Database & API Security intact (100% RLS, locked SECURITY DEFINER RPCs, zero client secret/select(*) leaks)');
  }
}

// =============================================================================

// =============================================================================
// RULE 15 — Editorial & Visual Quality Gate (Anti-Numerical & Unobstructed Showcase)
// =============================================================================
function rule15_EditorialAndVisualIntegrity() {
  const magazinFiles = collectFiles(ROUTES_DIR).filter(
    (f) => path.basename(f).startsWith('magazin.') && (f.endsWith('.tsx') || f.endsWith('.ts'))
  );

  let editorialErrors = 0;

  for (const file of magazinFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const relFile = path.relative('.', file);

    // 1. Audit against in-image floating badges obscuring food photography
    const floatingBadgeRegex = /<div\s+className=["'][^"']*relative[^"']*overflow-hidden[^"']*>[^<]*<img[\s\S]{1,350}?<div\s+className=["'][^"']*absolute\s+top-[^"']*[\"']/i;
    if (floatingBadgeRegex.test(content)) {
      fail('15', relFile, 'Floating badge overlay detected directly on image container (Rule 20.2: badges must be placed in card body or caption bar to prevent obscuring food products).');
      editorialErrors++;
    }

    // 2. Audit Community Disclosure placement (must be at the end, not at the top)
    const disclosureMatches = [...content.matchAll(/Speisely Community-Transparenz|Community-Transparenz|Community Disclosure/g)];
    if (disclosureMatches.length > 0) {
      for (const m of disclosureMatches) {
        const ratio = m.index / content.length;
        if (ratio < 0.5) {
          fail('15', relFile, `Community Disclosure found at offset ${m.index} (${Math.round(ratio * 100)}% through file). Rule 20.3: Disclosure MUST be an editorial endnote placed at the end (>50% of document, under Gastro Dossier).`);
          editorialErrors++;
        }
      }
    }

    // 3. Audit against fabricated numerical ratings (e.g. 9.8 / 10, Community Rating: 9.8)
    if (/Community\s+Rating\s*:\s*\d|Rating:\s*\d\.\d\s*\/\s*10|\b9\.\d\s*\/\s*10\b/i.test(content)) {
      fail('15', relFile, 'Fabricated numerical rating score found (Rule 20.1: use qualitative Speisely Community Empfehlung instead of fabricated 10-point rating numbers).');
      editorialErrors++;
    }

    // 4. Audit against fabricated layers/temperatures
    if (/\b40\s+(?:Schichten|Layers)\b/i.test(content) || /\b(?:exakt\s+)?200\s*°C\b/i.test(content)) {
      fail('15', relFile, 'Fabricated culinary metrics found (Rule 20.1: remove unverified layer counts or oven temperatures).');
      editorialErrors++;
    }
  }

  if (editorialErrors === 0) {
    pass('15', 'Editorial & Visual Quality Gate intact (unobstructed food imagery, bottom disclosure, zero fabricated numbers)');
  }
}

// =============================================================================
// RULE 16 — Performance & WCAG AAA Accessibility Guardrail (PageSpeed 90+ Gate)
// =============================================================================
function rule16_PerformanceAndAccessibilityGuardrails() {
  let perfErrors = 0;

  // 1. Audit against render-blocking font preloads in code
  const allCodeFiles = collectFiles(SRC_DIR).filter((f) => /\.(tsx|ts|jsx|js)$/.test(f));
  for (const file of allCodeFiles) {
    const c = fs.readFileSync(file, 'utf8');
    if (
      /rel=["']preload["'][^>]*as=["']style["'][^>]*fonts\.googleapis/i.test(c) ||
      /as=["']style["'][^>]*rel=["']preload["'][^>]*fonts\.googleapis/i.test(c)
    ) {
      fail(
        '16',
        path.relative('.', file),
        'Forbidden render-blocking Google Fonts preload detected (<link rel="preload" as="style">). Fonts must load asynchronously via media="print" onload to preserve First Contentful Paint (FCP).'
      );
      perfErrors++;
    }
  }

  // 2. Audit LCP images: fetchPriority="high" images MUST have decoding="sync"
  const routeFiles = collectFiles(ROUTES_DIR).filter((f) => /\.(tsx|jsx)$/.test(f));
  for (const file of routeFiles) {
    const c = fs.readFileSync(file, 'utf8');
    const imgRegex = /<img\b([^>]*fetchpriority=["']high["'][^>]*)>/gi;
    let match;
    while ((match = imgRegex.exec(c)) !== null) {
      const attrs = match[1];
      if (/decoding=["']async["']/i.test(attrs)) {
        fail(
          '16',
          path.relative('.', file),
          'LCP image with fetchPriority="high" must use decoding="sync" instead of decoding="async" (prevents >1,800ms browser Element Render Delay).'
        );
        perfErrors++;
      }
    }
  }

  // 3. Asset size budget on public static routes (max 350 KB per asset)
  const publicStaticRouteFiles = routeFiles.filter(
    (f) => !f.includes('_authenticated') && !f.includes('api.') && !path.basename(f).includes('$')
  );

  for (const file of publicStaticRouteFiles) {
    const c = fs.readFileSync(file, 'utf8');
    const imgMatches = c.matchAll(/src=["'](\/[^"'?]+)["']/g);
    for (const m of imgMatches) {
      if (/\.(?:mp4|webm|mov)$/i.test(m[1]) && /preload=["']none["']/i.test(c)) {
        continue;
      }
      const assetPath = path.join('public', m[1]);
      if (fs.existsSync(assetPath)) {
        const stat = fs.statSync(assetPath);
        if (stat.size > 350 * 1024) {
          fail(
            '16',
            path.relative('.', file),
            `Asset "${m[1]}" is ${Math.round(stat.size / 1024)} KB (> 350 KB budget). Convert to WebP or optimize dimensions to preserve mobile Speed Index.`
          );
          perfErrors++;
        }
      }
    }
  }

  // 4. Link disambiguation & WCAG accessibility
  for (const file of publicStaticRouteFiles) {
    const c = fs.readFileSync(file, 'utf8');
    const caseStudyMatches = c.matchAll(/<Link[\s\S]*?>[\s\r\n]*<span>Case Study<\/span>[\s\r\n]*<\/Link>/g);
    for (const m of caseStudyMatches) {
      if (!m[0].includes('aria-label')) {
        fail(
          '16',
          path.relative('.', file),
          'Generic "Case Study" Link requires a unique aria-label (e.g. aria-label="Case Study [Partner Name] lesen") to comply with WCAG 2 AA/AAA.'
        );
        perfErrors++;
      }
    }
    const liveLinkMatches = c.matchAll(/<a\b(?![^>]*\baria-label=)[^>]*>(?:(?!<\/a>)[\s\S])*?Live\s*↗[\s\S]*?<\/a>/gi);
    for (const m of liveLinkMatches) {
      fail(
        '16',
        path.relative('.', file),
        'Generic "Live ↗" Link requires a unique aria-label (e.g. aria-label="[Partner Name] Website live ansehen") to comply with WCAG 2 AA/AAA.'
      );
      perfErrors++;
    }
  }

  // 4b. Audit root for unused font preconnects
  const rootRoute = path.join(ROUTES_DIR, '__root.tsx');
  if (fs.existsSync(rootRoute)) {
    const rc = fs.readFileSync(rootRoute, 'utf8');
    if (/rel=["']preconnect["'][^>]*fonts\.gstatic/i.test(rc) || /rel=["']dns-prefetch["'][^>]*fonts\.googleapis/i.test(rc)) {
      fail(
        '16',
        path.relative('.', rootRoute),
        'Unused fonts preconnect/dns-prefetch detected. Google Fonts are loaded asynchronously via print onload, so preconnect links waste early TCP/TLS sockets and harm PageSpeed score.'
      );
      perfErrors++;
    }
  }

  // 5. LLMs.txt markdown link standard
  const llmsPath = path.resolve('public/llms.txt');
  if (fs.existsSync(llmsPath)) {
    const llmsLines = fs.readFileSync(llmsPath, 'utf8').split('\n');
    for (const l of llmsLines) {
      const trimmed = l.trim();
      if (trimmed.startsWith('- [') && !trimmed.includes('](')) {
        fail('16', 'public/llms.txt', `Invalid LLMs.txt entry: "${trimmed}". Must use standard Markdown link syntax: - [Title](URL): Description`);
        perfErrors++;
      }
    }
  }

  if (perfErrors === 0) {
    pass('16', 'Performance & WCAG AAA Accessibility Gate intact (0 render-blocking fonts, LCP sync decoding, <350KB assets, clean aria-labels)');
  }
}

// =============================================================================
// =============================================================================
// RULE 17 — Mobile Viewport Ergonomics & Zero-Clip Standard (Anti-Truncation Gate)
// =============================================================================
function rule17_MobileErgonomicsAndZeroClip() {
  let mobileErrors = 0;
  const routeFiles = collectFiles(ROUTES_DIR).filter((f) => /\.(tsx|jsx)$/.test(f));

  for (const file of routeFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const relFile = path.relative('.', file);

    // 1. Audit against un-stacked card action bars (border-t flex items-center justify-between with CTA Link lacking responsive flex-col)
    const cardActionRegex = /border-t[^"']*flex\s+items-center\s+justify-between[\s\S]{1,350}?<Link\b[^>]*className=["'][^"']*\b(?:inline-flex|flex)\b[^"']*>/gi;
    let match;
    while ((match = cardActionRegex.exec(content)) !== null) {
      const block = match[0];
      if (block.includes('shrink-0') && !block.includes('flex-col') && !block.includes('sm:flex-row') && !block.includes('w-full')) {
        fail(
          '17',
          relFile,
          'Card action bar with CTA button must use responsive vertical stacking on mobile (`flex-col sm:flex-row gap-3`) with `w-full sm:w-auto` button to prevent right-edge button text clipping (Rule 26.3).'
        );
        mobileErrors++;
      }
    }

    // 2. Audit against wide fixed floating buttons lacking mobile FAB collapse
    const fixedFloatingRegex = /className=["'][^"']*\bfixed\s+bottom-[^"']*\bpx-[45678]\b[^"']*["']/gi;
    let floatMatch;
    while ((floatMatch = fixedFloatingRegex.exec(content)) !== null) {
      const cls = floatMatch[0];
      if (!cls.includes('p-') || !cls.includes('sm:px-')) {
        fail(
          '17',
          relFile,
          'Fixed floating bottom button must use compact circular padding on mobile (`p-3 sm:px-5`) to avoid covering card action buttons (Rule 26.4).'
        );
        mobileErrors++;
      }
    }
  }

  if (mobileErrors === 0) {
    pass('17', 'Mobile Viewport Ergonomics & Zero-Clip Gate intact (responsive stacking, zero right-edge clipping, mobile FAB safe-zones)');
  }
}

// =============================================================================
// RULE 18 — Static Magazine HTML & Internal Redirect Hygiene
// =============================================================================
function rule18_StaticHtmlAndRedirectHygiene() {
  const editionFile = path.join('public', 'magazin', 'edition.html');
  let issues = 0;

  if (fs.existsSync(editionFile)) {
    const html = fs.readFileSync(editionFile, 'utf8');
    for (const m of html.matchAll(/<img[^>]+src=["'](\/[^"'?]+)(?:\?[^"']*)?["']/gi)) {
      const diskPath = path.join('public', m[1].replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) {
        fail('18', editionFile, `Broken local image src in edition.html: "${m[1]}"`);
        issues++;
      }
    }
    const bannedExactLinks = new Set([
      'https://speisely.de/partner/',
      'https://speisely.de/partner',
      '/partner/',
      '/partner',
      'https://speisely.de/instant-order',
      '/instant-order',
      'https://speisely.de/magazin/wiesn-hendl-oktoberfest',
      '/magazin/wiesn-hendl-oktoberfest',
      'https://speisely.de/magazin/thronburger-berlin',
      '/magazin/thronburger-berlin',
      'https://speisely.de/magazin/alzaeem-restaurant-berlin',
      '/magazin/alzaeem-restaurant-berlin',
      'https://speisely.de/magazin/restaurant-mandy-berlin',
      '/magazin/restaurant-mandy-berlin',
      'https://speisely.de/magazin/techglanz-geo-ki-gastronomie',
      '/magazin/techglanz-geo-ki-gastronomie',
    ]);
    for (const m of html.matchAll(/<a\b[^>]*\bhref=["']([^"'#]+)(?:#[^"']*)?["']/gi)) {
      const href = m[1].trim();
      if (bannedExactLinks.has(href)) {
        fail('18', editionFile, `Broken or redirecting internal <a href> detected in edition.html: "${href}"`);
        issues++;
      }
    }
    if (!/<link\s+rel=["']canonical["']/.test(html)) {
      fail('18', editionFile, 'edition.html missing <link rel="canonical">.');
      issues++;
    }
    if (!/<meta\s+name=["']description["']/.test(html)) {
      fail('18', editionFile, 'edition.html missing <meta name="description">.');
      issues++;
    }
    const h1Count = [...html.matchAll(/<h1[\s>]/gi)].length;
    if (h1Count !== 1) {
      fail('18', editionFile, `edition.html must have exactly 1 <h1> (found ${h1Count}).`);
      issues++;
    }
    if (/src=["']https:\/\/cdn\.tailwindcss\.com["']|src=["']https:\/\/unpkg\.com\/lucide@latest["']/.test(html)) {
      fail('18', editionFile, 'edition.html has unpinned redirecting CDN <script src> URL.');
      issues++;
    }
  }

  const publicTargets = [
    ...collectFiles(ROUTES_DIR).filter((f) => !f.includes(`${path.sep}_authenticated${path.sep}`)),
    ...collectFiles(path.join(SRC_DIR, 'components')),
    path.join(SRC_DIR, 'data', 'blog.ts'),
  ].filter((f) => fs.existsSync(f));

  for (const filePath of publicTargets) {
    const base = path.basename(filePath);
    if (base === 'instant-order.tsx' || base === 'index.tsx') continue;
    const content = fs.readFileSync(filePath, 'utf8');
    if (/(?:to|href)=["'][^"']*\/instant-order["']/.test(content)) {
      fail('18', path.relative('.', filePath), 'Internal link points to 307 redirect "/instant-order". Use "/restaurants" instead.');
      issues++;
    }
    if (/"@type":\s*"CateringService"/.test(content)) {
      fail('18', path.relative('.', filePath), 'Invalid Schema.org type "CateringService". Use ["FoodEstablishment", "FoodService"].');
      issues++;
    }
  }

  if (issues === 0) {
    pass('18', 'Static edition.html assets/links & public redirect hygiene clean (zero legacy /instant-order links)');
  }
}

// =============================================================================
// RULE 19 — Zero Direct Restaurant / Caterer Leakage (Booking Integrity Gate)
// =============================================================================
function rule19_NoDirectRestaurantOrCatererLinks() {
  const routeFiles = collectFiles(ROUTES_DIR).filter((filePath) => {
    const base = path.basename(filePath);
    return (
      base.startsWith('magazin.community.') ||
      base.startsWith('magazin.speisely-visits.') ||
      base === 'magazin.schnitzel-schmiede.tsx' ||
      base === 'catering.$slug.tsx' ||
      base === 'catering.ort.$city.tsx' ||
      base === 'restaurant.$slug.tsx'
    );
  });

  const allowedCulturalHosts = new Set([
    'en.wikipedia.org',
    'de.wikipedia.org',
    'www.korean-culture.org',
    'speisely.de',
    'www.speisely.de',
  ]);

  let leaks = 0;

  for (const filePath of routeFiles) {
    const rel = path.relative('.', filePath);
    const content = fs.readFileSync(filePath, 'utf8');

    // 1. Direct tel: links
    if (/href=["'{`]+tel:/i.test(content)) {
      fail('19', rel, 'Direct tel: link found. Never expose direct restaurant/caterer phone links; route inquiries via Speisely.');
      leaks++;
    }

    // 2. Direct non-Speisely mailto: links
    for (const m of content.matchAll(/href=["']mailto:([^"']+)["']/gi)) {
      if (!m[1].toLowerCase().includes('@speisely.de')) {
        fail('19', rel, `Direct non-Speisely mailto: link found ("${m[1]}"). Keep all inquiries inside Speisely.`);
        leaks++;
      }
    }

    // 3. Direct wa.me links other than Speisely concierge (+4917643218282)
    for (const m of content.matchAll(/wa\.me\/(\d+)/gi)) {
      if (m[1] !== '4917643218282') {
        fail('19', rel, `Direct external WhatsApp link (wa.me/${m[1]}) found. Route guests through Speisely instead.`);
        leaks++;
      }
    }

    // 4. Outbound <a href="http..."> links to restaurants, caterers, social booking, maps, or competitors
    for (const m of content.matchAll(/<a\b[^>]*\bhref=["'](https?:\/\/[^"']+)["']/gi)) {
      try {
        const u = new URL(m[1]);
        if (!allowedCulturalHosts.has(u.hostname.toLowerCase())) {
          fail('19', rel, `Direct outbound link ("${m[1]}") leaks traffic off Speisely. Replace with an internal <Link> to Speisely.`);
          leaks++;
        }
      } catch {
        // ignore template/non-literal URLs
      }
    }
  }

  if (leaks === 0) {
    pass('19', 'Zero direct restaurant/caterer contact or outbound booking links detected across editorial & storefront routes');
  }
}

// =============================================================================
// RULE 20 — Strict Magazine Article SEO, AEO & Publication Gate (Zero-Bypass)
// =============================================================================
function rule20_StrictArticlePublicationGate() {
  const excludedMagazinFiles = new Set([
    'magazin.index.tsx',
    'magazin.digital.tsx',
    'magazin.mediadaten.tsx',
    'magazin.reader.tsx',
    'magazin.speisely-visits.tsx',
    'magazin.speisely-visits.index.tsx',
  ]);

  const articleFiles = collectFiles(ROUTES_DIR).filter((filePath) => {
    const base = path.basename(filePath);
    if (!base.startsWith('magazin.')) return false;
    if (excludedMagazinFiles.has(base)) return false;
    if (base.endsWith('.index.tsx')) return false;
    return base.endsWith('.tsx');
  });

  const magazineArticlesTs = fs.existsSync('src/data/magazineArticles.ts')
    ? fs.readFileSync('src/data/magazineArticles.ts', 'utf8')
    : '';
  const sitemapTs = fs.existsSync(path.join(ROUTES_DIR, 'sitemap[.]xml.ts'))
    ? fs.readFileSync(path.join(ROUTES_DIR, 'sitemap[.]xml.ts'), 'utf8')
    : '';
  const llmsDynamicTs = fs.existsSync(path.join(ROUTES_DIR, 'llms[.]txt.ts'))
    ? fs.readFileSync(path.join(ROUTES_DIR, 'llms[.]txt.ts'), 'utf8')
    : '';
  const llmsPublicTxt = fs.existsSync('public/llms.txt') ? fs.readFileSync('public/llms.txt', 'utf8') : '';
  const llmsFullTxt = fs.existsSync('public/llms-full.txt') ? fs.readFileSync('public/llms-full.txt', 'utf8') : '';
  const footerTs = fs.existsSync('src/components/SiteFooter.tsx')
    ? fs.readFileSync('src/components/SiteFooter.tsx', 'utf8')
    : '';

  // Legacy articles published prior to Dec 3, 2026 strict schema/date rollout
  const LEGACY_ARTICLES_PRE_2026_12_03 = new Set([
    'magazin.community.alzaeem-restaurant-berlin.tsx',
    'magazin.community.ariana-restaurant-frankfurt.tsx',
    'magazin.community.baba-pirzola-berlin.tsx',
    'magazin.community.bbq-chicken-berlin-kreuzberg.tsx',
    'magazin.community.bebeq-restaurant-berlin.tsx',
    'magazin.community.chicken-krush-prag.tsx',
    'magazin.community.garcon-de-cafe-berlin.tsx',
    'magazin.community.harput-wiesbaden.tsx',
    'magazin.community.haus-spaas-moenchengladbach.tsx',
    'magazin.community.king-tut-restaurant-berlin.tsx',
    'magazin.community.kokio-berlin.tsx',
    'magazin.community.la-grilladine-duesseldorf.tsx',
    'magazin.community.lumara-cafe-berlin.tsx',
    'magazin.community.neumanns-cafe-berlin.tsx',
    'magazin.community.partyservice-kuepper-nrw.tsx',
    'magazin.community.san-sebastian-berlin.tsx',
    'magazin.community.seydioglu-baklava-burger.tsx',
    'magazin.community.thronburger-berlin.tsx',
    'magazin.schnitzel-schmiede.tsx',
    'magazin.speisely-visits.mandy-restaurant-berlin-neukoelln.tsx',
    'magazin.speisely-visits.nadir-gullu-baklava-muenchen.tsx',
    'magazin.speisely-visits.shawarma-albaik-berlin.tsx',
  ]);

  let gateErrors = 0;

  for (const filePath of articleFiles) {
    const base = path.basename(filePath);
    const rel = path.relative('.', filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    const routeMatch = content.match(/createFileRoute\(\s*["']([^"']+)["']\s*\)/);
    const routePath = routeMatch ? routeMatch[1] : null;
    const slug = routePath ? routePath.split('/').pop() : null;

    if (!routePath || !slug || routePath.includes('$')) continue;

    // 1. Mandatory 5-file Discovery, AEO & Sitemap sync + zero orphan links (ALL articles)
    if (!magazineArticlesTs.includes(routePath)) {
      fail('20', rel, `Article missing from src/data/magazineArticles.ts (${routePath}). Add it to keep /magazin & /community linked.`);
      gateErrors++;
    }
    if (!sitemapTs.includes(slug)) {
      fail('20', rel, `Article missing from src/routes/sitemap[.]xml.ts (${slug}).`);
      gateErrors++;
    }
    if (!llmsDynamicTs.includes(slug)) {
      fail('20', rel, `Article missing from src/routes/llms[.]txt.ts (${slug}).`);
      gateErrors++;
    }
    if (!llmsPublicTxt.includes(slug)) {
      fail('20', rel, `Article missing from public/llms.txt (${slug}).`);
      gateErrors++;
    }
    if (!llmsFullTxt.includes(slug)) {
      fail('20', rel, `Article missing from public/llms-full.txt (${slug}).`);
      gateErrors++;
    }
    if (!magazineArticlesTs.includes(routePath) && !footerTs.includes(routePath)) {
      fail('20', rel, `Orphan article page (${routePath}) has no incoming link in magazineArticles.ts or SiteFooter.tsx.`);
      gateErrors++;
    }

    // 2. Mandatory SEO Meta & Article Schema (ALL articles)
    if (!/"@type":\s*(?:\[[^\]]*)?["'](?:Article|NewsArticle|BlogPosting)["']/.test(content)) {
      fail('20', rel, 'Article missing Schema.org Article / NewsArticle / BlogPosting JSON-LD block.');
      gateErrors++;
    }
    if (!content.includes('"datePublished"') && !content.includes('datePublished:')) {
      fail('20', rel, 'Article JSON-LD missing "datePublished".');
      gateErrors++;
    }
    if (!content.includes('"dateModified"') && !content.includes('dateModified:')) {
      fail('20', rel, 'Article JSON-LD missing "dateModified".');
      gateErrors++;
    }
    if (!/property:\s*["']og:type["'],\s*content:\s*["']article["']/.test(content)) {
      fail('20', rel, 'Article head.meta missing og:type="article".');
      gateErrors++;
    }
    if (/property:\s*["']og:image["']/.test(content) === false || /name:\s*["']twitter:card["']/.test(content) === false) {
      fail('20', rel, 'Article head.meta missing og:image or twitter:card.');
      gateErrors++;
    }

    // 3. Anti-AI cliché check (ALL articles)
    const clicheMatch = content.match(/\b(?:tapestry|testament|delve|symphony of flavors|culinary journey|nestled)\b/i);
    if (clicheMatch) {
      fail('20', rel, `Banned AI cliché detected ("${clicheMatch[0]}"). Replace with grounded culinary journalism.`);
      gateErrors++;
    }

    // 4. Strict Zero-Bypass Quality, Canonical & Freshness Gate for all new & post-Dec-3 articles
    if (!LEGACY_ARTICLES_PRE_2026_12_03.has(base)) {
      // 4a. Forbid duplicate rel="canonical" in child route (root shell emits global canonical)
      if (/rel:\s*["']canonical["']/.test(content)) {
        fail('20', rel, 'Duplicate canonical link detected in Route.head.links. __root.tsx already renders <link rel="canonical"> globally.');
        gateErrors++;
      }
      // 4b. Machine-readable OpenGraph article timestamps + ISO timestamps in JSON-LD + visible <time>
      if (!/property:\s*["']article:published_time["']/.test(content) || !/property:\s*["']article:modified_time["']/.test(content)) {
        fail('20', rel, 'New article missing article:published_time / article:modified_time OpenGraph meta tags.');
        gateErrors++;
      }
      if (!/datePublished:\s*["']\d{4}-\d{2}-\d{2}T/.test(content) || !/dateModified:\s*["']\d{4}-\d{2}-\d{2}T/.test(content)) {
        fail('20', rel, 'New article JSON-LD datePublished / dateModified must use full ISO-8601 format (YYYY-MM-DDTHH:MM:SS+HH:MM).');
        gateErrors++;
      }
      if (!/<time\b[^>]*\bdateTime=/.test(content)) {
        fail('20', rel, 'New article must render a visible <time dateTime="YYYY-MM-DD"> element in the header.');
        gateErrors++;
      }
      // 4c. Mandatory robots max-image-preview + FAQPage + BreadcrumbList AEO schemas
      if (!/content:\s*["'][^"']*max-image-preview:large/.test(content)) {
        fail('20', rel, 'New article head.meta missing robots="index, follow, max-image-preview:large".');
        gateErrors++;
      }
      if (!content.includes('"FAQPage"') || !content.includes('"BreadcrumbList"')) {
        fail('20', rel, 'New article JSON-LD must include both "FAQPage" and "BreadcrumbList" alongside "Article".');
        gateErrors++;
      }
      // 4d. Hero LCP decoding="sync" & fetchPriority="high" + 4:3 passe-partout framing
      if (!/fetchPriority=["']high["']/.test(content) || !/decoding=["']sync["']/.test(content)) {
        fail('20', rel, 'New article hero <img> must declare fetchPriority="high" and decoding="sync" for LCP.');
        gateErrors++;
      }
      if (!content.includes('aspect-[4/3]') || !content.includes('rounded-3xl')) {
        fail('20', rel, 'New article images must use 4:3 luxury passe-partout framing (aspect-[4/3] inside rounded-3xl card).');
        gateErrors++;
      }
      // 4e. Exact 1 H1 + zero em-dash overuse (max 2)
      const h1Count = [...content.matchAll(/<h1[\s>]/g)].length;
      if (h1Count !== 1) {
        fail('20', rel, `New article must have exactly 1 <h1> heading (found ${h1Count}).`);
        gateErrors++;
      }
      const emDashCount = (content.match(/—/g) || []).length;
      if (emDashCount > 2) {
        fail('20', rel, `Em-dash overuse detected (${emDashCount} em-dashes > 2 max). Use commas, colons, or parentheses.`);
        gateErrors++;
      }
    }
  }

  if (gateErrors === 0) {
    pass('20', `Strict Article Publication Gate passed across ${articleFiles.length} magazine routes`);
  }
}

// RUN ALL RULES
// =============================================================================
console.log();
console.log(bold('╔══════════════════════════════════════════════════════╗'));
console.log(bold('║   SPEISELY — Node 3: Agent Graph Static Reviewer     ║'));
console.log(bold('╚══════════════════════════════════════════════════════╝'));
console.log();

rule1_HardcodedSubdomains();
rule2_NoLocalhost();
rule3_NoAsAny();
rule4_NoConsoleLogs();
rule5_PrintBoundary();
rule6_SmokeTestCoverage();
rule7_NoTodoHack();
rule8_NoHardcodedJSXMeta();
rule9_PublicAssetIntegrity();
rule10_SitemapIntegrity();
rule11_MetaLengthStandards();
rule12_GlobalSchemaValidation();
rule13_SupabaseDiskProtection();
rule14_DatabaseSecuritySafeguards();
rule15_EditorialAndVisualIntegrity();
rule16_PerformanceAndAccessibilityGuardrails();
rule17_MobileErgonomicsAndZeroClip();
rule18_StaticHtmlAndRedirectHygiene();
rule19_NoDirectRestaurantOrCatererLinks();
rule20_StrictArticlePublicationGate();

console.log();
console.log('──────────────────────────────────────────────────────');

if (errorsFound === 0 && warningsFound === 0) {
  console.log(green(bold('✅  ALL RULES PASSED — Safe to build')));
  console.log();
  process.exit(0);
} else if (errorsFound === 0) {
  console.log(yellow(bold(`⚠️   ${warningsFound} warning(s) — Build allowed, review before shipping`)));
  console.log();
  process.exit(0); // warnings don't block build
} else {
  console.log(red(bold(`💥  ${errorsFound} error(s), ${warningsFound} warning(s) — BUILD BLOCKED`)));
  console.log(red('   Fix all errors above before running vite build.'));
  console.log();
  process.exit(1);
}
