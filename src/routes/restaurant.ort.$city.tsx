/* eslint-disable @typescript-eslint/no-explicit-any */
import { createFileRoute, notFound, redirect, useRouter, Link } from "@tanstack/react-router";
import { getGeoPageData } from "@/lib/geo/server.functions";
import { toAsciiCitySlug } from "@/data/geo/taxonomy";
import { SiteShell } from "@/components/SiteShell";
import { CityCrossLinks } from "@/components/geo/CityCrossLinks";
import { MapPin, Star, ChevronRight, Search, UtensilsCrossed, X } from "lucide-react";
import { z } from "zod";
import { useState, useMemo } from "react";

export const Route = createFileRoute("/restaurant/ort/$city")({
  validateSearch: z.object({
    sort: z.string().optional(),
    diet: z.string().optional(),
  }),
  loaderDeps: ({ search }) => search,
  loader: async ({ params, deps }) => {
    const asciiCity = toAsciiCitySlug(params.city);
    if (asciiCity && params.city !== asciiCity) {
      throw redirect({ href: `/restaurant/ort/${asciiCity}`, statusCode: 301 });
    }
    const data = await getGeoPageData({ data: { role: "restaurants", citySlug: params.city } });
    if (!data.location || data.indexStatus === "404") {
      throw notFound();
    }
    return { ...data, searchParams: deps };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    const { seoData, location, searchParams, indexStatus } = loaderData;
    if (!location) return { meta: [] };

    const isFiltered = Object.keys(searchParams).length > 0;
    const finalIndexStatus =
      isFiltered || indexStatus === "noindex" ? "noindex, follow" : "index, follow";

    const canonicalUrl = `https://speisely.de/restaurant/ort/${toAsciiCitySlug(location.name)}`;

    return {
      meta: [
        { title: seoData?.meta_title || `Restaurants in ${location.name} - Speisely` },
        {
          name: "description",
          content: seoData?.meta_description || `Finde die besten Restaurants in ${location.name}.`,
        },
        { name: "robots", content: finalIndexStatus },
        { property: "og:title", content: seoData?.meta_title || `Restaurants in ${location.name}` },
        {
          property: "og:description",
          content: seoData?.meta_description || `Finde die besten Restaurants in ${location.name}.`,
        },
        { property: "og:url", content: canonicalUrl },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://speisely.de",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Restaurants",
                    item: "https://speisely.de/restaurants",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: `Restaurants in ${location.name}`,
                    item: canonicalUrl,
                  },
                ],
              },
              {
                "@type": "ItemList",
                name: `Top Restaurants in ${location.name}`,
                description:
                  seoData?.meta_description || `Geprüfte Restaurants in ${location.name}`,
                url: canonicalUrl,
                numberOfItems: loaderData?.vendors?.length ?? 0,
                itemListElement: (loaderData?.vendors ?? []).map((v: any, i: number) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item: {
                    "@type": "Restaurant",
                    name: v.business_name || v.name,
                    url: `https://speisely.de/restaurant/${v.slug || v.id}`,
                    image:
                      v.banner_image_url || v.logo_url || "https://speisely.de/hero-cinematic.webp",
                    address: {
                      "@type": "PostalAddress",
                      addressLocality: location.name,
                      addressCountry: "DE",
                    },
                  },
                })),
              },
            ],
          }),
        },
      ],
    };
  },
  component: GeoRestaurantsPage,
  notFoundComponent: () => (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl text-forest mb-4">Stadt nicht gefunden</h1>
        <p className="text-leaf">
          Wir konnten diesen Ort leider nicht in unserer Datenbank finden.
        </p>
      </div>
    </SiteShell>
  ),
});

function GeoRestaurantsPage() {
  const { location, seoData, vendors, aggregateRating, searchParams, stats } =
    Route.useLoaderData() as any;
  const router = useRouter();

  // Client-side filtering states synced with URL
  const [query, setQuery] = useState("");

  const currentDiet = searchParams.diet || "all";

  const setDietFilter = (diet: string) => {
    router.navigate({
      search: { diet: diet === "all" ? undefined : diet, sort: searchParams.sort } as any,
      replace: true,
    });
  };

  const filteredVendors = vendors.filter((v: any) => {
    const qMatch = !query || v.name.toLowerCase().includes(query.toLowerCase());
    const dMatch =
      currentDiet === "all" ||
      (v.cuisine_type && v.cuisine_type.toLowerCase().includes(currentDiet));
    return qMatch && dMatch;
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seoData?.meta_title || `Restaurants in ${location.name}`,
    description: seoData?.meta_description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: filteredVendors.map((v: any, index: number) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Restaurant",
          name: v.name,
          image: v.logo_url || v.banner_image_url,
          address: {
            "@type": "PostalAddress",
            addressLocality: location.name,
          },
        },
      })),
    },
  };

  const isFiltered = filteredVendors.length !== vendors.length;

  if (aggregateRating && aggregateRating.count > 0 && !isFiltered) {
    (jsonLd as any).aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: aggregateRating.average,
      reviewCount: aggregateRating.count,
    };
  }

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://speisely.de",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Restaurants",
        item: "https://speisely.de/restaurants",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.name,
        item: `https://speisely.de/restaurant/ort/${location.name.toLowerCase().replace(/\s+/g, "-")}`,
      },
    ],
  };

  const cuisinesFilter = useMemo(() => {
    const list = [{ id: "all", label: "Alle" }];
    if (stats?.popularCuisines) {
      stats.popularCuisines.slice(0, 5).forEach((c: string) => {
        list.push({ id: c, label: c.charAt(0).toUpperCase() + c.slice(1) });
      });
    } else {
      list.push(
        { id: "vegan", label: "Vegan" },
        { id: "vegetarian", label: "Vegetarisch" },
        { id: "asian", label: "Asiatisch" },
        { id: "italian", label: "Italienisch" },
      );
    }
    return list;
  }, [stats]);

  const deliveryAreasList = useMemo(() => {
    const areas = new Set<string>();
    vendors.forEach((v: any) => {
      if (v.service_areas) {
        v.service_areas.split(",").forEach((a: string) => {
          const cleaned = a.trim();
          if (cleaned.length > 0 && cleaned.length < 10) {
            areas.add(cleaned);
          }
        });
      }
    });
    return Array.from(areas).sort();
  }, [vendors]);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-cinematic.webp"
            alt="Background"
            className="w-full h-full object-cover object-center scale-105"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/40" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[oklch(0.97_0.02_92)]/80 mb-6"
          >
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" />
            <Link to="/restaurants" className="hover:text-white transition">
              Restaurants
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" />
            <span className="text-white font-semibold">{location.name}</span>
          </nav>

          <div className="max-w-2xl text-[oklch(0.97_0.02_92)]">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
              {seoData?.meta_title || `Restaurants in ${location.name}`}
            </h1>

            {aggregateRating && aggregateRating.count > 0 && !isFiltered && (
              <div className="flex items-center gap-2 mb-6">
                <Star className="h-5 w-5 fill-[#F5B82E] text-[#F5B82E]" />
                <span className="font-semibold text-white">
                  {aggregateRating.average.toFixed(1)}
                </span>
                <span className="text-[oklch(0.97_0.02_92)]/80">
                  ({aggregateRating.count} Bewertungen)
                </span>
              </div>
            )}
            <p className="text-lg opacity-90 max-w-xl whitespace-pre-wrap">
              {seoData?.hero_copy ||
                seoData?.meta_description ||
                `Entdecke die besten Restaurants und Menüs in ${location.name}.`}
            </p>
          </div>
        </div>
      </section>

      {/* City Statistics Cards */}
      {stats && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-20">
          <div className="bg-white border border-[#e2e8e4] p-4 rounded-2xl shadow-sm flex items-center gap-4 hover:border-forest/20 transition duration-300">
            <span className="text-xl">🍽️</span>
            <div>
              <p className="text-[9px] uppercase font-bold tracking-wider text-muted-foreground">
                Active Restaurants
              </p>
              <p className="text-base font-bold text-forest">{vendors.length}</p>
            </div>
          </div>

          <div className="bg-white border border-[#e2e8e4] p-4 rounded-2xl shadow-sm flex items-center gap-4 hover:border-forest/20 transition duration-300">
            <span className="text-xl">💰</span>
            <div>
              <p className="text-[9px] uppercase font-bold tracking-wider text-muted-foreground">
                Average Min. Order
              </p>
              <p className="text-base font-bold text-forest">ab {stats.minOrderAverage}€</p>
            </div>
          </div>

          <div className="bg-white border border-[#e2e8e4] p-4 rounded-2xl shadow-sm flex items-center gap-4 hover:border-forest/20 transition duration-300">
            <span className="text-xl">🔥</span>
            <div>
              <p className="text-[9px] uppercase font-bold tracking-wider text-muted-foreground">
                Top Cuisine
              </p>
              <p className="text-base font-bold text-forest capitalize font-display">
                {stats.popularCuisines[0] || "Diverse"}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Discovery & Filters */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 mt-8 relative z-20">
        <div className="surface-card flex items-center gap-3 px-5 py-4 w-full md:w-96 shadow-lg rounded-2xl">
          <Search className="h-5 w-5 text-forest/60 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Suchen in ${location.name}...`}
            className="w-full bg-transparent outline-none text-forest placeholder:text-forest/50 text-lg"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {cuisinesFilter.map((f: any) => (
            <button
              key={f.id}
              onClick={() => setDietFilter(f.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                currentDiet === f.id
                  ? "bg-forest text-[oklch(0.97_0.02_92)]"
                  : "bg-cream text-forest hover:bg-[#eadfce]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Vendor Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12">
        {vendors.length === 0 ? (
          <div className="mx-auto max-w-xl text-center py-16 px-6 surface-card rounded-3xl border border-forest/15 shadow-sm">
            <div className="mx-auto h-16 w-16 grid place-items-center rounded-full bg-[#E6B84A]/15 text-[#b28a3c]">
              <UtensilsCrossed className="h-8 w-8 text-[#b28a3c]" />
            </div>
            <div className="inline-block mt-4 px-3 py-1 rounded-full bg-forest/5 text-forest/70 text-xs font-bold uppercase tracking-wider">
              Netzwerk im Aufbau
            </div>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl text-forest font-bold">
              Demnächst in {location.name}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-forest/80 leading-relaxed max-w-md mx-auto">
              Wir bauen unser Netzwerk in {location.name} gerade auf. Plane ein Event oder möchtest
              du ein Restaurant empfehlen? Schick uns deine Nachricht, wir melden uns persönlich.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/community"
                className="inline-flex items-center gap-2 rounded-full bg-[#173C32] text-white px-6 py-3 text-xs sm:text-sm font-bold shadow hover:bg-[#0c1813] transition"
              >
                Restaurant empfehlen
              </Link>
              <button
                type="button"
                onClick={() => {
                  document.querySelector("footer")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-cream text-forest border border-forest/20 px-6 py-3 text-xs sm:text-sm font-bold hover:bg-[#eadfce] transition"
              >
                Benachrichtigt werden
              </button>
            </div>
          </div>
        ) : filteredVendors.length === 0 ? (
          <div className="mx-auto max-w-md text-center py-16">
            <div className="mx-auto h-16 w-16 grid place-items-center rounded-full bg-[#eadfce] text-[#b28a3c]">
              <UtensilsCrossed className="h-7 w-7" />
            </div>
            <h3 className="mt-5 font-display text-2xl text-forest">Keine Restaurants gefunden</h3>
            <p className="mt-2 text-sm text-forest/70">
              Versuche eine andere Suche oder passe deine Filter an.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setDietFilter("all");
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream text-forest border border-[#eadfce] px-5 py-2.5 text-sm font-semibold hover:bg-[#eadfce]"
            >
              <X className="h-4 w-4" /> Filter zurücksetzen
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVendors.map((v: any) => (
              <Link
                key={v.id}
                to="/restaurant/$slug"
                params={{ slug: v.slug || v.id }}
                onClick={() => {
                  try {
                    window.sessionStorage?.setItem(
                      `speisely_ref_${v.slug || v.id}`,
                      "speisely_marketplace",
                    );
                  } catch {
                    // ignore storage unavailable
                  }
                }}
                className="group flex flex-col surface-card p-3 transition hover:shadow-md hover:ring-[#b28a3c]/30 rounded-2xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest/5 rounded-xl">
                  {v.banner_image_url || v.logo_url ? (
                    <img
                      src={v.banner_image_url || v.logo_url}
                      alt={v.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-forest/20">
                      <UtensilsCrossed className="h-10 w-10" />
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    <div className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-forest shadow-sm backdrop-blur-md">
                      <MapPin className="h-3 w-3" /> {v.city}
                    </div>
                  </div>
                </div>
                <div className="mt-4 px-1 pb-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg text-forest line-clamp-1">{v.name}</h3>
                  </div>
                  <p className="mt-1 text-sm text-forest/70 line-clamp-1">
                    {v.cuisine_type || "Restaurant"}
                  </p>

                  <div className="mt-4 flex items-center gap-4 text-sm text-forest/80 border-t border-forest/10 pt-3">
                    <div className="flex items-center gap-1">
                      <span className="font-semibold">
                        {v.min_order_amount
                          ? `ab ${v.min_order_amount}€`
                          : "Kein Mindestbestellwert"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* SEO Text Hydration */}
      {((seoData as any)?.intro_md || seoData?.content) && (
        <section className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
          <div
            className="prose prose-lg prose-forest max-w-none prose-headings:font-display whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: (seoData as any).intro_md || seoData.content }}
          />
        </section>
      )}

      {/* FAQ Section */}
      {seoData?.faq_md && (
        <section className="mx-auto max-w-4xl px-4 sm:px-6 py-8 border-t border-forest/10">
          <h2 className="font-display text-3xl text-forest mb-6">Häufig gestellte Fragen (FAQ)</h2>
          <div
            className="prose prose-forest max-w-none whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: seoData.faq_md }}
          />
        </section>
      )}

      {/* Available Delivery Areas Section */}
      {deliveryAreasList.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 sm:px-6 py-12 border-t border-forest/10">
          <h2 className="font-display text-2xl text-forest mb-4">Available Delivery Areas</h2>
          <div className="flex flex-wrap gap-2">
            {deliveryAreasList.map((area: string, idx: number) => (
              <span
                key={idx}
                className="bg-cream/45 border border-[#eadfce]/30 rounded-lg px-3 py-1.5 text-xs text-forest font-medium"
              >
                📍 {area}
              </span>
            ))}
          </div>
        </section>
      )}
      {/* City Cross-Linking Hub (pSEO equity & cross-vertical discovery) */}
      <CityCrossLinks
        cityName={location.name}
        citySlug={toAsciiCitySlug(location.slug || location.name)}
        currentVertical="restaurant"
      />
    </SiteShell>
  );
}
