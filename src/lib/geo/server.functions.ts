/* eslint-disable @typescript-eslint/no-explicit-any */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { toAsciiCitySlug } from "@/data/geo/taxonomy";

const CORE_GEO_HUBS = [
  { slug: "berlin", label: "Berlin" },
  { slug: "muenchen", label: "München" },
  { slug: "hamburg", label: "Hamburg" },
  { slug: "koeln", label: "Köln" },
  { slug: "frankfurt", label: "Frankfurt" },
  { slug: "duesseldorf", label: "Düsseldorf" },
  { slug: "moenchengladbach", label: "Mönchengladbach" },
] as const;

const ASCII_CITY_DISPLAY: Record<string, string> = {
  muenchen: "München",
  koeln: "Köln",
  duesseldorf: "Düsseldorf",
  moenchengladbach: "Mönchengladbach",
  nuernberg: "Nürnberg",
  wuerzburg: "Würzburg",
  muenster: "Münster",
  luebeck: "Lübeck",
  saarbruecken: "Saarbrücken",
  osnabrueck: "Osnabrück",
  muelheim: "Mülheim",
};

const geoPageCache = new Map<string, { data: any; timestamp: number }>();
const GEO_PAGE_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes TTL

export const getGeoPageData = createServerFn({ method: "GET" })
  .validator(
    z.object({
      role: z.enum(["restaurants", "caterer", "planner"]),
      citySlug: z.string(),
    }),
  )
  .handler(async ({ data }) => {
    const asciiSlug = toAsciiCitySlug(data.citySlug);
    const cacheKey = `${data.role}:${asciiSlug}`;
    const cached = geoPageCache.get(cacheKey);
    const now = Date.now();
    if (cached && now - cached.timestamp < GEO_PAGE_CACHE_TTL_MS) {
      return cached.data;
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const displayName =
      ASCII_CITY_DISPLAY[asciiSlug] ||
      data.citySlug
        .split("-")
        .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

    // 1. Location Lookup (check both display umlaut name and hyphenated name)
    const { data: location, error: locErr } = await supabaseAdmin
      .from("german_locations")
      .select("*")
      .or(`name.ilike.${displayName},name.ilike.${data.citySlug.replace(/-/g, " ")}`)
      .limit(1)
      .maybeSingle();

    // locationObj fallback used only for confirmed hubs / supply cities or DB lookup errors.
    let locationObj = location;
    if (!locationObj) {
      locationObj = {
        id: asciiSlug,
        name: displayName,
        state: "Deutschland",
        postal_code: null,
        type: null,
        lat: null,
        lng: null,
      } as any;
    }

    // 2. SEO Content Lookup (check ASCII slug first, then umlaut slug)
    const expectedSlug = `${data.role}/ort/${asciiSlug}`;
    const altSlug = `${data.role}/ort/${displayName.toLowerCase().replace(/\s+/g, "-")}`;
    let seoData: any = null;
    try {
      const { data: seo } = await supabaseAdmin
        .from("seo_content_pages")
        .select("*")
        .in("slug", expectedSlug === altSlug ? [expectedSlug] : [expectedSlug, altSlug])
        .eq("status", "published")
        .limit(1)
        .maybeSingle();
      seoData = seo;
    } catch {
      // SEO page lookup failed or not found, fall back cleanly
    }

    // 3. Vendor Lookup & Local Supply Tracking
    let vendors: any[] = [];
    let hasLocalVendors = false;
    try {
      if (data.role === "restaurants") {
        const { data: res } = await supabaseAdmin
          .from("restaurants")
          .select(
            "id, name, slug, logo_url, banner_image_url, cuisine_type, min_order_amount, delivery_fee, accepts_pickup, accepts_delivery, city, description, service_areas",
          )
          .eq("is_published", true)
          .ilike("city", `%${locationObj!.name}%`);
        vendors = res || [];

        if (vendors.length > 0) {
          hasLocalVendors = true;
        }

        const { fallbackRestaurants } = await import("@/data/restaurants");
        const localShowcase = fallbackRestaurants.filter(
          (fb) => fb.area && fb.area.toLowerCase().includes(locationObj!.name.toLowerCase()),
        );
        if (localShowcase.length > 0) {
          hasLocalVendors = true;
        }

        if (vendors.length === 0) {
          const { data: allRes } = await supabaseAdmin
            .from("restaurants")
            .select(
              "id, name, slug, logo_url, banner_image_url, cuisine_type, min_order_amount, delivery_fee, accepts_pickup, accepts_delivery, city, description, service_areas",
            )
            .eq("is_published", true)
            .limit(6);
          vendors = allRes || [];
        }

        if (vendors.length < 4) {
          const existingSlugs = new Set(vendors.map((v: any) => v.slug || v.id));
          for (const fb of fallbackRestaurants) {
            if (vendors.length >= 6) break;
            const slug = fb.slug || fb.id;
            if (!existingSlugs.has(slug)) {
              vendors.push({
                id: fb.id,
                name: fb.name,
                slug,
                logo_url: fb.logo || null,
                banner_image_url: fb.img,
                cuisine_type: fb.tags.slice(0, 2).join(" & "),
                min_order_amount: fb.minOrder,
                delivery_fee: parseFloat(fb.fee.replace(/[^0-9.]/g, "")) || 0,
                accepts_pickup: true,
                accepts_delivery: true,
                city: fb.area,
                description: fb.about.de,
                is_showcase: true,
              });
            }
          }
        }
      } else if (data.role === "caterer") {
        const { data: res } = await supabaseAdmin
          .from("caterers")
          .select(
            "id, name, slug, logo_url, banner_image_url, min_delivery_cents, delivery_fee_cents, city, description",
          )
          .ilike("city", `%${locationObj!.name}%`);
        vendors = res || [];
        if (vendors.length > 0) {
          hasLocalVendors = true;
        }

        // Ensure Kampala Rolex Germany is present for Munich & surrounding region
        const isMuenchen =
          /m[üu]nchen/i.test(locationObj!.name) ||
          (data.citySlug && /m[üu]nchen|muenchen/i.test(data.citySlug));
        if (isMuenchen) {
          hasLocalVendors = true;
          if (
            !vendors.some((v) => (v.slug || v.id || "").toLowerCase() === "kampala-rolex-germany")
          ) {
            vendors.unshift({
              id: "kampala-rolex-germany",
              name: "Kampala Rolex Germany",
              slug: "kampala-rolex-germany",
              logo_url: "/caterers/kampala-rolex-muenchen/logo.png",
              banner_image_url: "/caterers/kampala-rolex-muenchen/06_buffet_event_guests.jpg",
              min_delivery_cents: 25000,
              delivery_fee_cents: 0,
              city: "München",
              description:
                "Authentisches ugandisches & ostafrikanisches Catering mit Live-Rolex-Station & Buffet-Kultur in München.",
            });
          }
        }

        // Ensure Khan Baba Berlin is present for Berlin & surrounding capital region
        const isBerlin =
          /berlin/i.test(locationObj!.name) || (data.citySlug && /berlin/i.test(data.citySlug));
        if (isBerlin) {
          hasLocalVendors = true;
          if (!vendors.some((v) => (v.slug || v.id || "").toLowerCase() === "khan-baba")) {
            vendors.unshift({
              id: "khan-baba",
              name: "Khan Baba Berlin",
              slug: "khan-baba",
              logo_url: "/caterers/khan-baba/official_logo.webp",
              banner_image_url: "/caterers/khan-baba/01_hero_pakistani_buffet.webp",
              min_delivery_cents: 12000,
              delivery_fee_cents: 0,
              city: "Berlin",
              description:
                "Authentisches pakistanisches Catering, Karachi Biryani Degs & 100% Halal Buffets in ganz Berlin.",
            });
          }
        }

        if (vendors.length === 0) {
          const { data: allCat } = await supabaseAdmin
            .from("caterers")
            .select(
              "id, name, slug, logo_url, banner_image_url, min_delivery_cents, delivery_fee_cents, city, description",
            )
            .limit(6);
          vendors = allCat || [];
        }
      } else if (data.role === "planner") {
        const { data: res } = await supabaseAdmin
          .from("planners")
          .select(
            "id, name, slug, logo_url, banner_image_url, min_delivery_cents, delivery_fee_cents, city, description",
          )
          .ilike("city", `%${locationObj!.name}%`);
        vendors = res || [];
        if (vendors.length > 0) {
          hasLocalVendors = true;
        }

        if (vendors.length === 0) {
          const { data: allPlan } = await supabaseAdmin
            .from("planners")
            .select(
              "id, name, slug, logo_url, banner_image_url, min_delivery_cents, delivery_fee_cents, city, description",
            )
            .limit(6);
          vendors = allPlan || [];
        }
      }
    } catch (vErr) {
      console.error("Vendor fetch error in getGeoPageData:", vErr);
    }

    const supabaseBaseUrl = (process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || "")
      .trim()
      .replace(/\/+$/, "");

    const resolveStorefrontAsset = (raw?: string | null): string | null => {
      if (!raw) return raw ?? null;
      const trimmed = raw.trim();
      if (!trimmed) return null;
      if (
        trimmed.startsWith("http://") ||
        trimmed.startsWith("https://") ||
        trimmed.startsWith("/") ||
        trimmed.startsWith("data:")
      ) {
        return trimmed;
      }
      return supabaseBaseUrl
        ? `${supabaseBaseUrl}/storage/v1/object/public/storefront-assets/${trimmed}`
        : trimmed;
    };

    if (vendors.length > 0) {
      vendors = vendors.map((v) => ({
        ...v,
        logo_url: resolveStorefrontAsset(v.logo_url),
        banner_image_url: resolveStorefrontAsset(v.banner_image_url),
      }));
    }

    // 4. Quality Evaluation: Only index core strategic hubs OR cities with real local supply.
    // Return 404 (not cached) when an unknown slug is neither a DB German location, core/crosslink hub, SEO page, nor local vendor city.
    const isCoreHub = CORE_GEO_HUBS.some((h) => h.slug === asciiSlug);
    const isKnownSecondaryHub = asciiSlug === "stuttgart";
    if (
      !locErr &&
      !location &&
      !isCoreHub &&
      !isKnownSecondaryHub &&
      !seoData &&
      !hasLocalVendors
    ) {
      return {
        indexStatus: "404" as const,
        location: null,
        seoData: null,
        vendors: [],
        aggregateRating: null,
        stats: null,
      };
    }

    const indexStatus: "index" | "noindex" | "404" =
      hasLocalVendors || isCoreHub ? "index" : "noindex";

    // 5. Aggregate Rating
    // We will aggregate reviews for these specific vendors if we need to.
    let aggregateRating = null;

    if (vendors.length > 0) {
      const vendorIds = vendors.map((v) => v.id);
      let reviewTable = "";
      if (data.role === "restaurants") reviewTable = "restaurant_reviews";
      else if (data.role === "caterer") reviewTable = "caterer_reviews";
      else if (data.role === "planner") reviewTable = "planner_reviews";

      const { data: reviews } = await supabaseAdmin
        .from(reviewTable as "restaurant_reviews" | "caterer_reviews" | "planner_reviews")
        .select("overall_rating")
        .in(data.role === "restaurants" ? "restaurant_id" : "caterer_id", vendorIds)
        .eq("status", "published");

      if (reviews && reviews.length > 0) {
        const sum = (reviews as any[]).reduce((acc, r) => acc + (r.overall_rating || 0), 0);
        aggregateRating = {
          count: reviews.length,
          average: Math.round((sum / reviews.length) * 10) / 10,
        };
      }
    }

    let stats = null;
    if (data.role === "restaurants" && vendors.length > 0) {
      const minOrders = vendors
        .map((v) => Number(v.min_order_amount ?? 10))
        .filter((n) => !isNaN(n));
      const minOrderAvg =
        minOrders.length > 0
          ? Math.round(minOrders.reduce((a, b) => a + b, 0) / minOrders.length)
          : 10;

      const cuisinesMap: Record<string, number> = {};
      vendors.forEach((v) => {
        if (v.cuisine_type) {
          const type = v.cuisine_type.trim().toLowerCase();
          cuisinesMap[type] = (cuisinesMap[type] || 0) + 1;
        }
      });

      const popularCuisines = Object.entries(cuisinesMap)
        .sort((a, b) => b[1] - a[1])
        .map(([name]) => name);

      stats = {
        minOrderAverage: minOrderAvg,
        popularCuisines,
      };
    }

    const result = {
      indexStatus,
      location: locationObj,
      seoData,
      vendors,
      aggregateRating,
      stats,
    };
    geoPageCache.set(cacheKey, { data: result, timestamp: now });
    return result;
  });

let geoLocationsCache: { data: { path: string; label: string }[]; timestamp: number } | null = null;
const GEO_CACHE_TTL_MS = 3 * 60 * 1000; // 3 minutes TTL cache

export const getValidGeoLocations = createServerFn({ method: "GET" }).handler(async () => {
  const now = Date.now();
  if (geoLocationsCache && now - geoLocationsCache.timestamp < GEO_CACHE_TTL_MS) {
    return geoLocationsCache.data;
  }

  try {
    const fetchPromise = (async () => {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

      // 1. Fetch active cities that genuinely have published local supply per vertical
      const [
        { data: resCities },
        { data: catCities },
        { data: planCities },
        { fallbackRestaurants },
      ] = await Promise.all([
        supabaseAdmin.from("restaurants").select("city").eq("is_published", true),
        supabaseAdmin.from("caterers").select("city"),
        supabaseAdmin.from("planners").select("city"),
        import("@/data/restaurants"),
      ]);

      const validEntriesMap = new Map<string, { path: string; label: string }>();

      const addEntry = (vertical: "restaurant" | "catering" | "planner", rawCity: string) => {
        // Strip parentheticals/districts like "Berlin-Wedding" -> "Berlin" or "Mönchengladbach (Bettrath)" -> "Mönchengladbach"
        const baseCity = rawCity
          .split("(")[0]
          .split(",")[0]
          .replace(/^Berlin[- ].*/i, "Berlin")
          .replace(/^München[- ].*/i, "München")
          .replace(/^Hamburg[- ].*/i, "Hamburg")
          .replace(/^Köln[- ].*/i, "Köln")
          .replace(/^Frankfurt.*/i, "Frankfurt")
          .trim();
        const slug = toAsciiCitySlug(baseCity);
        if (!slug || slug === "deutschland" || slug === "germany" || slug === "ganz-deutschland") {
          return;
        }
        const path = `/${vertical}/ort/${slug}`;
        if (!validEntriesMap.has(path)) {
          const label = ASCII_CITY_DISPLAY[slug] || baseCity;
          validEntriesMap.set(path, { path, label });
        }
      };

      // Always include core strategic hubs across all verticals
      for (const c of CORE_GEO_HUBS) {
        addEntry("restaurant", c.slug);
        addEntry("catering", c.slug);
        addEntry("planner", c.slug);
      }

      // Include only non-hub cities where genuine local supply actually exists
      for (const r of resCities || []) {
        if (r.city) addEntry("restaurant", r.city);
      }
      for (const fb of fallbackRestaurants) {
        if (fb.area && !fb.area.includes(",")) {
          addEntry("restaurant", fb.area);
        }
      }
      for (const c of catCities || []) {
        if (c.city) addEntry("catering", c.city);
      }
      for (const p of planCities || []) {
        if (p.city) addEntry("planner", p.city);
      }

      const validEntries = Array.from(validEntriesMap.values());
      geoLocationsCache = { data: validEntries, timestamp: now };
      return validEntries;
    })();

    const timeoutPromise = new Promise<{ path: string; label: string }[]>((resolve) =>
      setTimeout(() => {
        console.warn("[getValidGeoLocations] Timeout fetching geo locations");
        resolve([]);
      }, 2500),
    );

    return await Promise.race([fetchPromise, timeoutPromise]);
  } catch (err) {
    console.error("Error in getValidGeoLocations:", err);
    return [];
  }
});
