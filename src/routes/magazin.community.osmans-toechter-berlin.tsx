import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MapPin,
  Clock,
  Globe,
  Instagram,
  Utensils,
  Users,
  Camera,
  Info,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { SiteShell } from "@/components/SiteShell";
import { AboutSpeiselySection } from "@/components/AboutSpeiselySection";
import { RestaurantClaimBridge } from "@/components/RestaurantClaimBridge";

export const Route = createFileRoute("/magazin/community/osmans-toechter-berlin")({
  head: () => ({
    meta: [
      { title: "Osmans Töchter Berlin: Bötzow-Areal & Preise | Speisely" },
      {
        name: "description",
        content:
          "Besuch bei Osmans Töchter am Bötzow-Areal nahe Alexanderplatz: Halal-zertifizierte Küche, Fernsehturm-Terrasse, Preise & Tipps für B2B-Catering in Berlin.",
      },
      {
        name: "keywords",
        content:
          "Osmans Töchter Berlin, Osmans Töchter Bötzow Areal, Osmans Töchter Prenzlauer Allee 247, Türkisches Restaurant Alexanderplatz, Halal Restaurant Prenzlauer Berg, Meze Berlin Mitte, Restaurant mit Fernsehturm-Blick, Speisely Community Visit",
      },
      { name: "geo.region", content: "DE-BE" },
      { name: "geo.placename", content: "Berlin-Prenzlauer Berg" },
      { name: "geo.position", content: "52.5295;13.4215" },
      { name: "ICBM", content: "52.5295, 13.4215" },
      {
        property: "og:title",
        content: "Osmans Töchter Berlin am Bötzow-Areal: Besuch nahe Alexanderplatz | Speisely",
      },
      {
        property: "og:description",
        content:
          "Moderne anatolische Meze-Küche im historischen Bötzow-Areal nahe Alexanderplatz: Halal-zertifizierte Küche, Wohnzimmer-Loft und Terrasse mit Fernsehturm-Blick.",
      },
      {
        property: "og:image",
        content: "https://speisely.de/magazin/osmans-toechter/hero-chicken-freekeh.webp?v=1",
      },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: "de_DE" },
      {
        property: "og:url",
        content: "https://speisely.de/magazin/community/osmans-toechter-berlin",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://speisely.de/magazin/community/osmans-toechter-berlin",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": "https://speisely.de/magazin/community/osmans-toechter-berlin#article",
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": "https://speisely.de/magazin/community/osmans-toechter-berlin",
              },
              headline:
                "Osmans Töchter Berlin am Bötzow-Areal: Moderne anatolische Meze-Küche nahe Alexanderplatz",
              description:
                "Ein Community-Besuch bei Osmans Töchter an der Prenzlauer Allee 247 nahe Alexanderplatz: Halal-zertifizierte Meze-Gerichte, Wohnzimmer-Ambiente und Fernsehturm-Terrasse.",
              image: {
                "@type": "ImageObject",
                url: "https://speisely.de/magazin/osmans-toechter/hero-chicken-freekeh.webp?v=1",
                width: 1200,
                height: 900,
              },
              datePublished: "2026-12-03",
              dateModified: "2026-12-03",
              author: {
                "@type": "Organization",
                name: "Speisely Community",
                url: "https://speisely.de/community",
              },
              publisher: {
                "@type": "Organization",
                name: "Speisely",
                url: "https://speisely.de",
                logo: {
                  "@type": "ImageObject",
                  url: "https://speisely.de/speisely_logo.png",
                },
              },
              inLanguage: "de-DE",
              contentLocation: {
                "@type": "Restaurant",
                name: "Osmans Töchter",
                priceRange: "€€-€€€",
                servesCuisine: "Modern Anatolian & Turkish-Mediterranean",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Prenzlauer Allee 247 (Bötzow Brauerei)",
                  addressLocality: "Berlin",
                  postalCode: "10405",
                  addressRegion: "Berlin",
                  addressCountry: "DE",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 52.5295,
                  longitude: 13.4215,
                },
                url: "https://osmanstoechter.de/",
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Wo liegt Osmans Töchter in Berlin und wie weit ist es vom Alexanderplatz?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Osmans Töchter befindet sich seit Frühjahr 2026 im historischen Bötzow-Areal an der Prenzlauer Allee 247 (10405 Berlin) — nur ca. 8 Gehminuten bzw. 2 Tram-Stationen mit der Linie M2 (Haltestelle Metzer Straße) vom Alexanderplatz entfernt.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Ist das Essen bei Osmans Töchter Halal?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Ja — auf der offiziellen Speisekarte (osmanstoechter.de/menu/) trägt die Küche das Siegel ‚Halal Certified Food / Unsere Küche ist Halal‘, begleitet von einer kuratierten Wein-, Cocktail- und Bar-Karte für den Abend.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Was kostet ein Abendessen bei Osmans Töchter und wie reserviert man?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Kalte und warme Meze starten ca. bei 5 € bis 8 €, Hauptgerichte liegen meist zwischen 15 € und 22 €. Das typische Gesamtbudget liegt je nach Getränken bei 20 € bis 50 € pro Person. Tische bis 10 Personen sind online über OpenTable auf osmanstoechter.de buchbar.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Welche Alternativen gibt es für Gruppen- und Halal-Catering in Berlin?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Für Büro-Events, Konferenzen oder Teamdinner nahe Alexanderplatz bietet Speisely geprüfte Berliner Catering-Partner wie Khan Baba Berlin (100 % Halal), RuStiko Berlin oder den direkten Preisvergleich auf speisely.de/catering/ort/berlin.",
                  },
                },
              ],
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Startseite",
                  item: "https://speisely.de",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Community",
                  item: "https://speisely.de/community",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Osmans Töchter Berlin",
                  item: "https://speisely.de/magazin/community/osmans-toechter-berlin",
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: OsmansToechterBerlinCommunityArticle,
});

function OsmansToechterBerlinCommunityArticle() {
  const { lang } = useI18n();
  const isDe = lang === "de";

  const emailSubject = isDe
    ? "Mein Besuch bei Osmans Töchter Berlin – Feedback für Speisely Community"
    : "My visit to Osmans Töchter Berlin – Feedback for Speisely Community";

  const emailBody = isDe
    ? `Hallo Speisely-Team,\n\nich habe Osmans Töchter am Bötzow-Areal in Berlin besucht und möchte meine Erfahrung teilen.\n\nMein Lieblingsgericht:\nAtmosphäre & Service:\nFotos anbei:`
    : `Hello Speisely Team,\n\nI visited Osmans Töchter at Bötzow-Areal in Berlin and want to share my experience.\n\nFavorite dish:\nAtmosphere & Service:\nPhotos attached:`;

  const mailtoHref = `mailto:info@speisely.de?subject=${encodeURIComponent(
    emailSubject,
  )}&body=${encodeURIComponent(emailBody)}`;

  return (
    <SiteShell>
      <div className="bg-[#FAF7F0] text-forest min-h-screen">
        {/* Breadcrumb Bar */}
        <div className="border-b border-forest/10 bg-white/70 backdrop-blur-md sticky top-16 z-30">
          <div className="mx-auto max-w-4xl px-4 py-3 sm:px-6 flex items-center justify-between">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-forest/70 truncate">
              <ol className="flex items-center gap-1.5 flex-wrap">
                <li>
                  <Link to="/" className="hover:text-forest transition">
                    {isDe ? "Startseite" : "Home"}
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li>
                  <Link to="/community" className="hover:text-forest transition">
                    Community
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li aria-current="page" className="text-forest font-bold truncate">
                  Osmans Töchter Berlin
                </li>
              </ol>
            </nav>
            <Link
              to="/community"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-[#7FA46B] transition"
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isDe ? "Alle Community Stories" : "All Community Stories"}</span>
            </Link>
          </div>
        </div>

        {/* Hero Header */}
        <header className="mx-auto max-w-4xl px-4 pt-10 pb-6 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EBF4EC] text-forest px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs border border-[#7FA46B]/20">
            <Users className="h-3.5 w-3.5 text-[#7FA46B]" aria-hidden="true" />
            <span>
              {isDe
                ? "Speisely Community Visit · Nähe Alexanderplatz"
                : "Speisely Community Visit · Near Alexanderplatz"}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[44px] font-bold text-forest leading-[1.18] tracking-tight">
            {isDe
              ? "Osmans Töchter Berlin am Bötzow-Areal: Moderne anatolische Meze-Küche nahe Alexanderplatz"
              : "Osmans Töchter Berlin at Bötzow-Areal: Modern Anatolian Meze & Skyline Terrace Near Alexanderplatz"}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-forest/80 leading-relaxed font-normal">
            {isDe
              ? "Seit Frühjahr 2026 empfängt Osmans Töchter seine Gäste an neuer Adresse im historischen Bötzow-Areal (Prenzlauer Allee 247, 10405 Berlin) — nur zwei Tram-Stationen mit der M2 vom Alexanderplatz entfernt. Ein moderner Mix aus Halal-zertifizierter türkischer Küche, sonniger Fernsehturm-Terrasse und entspanntem Altbau-Salon."
              : "Since spring 2026, pioneering Turkish-Mediterranean restaurant Osmans Töchter has welcomed guests at its new home inside Berlin's historic Bötzow-Areal (Prenzlauer Allee 247)—just two M2 tram stops from Alexanderplatz. Enjoy Halal-certified Anatolian sharing dishes, an apartment-like dining room, and views of the TV Tower."}
          </p>

          {/* Community Visit Meta Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-forest/70 border-y border-forest/10 py-3">
            <span className="inline-flex items-center gap-1.5 font-semibold text-forest">
              <Camera className="h-3.5 w-3.5 text-[#E6B84A]" />
              {isDe
                ? "Unabhängiger Community-Redaktionsbesuch"
                : "Independent Community Editorial Feature"}
            </span>
            <span className="text-forest/30">•</span>
            <span>
              {isDe
                ? "Bötzow-Areal · Berlin-Prenzlauer Berg"
                : "Bötzow-Areal · Berlin Prenzlauer Berg"}
            </span>
            <span className="text-forest/30">•</span>
            <span className="font-semibold text-emerald-700">✓ Halal Certified Food Kitchen</span>
          </div>

          {/* Quick Facts Card */}
          <div className="mt-6 p-5 sm:p-6 rounded-3xl border border-forest/10 bg-white shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#E6B84A] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block text-[11px] font-bold text-forest/50 uppercase tracking-wider">
                  {isDe ? "Standort" : "Location"}
                </span>
                <strong className="font-semibold text-forest">Osmans Töchter</strong>
                <span className="block text-forest/70 text-xs">
                  Prenzlauer Allee 247 (Bötzow-Areal)
                </span>
                <span className="block text-forest/60 text-[11px]">
                  {isDe
                    ? "10405 Berlin · 2 Tram-Stops vom Alexanderplatz"
                    : "10405 Berlin · 2 tram stops from Alexanderplatz"}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Utensils className="h-4 w-4 text-[#7FA46B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block text-[11px] font-bold text-forest/50 uppercase tracking-wider">
                  {isDe ? "Kulinarischer Fokus" : "Menu Highlights"}
                </span>
                <strong className="font-semibold text-forest">
                  {isDe ? "Anatolische Meze zum Teilen" : "Anatolian Sharing Plates"}
                </strong>
                <span className="block text-forest/70 text-xs">
                  {isDe
                    ? "Hähnchen auf Freekeh, Oktopus, Rote Bete"
                    : "Chicken on Freekeh, Charred Octopus, Beets"}
                </span>
                <span className="block text-forest/60 text-[11px]">
                  {isDe
                    ? "ca. 20–50 € p. P. · Vegan & Halal"
                    : "approx. €20–50 p.p. · Vegan & Halal"}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-[#E6B84A] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block text-[11px] font-bold text-forest/50 uppercase tracking-wider">
                  {isDe ? "Öffnungszeiten" : "Opening Hours"}
                </span>
                <strong className="font-semibold text-forest">
                  {isDe ? "Abends täglich geöffnet" : "Open daily for dinner"}
                </strong>
                <span className="block text-forest/70 text-xs">
                  Mo–Do 17:30–00:00 · Fr–Sa 17:30–01:00
                </span>
                <span className="block text-forest/60 text-[11px]">So 16:00–22:00 Uhr</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Article Content */}
        <main className="mx-auto max-w-4xl px-4 py-4 sm:px-6 space-y-12 pb-20">
          {/* SECTION 1: HERO DISH */}
          <section className="space-y-5">
            <div className="max-w-2xl mx-auto">
              <div className="relative overflow-hidden rounded-3xl border-2 border-forest/15 bg-white p-3 shadow-xl transition-all duration-300 hover:border-[#E6B84A] hover:shadow-2xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-forest/5">
                  <img
                    src="/magazin/osmans-toechter/hero-chicken-freekeh.webp?v=1"
                    alt={
                      isDe
                        ? "Gegrilltes Hähnchen auf samtiger Maiscreme, grünem Freekeh-Weizen und frischem Granatapfel bei Osmans Töchter Berlin"
                        : "Char-grilled chicken over golden corn cream, green freekeh wheat, and ruby pomegranate seeds at Osmans Töchter Berlin"
                    }
                    className="h-full w-full object-cover"
                    loading="eager"
                    width={1200}
                    height={900}
                  />
                </div>
                <div className="mt-2.5 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-forest/60">
                  <span>
                    {isDe
                      ? "Gegrilltes Hähnchen auf Maiscreme, grünem Freekeh-Weizen und Buchweizen mit Granatapfelkernen."
                      : "Grilled marinated chicken over golden corn cream, nutty green freekeh wheat, buckwheat, and pomegranate."}
                  </span>
                  <span className="italic text-[10px] text-forest/50 shrink-0">
                    {isDe ? "Redaktionelles Food-Porträt · 4:3" : "Editorial Food Portrait · 4:3"}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-forest/85 leading-relaxed text-base sm:text-lg space-y-4 pt-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest">
                {isDe
                  ? "Von der Pappelallee ins Bötzow-Areal: „Der größte Reichtum ist ein geteilter Tisch“"
                  : "From Pappelallee to Bötzow-Areal: “True wealth is a shared table”"}
              </h2>
              <p>
                {isDe
                  ? "Gegründet wurde Osmans Töchter im Juni 2012 von Arzu Bulut und Lale Yanık mit einem klaren Ziel: die feine Vielfalt anatolischer Hausmannskost und zeitgenössischer Istanbuler Küche fernab von Schnellimbiss-Klischees auf Berliner Tische zu bringen. Heute wird das Restaurant eigenständig von Arzu Bulut geführt."
                  : "Founded in June 2012 by Arzu Bulut and Lale Yanık, Osmans Töchter set out to liberate Turkish dining in Berlin from late-night fast-food clichés by celebrating Anatolian home recipes and contemporary Istanbul flavors. Today, founder Arzu Bulut leads the house independently."}
              </p>
              <p>
                {isDe
                  ? "Nach über einem Jahrzehnt am bekannten Standort in der Pappelallee schlug das Restaurant im Frühjahr 2026 im historischen Bötzow-Areal an der Prenzlauer Allee 247 ein neues Kapitel auf. In Medien wie Tagesspiegel, Falstaff, Creme Guides und Mit Vergnügen wird genau jenes Prinzip gelobt, das den Abend vor Ort prägt: Man bestellt keine strengen Einzelgänge, sondern füllt den Tisch gemeinsam mit kalten und warmen Meze."
                  : "After more than a decade on Pappelallee, spring 2026 marked a flagship relocation to the landmark Bötzow Brewery complex at Prenzlauer Allee 247. Across @osmanstoechter and Berlin publications like Tagesspiegel, Falstaff, and Creme Guides, guests praise the same communal ritual: continuous cold and warm Meze plates shared right across the table."}
              </p>
            </div>
          </section>

          {/* SECTION 2: LOCATION & AMBIANCE (Alexanderplatz Apartment Feel) */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-forest/10 shadow-xs space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#7FA46B] block mb-1">
                {isDe ? "Lage & Architektur" : "Location & Interior Architecture"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest">
                {isDe
                  ? "Wohnzimmer-Gefühl & Fernsehturm-Blick nahe Alexanderplatz"
                  : "Sunlit Apartment Warmth Overlooking Alexanderplatz"}
              </h2>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="relative overflow-hidden rounded-3xl border-2 border-forest/15 bg-white p-3 shadow-xl transition-all duration-300 hover:border-[#E6B84A] hover:shadow-2xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-forest/5">
                  <img
                    src="/magazin/osmans-toechter/terrace-alexanderplatz-salon.webp?v=1"
                    alt={
                      isDe
                        ? "Links: Erhöhte Terrasse von Osmans Töchter mit Blick auf den Fernsehturm am Alexanderplatz. Rechts: Gastraum mit altrosa Fransen-Lampen und bodentiefen Fenstern."
                        : "Left: Elevated terrace overlooking Berlin's TV Tower near Alexanderplatz. Right: Sunlit dining room with scalloped fringed lampshades and tall atelier windows."
                    }
                    className="h-full w-full object-cover"
                    loading="lazy"
                    width={1200}
                    height={900}
                  />
                </div>
                <div className="mt-2.5 px-2 text-[11px] text-forest/60">
                  {isDe
                    ? "Links: Terrasse mit direkter Blickachse zum Berliner Fernsehturm am Alexanderplatz. Rechts: Der luftige Gastraum zwischen Fransen-Lüstern und Sprossenfenstern."
                    : "Left: Elevated terrace aligned directly toward the Berlin TV Tower at Alexanderplatz. Right: Airy salon interiors pairing scalloped fringe lamps with atelier windows."}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-forest/80 text-sm sm:text-base leading-relaxed">
              <div className="p-5 rounded-2xl bg-[#FAF7F0] border border-forest/10 space-y-2">
                <h3 className="font-display text-lg font-bold text-forest">
                  {isDe
                    ? "Die Terrasse wie ein privater Balkon über Mitte"
                    : "A Private-Balcony Terrace Near Alexanderplatz"}
                </h3>
                <p className="text-sm text-forest/75 leading-relaxed">
                  {isDe
                    ? "Durch die leichte Hanglage an der Prenzlauer Allee — nur zwei Stationen mit der M2 oder knapp zehn Gehminuten vom Alexanderplatz — blickt man von der erhöhten Terrasse direkt über die Dächer auf das Park Inn und den Berliner Fernsehturm. Mit Negroni, Spritz und gelben Wiesenblumen auf dem Holztisch fühlt sich das Areal fast an wie ein sonniger Berliner Apartment-Balkon."
                    : "Positioned slightly up the historic Bötzow ridge—barely two tram stops or a brisk walk from Alexanderplatz—the raised deck looks straight across the treetops toward Park Inn and the Berliner Fernsehturm. With a cold Spritz, crystal-glass Negroni, and wildflowers, it reads like a friend's sunny terrace apartment overlooking central Berlin."}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF7F0] border border-forest/10 space-y-2">
                <h3 className="font-display text-lg font-bold text-forest">
                  {isDe
                    ? "Altbau-Salon trifft Şahmaran-Mythologie"
                    : "Altbau Living Room Meets Şahmaran Artistry"}
                </h3>
                <p className="text-sm text-forest/75 leading-relaxed">
                  {isDe
                    ? "Innen brechen hohe dunkelgrüne Stahlrahmenfenster, akustische Holzlattendecken und weite Fensterfronten jede Brauerei-Schwere auf. Übergroße altrosa Lampenschirme mit senfgelben Fransen schweben über hellen Eichentischen, Samtbänken und bunt gemischten Holzstühlen, während das Wandbild der mesopotamischen Königin Şahmaran über dem Raum thront."
                    : "Inside, tall forest-green industrial steel windows flood the slatted-timber room with afternoon light. Oversized scalloped dusty-pink lampshades trimmed in mustard-gold fringe float over solid oak tables, blush velvet banquettes, eclectic café chairs, cobalt flower vases, and a striking mural of Mesopotamian legend Şahmaran."}
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: DISH SHOWCASE (Salad + Octopus) */}
          <section className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#b28a3c] block mb-1">
                {isDe ? "Die Küche im Detail" : "From the Halal Kitchen"}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest">
                {isDe
                  ? "Halal-zertifizierte Meze, Rote Bete & Ahtapot vom Grill"
                  : "Halal-Certified Meze, Roasted Beetroot & Charred Octopus"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-forest/80 leading-relaxed">
                {isDe
                  ? "Auf der offiziellen Speisekarte (osmanstoechter.de/menu/) trägt die Küche ausdrücklich das Siegel „Halal Certified Food – Unsere Küche ist Halal“ (alle Fleischgerichte ohne Schweinefleisch), begleitet von einer sorgfältig kuratierten Bar- und Getränkekarte. Vegetarische und vegane Klassiker bilden gleichberechtigt die Basis des Menüs:"
                  : "Per osmanstoechter.de/menu/, the culinary kitchen is officially marked Halal-certified (“Our kitchen is Halal”), paired seamlessly with a full evening wine, cocktail, and Rakı bar. Vegetarian and vegan dishes stand proudly alongside seafood and grilled poultry:"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: Beetroot Salad */}
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-3xl border-2 border-forest/15 bg-white p-3 shadow-xl transition-all duration-300 hover:border-[#E6B84A] hover:shadow-2xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-forest/5">
                    <img
                      src="/magazin/osmans-toechter/salad-beetroot-pan.webp?v=1"
                      alt={
                        isDe
                          ? "Salat mit zweierlei Roter Bete, Radieschen, Brotwürfeln und Pistazienkrumen"
                          : "Roasted red and golden beetroot salad with thin radishes, croutons, and pistachio crumble"
                      }
                      className="h-full w-full object-cover"
                      loading="lazy"
                      width={1200}
                      height={900}
                    />
                  </div>
                  <div className="mt-2.5 px-1.5 text-[11px] text-forest/65">
                    <strong className="text-forest block text-xs mb-0.5">
                      {isDe
                        ? "Rote-Bete-Salat & Pfannen-Spezialität"
                        : "Two-Tone Beetroot Salad & Pan Sear"}
                    </strong>
                    {isDe
                      ? "Zweierlei Rote Bete mit hauchdünnen Radieschen, Brotwürfeln und Pistazien — ideal als leichter Kontrast am Sharing-Tisch."
                      : "Roasted crimson and golden beets layered with paper-thin radishes, toasted pita croutons, and crushed pistachios."}
                  </div>
                </div>
              </div>

              {/* Card 2: Octopus Skewer */}
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-3xl border-2 border-forest/15 bg-white p-3 shadow-xl transition-all duration-300 hover:border-[#E6B84A] hover:shadow-2xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-forest/5">
                    <img
                      src="/magazin/osmans-toechter/octopus-skewer-ahtapot.webp?v=1"
                      alt={
                        isDe
                          ? "Gegrillter Oktopus-Spieß mit Kirschtomaten auf Humus und Kräuteröl"
                          : "Charred grilled octopus skewer with cherry tomatoes over creamy hummus and herb oil"
                      }
                      className="h-full w-full object-cover"
                      loading="lazy"
                      width={1200}
                      height={900}
                    />
                  </div>
                  <div className="mt-2.5 px-1.5 text-[11px] text-forest/65">
                    <strong className="text-forest block text-xs mb-0.5">
                      {isDe
                        ? "Gegrillter Oktopus-Spieß (Ahtapot)"
                        : "Charred Octopus Skewer (Ahtapot)"}
                    </strong>
                    {isDe
                      ? "Zarter Oktopus und geschmorte Kirschtomaten mit würziger Kruste auf samtiger Kichererbsencreme und grünem Kräuteröl."
                      : "Tender charred octopus and blistered cherry tomatoes with spiced crumb glaze resting over smooth chickpea puree and herb oil."}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: SPEISELY BUSINESS & B2B OVERFLOW CONVERSION BRIDGE */}
          <section className="rounded-3xl bg-gradient-to-br from-[#173C32] to-[#0d281f] text-white p-6 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#E6B84A]/20 text-[#E6B84A] grid place-items-center shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E6B84A]">
                  {isDe
                    ? "Für Berliner Teams & Office Manager"
                    : "For Berlin Teams & Event Planners"}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  {isDe
                    ? "Team-Dinner oder B2B Halal-Catering nahe Alexanderplatz gesucht?"
                    : "Planning a Team Dinner or Corporate Halal Catering Near Alexanderplatz?"}
                </h2>
              </div>
            </div>

            <p className="text-white/85 text-sm sm:text-base leading-relaxed">
              {isDe
                ? "Ob spontanes Team-Essen in Mitte oder strukturiertes Firmen-Catering direkt ins Büro rund um den Alexanderplatz: Wenn alle Tische abends vergeben sind oder Sie Meze-, Grill- und Buffet-Konzepte für 15 bis 300 Gäste direkt anfragen möchten, vergleichen Sie auf Speisely geprüfte Berliner Gastgeber:"
                : "Whether you are booking a dinner around Alexanderplatz or need direct buffet catering delivered to your Berlin office for 15 to 300 guests, compare vetted Berlin kitchens transparently on Speisely:"}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <Link
                to="/catering/ort/$city"
                params={{ city: "berlin" }}
                className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-3.5 text-sm font-semibold transition"
              >
                <div>
                  <span className="block text-white">
                    {isDe ? "Catering in Berlin vergleichen" : "Compare Catering in Berlin"}
                  </span>
                  <span className="block text-xs text-white/70 font-normal">
                    {isDe
                      ? "Business Lunch & Buffets ab 14,50 € / Pers."
                      : "From €14.50 per person"}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-[#E6B84A] shrink-0" />
              </Link>

              <Link
                to="/catering/halal"
                className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-3.5 text-sm font-semibold transition"
              >
                <div>
                  <span className="block text-white">
                    {isDe ? "Halal Catering & Buffets Berlin" : "Halal Catering & Buffets Berlin"}
                  </span>
                  <span className="block text-xs text-white/70 font-normal">
                    {isDe
                      ? "u. a. Khan Baba Berlin & RuStiko"
                      : "Featuring Khan Baba & RuStiko Berlin"}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-[#E6B84A] shrink-0" />
              </Link>
            </div>

            <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-3 text-xs text-white/80">
              <span>{isDe ? "Weitere Berliner Speisely-Besuche:" : "More Berlin Visits:"}</span>
              <Link
                to="/magazin/community/bebeq-restaurant-berlin"
                className="underline hover:text-[#E6B84A] font-medium"
              >
                BebeQ Spree-Promenade
              </Link>
              <span className="text-white/30">·</span>
              <Link
                to="/magazin/community/king-tut-restaurant-berlin"
                className="underline hover:text-[#E6B84A] font-medium"
              >
                King Tut Wilmersdorf
              </Link>
              <span className="text-white/30">·</span>
              <Link
                to="/catering/$slug"
                params={{ slug: "khan-baba" }}
                className="underline hover:text-[#E6B84A] font-medium"
              >
                Khan Baba Wedding
              </Link>
            </div>
          </section>

          {/* SECTION 5: VISITOR GUIDE & RESERVATION BOX */}
          <section className="bg-gradient-to-br from-[#EBF4EC] to-[#FAF7F0] rounded-3xl p-6 sm:p-8 border border-[#7FA46B]/25 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-forest/60">
                  {isDe ? "Alle Fakten auf einen Blick" : "Visitor Details"}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-forest mt-1">
                  {isDe
                    ? "Osmans Töchter Berlin besuchen & reservieren"
                    : "Visit & Reserve Osmans Töchter"}
                </h2>
              </div>
              <a
                href="https://osmanstoechter.de/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest text-white px-5 py-2.5 text-xs font-bold hover:bg-forest/90 transition shadow-md shrink-0"
              >
                <Globe className="h-4 w-4" />
                <span>{isDe ? "Website & OpenTable-Buchung" : "Website & Table Booking"}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-forest/10">
                <span className="font-bold text-forest block mb-1">📍 Adresse</span>
                <p className="text-forest/75 leading-relaxed">
                  Prenzlauer Allee 247 (Bötzow-Areal)
                  <br />
                  10405 Berlin-Prenzlauer Berg
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-forest/10">
                <span className="font-bold text-forest block mb-1">📞 Telefon & E-Mail</span>
                <p className="text-forest/75 leading-relaxed">
                  <a href="tel:+491722744662" className="hover:underline">
                    +49 172 274 46 62
                  </a>
                  <br />
                  <a
                    href="mailto:info@osmanstoechter.de"
                    className="hover:underline truncate block"
                  >
                    info@osmanstoechter.de
                  </a>
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-forest/10">
                <span className="font-bold text-forest block mb-1">⏰ Öffnungszeiten</span>
                <p className="text-forest/75 leading-relaxed">
                  Mo–Do: 17:30 – 00:00
                  <br />
                  Fr–Sa: 17:30 – 01:00
                  <br />
                  So: 16:00 – 22:00
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-forest/10">
                <span className="font-bold text-forest block mb-1">📱 Instagram & Presse</span>
                <p className="text-forest/75 leading-relaxed">
                  <a
                    href="https://www.instagram.com/osmanstoechter/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-center gap-1 text-forest font-semibold"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#E6B84A]" />
                    @osmanstoechter
                  </a>
                  <span className="block text-forest/60 text-[11px] mt-0.5">
                    Tagesspiegel · Falstaff · Creme Guides
                  </span>
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-forest/10 flex flex-wrap items-center justify-between gap-3 text-xs text-forest/75">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                {isDe
                  ? "Tische bis 10 Personen online reservierbar — Gruppen ab 10 Personen via E-Mail."
                  : "Tables up to 10 guests via OpenTable — larger groups via email inquiry."}
              </span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Osmans+T%C3%B6chter,+Prenzlauer+Allee+247,+10405+Berlin"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-forest hover:text-[#7FA46B] underline"
              >
                {isDe ? "Route in Google Maps aufrufen →" : "Open route in Google Maps →"}
              </a>
            </div>
          </section>

          {/* PARTNER CLAIM & COMMUNITY BRIDGE */}
          <RestaurantClaimBridge restaurantName="Osmans Töchter" city="Berlin" />

          {/* TRANSPARENCY DISCLOSURE */}
          <section className="rounded-2xl p-4 sm:p-5 bg-white/60 border border-forest/10 text-xs text-forest/70 space-y-2">
            <div className="flex items-center gap-2 font-bold text-forest">
              <Info className="h-4 w-4 text-[#7FA46B]" />
              <span>
                {isDe
                  ? "Transparenzhinweis & Redaktionsstandard"
                  : "Editorial Transparency & Photo Note"}
              </span>
            </div>
            <p className="leading-relaxed">
              {isDe
                ? "Unabhängiger Community-Redaktionsbeitrag zur kulinarischen Berliner Gastronomie (Kategorie: Community Story / selbst-bezahlte bzw. redaktionelle Empfehlung, keine bezahlte Anzeige). Die gezeigten Motive wurden redaktionell auf ein einheitliches 4:3-Magazinformat farblich abgestimmt."
                : "Independent editorial community feature spotlighting Berlin hospitality (self-paid / editorial recommendation, not a paid advertisement). All photography has been color-graded into a unified 4:3 magazine series."}
            </p>
          </section>

          {/* COMMUNITY CALLOUT */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-forest/10 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF4EC] text-forest px-3 py-1 text-xs font-bold">
                <Users className="h-3.5 w-3.5 text-[#7FA46B]" />
                <span>{isDe ? "Teile deine Berlin-Tipps" : "Share Your Berlin Finds"}</span>
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-forest">
                {isDe
                  ? "Warst du schon bei Osmans Töchter am Bötzow-Areal?"
                  : "Have you visited Osmans Töchter at Bötzow-Areal yet?"}
              </h3>
              <p className="text-forest/70 text-xs sm:text-sm max-w-xl">
                {isDe
                  ? "Schick uns deine Favoriten oder empfiehl uns weitere besondere Restaurants und Caterer in Berlin & ganz Deutschland."
                  : "Send us your dining impressions or nominate independent restaurants and caterers across Germany."}
              </p>
            </div>
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest text-white px-6 py-3 text-xs font-bold hover:bg-forest/90 transition shadow-md shrink-0"
            >
              <span>{isDe ? "Erlebnis einsenden" : "Submit Your Story"}</span>
            </a>
          </section>
        </main>

        <AboutSpeiselySection />
      </div>
    </SiteShell>
  );
}
