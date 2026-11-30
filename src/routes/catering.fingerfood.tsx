import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles,
  Calendar,
  Heart,
  ShieldCheck,
  Star,
  Users,
  ArrowRight,
  UtensilsCrossed,
  CheckCircle2,
  Coffee,
  Briefcase,
  Calculator,
  MapPin,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { useI18n } from "@/i18n/I18nProvider";
import { B2bCateringDialog } from "@/components/B2bCateringDialog";
import { PageHero } from "@/components/PageHero";
import { AiConciergeFloatingButton } from "@/components/search/AiConciergeFloatingButton";
import { QueryFanOutMesh } from "@/components/geo/QueryFanOutMesh";

export const Route = createFileRoute("/catering/fingerfood")({
  head: () => ({
    meta: [
      { title: "Fingerfood Catering ab 14,50 € | Flying Buffets Speisely" },
      {
        name: "description",
        content:
          "Exklusives Fingerfood Catering für Firmenfeiern, Meetings & Messen: Canapés, Mini-Burger & Flying Buffets ab 14,50 € p.P. mit pünktlicher Lieferung.",
      },
      {
        name: "keywords",
        content:
          "Fingerfood Catering Berlin, Flying Buffet Firmenfeier, Fingerfood München, Canapes Catering Frankfurt, Business Lunch Fingerfood, Messe Catering Fingerfood, Fingerfood Hamburg",
      },
      { property: "og:title", content: "Fingerfood Catering ab 14,50 € | Flying Buffets Speisely" },
      {
        property: "og:description",
        content:
          "Exklusives Fingerfood Catering für Firmenfeiern, Meetings & Messen: Canapés, Mini-Burger & Flying Buffets ab 14,50 € p.P. mit pünktlicher Lieferung.",
      },
      { property: "og:url", content: "https://speisely.de/catering/fingerfood" },
      { property: "og:type", content: "website" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large",
      },
    ],
    links: [{ rel: "canonical", href: "https://speisely.de/catering/fingerfood" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Fingerfood & Flying Buffet Catering",
          serviceType: "Catering",
          provider: {
            "@type": "Organization",
            name: "Speisely",
            url: "https://speisely.de",
          },
          areaServed: {
            "@type": "Country",
            name: "Germany",
          },
          offers: {
            "@type": "Offer",
            price: "14.50",
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "14.50",
              priceCurrency: "EUR",
              unitText: "Person",
            },
          },
          description:
            "Exklusives Fingerfood Catering und Flying Buffets für Firmenfeiern, Konferenzen und Empfänge in Berlin, München, Frankfurt und ganz Deutschland.",
        }),
      },
    ],
  }),
  component: FingerfoodCateringPage,
});

function FingerfoodCateringPage() {
  const { lang } = useI18n();
  const [b2bOpen, setB2bOpen] = useState(false);
  const isDe = lang === "de";

  const formats = [
    {
      icon: Briefcase,
      titleDe: "Business Meetings & Office Fingerfood",
      titleEn: "Business Meetings & Office Bites",
      descDe:
        "Perfekt für Konferenzen und Kundenmeetings: Sauberes, handliches Fingerfood ohne Besteck. Canapés, Wraps und Mini-Quiches, die konzentriertes Arbeiten ermöglichen.",
      descEn:
        "Clean, fork-free bites designed for boardrooms and conferences. Canapés, wraps, and mini quiches that keep meetings productive.",
    },
    {
      icon: Sparkles,
      titleDe: "Flying Buffet für Empfänge",
      titleEn: "Flying Buffet for Receptions",
      descDe:
        "Elegante Häppchen auf Designer-Schiefer oder Silbertabletts, von aufmerksamem Servicepersonal direkt unter den Gästen serviert. Ideal für Stehempfänge und Galas.",
      descEn:
        "Refined portions served continuously by attentive waitstaff among mingling guests on slate tiles or silver trays. Ideal for receptions and galas.",
    },
    {
      icon: Users,
      titleDe: "Messe- & Event-Catering",
      titleEn: "Trade Fair & Exhibition Catering",
      descDe:
        "Pünktliche Standverpflegung für Fachmessen in Berlin, Frankfurt, Köln, Düsseldorf und München. Frische Snack-Platten, Energy-Bowls und Kaffeeservice.",
      descEn:
        "Punctual booth catering for major trade expos in Berlin, Frankfurt, Cologne, and Munich. Fresh platters, energy bowls, and artisan coffee.",
    },
    {
      icon: UtensilsCrossed,
      titleDe: "Mini-Burger & Gourmet Sliders",
      titleEn: "Gourmet Sliders & Mini Skewers",
      descDe:
        "Saftige Mini-Brioche-Burger (Rind, Pulled Chicken oder vegan), aromatische Saté-Spieße und knusprige Falafel-Bällchen mit hausgemachten Dips.",
      descEn:
        "Savory mini brioche sliders (beef, pulled chicken, or vegan), aromatic chicken satay skewers, and crispy falafel bites with homemade dips.",
    },
    {
      icon: Coffee,
      titleDe: "Süßes Fingerfood & Pasticceria",
      titleEn: "Sweet Canapés & Dessert Bites",
      descDe:
        "Mini-Törtchen, Pistazien-Eclairs, Macarons, feine Baklava-Häppchen und Fruchtspieße als stilvoller Abschluss oder Begleitung zum Nachmittagskaffee.",
      descEn:
        "Mini tartlets, pistachio éclairs, macarons, delicate baklava bites, and fresh fruit skewers as a refined finish or coffee accompaniment.",
    },
    {
      icon: ShieldCheck,
      titleDe: "Vielfalt für alle Ernährungsformen",
      titleEn: "Inclusive Dietary Diversity",
      descDe:
        "Klar deklarierte Platten für vegetarische, vegane, glutenfreie und Halal-Ernährung. Garantiert volle Zufriedenheit für jedes Teammitglied.",
      descEn:
        "Clearly labeled platters for vegetarian, vegan, gluten-free, and Halal diets to ensure complete satisfaction for every guest.",
    },
  ];

  return (
    <SiteShell>
      <PageHero
        eyebrow={
          isDe ? "FINGERFOOD & FLYING BUFFET CATERING" : "FINGER FOOD & FLYING BUFFET CATERING"
        }
        heading={
          isDe ? (
            <>
              Exklusives Fingerfood Catering für{" "}
              <span className="text-[#f2d896]">Firmenfeiern, Messen &amp; Events.</span>
            </>
          ) : (
            <>
              Premium Finger Food Catering for{" "}
              <span className="text-[#f2d896]">Corporate Galas, Expos &amp; Receptions.</span>
            </>
          )
        }
        subtext={
          isDe
            ? "Handliche Canapés, Mini-Burger, Gourmet-Spieße und süße Petit Fours: Entdecke geprüfte Fingerfood-Caterer für Meetings, Stehempfänge und Kongresse in ganz Deutschland."
            : "Handheld canapés, mini sliders, artisan skewers, and delicate petit fours: Connect with vetted finger food caterers for meetings, standing receptions, and summits across Germany."
        }
        primaryCta={{
          label: isDe ? "Fingerfood Caterer finden" : "Discover Finger Food Caterers",
          href: "/catering",
        }}
        secondaryCta={{
          label: isDe ? "Unverbindlich anfragen" : "Request Custom Quote",
          onClick: () => setB2bOpen(true),
        }}
        imageUrl="/images/office_catering_hero.webp"
        imageAlt="Fingerfood and Flying Buffet Platter"
      />

      {/* Trust & Guarantee Bar */}
      <section className="bg-forest text-cream py-6 border-b border-forest/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-around gap-6 text-xs sm:text-sm font-sans">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#E6B84A]" />
            <span>{isDe ? "Gabel- & Besteckfrei genießbar" : "Fork-Free & Easy to Handle"}</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#E6B84A]" />
            <span>{isDe ? "Frischegarantie am Eventtag" : "Fresh on Event Day"}</span>
          </div>
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="w-5 h-5 text-[#E6B84A]" />
            <span>{isDe ? "Vegan, Veggie & Halal Optionen" : "Vegan, Veggie & Halal Options"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-[#E6B84A] fill-[#E6B84A]" />
            <span>{isDe ? "Individuelle Stückzahl-Planung" : "Exact Portion Calculation"}</span>
          </div>
        </div>
      </section>

      {/* Formats Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 md:py-24 border-b border-[#eadfce]/30">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-forest">
            {isDe ? "FLEXIBLE FORMATE" : "FLEXIBLE FORMATS"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-forest">
            {isDe
              ? "Fingerfood-Konzepte für jede Gelegenheit"
              : "Finger Food Concepts for Every Occasion"}
          </h2>
          <p className="text-sm text-forest/70 leading-relaxed">
            {isDe
              ? "Vom lockeren Get-Together bis zum VIP-Empfang: Unsere Partner erstellen transparente Angebote, passgenau abgestimmt auf die Dauer deines Events und dein Budget."
              : "From casual team mixers to VIP product launches: Our catering partners craft transparent proposals tailored to your timeline and budget."}
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {formats.map((fmt, i) => {
            const Icon = fmt.icon;
            return (
              <div
                key={i}
                className="surface-card p-8 rounded-3xl border border-[#eadfce]/45 flex flex-col justify-between text-left hover:border-[#E6B84A] transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-2xl bg-forest/10 text-forest flex items-center justify-center">
                    <Icon className="h-6 w-6 text-forest" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-forest">
                    {isDe ? fmt.titleDe : fmt.titleEn}
                  </h3>
                  <p className="text-sm text-forest/75 leading-relaxed">
                    {isDe ? fmt.descDe : fmt.descEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mid-Page Call-To-Action */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16">
        <div className="rounded-[2.5rem] bg-forest p-8 sm:p-12 text-cream flex flex-col md:grid md:grid-cols-[1.2fr_0.8fr] items-center gap-12 relative overflow-hidden shadow-xl border border-forest/10">
          <div className="relative z-10 space-y-5 text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-cream/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-cream backdrop-blur-sm">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />{" "}
              {isDe ? "FLEXIBEL & TRANSPARENT" : "FLEXIBLE & TRANSPARENT"}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-mint leading-tight">
              {isDe
                ? "Fingerfood Catering unverbindlich anfragen"
                : "Request Finger Food Catering with Zero Obligation"}
            </h2>
            <p className="text-cream/80 text-sm sm:text-base leading-relaxed">
              {isDe
                ? "Teile uns einfach Gästezahl, Ort und Datum mit. Wir ermitteln die optimale Häppchen-Menge pro Person und senden dir maßgeschneiderte Menü-Optionen."
                : "Simply share your headcount, city, and event date. We calculate the ideal portions per guest and provide custom menu proposals tailored to your occasion."}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setB2bOpen(true)}
                className="rounded-full bg-mint px-6 py-3.5 text-sm font-semibold text-forest hover:bg-white transition cursor-pointer shadow-md flex items-center gap-2"
              >
                {isDe ? "Jetzt Angebot anfordern" : "Request Proposals Now"}
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/catering"
                className="rounded-full border border-cream/20 bg-transparent hover:bg-cream/10 px-6 py-3.5 text-sm font-semibold text-cream transition"
              >
                {isDe ? "Caterer-Katalog ansehen" : "Explore Caterer Catalog"}
              </Link>
            </div>
          </div>
          <div className="relative z-10 w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10 hidden md:block">
            <img
              src="/images/business_lunch_plating.webp"
              alt="Artisan Fingerfood Plating"
              className="w-full h-full object-cover"
              loading="lazy"
              width={800}
              height={600}
            />
          </div>
        </div>
      </section>

      {/* Fingerfood Partner Highlights & Live Pricing */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 md:py-20 border-b border-[#eadfce]/30 text-left">
        <div className="surface-card p-8 sm:p-12 rounded-[2.5rem] border border-forest/15 shadow-sm space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-forest/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest/70">
                <Sparkles className="h-3.5 w-3.5 text-[#b28a3c]" /> Beliebte Fingerfood-Konzepte
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest">
                {isDe
                  ? "Handwerkliche Fingerfood-Spezialisten auf Speisely"
                  : "Artisan Finger Food Caterers on Speisely"}
              </h2>
              <p className="text-sm text-forest/75 leading-relaxed">
                {isDe
                  ? "Von sizilianischer Pasticceria und Pinsa-Bites bis zu traditionellen Canapés und knusprigen Sambusas – direkt von unseren Spitzenköchen:"
                  : "From Sicilian pastry bites and pinsa sliders to classic canapés and crispy samosas – delivered directly from our top kitchens:"}
              </p>
            </div>
            <Link
              to="/catering/rechner"
              className="inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-3 text-xs font-bold shadow-md hover:bg-forest/90 transition"
            >
              <Calculator className="h-4 w-4 text-[#E6B84A]" /> Fingerfood-Budget berechnen &rarr;
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="p-6 rounded-2xl bg-cream/35 border border-forest/10 flex flex-col justify-between hover:border-[#b28a3c]/40 transition">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#b28a3c]">
                  Sizilianisch &amp; Pinsa
                </span>
                <h3 className="font-display text-lg font-bold text-forest">RuStiko Berlin</h3>
                <p className="text-xs text-forest/75 leading-relaxed">
                  Knusprige Arancinette mit Safran, Caponata-Crostini, Mini-Pinsa-Bites und feine
                  sizilianische Cannoli ab 16,50 € p.P.
                </p>
              </div>
              <Link
                to="/catering/$slug"
                params={{ slug: "rustiko" }}
                className="mt-4 pt-3 border-t border-forest/10 text-xs font-semibold text-forest flex items-center justify-between hover:text-[#b28a3c]"
              >
                <span>RuStiko Menü ansehen</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-cream/35 border border-forest/10 flex flex-col justify-between hover:border-[#b28a3c]/40 transition">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#b28a3c]">
                  Klassisch &amp; Canapés
                </span>
                <h3 className="font-display text-lg font-bold text-forest">Partyservice Küpper</h3>
                <p className="text-xs text-forest/75 leading-relaxed">
                  Canapés mit Räucherlachs, Roastbeef-Häppchen, Käsespieße mit Weintrauben und
                  herzhafte Mini-Quiches ab 15,90 € p.P.
                </p>
              </div>
              <Link
                to="/catering/$slug"
                params={{ slug: "partyservice-kuepper" }}
                className="mt-4 pt-3 border-t border-forest/10 text-xs font-semibold text-forest flex items-center justify-between hover:text-[#b28a3c]"
              >
                <span>Küpper Menü ansehen</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-cream/35 border border-forest/10 flex flex-col justify-between hover:border-[#b28a3c]/40 transition">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#b28a3c]">
                  100% Halal Fingerfood
                </span>
                <h3 className="font-display text-lg font-bold text-forest">Khan Baba Berlin</h3>
                <p className="text-xs text-forest/75 leading-relaxed">
                  Knusprige Fleisch- und Gemüsesambusas, Shami-Kababs, Pakoras und Chutney-Dips für
                  Meetings &amp; Empfänge ab 16,50 € p.P.
                </p>
              </div>
              <Link
                to="/catering/$slug"
                params={{ slug: "khan-baba" }}
                className="mt-4 pt-3 border-t border-forest/10 text-xs font-semibold text-forest flex items-center justify-between hover:text-[#b28a3c]"
              >
                <span>Khan Baba Menü ansehen</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Query Fan-Out Mesh & AEO Knowledge Hub */}
      <QueryFanOutMesh
        catererName="RuStiko & Fingerfood-Partner"
        cityName="Berlin & Deutschland"
        citySlug="berlin"
        category="fingerfood"
        faqItems={[
          {
            question: isDe
              ? "Wie viele Fingerfood-Teile kalkuliert man pro Person?"
              : "How many finger food pieces should you calculate per person?",
            answer: isDe
              ? "Für einen 1- bis 2-stündigen Stehempfang kalkuliert man 5 bis 7 Teile (ca. 250g) pro Gast. Soll das Fingerfood ein vollwertiges Abendessen ersetzen (Flying Buffet ab 3 Stunden), werden 10 bis 14 Teile (ca. 450g bis 550g) empfohlen."
              : "For a 1-2 hour reception, caterers calculate 5 to 7 pieces (~250g) per guest. For evening dinner replacement, 10 to 14 pieces (~500g) are recommended.",
          },
          {
            question: isDe
              ? "Welche Fingerfood-Konzepte sind für Firmenfeiern am beliebtesten?"
              : "What finger food concepts are most popular for corporate events?",
            answer: isDe
              ? "Besonders beliebt sind handwerklich gerollte Pinsa-Bites, sizilianische Mini-Arancinette (über RuStiko), edle Canapés, Mini-Burger sowie mundgerechte vegane Spieße, die ohne Besteck und ohne Teller im Stehen gegessen werden können."
              : "Popular choices include pinsa bites, Sicilian mini arancini, artisan canapés, mini burgers, and cocktail skewers designed for cutlery-free standing enjoyment.",
          },
          {
            question: isDe
              ? "Wird Servicepersonal für Flying Buffets bereitgestellt?"
              : "Is service staff provided for flying buffets?",
            answer: isDe
              ? "Ja. Neben reinen Drop-Off-Lieferungen auf edlen Schieferplatten können über Speisely erfahrene Servicekräfte gebucht werden, die die Häppchen fortlaufend unter den Gästen servieren."
              : "Yes. Alongside drop-off platters, experienced waitstaff can be booked to circulate appetizers continuously among guests.",
          },
          {
            question: isDe
              ? "Wie viel Vorlaufzeit wird für Fingerfood-Lieferungen benötigt?"
              : "How much lead time is required for finger food deliveries?",
            answer: isDe
              ? "Kleinere Meetings ab 15 Personen können meist mit 48 Stunden Vorlauf realisiert werden. Für aufwendige Flying Buffets ab 50 Gästen empfiehlt sich eine Vorlaufzeit von 4 bis 6 Tagen."
              : "Small orders (15+ people) can be accommodated with 48 hours notice. Larger receptions require 4 to 6 days lead time.",
          },
        ]}
      />

      {/* Reusable B2B Dialog */}
      <B2bCateringDialog open={b2bOpen} onOpenChange={setB2bOpen} />

      <AiConciergeFloatingButton initialQuery="Ich suche Fingerfood und Flying Buffet Catering für ein Event." />
    </SiteShell>
  );
}
