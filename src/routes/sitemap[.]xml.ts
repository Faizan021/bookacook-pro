import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getCaterers } from "@/data/caterers";
import { getRestaurants } from "@/data/restaurants";
import { getPlanners } from "@/data/planners";
import { blogPosts } from "@/data/blog";
import { getValidGeoLocations } from "@/lib/geo/server.functions";
import { isGonePath, normalizeSeoPath } from "@/lib/seo/gone";

const BASE_URL = "https://speisely.de";

interface SitemapImage {
  loc: string;
  title?: string;
}

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  images?: SitemapImage[];
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toSitemapImages(imgPath?: string | null, title?: string): SitemapImage[] | undefined {
  if (!imgPath || typeof imgPath !== "string") return undefined;
  const trimmed = imgPath.trim();
  if (!trimmed) return undefined;
  const loc = trimmed.startsWith("http")
    ? trimmed
    : `${BASE_URL}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
  if (!loc.startsWith("https://")) return undefined;
  return [{ loc, title }];
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const today = new Date().toISOString().split("T")[0];

        const [restaurants, caterers, planners, validGeoLocations] = await Promise.all([
          getRestaurants(),
          getCaterers(),
          getPlanners(),
          getValidGeoLocations(),
        ]);

        const entries: SitemapEntry[] = [
          {
            path: "/",
            lastmod: today,
            changefreq: "weekly",
            priority: "1.0",
            images: toSitemapImages("/hero-cinematic.webp", "Speisely Marktplatz für Catering & Restaurants"),
          },
          { path: "/restaurants", lastmod: today, changefreq: "daily", priority: "0.9" },
          {
            path: "/catering",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.9",
            images: toSitemapImages("/images/office_catering_hero.webp", "Speisely Catering Marktplatz"),
          },
          { path: "/catering/rechner", lastmod: today, changefreq: "weekly", priority: "0.9" },
          {
            path: "/catering/halal",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.9",
            images: toSitemapImages("/caterers/khan-baba/01_hero_pakistani_buffet.webp", "Zertifiziertes Halal Catering"),
          },
          {
            path: "/catering/fingerfood",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.9",
            images: toSitemapImages("/images/business_lunch_plating.webp", "Fingerfood & Flying Buffet Catering"),
          },
          {
            path: "/catering/events",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.8",
            images: toSitemapImages("/images/event_catering_hero.webp", "Event & Firmenevent Catering"),
          },
          {
            path: "/catering/daily-catering-subscriptions",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/catering/institutional-catering",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.8",
          },
          { path: "/planner", lastmod: today, changefreq: "weekly", priority: "0.9" },
          { path: "/speisely", lastmod: today, changefreq: "daily", priority: "0.9" },
          { path: "/partners", lastmod: today, changefreq: "monthly", priority: "0.7" },
          { path: "/partner/webseiten", lastmod: today, changefreq: "weekly", priority: "0.8" },
          { path: "/case-study/haus-spaas", lastmod: today, changefreq: "weekly", priority: "0.8" },
          {
            path: "/case-study/partyservice-kuepper",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/case-study/schnitzelschmiede",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/nutzungsbedingungen",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.4",
          },
          { path: "/blog", lastmod: today, changefreq: "weekly", priority: "0.8" },
          { path: "/about", lastmod: today, changefreq: "monthly", priority: "0.5" },
          { path: "/impressum", lastmod: today, changefreq: "yearly", priority: "0.3" },
          { path: "/datenschutz", lastmod: today, changefreq: "monthly", priority: "0.5" },
          { path: "/faq", lastmod: today, changefreq: "monthly", priority: "0.6" },
          { path: "/contact", lastmod: today, changefreq: "monthly", priority: "0.5" },
          { path: "/magazin", lastmod: today, changefreq: "weekly", priority: "0.8" },
          { path: "/magazin/digital", lastmod: today, changefreq: "weekly", priority: "0.9" },
          {
            path: "/magazin/community/haus-spaas-moenchengladbach",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/partyservice-kuepper-nrw",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.8",
          },
          { path: "/magazin/mediadaten", lastmod: today, changefreq: "weekly", priority: "0.8" },
          {
            path: "/magazin/schnitzel-schmiede",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/magazin/speisely-visits",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/magazin/speisely-visits/shawarma-albaik-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
            images: toSitemapImages("/magazin/albaik/albaik-shawarma-rice-hero.webp", "Shawarma Albaik Berlin-Neukölln"),
          },
          {
            path: "/magazin/speisely-visits/mandy-restaurant-berlin-neukoelln",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
            images: toSitemapImages("/magazin/mandy/mandy-lamm-fuer-zwei-berlin-neukoelln.webp", "Mandy Happy Jemen Restaurant Berlin"),
          },
          {
            path: "/magazin/speisely-visits/nadir-gullu-baklava-muenchen",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
            images: toSitemapImages("/magazin/nadir-gullu/nadir-gullu-havuc-dilimi-landscape.webp", "Nadir Güllü Baklava Viktualienmarkt München"),
          },
          {
            path: "/community",
            lastmod: today,
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/bebeq-restaurant-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/partyservice-kuepper-nrw",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/haus-spaas-moenchengladbach",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/seydioglu-baklava-burger",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/lumara-cafe-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/la-grilladine-duesseldorf",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/neumanns-cafe-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/harput-wiesbaden",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/ariana-restaurant-frankfurt",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/alzaeem-restaurant-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/kokio-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/thronburger-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/garcon-de-cafe-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/chicken-krush-prag",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/san-sebastian-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/king-tut-restaurant-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/bbq-chicken-berlin-kreuzberg",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/baba-pirzola-berlin",
            lastmod: today,
            changefreq: "monthly",
            priority: "0.8",
          },
          ...restaurants
            .filter((r) => r.slug || r.id)
            .map((r) => ({
              path: `/restaurant/${r.slug || r.id}`,
              lastmod: today,
              changefreq: "weekly" as const,
              priority: "0.8",
              images: toSitemapImages((r as any).img, r.name),
            })),
          ...caterers
            .filter((c) => c.slug || c.id)
            .map((c) => ({
              path: `/catering/${c.slug || c.id}`,
              lastmod: today,
              changefreq: "weekly" as const,
              priority: "0.8",
              images: toSitemapImages((c as any).img, c.name),
            })),
          ...planners
            .filter((p) => p.slug || p.id)
            .map((p) => ({
              path: `/planner/${p.slug || p.id}`,
              lastmod: today,
              changefreq: "weekly" as const,
              priority: "0.7",
              images: toSitemapImages((p as any).img, p.name),
            })),
          ...blogPosts.map((b) => ({
            path: `/blog/${b.slug}`,
            lastmod: b.date,
            changefreq: "monthly" as const,
            priority: "0.7",
            images: toSitemapImages(b.image, typeof b.title === "string" ? b.title : b.title?.de),
          })),
          ...validGeoLocations.map(({ path }: { path: string }) => ({
            path,
            lastmod: today,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
        ];

        const seenPaths = new Set<string>();
        const cleanEntries = entries.filter((e) => {
          const normalized = normalizeSeoPath(e.path);
          if (isGonePath(normalized) || seenPaths.has(normalized)) return false;
          seenPaths.add(normalized);
          return true;
        });

        const urls = cleanEntries.map((e) => {
          const fullUrl = e.path === "/" ? BASE_URL : `${BASE_URL}${e.path}`;
          const imageXml = (e.images || [])
            .map((img) =>
              [
                `    <image:image>`,
                `      <image:loc>${escapeXml(img.loc)}</image:loc>`,
                img.title ? `      <image:title>${escapeXml(img.title)}</image:title>` : null,
                `    </image:image>`,
              ]
                .filter(Boolean)
                .join("\n"),
            )
            .join("\n");

          return [
            `  <url>`,
            `    <loc>${escapeXml(fullUrl)}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            imageXml || null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n");
        });

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
          },
        });
      },
    },
  },
});
