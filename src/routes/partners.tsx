import { createFileRoute, Link } from "@tanstack/react-router";

import { trackEvent } from "@/utils/posthog";

import { ArrowRight, Users, CalendarCheck, BarChart3 } from "lucide-react";

import { SiteShell } from "@/components/SiteShell";

import { useI18n } from "@/i18n/I18nProvider";

import { TrustSection } from "@/components/TrustSection";

import { RestaurantSavingsCalculator } from "@/components/RestaurantSavingsCalculator";
import { PartnerAeoShowcase } from "@/components/partners/PartnerAeoShowcase";

import capacity from "@/assets/capacity-diorama.jpg";

import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/partners")({
  validateSearch: (
    s: Record<string, unknown>,
  ): {
    claim?: string;
    city?: string;
  } => ({
    claim: typeof s.claim === "string" ? (s.claim as string) : undefined,
    city: typeof s.city === "string" ? (s.city as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Catering Plattform & Software für Caterer | Speisely" },

      {
        name: "description",

        content:
          "Werde Speisely Partner: Eigene Catering-Website, Online-Bestellsystem & Neukunden für Restaurants und Caterer ohne hohe Vermittlungsprovisionen.",
      },

      { property: "og:title", content: "Catering Plattform & Partner werden | Speisely" },

      {
        property: "og:description",

        content:
          "Wachse mit Speisely: Eigene Catering-Website, Online-Bestellsystem und Neukunden für Restaurants, Caterer und Eventplaner.",
      },

      { property: "og:url", content: "https://speisely.de/partners" },
    ],

    links: [{ rel: "canonical", href: "https://speisely.de/partners" }],

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: "Speisely Restaurant Direct Ordering & Webshop",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web, iOS, Android (PWA)",
              offers: [
                {
                  "@type": "Offer",
                  name: "Starter Flex (Restaurants)",
                  price: "0.00",
                  priceCurrency: "EUR",
                  description:
                    "0 € monatliche Grundgebühr, 5 % Provision auf erfolgreiche Direktbestellungen, 0 € Setup-Kosten.",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: "0.00",
                    priceCurrency: "EUR",
                    unitText: "MONTH",
                  },
                },
                {
                  "@type": "Offer",
                  name: "Pro Flatrate (Restaurants)",
                  price: "59.00",
                  priceCurrency: "EUR",
                  description:
                    "59 € monatliche Flatrate, 0 % Provision auf unbegrenzte Direktbestellungen, WhatsApp-Küchenbenachrichtigung und 1-Klick-Bondruck.",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: "59.00",
                    priceCurrency: "EUR",
                    unitText: "MONTH",
                  },
                },
                {
                  "@type": "Offer",
                  name: "Catering & Events Marktplatz",
                  price: "0.00",
                  priceCurrency: "EUR",
                  description:
                    "0 € monatliche Grundgebühr, 10 % Vermittlungsprovision nur bei bestätigter B2B- & Event-Buchung.",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: "0.00",
                    priceCurrency: "EUR",
                    unitText: "MONTH",
                  },
                },
              ],
              description:
                "Faires Bestell- und Event-System für die Gastronomie: Flexibler Einstieg ab 0 € oder 59 € Flatrate mit 0 % Provision auf Direktbestellungen, WhatsApp-Küchenbenachrichtigung und 100 % eigene Gastdaten.",
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Welche Preismodelle bietet Speisely für Restaurants an?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Speisely bietet Restaurants zwei transparente Modelle: 1) 'Starter Flex' mit 0 € monatlicher Grundgebühr und nur 5 % Provision pro Bestellung für einen völlig risikofreien Start. 2) 'Pro Flatrate' für 59 € pro Monat mit 0 % Provision auf unbegrenzte Direktbestellungen und 100 % Margenerhalt.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Welche Gebühren fallen für Caterer und Eventplaner an?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Für Caterer und Eventplaner gibt es keine monatliche Grundgebühr (0 €/Monat). Es fällt lediglich eine faire Erfolgsgebühr von 10 % bei bestätigter Vermittlung von Firmenfeiern, Hochzeiten oder B2B-Cateringaufträgen an.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Was unterscheidet Speisely von klassischen Lieferportalen?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Lieferportale verlangen 15 % bis 30 % Provision pro Bestellung und behalten die Kundendaten ein. Bei Speisely zahlen Gastronomen entweder 0 € Grundgebühr + 5 % oder eine transparente Flatrate von 59 €/Monat (0 % Provision), behalten 100 % ihrer Kundendaten und erhalten jede Bestellung direkt auf WhatsApp sowie per 1-Klick auf den vorhandenen Kassendrucker.",
                  },
                },
              ],
            },
          ],
        }),
      },
    ],
  }),

  component: Partners,
});

function Partners() {
  const { t, lang } = useI18n();
  const { claim, city } = Route.useSearch();

  return (
    <SiteShell>
      <section className="relative overflow-hidden min-h-screen flex items-center  pt-16 pb-24 lg:pt-20 lg:pb-36">
        {/* Cinematic Background */}

        <div className="absolute inset-0 z-0">
          <img
            src="/hero-cinematic.webp"

            alt="Partners Background"

            className="w-full h-full object-cover object-center scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/40" />

          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            {claim && (
              <div className="mb-6 rounded-2xl bg-emerald-950/85 border border-[#E6B84A]/50 p-4 text-white shadow-lg backdrop-blur-md">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#E6B84A]">
                  {lang === "de" ? "Profil-Übernahme" : "Official Profile Claim"}
                </div>
                <div className="font-display text-lg font-bold mt-0.5">
                  {claim} {city ? `(${city})` : ""}
                </div>
                <p className="text-xs text-white/80 mt-1">
                  {lang === "de"
                    ? "Starte jetzt die Registrierung und verwalte Direktbestellungen sowie Gruppen- & Catering-Anfragen ohne Portalprovision."
                    : "Complete onboarding now to manage direct orders, group dining, and catering inquiries with 0% commission."}
                </p>
              </div>
            )}

            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f2d896] mb-3 drop-shadow-md">
              {t("p.eyebrow")}
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-white/90 shadow-sm mb-6">
              <Sparkles className="h-3.5 w-3.5 text-[#b28a3c]" />

              {lang === "de" ? "Wachse mit Speisely" : "Grow with Speisely"}
            </span>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-[0.95] drop-shadow-sm"

              dangerouslySetInnerHTML={{ __html: t("p.title") }}
            />

            <p className="mt-6 text-lg text-white/80 max-w-lg leading-relaxed drop-shadow-sm">
              {t("p.subtitle")}
            </p>

            <Link
              to="/auth"

              search={{
                signup: "partner",
                message: undefined,
                logout: undefined,
                claim,
                city,
              }}

              onClick={() =>
                trackEvent("partner_cta_clicked", {
                  location: "partners_hero",

                  role: "restaurant_owner",
                })
              }

              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#b28a3c] text-white px-8 py-4 text-sm font-bold shadow-xl shadow-[#b28a3c]/20 transition-all hover:bg-[#9a7633] hover:scale-105"
            >
              {t("p.cta")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 aspect-[4/3] group">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1200&q=80"

              alt="Chef preparing food"

              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-transparent to-transparent opacity-60" />

            <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md rounded-xl p-3 shadow-xl border border-white/20 flex items-center gap-3">
              <div className="p-2 bg-[#b28a3c]/20 rounded-lg text-[#f2d896]">
                <Users className="h-5 w-5" />
              </div>

              <div className="text-[12px] font-bold text-white leading-none">
                <div>{lang === "de" ? "Neue Kunden" : "New Customers"}</div>

                <div className="text-[10px] text-white/60 font-medium mt-1">
                  {lang === "de" ? "Erreiche tausende Gäste" : "Reach thousands of guests"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google for Startups × Antler Social Proof Banner */}

      <section className="bg-[#fcfbf7] border-b border-forest/10 py-10 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-forest via-[#0a3520] to-forest p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-[#E6B84A]/30">
          <div className="flex items-center gap-5">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shadow-lg border border-white/20 shrink-0 bg-white p-1">
              <img
                src="/images/google-antler-immersion.webp"

                alt="Google for Startups Immersion EMEA powered by Antler"

                className="w-full h-full object-cover rounded-xl"

                width="96"

                height="96"
              />
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#E6B84A] text-forest mb-2">
                OFFIZIELL AUSGEWÄHLT · EMEA 2026
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Google for Startups Immersion · Powered by Antler
              </h3>

              <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-xl leading-relaxed">
                {lang === "de"
                  ? "Speisely wurde für das renommierte EMEA-Programm ausgewählt. Wir bauen modernste, provisionsfreie Bestell- und Eventtechnologie für Deutschlands Gastronomie."
                  : "Speisely was officially selected for the prestigious EMEA program, building next-generation 0% commission technology for hospitality."}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-center md:text-right">
            <span className="inline-block px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-[#E6B84A]">
              Phase 1: Selected
            </span>
          </div>
        </div>
      </section>

      {/* Trust & Advantages */}

      <TrustSection
        badgeText={lang === "de" ? "DEINE VORTEILE" : "YOUR ADVANTAGES"}

        headline={lang === "de" ? "Warum Partner werden?" : "Why become a partner?"}

        items={[
          {
            icon: Users,

            title: t("p.f1.title"),

            description: t("p.f1.body"),
          },

          {
            icon: CalendarCheck,

            title: t("p.f2.title"),

            description: t("p.f2.body"),
          },

          {
            icon: BarChart3,

            title: t("p.f3.title"),

            description: t("p.f3.body"),
          },
        ]}
      />

      {/* Interactive Savings Calculator (FoodAmigos & Lieferando Alternative) */}

      <section id="calculator" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        <RestaurantSavingsCalculator />
      </section>

      {/* AEO & AI Visibility Showcase */}
      <PartnerAeoShowcase />

      {/* Premium Pricing Section */}

      <section id="pricing" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-4xl sm:text-5xl text-forest">{t("p.f4.title")}</h2>
          <p className="mt-3 text-forest/70">
            {t(
              "Wähle das Modell, das am besten zu deinem Betrieb passt. Keine Einrichtungsgebühr, monatlich kündbar.",
              "Choose the model that fits your business best. No setup fees, cancel monthly.",
            )}
          </p>
          <div className="mt-6 p-4 rounded-xl bg-forest/5 border border-forest/15 text-xs text-forest/80 font-medium">
            📝{" "}
            {lang === "de"
              ? "Unverbindliche Interessensbekundung – es entsteht kein automatischer Vertrag. Wir prüfen alle Partner-Anfragen persönlich vor der Freischaltung."
              : "Non-binding expression of interest — no automatic contract. All partner requests are reviewed personally before activation."}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
          {/* Card 1: Starter Flex (Restaurants) */}
          <div className="surface-card overflow-hidden flex flex-col justify-between border-2 border-forest/15 hover:border-forest/30 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-8">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-forest/10 text-forest px-3 py-1 rounded-full">
                  {t("Starter Flex", "Starter Flex")}
                </span>
                <span className="text-xs text-forest/60 font-semibold">
                  {t("Für Restaurants & Imbisse", "For Restaurants & Bistros")}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl text-forest">
                {t("Starter Flex", "Starter Flex")}
              </h3>

              <p className="mt-2 text-sm text-forest/70 min-h-[40px] font-medium">
                {t(
                  "0 € monatlich · 5 % Provision. Null Fixkosten, kein finanzielles Risiko zum Einstieg.",
                  "0 € monthly · 5% commission. Zero fixed costs, no financial risk to start.",
                )}
              </p>

              <div className="mt-6 flex items-baseline">
                <span className="text-4xl font-bold font-display text-forest">0 €</span>
                <span className="text-forest/60 ml-2">/ {t("Monat", "month")}</span>
              </div>

              <div className="mt-4 inline-block text-xs font-bold text-forest bg-forest/5 px-3 py-1.5 rounded-lg border border-forest/15">
                ⚡ {t("5 % Provision · Keine Fixkosten", "5% Commission · Zero Fixed Costs")}
              </div>

              <ul className="mt-8 space-y-4 text-sm text-forest/80">
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "Nur 5 % Provision bei erfolgreicher Online-Bestellung",
                      "Only 5% commission on successful online orders",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "0 € Einrichtungsgebühr & keine monatliche Grundgebühr",
                      "0 € setup fee & zero monthly base fees",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "Eigene Website & PWA-Bestellshop unter speisely.de/ihr-name",
                      "Your branded website & PWA direct shop under speisely.de/your-name",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "100 % Kundendaten-Eigentum (Keine Weiterleitung an Konkurrenten)",
                      "100% customer data ownership (No poaching to competitors)",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "Sofortige Bestell-Benachrichtigung auf WhatsApp",
                      "Instant order notification on WhatsApp",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "Tischreservierungen & Chef's Special Überhang-Angebote inklusive",
                      "Table reservations & Chef's Special surplus food offers included",
                    )}
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-8 bg-cream/30 border-t border-[#eadfce]/30">
              <Link
                to="/auth"
                search={{
                  signup: "partner",
                  message: undefined,
                  logout: undefined,
                  claim,
                  city,
                }}
                onClick={() =>
                  trackEvent("partner_cta_clicked", {
                    location: "partners_restaurant_starter_card",
                    role: "restaurant_owner",
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest text-[oklch(0.97_0.02_92)] py-3.5 text-sm font-semibold hover:opacity-95 transition-opacity shadow-md"
              >
                {t("Kostenlos starten", "Start for Free")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Pro Flatrate (Restaurants - High Volume) */}
          <div className="surface-card overflow-hidden flex flex-col justify-between border-2 border-[#b28a3c] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative bg-gradient-to-b from-[#fcfbf7] to-white">
            <div className="p-8">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-[#b28a3c] text-white px-3 py-1 rounded-full shadow-sm">
                  ⭐ {t("Beliebt", "Most Popular")}
                </span>
                <span className="text-xs font-bold text-[#b28a3c]">
                  {t("0 % Provision", "0% Commission")}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl text-forest">
                {t("Pro Flatrate", "Pro Flatrate")}
              </h3>

              <p className="mt-2 text-sm text-forest/70 min-h-[40px] font-medium">
                {t(
                  "59 € monatlich · 0 % Provision. Volle Marge, maximale Ersparnis ab 1.200 € Monatsumsatz.",
                  "59 € monthly · 0% commission. Full margin and maximum savings above 1,200 € volume.",
                )}
              </p>

              <div className="mt-6 flex items-baseline">
                <span className="text-4xl font-bold font-display text-forest">59 €</span>
                <span className="text-forest/60 ml-2">/ {t("Monat", "month")}</span>
              </div>

              <div className="mt-4 inline-block text-xs font-bold text-[#b28a3c] bg-[#b28a3c]/15 px-3 py-1.5 rounded-lg border border-[#b28a3c]/20">
                ⭐{" "}
                {t("0 % Provision · Keine versteckten Gebühren", "0% Commission · No hidden fees")}
              </div>

              <ul className="mt-8 space-y-4 text-sm text-forest/80">
                <li className="flex items-start gap-3">
                  <span className="text-[#b28a3c] font-bold">✓</span>
                  <span className="font-semibold text-forest">
                    {t(
                      "0 % Provision auf alle Abhol- & Lieferbestellungen",
                      "0% commission on all pickup & delivery orders",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#b28a3c] font-bold">✓</span>
                  <span>
                    {t(
                      "Unbegrenzte Bestellungen ohne Umsatzdeckelung",
                      "Unlimited orders with no revenue caps",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#b28a3c] font-bold">✓</span>
                  <span>
                    {t(
                      "Eigene Website & PWA-Bestellshop unter speisely.de/ihr-name",
                      "Your branded website & PWA direct shop under speisely.de/your-name",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#b28a3c] font-bold">✓</span>
                  <span>
                    {t(
                      "100 % Kundendaten-Eigentum (Keine Weiterleitung an Konkurrenten)",
                      "100% customer data ownership (No poaching to competitors)",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#b28a3c] font-bold">✓</span>
                  <span>
                    {t(
                      "WhatsApp-Küchenbenachrichtigung & 1-Klick-Bondrucker (Orderbird/EPSON)",
                      "Instant WhatsApp notifications & 1-click receipt printing (Orderbird/EPSON)",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#b28a3c] font-bold">✓</span>
                  <span>
                    {t(
                      "Eintrag im Speisely Entdeckungsportal & Google Local SEO",
                      "Featured listing in Speisely Discovery & Google Local SEO",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#b28a3c] font-bold">✓</span>
                  <span>
                    {t(
                      "Sofortige Direktabrechnung über eigenes Stripe-Konto",
                      "Instant direct payout via your own Stripe account",
                    )}
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-8 bg-[#b28a3c]/10 border-t border-[#b28a3c]/20">
              <Link
                to="/auth"
                search={{
                  signup: "partner",
                  message: undefined,
                  logout: undefined,
                  claim,
                  city,
                }}
                onClick={() =>
                  trackEvent("partner_cta_clicked", {
                    location: "partners_restaurant_pro_card",
                    role: "restaurant_owner",
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#b28a3c] text-white py-3.5 text-sm font-bold hover:bg-[#9a7633] transition-colors shadow-lg shadow-[#b28a3c]/20"
              >
                {t("Pro Flatrate wählen", "Choose Pro Flatrate")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Card 3: Catering & Event Planner */}
          <div className="surface-card overflow-hidden flex flex-col justify-between border-2 border-[#eadfce] hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-8">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-[#eadfce] text-forest px-3 py-1 rounded-full">
                  {t("Marktplatz", "Marketplace")}
                </span>
                <span className="text-xs text-forest/60 font-semibold">
                  {t("Für Caterer & Planer", "For Caterers & Planners")}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl text-forest">
                {t("Catering & Events", "Catering & Events")}
              </h3>

              <p className="mt-2 text-sm text-forest/70 min-h-[40px]">
                {t(
                  "Erhalte qualifizierte B2B- & B2C-Eventanfragen über den Marktplatz.",
                  "Receive qualified B2B & B2C event briefs via the marketplace.",
                )}
              </p>

              <div className="mt-6 flex items-baseline">
                <span className="text-4xl sm:text-5xl font-bold font-display text-forest">10%</span>
                <span className="text-forest/60 ml-2">
                  {t("Vermittlungsprovision", "commission per booking")}
                </span>
              </div>

              <div className="mt-4 inline-block text-xs font-bold text-forest/60 bg-cream/70 px-3 py-1.5 rounded-lg border border-[#eadfce]/50">
                💼 {t("Keine monatliche Grundgebühr", "No fixed monthly fees")}
              </div>

              <ul className="mt-8 space-y-4 text-sm text-forest/80">
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "Zugang zu hochvolumigen Firmen- und Hochzeits-Leads",
                      "Access to high-volume corporate and wedding leads",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "Eigene interaktive Zeitleiste & CRM für Event-Logistik",
                      "Dedicated interactive timeline & CRM for event logistics",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "Direktes Messaging & Angebots-Erstellung im Portal",
                      "Direct messaging & proposal building inside the portal",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "Blackout-Kalender zur Steuerung der Kapazitäten",
                      "Blackout calendars to manage busy dates",
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[oklch(0.6_0.15_152)] font-bold">✓</span>
                  <span>
                    {t(
                      "Sichere Anzahlungs-Abwicklung (10% Anzahlung)",
                      "Secure deposit processing (10% deposit)",
                    )}
                  </span>
                </li>
              </ul>

              <div className="mt-6 rounded-xl bg-cream/60 border border-[#eadfce]/60 p-4 text-xs text-forest/75 space-y-1.5">
                <p className="font-semibold text-forest">
                  {t("Transparente Catering-Konditionen:", "Transparent Catering Terms:")}
                </p>
                <p>
                  •{" "}
                  {t(
                    "10 % vom Netto-Auftragswert – nur bei verbindlich bestätigter Buchung (nie pro Anfrage).",
                    "10% of net order value — only on confirmed bookings (never per inquiry).",
                  )}
                </p>
                <p>
                  •{" "}
                  {t(
                    "0 € Grund- & Einrichtungsgebühr, keine Mindestlaufzeit, jederzeit kündbar.",
                    "€0 base & setup fee, no minimum term, cancel anytime.",
                  )}
                </p>
                <p>
                  •{" "}
                  {t(
                    "Eigene/direkte Kunden bleiben 0 % provisionsfrei; Folgeprovision nur bei Buchung über Speisely.",
                    "Your own/direct clients stay 0% commission-free; repeat fees apply only to Speisely bookings.",
                  )}
                </p>
              </div>
            </div>

            <div className="p-8 bg-cream/30 border-t border-[#eadfce]/30">
              <Link
                to="/auth"
                search={{ signup: "caterer", message: undefined, logout: undefined }}
                onClick={() =>
                  trackEvent("partner_cta_clicked", {
                    location: "partners_caterer_card",
                    role: "caterer",
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest text-[oklch(0.97_0.02_92)] py-3.5 text-sm font-semibold hover:opacity-95 transition-opacity shadow-md"
              >
                {t("Caterer / Planer Registrierung", "Caterer / Planner Registration")}{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pb-20">
        <div className="rounded-3xl bg-forest text-[oklch(0.97_0.02_92)] p-10 lg:p-16 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">{t("p.ready.title")}</h2>

            <p className="mt-3 opacity-80 max-w-xl">{t("p.ready.body")}</p>
          </div>

          <Link
            to="/auth"

            search={{ signup: "partner", message: undefined, logout: undefined }}

            onClick={() =>
              trackEvent("partner_cta_clicked", {
                location: "partners_ready_banner",

                role: "restaurant_owner",
              })
            }

            className="inline-flex items-center justify-center gap-2 rounded-full bg-cream text-forest px-6 py-3.5 text-sm font-medium hover:opacity-90"
          >
            {t("p.ready.cta")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Supporting Links */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pb-20 text-center">
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <Link
            to="/about"

            className="font-semibold text-forest hover:text-[#b28a3c] underline decoration-2 underline-offset-4 transition-colors"
          >
            {t("p.learn.mission")}
          </Link>

          <span className="text-forest/30">|</span>

          <Link
            to="/blog"

            className="font-semibold text-forest hover:text-[#b28a3c] underline decoration-2 underline-offset-4 transition-colors"
          >
            {t("p.learn.blog")}
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
