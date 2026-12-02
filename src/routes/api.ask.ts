import { createFileRoute } from "@tanstack/react-router";
import { getCaterers, type Caterer } from "@/data/caterers";
import { getRestaurants, type Restaurant } from "@/data/restaurants";
import { getPlanners, type Planner } from "@/data/planners";
import { isGonePath } from "@/lib/seo/gone";

const BASE_URL = "https://speisely.de";
const CORS_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

interface AskParams {
  query: string;
  city?: string;
  diet?: string;
  guests?: number;
  maxPricePerPerson?: number;
  category?: "catering" | "restaurant" | "planner" | "all";
  limit: number;
}

interface NlWebResultItem {
  url: string;
  name: string;
  site: string;
  category: "catering" | "restaurant" | "planner";
  score: number;
  description: string;
  schema_object: Record<string, unknown>;
}

const KNOWN_CITIES = [
  "berlin",
  "muenchen",
  "münchen",
  "munich",
  "hamburg",
  "frankfurt",
  "koeln",
  "köln",
  "cologne",
  "duesseldorf",
  "düsseldorf",
  "moenchengladbach",
  "mönchengladbach",
  "stuttgart",
  "leipzig",
  "dresden",
  "nuernberg",
  "nürnberg",
  "mannheim",
  "karlsruhe",
  "freiburg",
  "wiesbaden",
  "kassel",
  "dortmund",
  "essen",
  "augsburg",
];

function normalizeFolded(str: string): string {
  return str
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/munich/g, "muenchen")
    .replace(/cologne/g, "koeln");
}

function toAbsoluteUrl(img?: string | null): string | undefined {
  if (!img || typeof img !== "string") return undefined;
  const trimmed = img.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("https://")) return trimmed;
  if (trimmed.startsWith("/")) return `${BASE_URL}${trimmed}`;
  return undefined;
}

function mapDietaryUris(dietary: string[] = []): string[] {
  const joined = normalizeFolded(dietary.join(" "));
  const uris: string[] = [];
  if (joined.includes("halal")) uris.push("https://schema.org/HalalDiet");
  if (joined.includes("vegan")) uris.push("https://schema.org/VeganDiet");
  if (joined.includes("vegetar")) uris.push("https://schema.org/VegetarianDiet");
  if (joined.includes("gluten")) uris.push("https://schema.org/GlutenFreeDiet");
  return uris;
}

function parseQuerySignals(raw: AskParams): AskParams {
  const qFolded = normalizeFolded(raw.query || "");
  let detectedCity = raw.city ? normalizeFolded(raw.city) : undefined;
  if (!detectedCity) {
    for (const c of KNOWN_CITIES) {
      const cf = normalizeFolded(c);
      if (qFolded.includes(cf)) {
        detectedCity = cf;
        break;
      }
    }
  }

  let detectedDiet = raw.diet ? normalizeFolded(raw.diet) : undefined;
  if (!detectedDiet) {
    if (qFolded.includes("halal")) detectedDiet = "halal";
    else if (qFolded.includes("vegan")) detectedDiet = "vegan";
    else if (qFolded.includes("vegetar")) detectedDiet = "vegetar";
  }

  let guests = raw.guests;
  if (!guests) {
    const guestMatch = qFolded.match(/\b(\d{1,5})\s*(?:personen|pers|guests|gaeste|leute|pax)\b/);
    if (guestMatch) guests = Number(guestMatch[1]);
  }

  let maxPrice = raw.maxPricePerPerson;
  if (!maxPrice) {
    const priceMatch = qFolded.match(
      /(?:unter|bis|max|<|under|below)\s*(?:eur|€)?\s*(\d+(?:[.,]\d+)?)\s*(?:eur|€)?/,
    );
    if (priceMatch) maxPrice = Number(priceMatch[1].replace(",", "."));
  }

  let category = raw.category || "all";
  if (category === "all" && qFolded) {
    if (
      qFolded.includes("planner") ||
      qFolded.includes("eventplaner") ||
      qFolded.includes("hochzeitsplaner")
    ) {
      category = "planner";
    } else if (
      qFolded.includes("restaurant") ||
      qFolded.includes("lieferservice") ||
      qFolded.includes("essen bestellen")
    ) {
      category = "restaurant";
    } else if (
      qFolded.includes("cater") ||
      qFolded.includes("buffet") ||
      qFolded.includes("fingerfood") ||
      qFolded.includes("bbq")
    ) {
      category = "catering";
    }
  }

  return {
    ...raw,
    city: detectedCity,
    diet: detectedDiet,
    guests,
    maxPricePerPerson: maxPrice,
    category,
  };
}

const REGION_ALIASES: Record<string, string[]> = {
  nrw: [
    "koeln",
    "duesseldorf",
    "moenchengladbach",
    "dortmund",
    "essen",
    "solingen",
    "bonn",
    "wuppertal",
  ],
  "nordrhein-westfalen": [
    "koeln",
    "duesseldorf",
    "moenchengladbach",
    "dortmund",
    "essen",
    "solingen",
    "bonn",
  ],
  bayern: ["muenchen", "nuernberg", "augsburg"],
  deutschlandweit: KNOWN_CITIES.map((c) => normalizeFolded(c)),
};

function matchesCityArea(foldedText: string, targetCity: string): boolean {
  if (foldedText.includes(targetCity)) return true;
  for (const [regionKey, coveredCities] of Object.entries(REGION_ALIASES)) {
    if (foldedText.includes(regionKey) && coveredCities.includes(targetCity)) {
      return true;
    }
  }
  return false;
}

function scoreTextMatch(haystack: string, tokens: string[], city?: string, diet?: string): number {
  const folded = normalizeFolded(haystack);
  let score = 0.25;
  if (city && matchesCityArea(folded, city)) score += 0.35;
  if (diet && folded.includes(diet)) score += 0.25;
  if (tokens.length > 0) {
    let matched = 0;
    for (const t of tokens) {
      if (t.length >= 2 && folded.includes(t)) matched++;
    }
    score += Math.min(0.4, (matched / tokens.length) * 0.4);
  }
  return Math.min(0.99, Number(score.toFixed(2)));
}

function buildCatererItem(c: Caterer, tokens: string[], params: AskParams): NlWebResultItem | null {
  const slug = c.slug || c.id;
  const routePath = `/catering/${slug}`;
  if (!slug || isGonePath(routePath)) return null;

  if (params.maxPricePerPerson && c.perPerson > 0 && c.perPerson > params.maxPricePerPerson) {
    return null;
  }
  if (params.guests && c.minGuests > 0 && c.minGuests > params.guests) {
    return null;
  }

  const combinedText = [
    c.name,
    c.area,
    c.address,
    c.tagline.de,
    c.tagline.en,
    ...c.tags,
    ...c.dietary,
  ].join(" ");
  const foldedCombined = normalizeFolded(combinedText);
  if (params.city && !matchesCityArea(foldedCombined, params.city)) {
    return null;
  }
  if (params.diet && !foldedCombined.includes(params.diet)) {
    return null;
  }

  const canonicalUrl = `${BASE_URL}${routePath}`;
  const imgUrl = toAbsoluteUrl(c.img);
  const dietUris = mapDietaryUris([...c.dietary, ...c.tags]);

  const schemaObj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FoodService",
    "@id": `${canonicalUrl}#service`,
    name: c.name,
    url: canonicalUrl,
    ...(imgUrl ? { image: imgUrl } : {}),
    description: c.tagline.de || c.about.de.slice(0, 220),
    areaServed: c.area,
    currenciesAccepted: "EUR",
    ...(c.perPerson > 0
      ? { priceRange: `ab ${c.perPerson.toFixed(2).replace(".", ",")} € pro Person` }
      : {}),
    ...(dietUris.length > 0 ? { suitableForDiet: dietUris } : {}),
    ...(c.perPerson > 0
      ? {
          makesOffer: {
            "@type": "Offer",
            priceCurrency: "EUR",
            price: c.perPerson.toFixed(2),
            eligibleQuantity:
              c.minGuests > 0 ? { "@type": "QuantitativeValue", minValue: c.minGuests } : undefined,
          },
        }
      : {}),
    ...(c.rating > 0 && c.reviewCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: c.rating,
            reviewCount: c.reviewCount,
          },
        }
      : {}),
  };

  return {
    url: canonicalUrl,
    name: c.name,
    site: "speisely.de",
    category: "catering",
    score: scoreTextMatch(combinedText, tokens, params.city, params.diet),
    description: c.tagline.de || c.about.de.slice(0, 200),
    schema_object: schemaObj,
  };
}

function buildRestaurantItem(
  r: Restaurant,
  tokens: string[],
  params: AskParams,
): NlWebResultItem | null {
  const slug = r.slug || r.id;
  const routePath = `/restaurant/${slug}`;
  if (!slug || isGonePath(routePath)) return null;

  const combinedText = [r.name, r.area, r.address, r.about.de, r.about.en, ...r.tags].join(" ");
  const foldedCombined = normalizeFolded(combinedText);
  if (params.city && !matchesCityArea(foldedCombined, params.city)) return null;
  if (params.diet && !foldedCombined.includes(params.diet)) return null;

  const canonicalUrl = `${BASE_URL}${routePath}`;
  const imgUrl = toAbsoluteUrl(r.img);

  return {
    url: canonicalUrl,
    name: r.name,
    site: "speisely.de",
    category: "restaurant",
    score: scoreTextMatch(combinedText, tokens, params.city, params.diet),
    description: r.about.de.slice(0, 200) || r.tags.join(", "),
    schema_object: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "@id": `${canonicalUrl}#restaurant`,
      name: r.name,
      url: canonicalUrl,
      ...(imgUrl ? { image: imgUrl } : {}),
      servesCuisine: r.tags,
      areaServed: r.area,
      currenciesAccepted: "EUR",
      potentialAction: {
        "@type": "OrderAction",
        target: canonicalUrl,
      },
    },
  };
}

function buildPlannerItem(p: Planner, tokens: string[], params: AskParams): NlWebResultItem | null {
  const slug = p.slug || p.id;
  const routePath = `/planner/${slug}`;
  if (!slug || isGonePath(routePath)) return null;

  const combinedText = [
    p.name,
    p.area || "",
    p.address || "",
    p.tagline.de,
    p.tagline.en,
    p.cat,
  ].join(" ");
  if (params.city && !matchesCityArea(normalizeFolded(combinedText), params.city)) return null;

  const canonicalUrl = `${BASE_URL}${routePath}`;
  const imgUrl = toAbsoluteUrl(p.img);

  return {
    url: canonicalUrl,
    name: p.name,
    site: "speisely.de",
    category: "planner",
    score: scoreTextMatch(combinedText, tokens, params.city, params.diet),
    description: p.tagline.de || p.about.de.slice(0, 200),
    schema_object: {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${canonicalUrl}#planner`,
      name: p.name,
      url: canonicalUrl,
      ...(imgUrl ? { image: imgUrl } : {}),
      areaServed: p.area || "Deutschland",
      ...(p.rating > 0 && p.reviewCount > 0
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: p.rating,
              reviewCount: p.reviewCount,
            },
          }
        : {}),
    },
  };
}

async function handleAsk(rawParams: AskParams): Promise<Response> {
  const params = parseQuerySignals(rawParams);
  const tokens = normalizeFolded(params.query || "")
    .split(/\s+/)
    .filter(
      (t) =>
        t.length >= 2 &&
        !["fuer", "mit", "und", "oder", "in", "der", "die", "das", "for", "with"].includes(t),
    );

  const [caterers, restaurants, planners] = await Promise.all([
    params.category === "all" || params.category === "catering"
      ? getCaterers()
      : Promise.resolve([]),
    params.category === "all" || params.category === "restaurant"
      ? getRestaurants()
      : Promise.resolve([]),
    params.category === "all" || params.category === "planner"
      ? getPlanners()
      : Promise.resolve([]),
  ]);

  const items: NlWebResultItem[] = [];
  for (const c of caterers) {
    const mapped = buildCatererItem(c, tokens, params);
    if (mapped) items.push(mapped);
  }
  for (const r of restaurants) {
    const mapped = buildRestaurantItem(r, tokens, params);
    if (mapped) items.push(mapped);
  }
  for (const p of planners) {
    const mapped = buildPlannerItem(p, tokens, params);
    if (mapped) items.push(mapped);
  }

  items.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  const bounded = items.slice(0, params.limit);

  const responseBody = {
    query_id: `nlweb-${crypto.randomUUID()}`,
    protocol: "NLWeb/1.0",
    provider: "Speisely Marketplace",
    query: params.query,
    filters: {
      category: params.category,
      city: params.city || null,
      diet: params.diet || null,
      guests: params.guests || null,
      maxPricePerPersonEur: params.maxPricePerPerson || null,
    },
    totalResults: bounded.length,
    results: bounded,
  };

  return new Response(JSON.stringify(responseBody, null, 2), {
    headers: {
      ...CORS_HEADERS,
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=3600",
    },
  });
}

export const Route = createFileRoute("/api/ask")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS_HEADERS }),
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const query = (url.searchParams.get("query") || url.searchParams.get("q") || "").trim();
        const city = url.searchParams.get("city")?.trim() || undefined;
        const diet = url.searchParams.get("diet")?.trim() || undefined;
        const guestsRaw = Number(url.searchParams.get("guests"));
        const maxPriceRaw = Number(url.searchParams.get("maxPricePerPerson"));
        const limitRaw = Number(url.searchParams.get("limit"));
        const catParam = url.searchParams.get("category");
        const category =
          catParam === "catering" || catParam === "restaurant" || catParam === "planner"
            ? catParam
            : "all";

        return handleAsk({
          query,
          city,
          diet,
          guests: Number.isFinite(guestsRaw) && guestsRaw > 0 ? guestsRaw : undefined,
          maxPricePerPerson:
            Number.isFinite(maxPriceRaw) && maxPriceRaw > 0 ? maxPriceRaw : undefined,
          category,
          limit: Number.isFinite(limitRaw) && limitRaw > 0 ? Math.min(limitRaw, 25) : 10,
        });
      },
      POST: async ({ request }) => {
        const body = (await request.json().catch(() => ({}))) as Partial<AskParams>;
        const limitRaw = Number(body.limit);
        const category =
          body.category === "catering" ||
          body.category === "restaurant" ||
          body.category === "planner"
            ? body.category
            : "all";

        return handleAsk({
          query: typeof body.query === "string" ? body.query.trim() : "",
          city: typeof body.city === "string" ? body.city.trim() : undefined,
          diet: typeof body.diet === "string" ? body.diet.trim() : undefined,
          guests: typeof body.guests === "number" && body.guests > 0 ? body.guests : undefined,
          maxPricePerPerson:
            typeof body.maxPricePerPerson === "number" && body.maxPricePerPerson > 0
              ? body.maxPricePerPerson
              : undefined,
          category,
          limit: Number.isFinite(limitRaw) && limitRaw > 0 ? Math.min(limitRaw, 25) : 10,
        });
      },
    },
  },
});
