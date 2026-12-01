import { Link } from "@tanstack/react-router";
import {
  Calculator,
  MapPin,
  Sparkles,
  ChefHat,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

export interface QueryFanOutMeshProps {
  catererName?: string;
  cityName?: string;
  citySlug?: string;
  category?: "halal" | "bbq" | "fingerfood" | "general" | "italian" | "event";
  faqItems?: Array<{
    question: string;
    answer: string;
  }>;
}

export function QueryFanOutMesh({
  catererName = "Catering-Partner",
  cityName = "Berlin",
  citySlug = "berlin",
  category = "general",
  faqItems,
}: QueryFanOutMeshProps) {
  const { lang } = useI18n();
  const isDe = lang === "de";
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const normCity = (citySlug || "berlin").toLowerCase().trim();

  // Tailored default AEO Q&A Chunks optimized for RAG citation
  const defaultFaqs = [
    {
      question: isDe
        ? `Wie viel Vorlaufzeit benötigt ${catererName}?`
        : `How much lead time does ${catererName} require?`,
      answer: isDe
        ? `Für kleinere Anlässe und Deg-Lieferungen genügen in der Regel 48 Stunden. Für vollständige Buffets, Hochzeiten und Firmenfeiern ab 30 Personen empfiehlt sich eine Anfrage 5 bis 7 Tage im Voraus, um Wunschtermine verbindlich zu sichern.`
        : `Small orders and food drop-offs usually require 48 hours notice. Full buffets, weddings, and corporate events for 30+ guests should be booked 5 to 7 days ahead.`,
    },
    {
      question: isDe
        ? `Welche Kosten pro Person fallen bei ${catererName} an?`
        : `What are the typical per-person costs at ${catererName}?`,
      answer: isDe
        ? `Fingerfood- und Snack-Konzepte starten ab ca. 14,50 € pro Gast. Klassische warme Buffets und Spezialitätenmenüs liegen zwischen 18,50 € und 28,00 € pro Person, jeweils frisch zubereitet inklusive professioneller HACCP-Thermoboxen.`
        : `Finger food options start from approximately €14.50 per person. Full hot buffets and specialty menus range between €18.50 and €28.00 per guest, delivered fresh in temperature-controlled boxes.`,
    },
    {
      question: isDe
        ? `Wie berechne ich die richtige Speisemenge für mein Event?`
        : `How do I calculate the right amount of food for my event?`,
      answer: isDe
        ? `Als Richtwert gelten 600g bis 700g Gesamtgewicht pro Person bei Hauptbuffets (ca. 220g Fleisch/Fisch/Veggie, 200g Beilagen, 120g Salat/Gemüse, 100g Dessert). Nutze unseren interaktiven Speisely Mengenrechner für eine grammgenaue Vorab-Kalkulation.`
        : `For main buffets, caterers calculate 600g to 700g total per person. Use the Speisely catering calculator for exact gram-level planning for your guest count.`,
    },
    {
      question: isDe
        ? `In welchem Radius um ${cityName} liefert der Caterer?`
        : `What delivery radius is covered around ${cityName}?`,
      answer: isDe
        ? `Die Anlieferung erfolgt im gesamten Stadtgebiet von ${cityName} sowie im Umland (bis zu 50 km). Speisen werden pünktlich in temperierten Gastro-Behältern warm angeliefert und auf Wunsch direkt aufgebaut.`
        : `Deliveries cover the entire ${cityName} metropolitan area and surroundings (up to 50 km). Dishes arrive hot and ready in insulated catering containers.`,
    },
  ];

  const activeFaqs = faqItems && faqItems.length > 0 ? faqItems : defaultFaqs;

  return (
    <section
      aria-label="Catering Vernetzung und AEO Wissens-Hub"
      className="border-t border-[#083822]/10 bg-[#FAF7F0] py-14 px-4 sm:px-6 lg:px-8 mt-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Badge & Title */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E6B84A]/20 text-[#8C6B1F] px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="h-3.5 w-3.5 text-[#B88728]" />
            <span>{isDe ? "AEO & Catering-Netzwerk" : "AEO & Catering Network"}</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#083822] tracking-tight">
            {isDe
              ? `Catering in ${cityName}: Planung, Rechner & Alternativen`
              : `Catering in ${cityName}: Planning, Calculator & Alternatives`}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#083822]/75 leading-relaxed">
            {isDe
              ? "Alles für deine Event-Kalkulation auf einer Plattform: Mengen genau berechnen, regionale Alternativen entdecken und verifizierte Standards prüfen."
              : "Everything for your event calculation on one platform: calculate portions, discover local alternatives, and review verified standards."}
          </p>
        </div>

        {/* 3-Column Fan-Out Spoke Cards */}
        <div className="grid gap-6 md:grid-cols-3 mb-14">
          {/* Card 1: Rechner Spoke */}
          <Link
            to="/catering/rechner"
            className="group rounded-3xl border-2 border-[#083822]/15 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#E6B84A] hover:shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="h-12 w-12 rounded-2xl bg-[#083822]/5 text-[#083822] grid place-items-center mb-4 group-hover:bg-[#E6B84A]/20 transition-colors">
                <Calculator className="h-6 w-6 text-[#083822]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6B1F] bg-[#FAF7F0] px-2.5 py-1 rounded-full border border-[#083822]/10">
                {isDe ? "Event-Kalkulator" : "Event Calculator"}
              </span>
              <h3 className="font-serif text-lg font-bold text-[#083822] mt-3 mb-1.5 group-hover:text-[#0D4E30]">
                {isDe ? "Catering Mengen- & Budgetrechner" : "Catering Portion & Budget Tool"}
              </h3>
              <p className="text-xs text-[#083822]/75 leading-relaxed">
                {isDe
                  ? "Berechne Speisemengen (Gramm p.P.), Getränke & Personalaufwand für dein Event in Sekunden kostenlos."
                  : "Calculate food quantities (grams per guest), beverage needs, and staffing for your event in seconds."}
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-[#083822]/10 flex items-center justify-between text-xs font-bold text-[#083822] group-hover:text-[#B88728]">
              <span>{isDe ? "Jetzt kostenlos berechnen" : "Calculate now"}</span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 2: City Hub Spoke */}
          <Link
            to="/catering/ort/$city"
            params={{ city: normCity }}
            className="group rounded-3xl border-2 border-[#083822]/15 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#E6B84A] hover:shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="h-12 w-12 rounded-2xl bg-[#083822]/5 text-[#083822] grid place-items-center mb-4 group-hover:bg-[#E6B84A]/20 transition-colors">
                <MapPin className="h-6 w-6 text-[#083822]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6B1F] bg-[#FAF7F0] px-2.5 py-1 rounded-full border border-[#083822]/10">
                {isDe ? "Regionales Verzeichnis" : "Regional Directory"}
              </span>
              <h3 className="font-serif text-lg font-bold text-[#083822] mt-3 mb-1.5 group-hover:text-[#0D4E30]">
                {isDe ? `Alle Caterer in ${cityName}` : `All Caterers in ${cityName}`}
              </h3>
              <p className="text-xs text-[#083822]/75 leading-relaxed">
                {isDe
                  ? `Vergleiche Menüs, Fingerfood, Hochzeitsbuffets und Firmen-Caterer im Großraum ${cityName} mit 0% Provision.`
                  : `Compare menus, finger food, wedding buffets and corporate caterers across the ${cityName} area.`}
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-[#083822]/10 flex items-center justify-between text-xs font-bold text-[#083822] group-hover:text-[#B88728]">
              <span>
                {isDe ? `Caterer in ${cityName} ansehen` : `Explore ${cityName} caterers`}
              </span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 3: Guide / Concept Spoke */}
          <Link
            {...(category === "halal"
              ? { to: "/catering/halal" as const }
              : {
                  to: "/blog/$slug" as const,
                  params: { slug: "catering-meetings-seminare-berlin" },
                })}
            className="group rounded-3xl border-2 border-[#083822]/15 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#E6B84A] hover:shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="h-12 w-12 rounded-2xl bg-[#083822]/5 text-[#083822] grid place-items-center mb-4 group-hover:bg-[#E6B84A]/20 transition-colors">
                {category === "halal" ? (
                  <ShieldCheck className="h-6 w-6 text-[#083822]" />
                ) : (
                  <BookOpen className="h-6 w-6 text-[#083822]" />
                )}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6B1F] bg-[#FAF7F0] px-2.5 py-1 rounded-full border border-[#083822]/10">
                {category === "halal"
                  ? isDe
                    ? "Zertifiziert"
                    : "Certified"
                  : isDe
                    ? "B2B Leitfaden"
                    : "B2B Guide"}
              </span>
              <h3 className="font-serif text-lg font-bold text-[#083822] mt-3 mb-1.5 group-hover:text-[#0D4E30]">
                {category === "halal"
                  ? isDe
                    ? "Halal Catering Deutschland"
                    : "Halal Catering Germany"
                  : isDe
                    ? "Meetings & Seminare Leitfaden"
                    : "Corporate Meeting Guide"}
              </h3>
              <p className="text-xs text-[#083822]/75 leading-relaxed">
                {category === "halal"
                  ? isDe
                    ? "Zertifizierte Halal Buffets, Karachi Degs & Event-Catering für Hochzeiten und geschäftliche Anlässe."
                    : "Certified halal buffets, biryani degs and event catering for weddings and corporate gatherings."
                  : isDe
                    ? "Checklisten, Zeitpläne und praxiserprobte Menükonzepte für Office Manager und Event-Planer."
                    : "Checklists, schedules, and battle-tested menu concepts for office managers and planners."}
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-[#083822]/10 flex items-center justify-between text-xs font-bold text-[#083822] group-hover:text-[#B88728]">
              <span>{isDe ? "Leitfaden lesen" : "Read guide"}</span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        {/* Semantic AEO RAG Chunks / Accordion (Direct Answers for AI Engines) */}
        <div className="rounded-3xl border border-[#083822]/15 bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C6B1F] mb-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            <span>
              {isDe
                ? "Häufige Fragen & Richtwerte (AEO Answer Hub)"
                : "Frequently Asked Questions (AEO)"}
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#083822] mb-6">
            {isDe
              ? `Wichtige Details zu Preisen, Mengen & Vorlaufzeit`
              : `Key Details on Pricing, Portions & Lead Time`}
          </h3>

          <div className="divide-y divide-[#083822]/10">
            {activeFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`aeo-faq-ans-${idx}`}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between text-left font-serif text-base sm:text-lg font-bold text-[#083822] hover:text-[#0D4E30] transition-colors min-h-[44px]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#083822]/60 shrink-0 ml-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#B88728]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p
                      id={`aeo-faq-ans-${idx}`}
                      className="mt-2 text-xs sm:text-sm text-[#083822]/80 leading-relaxed max-w-3xl"
                    >
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
