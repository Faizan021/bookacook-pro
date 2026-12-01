export const EVENT_TYPES = [
  "hochzeit",
  "firmenevent",
  "geburtstag",
  "messe-event",
  "private-feier",
] as const;

export type EventType = typeof EVENT_TYPES[number];

export const isValidEventType = (slug: string): slug is EventType => {
  return EVENT_TYPES.includes(slug as EventType);
};

export const CATERING_CITIES = [
  "berlin",
  "hamburg",
  "muenchen",
  "koeln",
  "frankfurt",
] as const;

export type CateringCity = typeof CATERING_CITIES[number];

export const isValidCateringCity = (slug: string): slug is CateringCity => {
  return CATERING_CITIES.includes(slug as CateringCity);
};

export const isValidPlannerCity = isValidCateringCity;

/**
 * Normalizes a German city name or slug to canonical ASCII URL format
 * (e.g., "München" -> "muenchen", "Köln" -> "koeln", "Bad Homburg" -> "bad-homburg").
 */
export function toAsciiCitySlug(value: string): string {
  return (value || "")
    .trim()
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}
