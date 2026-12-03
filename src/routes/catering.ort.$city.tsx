import { createFileRoute, notFound, redirect, useRouter, Link } from "@tanstack/react-router";
import { getGeoPageData } from "@/lib/geo/server.functions";
import { toAsciiCitySlug } from "@/data/geo/taxonomy";
import { SiteShell } from "@/components/SiteShell";
import { CityCrossLinks } from "@/components/geo/CityCrossLinks";
import { CityAeoQuickFacts } from "@/components/geo/CityAeoQuickFacts";
import { QueryFanOutMesh } from "@/components/geo/QueryFanOutMesh";
import {
  MapPin,
  Star,
  ChevronRight,
  Search,
  ChefHat,
  X,
  Banknote,
  Sparkles,
  ShieldCheck,
  Clock,
  CheckCircle2,
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react";
import { LeadCaptureForm } from "@/components/vendor/LeadCaptureForm";
import { z } from "zod";
import { useState } from "react";

export const Route = createFileRoute("/catering/ort/$city")({
  validateSearch: z.object({
    sort: z.string().optional(),
    diet: z.string().optional(),
  }),
  loaderDeps: ({ search }) => search,
  loader: async ({ params, deps }) => {
    const asciiCity = toAsciiCitySlug(params.city);
    if (asciiCity && params.city !== asciiCity) {
      throw redirect({ href: `/catering/ort/${asciiCity}`, statusCode: 301 });
    }
    const data = await getGeoPageData({ data: { role: "caterer", citySlug: params.city } });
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

    const canonicalUrl = `https://speisely.de/catering/ort/${toAsciiCitySlug(location.name)}`;

    const candidateTitle = `Catering in ${location.name} – Angebote & Preise | Speisely`;
    const defaultTitle =
      candidateTitle.length <= 58 ? candidateTitle : `Catering in ${location.name} | Speisely`;
    const defaultDesc = `Finde & vergleiche die besten Caterer in ${location.name}: Buffets, Fingerfood & Business-Catering ab 14,90 € pro Person direkt unverbindlich anfragen.`;

    return {
      meta: [
        { title: seoData?.meta_title || defaultTitle },
        {
          name: "description",
          content: seoData?.meta_description || defaultDesc,
        },
        { name: "robots", content: finalIndexStatus },
        { property: "og:title", content: seoData?.meta_title || defaultTitle },
        {
          property: "og:description",
          content: seoData?.meta_description || defaultDesc,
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
                    name: "Catering",
                    item: "https://speisely.de/catering",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: `Catering in ${location.name}`,
                    item: canonicalUrl,
                  },
                ],
              },
              {
                "@type": "ItemList",
                name: `Top Caterer in ${location.name}`,
                description:
                  seoData?.meta_description ||
                  `Geprüfte Catering-Anbieter und Partyservices in ${location.name}`,
                url: canonicalUrl,
                numberOfItems: loaderData?.vendors?.length ?? 0,
                itemListElement: (loaderData?.vendors ?? []).map((v: any, i: number) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item: {
                    "@type": "FoodEstablishment",
                    name: v.business_name || v.name,
                    url: `https://speisely.de/catering/${v.slug || v.id}`,
                    image:
                      v.banner_image_url ||
                      v.logo_url ||
                      "https://speisely.de/images/office_catering_hero.webp",
                    address: {
                      "@type": "PostalAddress",
                      addressLocality: location.name,
                      addressCountry: "DE",
                    },
                  },
                })),
              },
              {
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: `Was kostet Catering in ${location.name} pro Person?`,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: `Fingerfood-Catering in ${location.name} beginnt ab ca. 14,50 € pro Person, Business Lunch Menüs liegen bei rund 18,50 € und warme Buffets ab 24,00 € bis 32,00 € pro Gast.`,
                    },
                  },
                  {
                    "@type": "Question",
                    name: `Wie viel Vorlaufzeit wird für Catering in ${location.name} benötigt?`,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: `Kostenlose Angebote erhalten Sie über Speisely meist innerhalb von 24 Stunden. Für kleinere Business-Lunch-Bestellungen genügt ein Vorlauf von 24 bis 48 Stunden, für größere Buffets ab 50 Personen werden 5 bis 7 Werktage empfohlen.`,
                    },
                  },
                  {
                    "@type": "Question",
                    name: `In welchem Umkreis um ${location.name} wird geliefert?`,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: `Verifizierte Caterer auf Speisely liefern im Umkreis von bis zu 80 km um ${location.name} in professionellen HACCP-zertifizierten Thermoboxen direkt an Ihre Eventlocation oder Ihr Büro.`,
                    },
                  },
                  {
                    "@type": "Question",
                    name: `Gibt es Halal-, vegane oder glutenfreie Catering-Optionen in ${location.name}?`,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: `Ja, über Speisely finden Sie in ${location.name} 100% Halal-zertifizierte, vegane, vegetarische sowie laktose- und glutenfreie Catering-Menüs mit transparenter Allergen-Kennzeichnung.`,
                    },
                  },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: GeoCateringPage,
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

const BERLIN_BEZIRKE = [
  "Mitte",
  "Wedding",
  "Kreuzberg",
  "Charlottenburg",
  "Friedenau",
  "Steglitz",
  "Schöneberg",
  "Neukölln",
  "Prenzlauer Berg",
  "Friedrichshain",
  "Pankow",
  "Spandau",
];

function GeoCateringPage() {
  const { location, seoData, vendors, aggregateRating, searchParams } =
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

  const isBerlin = /berlin/i.test(location.name);
  const isMuenchen = /m[üu]nchen/i.test(location.name);

  const filteredVendors = vendors.filter((v: any) => {
    const qLower = query.toLowerCase();
    const qMatch =
      !query ||
      v.name.toLowerCase().includes(qLower) ||
      (v.description && v.description.toLowerCase().includes(qLower)) ||
      (v.city && v.city.toLowerCase().includes(qLower));
    // Diet filtering usually relies on a `tags` array or similar, defaulting to true if none present in caterer
    const dMatch =
      currentDiet === "all" || (v.description && v.description.toLowerCase().includes(currentDiet));
    return qMatch && dMatch;
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seoData?.meta_title || `Catering in ${location.name}`,
    description: seoData?.meta_description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: filteredVendors.map((v: any, index: number) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "FoodEstablishment",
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

  const filters = [
    { id: "all", label: "Alle" },
    { id: "vegan", label: "Vegan" },
    { id: "vegetarian", label: "Vegetarisch" },
    { id: "buffet", label: "Buffet" },
    { id: "fingerfood", label: "Fingerfood" },
  ];

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
          <div className="flex items-center gap-2 text-sm text-[oklch(0.97_0.02_92)]/80 mb-6">
            <Link to="/catering" className="hover:text-white transition">
              Catering
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-medium">{location.name}</span>
          </div>

          <div className="max-w-2xl text-[oklch(0.97_0.02_92)]">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
              {seoData?.meta_title || `Catering in ${location.name}`}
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
                `Entdecke die besten Caterer in ${location.name} für dein nächstes Event.`}
            </p>
          </div>
        </div>
      </section>

      {/* Discovery & Filters */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 -mt-8 relative z-20">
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
          {filters.map((f) => (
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

        {/* Berlin Bezirke: 100% Stadtweite Liefergarantie ohne PLZ-Einschränkung */}
        {isBerlin && (
          <div className="mt-6 pt-5 border-t border-forest/10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#b28a3c]" />
                <span className="text-xs font-bold uppercase tracking-wider text-forest">
                  100% Stadtweite Liefergarantie — Alle Bezirke &amp; Berliner Umland
                </span>
              </div>
              <span className="text-[11px] text-forest/70 font-medium">
                Lieferung in alle PLZ-Zonen ohne Einschränkung
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {BERLIN_BEZIRKE.map((bezirk) => {
                const isActive = query.toLowerCase().includes(bezirk.toLowerCase());
                return (
                  <button
                    key={bezirk}
                    onClick={() => setQuery(isActive ? "" : bezirk)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer border ${
                      isActive
                        ? "bg-forest text-cream border-forest shadow-sm"
                        : "bg-white/80 hover:bg-forest/5 text-forest/80 border-forest/15"
                    }`}
                  >
                    {bezirk}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Vendor Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12">
        {/* AEO Fan-Out & Quick Answer Snippet Block */}
        <CityAeoQuickFacts cityName={location.name} />

        {/* Munich Spotlight: Kampala Rolex Germany */}
        {isMuenchen && (
          <div className="mb-10 rounded-3xl bg-forest p-6 sm:p-8 text-cream flex flex-col md:flex-row items-center gap-6 justify-between shadow-lg border border-forest/10 text-left">
            <div className="space-y-3 max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mint backdrop-blur-sm">
                <Sparkles className="h-3 w-3 fill-mint text-mint" /> München Highlight
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-mint font-bold">
                Kampala Rolex Germany – Live Street Food &amp; Buffets
              </h3>
              <p className="text-sm text-cream/80 leading-relaxed">
                Authentisches ostafrikanisches Catering mit Live-Rolex-Station, Chapman Mocktails,
                knusprigen Sambusas &amp; traditionellem Pilau Reis für Office-Events &amp; Feiern
                in ganz München.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/catering/$slug"
                  params={{ slug: "kampala-rolex-germany" }}
                  className="rounded-full bg-mint text-forest px-5 py-2.5 text-xs font-bold hover:bg-white transition shadow-sm inline-flex items-center gap-1.5"
                >
                  Kampala Rolex Menü ansehen <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/catering/rechner"
                  className="rounded-full border border-cream/20 bg-cream/10 hover:bg-cream/20 text-cream px-5 py-2.5 text-xs font-medium transition"
                >
                  Catering Budget berechnen
                </Link>
              </div>
            </div>
            <div className="w-full md:w-64 aspect-[4/3] rounded-2xl overflow-hidden shrink-0 border-2 border-white/10 shadow-md">
              <img
                src="/caterers/kampala-rolex-muenchen/06_buffet_event_guests.jpg"
                alt="Kampala Rolex Munich Catering Event"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        )}

        {vendors.length === 0 ? (
          <div className="space-y-12">
            {/* Benchmark Price Guide for City */}
            <div className="surface-card p-8 sm:p-10 rounded-3xl border border-forest/15 shadow-sm text-left">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-forest/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest/70 mb-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#b28a3c]" /> Orientierungswerte 2026
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest">
                    Catering Richtwerte & Preise in {location.name}
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-forest/70 bg-cream px-3.5 py-1.5 rounded-full border border-forest/10">
                  <Clock className="h-3.5 w-3.5 text-[#b28a3c]" /> Angebote in 24h
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                <div className="p-6 rounded-2xl bg-cream/30 border border-forest/10 flex flex-col justify-between hover:shadow-md transition">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-forest/60">
                      Business & Meetings
                    </span>
                    <h3 className="font-display text-lg font-bold text-forest">
                      Fingerfood & Platten
                    </h3>
                    <p className="text-xs text-forest/75 leading-relaxed">
                      Belegte Canapés, Mini-Wraps, herzhafte Spieße und frische Obstplatten. Ideal
                      für Konferenzen und Team-Meetings.
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-forest/10 flex items-baseline justify-between">
                    <span className="text-xs text-forest/60">Richtpreis ab</span>
                    <span className="text-xl font-bold text-forest">
                      14,90 € <span className="text-xs font-normal text-forest/60">/ Pers.</span>
                    </span>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-cream/50 border-2 border-[#b28a3c]/30 flex flex-col justify-between shadow-sm hover:shadow-md transition relative">
                  <div className="absolute -top-3 right-4 bg-[#b28a3c] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                    Beliebt
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#b28a3c]">
                      Office & Firmenevent
                    </span>
                    <h3 className="font-display text-lg font-bold text-forest">
                      Business Lunch Buffet
                    </h3>
                    <p className="text-xs text-forest/75 leading-relaxed">
                      2 warme Hauptgerichte (z.B. Geflügel & vegetarisch/vegan), Beilagen,
                      saisonales Salatbuffet und Dessert.
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-forest/10 flex items-baseline justify-between">
                    <span className="text-xs text-forest/60">Richtpreis ab</span>
                    <span className="text-xl font-bold text-forest">
                      22,50 € <span className="text-xs font-normal text-forest/60">/ Pers.</span>
                    </span>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-cream/30 border border-forest/10 flex flex-col justify-between hover:shadow-md transition">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-forest/60">
                      Exklusiv & Festlich
                    </span>
                    <h3 className="font-display text-lg font-bold text-forest">
                      Premium Event & Feier
                    </h3>
                    <p className="text-xs text-forest/75 leading-relaxed">
                      Mehrgängiges Menü oder Gala-Buffet inklusive Chafing Dishes, Warmhalteboxen
                      und optionalem Servicepersonal.
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-forest/10 flex items-baseline justify-between">
                    <span className="text-xs text-forest/60">Richtpreis ab</span>
                    <span className="text-xl font-bold text-forest">
                      38,00 € <span className="text-xs font-normal text-forest/60">/ Pers.</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-forest/70 border-t border-forest/10 pt-4">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#b28a3c]" /> 100% Kostenloser Service
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#b28a3c]" /> Unverbindliche Angebote
                </span>
                <span className="flex items-center gap-1.5">
                  <UtensilsCrossed className="h-4 w-4 text-[#b28a3c]" /> Halal, vegan & vegetarisch
                  verfügbar
                </span>
              </div>
            </div>

            {/* Concierge Lead Intake Form */}
            <div className="surface-card p-8 sm:p-12 rounded-3xl border border-[#b28a3c]/30 shadow-lg text-left">
              <div className="max-w-2xl mx-auto text-center space-y-3 mb-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E6B84A]/15 text-[#b28a3c] px-3.5 py-1 text-xs font-bold uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5" /> Speisely Concierge Service
                </div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-forest">
                  Kostenlose Catering-Angebote für {location.name}
                </h2>
                <p className="text-sm sm:text-base text-forest/75 leading-relaxed">
                  Sag uns, was du planst (Gästeanzahl, Datum, Budget). Wir kontaktieren verifizierte
                  Caterer mit garantierter Lieferung nach {location.name} und senden dir innerhalb
                  von 24 Stunden passende Angebote.
                </p>
              </div>

              <div className="max-w-xl mx-auto bg-white/80 p-6 sm:p-8 rounded-2xl border border-forest/10 shadow-sm">
                <LeadCaptureForm
                  defaultCity={location.name}
                  sourceRoute={`/catering/ort/${location.name.toLowerCase()}`}
                />
              </div>
            </div>

            {/* Regional Delivery Radius Notice */}
            <div className="rounded-2xl bg-forest/5 p-6 border border-forest/10 flex flex-col sm:flex-row items-center gap-4 text-left">
              <div className="h-12 w-12 rounded-xl bg-forest text-cream grid place-items-center shrink-0">
                <MapPin className="h-6 w-6 text-[#b28a3c]" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-forest text-sm">
                  Regionale Liefergarantie für {location.name}
                </h4>
                <p className="text-xs text-forest/70 leading-relaxed">
                  Unsere Partnerbetriebe liefern im Umkreis von bis zu 80 km frisch und pünktlich in
                  Thermoboxen direkt zu deiner Location, ins Büro oder zu deinem Festsaal in{" "}
                  {location.name} und Umland.
                </p>
              </div>
            </div>
          </div>
        ) : filteredVendors.length === 0 ? (
          <div className="mx-auto max-w-md text-center py-16">
            <div className="mx-auto h-16 w-16 grid place-items-center rounded-full bg-[#eadfce] text-[#b28a3c]">
              <ChefHat className="h-7 w-7" />
            </div>
            <h3 className="mt-5 font-display text-2xl text-forest">Keine Caterer gefunden</h3>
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
                to="/catering/$slug"
                params={{ slug: v.slug || v.id }}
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
                      <ChefHat className="h-10 w-10" />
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
                    {v.description || "Premium Catering"}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-forest/80 border-t border-forest/10 pt-3">
                    <div className="flex items-center gap-1">
                      <span className="font-semibold">
                        {v.min_delivery_cents
                          ? `ab ${(v.min_delivery_cents / 100).toFixed(2)}€`
                          : "Kein Mindestbestellwert"}
                      </span>
                    </div>
                    {v.delivery_fee_cents !== undefined && (
                      <div className="flex items-center gap-1 text-forest/60">
                        <Banknote className="w-3.5 h-3.5" />
                        <span>{(v.delivery_fee_cents / 100).toFixed(2)}€ Lieferung</span>
                      </div>
                    )}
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
      {/* Query Fan-Out Mesh & AEO Knowledge Hub */}
      <QueryFanOutMesh
        catererName={`Catering-Partner ${location.name}`}
        cityName={location.name}
        citySlug={toAsciiCitySlug(location.slug || location.name)}
        category="general"
      />

      {/* City Cross-Linking Hub (pSEO equity & cross-vertical discovery) */}
      <CityCrossLinks
        cityName={location.name}
        citySlug={toAsciiCitySlug(location.slug || location.name)}
        currentVertical="catering"
      />
    </SiteShell>
  );
}
