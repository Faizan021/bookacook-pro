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
        const [restaurants, caterers, planners, validGeoLocations] = await Promise.all([
          getRestaurants(),
          getCaterers(),
          getPlanners(),
          getValidGeoLocations(),
        ]);

        const entries: SitemapEntry[] = [
          {
            path: "/",
            changefreq: "weekly",
            priority: "1.0",
            images: toSitemapImages(
              "/hero-cinematic.webp",
              "Speisely Marktplatz für Catering & Restaurants",
            ),
          },
          { path: "/restaurants", changefreq: "daily", priority: "0.9" },
          {
            path: "/catering",
            changefreq: "weekly",
            priority: "0.9",
            images: toSitemapImages(
              "/images/office_catering_hero.webp",
              "Speisely Catering Marktplatz",
            ),
          },
          {
            path: "/catering/rechner",
            lastmod: "2026-11-30",
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/catering/halal",
            lastmod: "2026-11-30",
            changefreq: "weekly",
            priority: "0.9",
            images: toSitemapImages(
              "/caterers/khan-baba/01_hero_pakistani_buffet.webp",
              "Zertifiziertes Halal Catering",
            ),
          },
          {
            path: "/catering/fingerfood",
            lastmod: "2026-11-30",
            changefreq: "weekly",
            priority: "0.9",
            images: toSitemapImages(
              "/images/business_lunch_plating.webp",
              "Fingerfood & Flying Buffet Catering",
            ),
          },
          {
            path: "/catering/events",
            lastmod: "2026-11-30",
            changefreq: "weekly",
            priority: "0.8",
            images: toSitemapImages(
              "/images/event_catering_hero.webp",
              "Event & Firmenevent Catering",
            ),
          },
          {
            path: "/catering/daily-catering-subscriptions",
            lastmod: "2026-11-30",
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/catering/institutional-catering",
            lastmod: "2026-09-30",
            changefreq: "weekly",
            priority: "0.8",
          },
          { path: "/planner", changefreq: "weekly", priority: "0.9" },
          { path: "/speisely", changefreq: "daily", priority: "0.9" },
          { path: "/partners", changefreq: "monthly", priority: "0.7" },
          { path: "/partner/webseiten", changefreq: "weekly", priority: "0.8" },
          { path: "/case-study/haus-spaas", changefreq: "weekly", priority: "0.8" },
          {
            path: "/case-study/partyservice-kuepper",
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/case-study/schnitzelschmiede",
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/nutzungsbedingungen",
            changefreq: "monthly",
            priority: "0.4",
          },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          { path: "/about", changefreq: "monthly", priority: "0.5" },
          { path: "/impressum", changefreq: "yearly", priority: "0.3" },
          { path: "/datenschutz", changefreq: "monthly", priority: "0.5" },
          { path: "/faq", changefreq: "monthly", priority: "0.6" },
          { path: "/contact", changefreq: "monthly", priority: "0.5" },
          { path: "/magazin", changefreq: "weekly", priority: "0.8" },
          { path: "/magazin/digital", changefreq: "weekly", priority: "0.9" },
          { path: "/magazin/reader", changefreq: "monthly", priority: "0.7" },
          { path: "/magazin/edition.html", changefreq: "monthly", priority: "0.7" },
          { path: "/magazin/mediadaten", changefreq: "weekly", priority: "0.8" },
          {
            path: "/magazin/schnitzel-schmiede",
            lastmod: "2026-08-16",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/magazin/speisely-visits",
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/magazin/speisely-visits/shawarma-albaik-berlin",
            lastmod: "2026-08-16",
            changefreq: "monthly",
            priority: "0.8",
            images: toSitemapImages(
              "/magazin/albaik/albaik-shawarma-rice-hero.webp",
              "Shawarma Albaik Berlin-Neukölln",
            ),
          },
          {
            path: "/magazin/speisely-visits/mandy-restaurant-berlin-neukoelln",
            lastmod: "2026-08-17",
            changefreq: "monthly",
            priority: "0.8",
            images: toSitemapImages(
              "/magazin/mandy/mandy-lamm-fuer-zwei-berlin-neukoelln.webp",
              "Mandy Happy Jemen Restaurant Berlin",
            ),
          },
          {
            path: "/magazin/speisely-visits/nadir-gullu-baklava-muenchen",
            lastmod: "2026-10-16",
            changefreq: "monthly",
            priority: "0.8",
            images: toSitemapImages(
              "/magazin/nadir-gullu/nadir-gullu-havuc-dilimi-landscape.webp",
              "Nadir Güllü Baklava Viktualienmarkt München",
            ),
          },
          {
            path: "/community",
            changefreq: "weekly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/bebeq-restaurant-berlin",
            lastmod: "2026-10-26",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/partyservice-kuepper-nrw",
            lastmod: "2026-10-25",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/haus-spaas-moenchengladbach",
            lastmod: "2026-10-25",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/seydioglu-baklava-burger",
            lastmod: "2026-10-21",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/lumara-cafe-berlin",
            lastmod: "2026-10-19",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/la-grilladine-duesseldorf",
            lastmod: "2026-10-18",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/neumanns-cafe-berlin",
            lastmod: "2026-10-12",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/harput-wiesbaden",
            lastmod: "2026-08-18",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/ariana-restaurant-frankfurt",
            lastmod: "2026-08-20",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/alzaeem-restaurant-berlin",
            lastmod: "2026-08-26",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/kokio-berlin",
            lastmod: "2026-08-30",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/thronburger-berlin",
            lastmod: "2026-08-30",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/garcon-de-cafe-berlin",
            lastmod: "2026-09-05",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/chicken-krush-prag",
            lastmod: "2026-09-29",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/san-sebastian-berlin",
            lastmod: "2026-09-29",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/king-tut-restaurant-berlin",
            lastmod: "2026-10-06",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/bbq-chicken-berlin-kreuzberg",
            lastmod: "2026-10-07",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/baba-pirzola-berlin",
            lastmod: "2026-10-11",
            changefreq: "monthly",
            priority: "0.8",
          },
          {
            path: "/magazin/community/osmans-toechter-berlin",
            lastmod: "2026-12-03",
            changefreq: "monthly",
            priority: "0.8",
            images: [
              {
                loc: "https://speisely.de/magazin/osmans-toechter/hero-chicken-freekeh.webp?v=1",
                title: "Osmans Töchter Berlin am Bötzow-Areal nahe Alexanderplatz",
              },
            ],
          },
          ...restaurants
            .filter((r) => r.slug || r.id)
            .map((r) => ({
              path: `/restaurant/${r.slug || r.id}`,
              changefreq: "weekly" as const,
              priority: "0.8",
              images: toSitemapImages((r as any).img, r.name),
            })),
          ...caterers
            .filter((c) => c.slug || c.id)
            .map((c) => ({
              path: `/catering/${c.slug || c.id}`,
              changefreq: "weekly" as const,
              priority: "0.8",
              images: toSitemapImages((c as any).img, c.name),
            })),
          ...planners
            .filter((p) => p.slug || p.id)
            .map((p) => ({
              path: `/planner/${p.slug || p.id}`,
              changefreq: "weekly" as const,
              priority: "0.7",
              images: toSitemapImages((p as any).img, p.name),
            })),
          ...blogPosts.map((b) => ({
            path: `/blog/${b.slug}`,
            lastmod: b.dateModified || b.date,
            changefreq: "monthly" as const,
            priority: "0.7",
            images: toSitemapImages(b.image, typeof b.title === "string" ? b.title : b.title?.de),
          })),
          ...validGeoLocations.map(({ path }: { path: string }) => ({
            path,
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
