/**
 * Speisely — Modular Query Fan-Out & OfferCatalog Schema Builder
 *
 * Pre-built, strictly typed Schema.org JSON-LD builders for Caterer Storefronts
 * and Halal Catering vertical landing pages.
 *
 * Activation schedule:
 * - Ready to wire into src/routes/catering.$slug.tsx and src/routes/catering.halal.tsx
 *   once the active December 2026 Core Update & 7-Day Anti-Churn Gate closes (2026-12-08+).
 * - Never fabricates prices: Offer/UnitPriceSpecification is omitted when price_cents <= 0.
 */

export interface CateringMenuSchemaItem {
  name: string;
  description?: string;
  category?: string;
  price_cents?: number;
  unit?: string;
  serves?: number;
}

export interface CatererSchemaInput {
  name: string;
  canonicalUrl: string;
  imageUrl?: string | null;
  city: string;
  streetAddress?: string;
  postalCode?: string;
  phone?: string;
  perPersonEur?: number;
  minGuests?: number;
  dietaryTags?: string[];
  knowsAbout?: string[];
  offerSummary?: string;
  menuItems?: CateringMenuSchemaItem[];
  reviews?: { avgOverall: number; count: number } | null;
}

export function mapDietaryToSchemaUris(tags: string[] = []): string[] {
  const joined = tags.join(" ").toLowerCase();
  const uris: string[] = [];
  if (joined.includes("halal")) uris.push("https://schema.org/HalalDiet");
  if (joined.includes("vegan")) uris.push("https://schema.org/VeganDiet");
  if (joined.includes("vegetar")) uris.push("https://schema.org/VegetarianDiet");
  if (joined.includes("gluten")) uris.push("https://schema.org/GlutenFreeDiet");
  return uris;
}

export function buildCatererFoodServiceJsonLd(input: CatererSchemaInput): Record<string, unknown> {
  const dietUris = mapDietaryToSchemaUris(input.dietaryTags);
  const pricedItems = (input.menuItems || []).filter((m) => (m.price_cents || 0) > 0).slice(0, 12);
  const allMenuNames = (input.menuItems || []).slice(0, 12);

  const catalogEntries = (pricedItems.length > 0 ? pricedItems : allMenuNames).map((item) => {
    const priceCents = item.price_cents || 0;
    return {
      "@type": "Offer",
      itemOffered: {
        "@type": "MenuItem",
        name: item.name,
        ...(item.description ? { description: item.description } : {}),
        ...(dietUris.length > 0 ? { suitableForDiet: dietUris } : {}),
      },
      ...(priceCents > 0
        ? {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: (priceCents / 100).toFixed(2),
              priceCurrency: "EUR",
              ...(item.unit ? { unitText: item.unit } : {}),
            },
          }
        : {}),
    };
  });

  const basePerPerson =
    input.perPersonEur && input.perPersonEur > 0
      ? `ab ${input.perPersonEur.toFixed(2).replace(".", ",")} € pro Person`
      : "€€";

  return {
    "@context": "https://schema.org",
    "@type": "FoodService",
    "@id": `${input.canonicalUrl}#foodservice`,
    name: input.name,
    url: input.canonicalUrl,
    ...(input.imageUrl ? { image: input.imageUrl } : {}),
    address: {
      "@type": "PostalAddress",
      ...(input.streetAddress ? { streetAddress: input.streetAddress } : {}),
      addressLocality: input.city,
      ...(input.postalCode ? { postalCode: input.postalCode } : {}),
      addressCountry: "DE",
    },
    priceRange: basePerPerson,
    currenciesAccepted: "EUR",
    ...(input.phone ? { telephone: input.phone } : {}),
    ...(dietUris.length > 0 ? { suitableForDiet: dietUris } : {}),
    areaServed: [
      { "@type": "City", name: input.city },
      {
        "@type": "AdministrativeArea",
        name: `${input.city} und Metropolregion (alle Bezirke & Umland)`,
      },
    ],
    ...(input.knowsAbout && input.knowsAbout.length > 0 ? { knowsAbout: input.knowsAbout } : {}),
    ...(catalogEntries.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${input.name} Catering Menü & Pakete`,
            itemListElement: catalogEntries,
          },
        }
      : {}),
    ...(input.offerSummary
      ? {
          makesOffer: {
            "@type": "Offer",
            description: input.offerSummary,
            ...(input.perPersonEur && input.perPersonEur > 0
              ? {
                  price: input.perPersonEur.toFixed(2),
                  priceCurrency: "EUR",
                }
              : {}),
          },
        }
      : {}),
    ...(input.reviews && input.reviews.count > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: input.reviews.avgOverall,
            reviewCount: input.reviews.count,
          },
        }
      : {}),
  };
}

export function buildHalalCateringJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://speisely.de/catering/halal#service",
        name: "100% Zertifiziertes Halal Catering Service",
        serviceType: "Halal Event & Business Catering",
        provider: {
          "@type": "Organization",
          "@id": "https://speisely.de/#organization",
          name: "Speisely",
          url: "https://speisely.de",
        },
        areaServed: [
          { "@type": "City", name: "Berlin" },
          { "@type": "City", name: "München" },
          { "@type": "City", name: "Frankfurt" },
          { "@type": "City", name: "Köln" },
          { "@type": "Country", name: "DE" },
        ],
        offers: {
          "@type": "Offer",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: "18.50",
            priceCurrency: "EUR",
            unitText: "pro Person",
          },
        },
        description:
          "100% zertifiziertes Halal Catering: Karachi Biryani Degs, Holzkohle-BBQ & Business-Fingerfood ab 18,50 € p.P. für Firmenfeiern, Iftar & Hochzeiten.",
      },
      {
        "@type": "FAQPage",
        "@id": "https://speisely.de/catering/halal#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Wie garantiert Speisely 100% Halal-Qualität beim Catering?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Unsere geprüften Halal-Caterer arbeiten mit dokumentierter Herkunft, zertifiziertem Halal-Fleisch und getrennten Zubereitungsabläufen — ideal für gemischte Teams, Firmenfeiern und muslimische Hochzeiten.",
            },
          },
          {
            "@type": "Question",
            name: "Was kostet zertifiziertes Halal Catering pro Person in Deutschland?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Halal-Buffets und Karachi Biryani Degs starten ab 18,50 € pro Person; gehobene Live-BBQ- und Hochzeitsmenüs liegen je nach Gangzahl und Personalaufwand bei 24,00 € bis 45,00 € pro Person.",
            },
          },
          {
            "@type": "Question",
            name: "Können Halal-Buffets auch vegetarisch und vegan kombiniert werden?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ja. Alle Halal-Partner auf Speisely kombinieren Halal-Hauptspeisen mit separat angerichteten vegetarischen und veganen Meze-, Reis- und Gemüsegerichten für inklusive Firmenevents.",
            },
          },
        ],
      },
    ],
  };
}
