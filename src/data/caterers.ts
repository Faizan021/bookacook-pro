/* eslint-disable */
import { supabase } from "@/integrations/supabase/client";
import { BRANDING_ASSISTANT_ENABLED } from "@/utils/featureFlags";
import { generateSvgLogo, generateSvgBanner } from "@/utils/brandingGenerator";
import { getPublicCatererList } from "@/lib/caterer/menu.functions";

export type Caterer = {
  id: string;
  name: string;
  tagline: { de: string; en: string };
  rating: number;
  reviewCount: number;
  minOrder: number;
  minGuests: number;
  perPerson: number;
  time: string;
  leadTimeDays?: number;
  tags: string[];
  img: string;
  logo?: string;
  slug?: string;
  use_generated_branding?: boolean;
  status: "available" | "busy";
  area: string;
  address: string;
  phone: string;
  cat: "wedding" | "corporate" | "private" | "ramadan" | "christmas" | "business" | "all";
  verified: boolean;
  dietary: string[];
  about: { de: string; en: string };
  packages: any[];
  gallery?: { url: string; caption: { de: string; en: string } }[];
  menu?: { category?: string; [key: string]: any }[];
  serviceCategories?: string[];
  announcement_active?: boolean;
  announcement_bg_color?: string;
  announcement_text?: string;
  isShowcase?: boolean;
};

export const fallbackCaterers: Caterer[] = [
  {
    id: "rustiko",
    slug: "rustiko",
    name: "RuStiko – Sicilian Food Studio",
    tagline: {
      de: "Sizilianische & italienische Küche · Catering ab 20 € p.P. für 10–300 Gäste in Berlin & Brandenburg",
      en: "Sicilian & Italian Food Studio · Catering from €20 p.p. for 10–300 Guests in Berlin & Brandenburg",
    },
    rating: 5.0,
    reviewCount: 38,
    minOrder: 200,
    minGuests: 10,
    perPerson: 20,
    time: "48 Stunden Vorlauf",
    tags: [
      "Sizilianisches Catering",
      "Arancine & Fingerfood",
      "Pizza alla pala",
      "Espresso-Bar (Fiat 500)",
      "10–300 Gäste",
    ],
    serviceCategories: ["events", "corporate", "private", "wedding"],
    img: "/caterers/rustiko/01_hero_sicilian_buffet_hd.webp",
    logo: "/caterers/rustiko/logo.webp",
    status: "available",
    area: "Berlin & Brandenburg",
    address: "Britzer Damm 121, 12347 Berlin",
    phone: "",
    cat: "all",
    verified: true,
    dietary: [
      "Sizilianische Handwerkskunst",
      "Vegetarische Auswahl",
      "Auf Wunsch Mehrweggeschirr",
      "Belehrung nach § 43 IfSG",
    ],
    about: {
      de: "RuStiko – Sicilian Food Studio bringt frisch zubereitete sizilianische und italienische Küche zu Firmenevents, Empfängen, Hochzeiten und privaten Feiern in Berlin & Brandenburg – flexibel für 10 bis 300 Gäste.\n\nUnsere Menüs (Menü Classico und Menü Festa) starten ab 20 € pro Person (ab 10 Gästen) und sind als vollständige Mahlzeit pro Person kalkuliert. Im Mittelpunkt stehen handgemachte Arancine (z. B. 4 Käse, Ragù & Erbsen, Spinat & Ricotta, Salsiccia & Pilze), kreative Bruschette Gourmet, knusprige Pizzette, luftige Pizza alla pala, unser dreifarbiges Pasta-Trio (Verde, Rosa, Arancio), Lasagne, Parmigiana di Melanzane sowie klassisches Tiramisù im Glas und hausgemachtes Gelato.\n\nAuf Wunsch bringen wir unsere professionelle Espresso-Bar mit Barista im Fiat 500 (oder Live-Pizzabäcker, Gelato-Wagen, Crêpes & Waffeln) direkt zu Ihrer Location. Geliefert wird mit eigenem Fahrzeug – gerne auch in nachhaltigem Mehrweggeschirr.",
      en: "RuStiko – Sicilian Food Studio brings freshly prepared Sicilian and Italian cuisine to corporate events, brand openings, weddings, and private celebrations in Berlin & Brandenburg for 10 to 300 guests.\n\nMenus (Menü Classico and Menü Festa) start at €20 per person (min. 10 guests), calculated as a complete meal per guest. Highlights include crispy Arancine, gourmet Bruschette, Pizzette, airy Pizza alla pala, our tricolor pasta trio (Verde, Rosa, Arancio), Parmigiana di Melanzane, Lasagne, Tiramisù in glass jars, and artisanal gelato.\n\nUpon request, we bring our Fiat 500 Espresso Bar with an on-site barista, live pizza oven, gelato cart, or crêpes station directly to your event.",
    },
    announcement_active: true,
    announcement_bg_color: "primary",
    announcement_text:
      "🇮🇹 Menüs ab 20 € p.P. (10–300 Gäste) in Berlin & Brandenburg – auf Wunsch inkl. Espresso-Bar mit Barista vor Ort!",
    gallery: [
      {
        url: "/caterers/rustiko/01_hero_sicilian_buffet_hd.webp",
        caption: {
          de: "Sizilianisches Event-Buffet: Arancine, Pizza alla pala, Bruschette und handgemachte Pasta",
          en: "Sicilian Event Buffet: Arancine, Pizza alla pala, Bruschette and Artisan Pasta",
        },
      },
      {
        url: "/caterers/rustiko/05_bruschetta_gourmet.webp",
        caption: {
          de: "Bruschette Gourmet auf Marmor: Kürbis & Stracciatella, Pesto & Burrata, Mortadella & Pistazie",
          en: "Gourmet Bruschette on Marble: Pumpkin & Stracciatella, Pesto & Burrata, Mortadella & Pistachio",
        },
      },
      {
        url: "/caterers/rustiko/02_arancinette_fingerfood_showcase.webp",
        caption: {
          de: "Knusprige Arancine, ofenfrische Pizzette alla Siciliana & Brioche Ravazzate",
          en: "Crispy Arancine, Oven-Fresh Pizzette alla Siciliana & Brioche Ravazzate",
        },
      },
      {
        url: "/caterers/rustiko/01_pizza_parmigiana_hero.webp",
        caption: {
          de: "Handwerkliche Pizza mit San-Marzano-Tomaten, Fior di Latte & frischem Basilikum",
          en: "Artisanal Pizza with San Marzano Tomatoes, Fior di Latte & Fresh Basil",
        },
      },
      {
        url: "/caterers/rustiko/08_tiramisu_glas.webp",
        caption: {
          de: "Tiramisù im Glas mit edlem Kakao & sizilianische Ricotta-Cannoli mit Bronte-Pistazien",
          en: "Tiramisù in Glass Jars & Sicilian Ricotta Cannoli with Bronte Pistachios",
        },
      },
      {
        url: "/caterers/rustiko/03_pizzette_siciliana.webp",
        caption: {
          de: "Ofenfrische Pizza-Spezialitäten mit Kirschtomaten und Rosmarin",
          en: "Oven-fresh pizza specialties with cherry tomatoes and fresh rosemary",
        },
      },
      {
        url: "/caterers/rustiko/11_buffet_auswahl_salate.webp",
        caption: {
          de: "Warmhalte-Buffet für Firmenfeiern, Tagungen und Hochzeiten bis 300 Gäste",
          en: "Hot chafing dish buffet setup for corporate events and weddings up to 300 guests",
        },
      },
      {
        url: "/caterers/rustiko/13_espresso_bar_barista.webp",
        caption: {
          de: "Optional auf Wunsch: Live Espresso-Bar mit Barista vor Ort (Fiat 500)",
          en: "Optional Live Upgrade: On-site Fiat 500 Espresso Bar with dedicated Barista",
        },
      },
    ],
    packages: [
      {
        id: "menue-classico-piccolo",
        title: "Menü Classico · Piccolo Assaggio",
        badge: "Vollständige Mahlzeit",
        price_amount: 20,
        price_type: "per_person",
        min_guests: 10,
        image_url: "/caterers/rustiko/05_bruschetta_gourmet.webp",
        short_summary:
          "3–4 Sorten Häppchen nach Wahl + The Sicilian Dip Bar & Dessert (10–300 Gäste)",
        description:
          "Einstieg ab 20 € pro Person (ab 10 Gästen, als vollständige Mahlzeit kalkuliert) – ideal für Empfänge, Openings und Meetings. Individueller Preis je nach Gästezahl und Auswahl. Z. B. Antipasto: Arancine 4 Käse · Primo: Pasta verde mit Pesto & Stracciatella · Dessert: Tiramisù im Glas dazu Dips.",
        included_items: [
          "3–4 Sorten sizilianische Häppchen nach Wahl (z. B. Arancine, Bruschette Gourmet, Pizzette)",
          "Primo nach Wahl (z. B. Pasta verde mit Pesto, Stracciatella & Kirschtomate)",
          "The Sicilian Dip Bar (Pistaziencreme, Olivencreme, Pesto Trapanese) & Grissini",
          "Dessert-Abschluss (Tiramisù im Glas)",
          "Als vollständige Mahlzeit pro Person kalkuliert (10–300 Gäste)",
        ],
      },
      {
        id: "menue-la-tavolata",
        title: "La Tavolata · Die sizilianische Tafel",
        is_bestseller: true,
        price_amount: 0,
        price_type: "on_request",
        min_guests: 10,
        image_url: "/caterers/rustiko/02_arancinette_fingerfood_showcase.webp",
        short_summary: "4–6 Sorten Häppchen + Primi, Sicilian Dips & hausgemachtes Gelato",
        description:
          "Unser beliebtestes Arrangement für Firmenevents, Hochzeiten und Sommerfeste (10–300 Gäste). Z. B. Antipasti: Arancine Ragù & Erbsen, Bruschette Gourmet · Primo: Pasta rosa · Dessert: Panna cotta und hausgemachtes Gelato – dazu Dips.",
        included_items: [
          "4–6 Sorten Antipasti & Fingerfood (Arancine, Bruschette Gourmet, Piadina-Röllchen)",
          "Warme Primi nach Saison (Pasta verde/rosa oder Lasagne al Forno)",
          "The Sicilian Dip Bar mit knusprigen Grissini",
          "Inklusive Panna cotta & hausgemachtem Gelato Artigianale",
        ],
      },
      {
        id: "menue-festa",
        title: "Menü Festa · Gran Festa Siciliana",
        badge: "Komplett-Buffet",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 20,
        image_url: "/caterers/rustiko/01_hero_sicilian_buffet_hd.webp",
        short_summary:
          "Freie Auswahl aus allen Bausteinen, Pasta-Trio, Parmigiana, Gelato & Food-Design",
        description:
          "Das große sizilianische Fest-Catering für Brand Events, Galas und Hochzeiten bis 300 Gäste. Freie Kombination aus allen Antipasti, Primi (inkl. Pasta-Trio & Lasagne), Secondi (Parmigiana di Melanzane, Polpette), Dolci und auf Wunsch Live Espresso-Bar.",
        included_items: [
          "Individuelles Menü & Food-Installation (freie Auswahl aus allen Bausteinen)",
          "Antipasti: Arancine-Auswahl, Bruschette Gourmet & Parmigiana di Melanzane",
          "Primi: Pasta-Trio (Verde, Rosa, Arancio) & Lasagne in verschiedenen Sorten",
          "Desserts: Maritozzo con panna, Panna cotta, Tiramisù im Glas & hausgemachtes Gelato",
          "Optional kombinierbar mit Espresso-Bar (Barista vor Ort im Fiat 500)",
        ],
      },
      {
        id: "pizza-alla-pala-paket",
        title: "Pizza alla pala Paket",
        badge: "Ofenfrisch",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 10,
        image_url: "/caterers/rustiko/01_pizza_parmigiana_hero.webp",
        short_summary:
          "Lang ausgezogen, außen knusprig & innen luftig – ideal für Events bis 300 Gäste",
        description:
          "Traditionelle Pizza alla pala in handlichen Stücken serviert – buchbar als eigenständiges Paket oder als Ergänzung zu Menü Classico / Menü Festa.",
        included_items: [
          "Pizza alla pala Margherita (vegetarisch)",
          "Pizza alla pala Diavola & Capricciosa",
          "Pizza alla pala Aubergine, Mozzarella & frisches Basilikum",
          "Individuelle Wunschsorten für Ihr Event auf Anfrage",
        ],
      },
    ],
    menu: [
      {
        category: "Arancine & Fingerfood",
        name: "Arancine (6 sizilianische Varianten)",
        desc: "Außen knusprig, innen cremig: 4 Käse · Ragù & Erbsen · Spinat & Ricotta · Schinken & Mozzarella · Salsiccia & Pilze · Aubergine, Tomate & Provola",
        price_cents: 0,
        unit: "Im Menü ab 20 € p.P.",
        serves: 1,
        image_url: "/caterers/rustiko/02_arancinette_fingerfood_showcase.webp",
      },
      {
        category: "Arancine & Fingerfood",
        name: "Pizzette alla Siciliana",
        desc: "Ofenfrische Mini-Pizzen mit Tomate, zartem Mozzarella und frischem Basilikum",
        price_cents: 0,
        unit: "Im Menü ab 20 € p.P.",
        serves: 1,
        image_url: "/caterers/rustiko/03_pizzette_siciliana.webp",
      },
      {
        category: "Arancine & Fingerfood",
        name: "Calzoncini & Ravazzate Siciliane",
        desc: "Traditionell gebackene sizilianische Brioche-Teigtaschen und gefüllte Calzoncini mit Sesam",
        price_cents: 0,
        unit: "Auf Anfrage",
        serves: 1,
        image_url: "/caterers/rustiko/02_arancinette_fingerfood_showcase.webp",
      },
      {
        category: "Bruschette Gourmet & Dips",
        name: "Bruschetta Gourmet – Kürbis, Stracciatella & Olivenpulver",
        desc: "Geröstetes Landbrot mit samtiger Kürbiscreme, cremiger Stracciatella und aromatischem Olivenpulver",
        price_cents: 0,
        unit: "Im Menü ab 20 € p.P.",
        serves: 1,
        image_url: "/caterers/rustiko/05_bruschetta_gourmet.webp",
      },
      {
        category: "Bruschette Gourmet & Dips",
        name: "Bruschette Gourmet Vielfalt (9 Sorten)",
        desc: "U. a. Basilikum-Pesto & Confit-Tomaten · Mortadella & Pistazie · Ricotta, Feige & Honig · Caponata · Rote-Bete-Hummus · Räucherlachs & Dill",
        price_cents: 0,
        unit: "Im Menü ab 20 € p.P.",
        serves: 1,
        image_url: "/caterers/rustiko/05_bruschetta_gourmet.webp",
      },
      {
        category: "Bruschette Gourmet & Dips",
        name: "The Sicilian Dip Bar",
        desc: "Herzhafte Pistaziencreme, Zitronenricotta, Olivencreme, Pesto Trapanese & Knoblauchsauce mit knusprigen Grissini",
        price_cents: 0,
        unit: "Im Paket enthalten",
        serves: 1,
        image_url: "/caterers/rustiko/01_hero_sicilian_buffet_hd.webp",
      },
      {
        category: "Pasta & Primi",
        name: "Pasta Verde (Hausgemachtes Pesto)",
        desc: "Mit frischem Basilikum-Pesto, cremiger Stracciatella und süßen Kirschtomaten (Vegetarisch)",
        price_cents: 0,
        unit: "Im Menü ab 20 € p.P.",
        serves: 1,
        image_url: "/caterers/rustiko/06_pasta_verde.webp",
      },
      {
        category: "Pasta & Primi",
        name: "Pasta Rosa (Rote-Bete-Pesto)",
        desc: "Cremiges Rote-Bete-Pesto mit feinem Frischkäse und frischer Gartenkresse (Vegetarisch)",
        price_cents: 0,
        unit: "Im Menü ab 20 € p.P.",
        serves: 1,
        image_url: "/caterers/rustiko/07_pasta_rosa.webp",
      },
      {
        category: "Pasta & Primi",
        name: "Pasta Arancio & Lasagne-Variationen",
        desc: "Kürbiscreme mit knusprigem Guanciale & Pecorino sowie ofenfrische Lasagne al Forno (klassisch oder vegetarisch)",
        price_cents: 0,
        unit: "Auf Anfrage",
        serves: 1,
        image_url: "/caterers/rustiko/07_pasta_rosa.webp",
      },
      {
        category: "Pizza alla pala & Secondi",
        name: "Pizza alla pala (Auberginen, Margherita, Diavola & Capricciosa)",
        desc: "Lang ausgezogene Blechpizza – außen knusprig, innen luftig, portioniert in handlichen Event-Stücken",
        price_cents: 0,
        unit: "Auf Anfrage",
        serves: 6,
        image_url: "/caterers/rustiko/01_pizza_parmigiana_hero.webp",
      },
      {
        category: "Pizza alla pala & Secondi",
        name: "Parmigiana di Melanzane & Weitere Klassiker",
        desc: "Überbackene Auberginen sowie Gattò di patate, Polpette al sugo, Vitello tonnato, Piadina-Röllchen & Torta salata",
        price_cents: 0,
        unit: "Auf Anfrage",
        serves: 1,
        image_url: "/caterers/rustiko/11_buffet_auswahl_salate.webp",
      },
      {
        category: "Dolci & Desserts",
        name: "Tiramisù im Glas",
        desc: "Cremig und klassisch mit Mascarpone, Espresso und Kakao im praktischen Einzelglas serviert",
        price_cents: 0,
        unit: "Im Menü ab 20 € p.P.",
        serves: 1,
        image_url: "/caterers/rustiko/08_tiramisu_glas.webp",
      },
      {
        category: "Dolci & Desserts",
        name: "Panna Cotta, Maritozzo con Panna, Cannoli & Hausgemachtes Gelato",
        desc: "Authentische sizilianische und italienische Patisserie sowie Gelato Artigianale für Buffets und Empfänge",
        price_cents: 0,
        unit: "Auf Anfrage",
        serves: 1,
        image_url: "/caterers/rustiko/08_tiramisu_glas.webp",
      },
      {
        category: "Live-Services & Barista-Extras",
        name: "Espresso-Bar mit Barista vor Ort (Fiat 500)",
        desc: "Professionelle italienische Siebträger-Kaffeemaschine direkt auf Ihrem Event – frisch zubereitete Espresso- & Kaffeespezialitäten auf Wunsch",
        price_cents: 0,
        unit: "Live-Extra auf Anfrage",
        serves: 1,
        image_url: "/caterers/rustiko/13_espresso_bar_barista.webp",
      },
      {
        category: "Live-Services & Barista-Extras",
        name: "Live-Stationen: Pizza tonda live, Gelato-Wagen, Crêpes & Waffeln",
        desc: "Zusätzlich buchbar je nach Event & Location: mobiler Pizzaofen vor den Augen Ihrer Gäste, Gelato-Eiswagen, Slush-Bar, Popcorn oder Glühwein",
        price_cents: 0,
        unit: "Live-Extra auf Anfrage",
        serves: 1,
        image_url: "/caterers/rustiko/03_pizzette_siciliana.webp",
      },
    ],
  },
  {
    id: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3d0001",
    slug: "veedos-kitchen",
    name: "VeeDo's Kitchen",
    tagline: {
      de: "Pakistani & Indische Spezialitäten · Catering-Anfragen für Events & Feiern",
      en: "Pakistani & Indian Specialties · Catering enquiries for Events & Celebrations",
    },
    rating: 4.9,
    reviewCount: 38,
    minOrder: 0,
    minGuests: 15,
    perPerson: 0,
    time: "48 Stunden Vorlauf",
    tags: ["Pakistani Catering", "Buffet & Grill", "Events & Feiern"],
    serviceCategories: ["events", "wedding", "private", "ramadan"],
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&h=900&fit=crop",
    logo: generateSvgLogo("VeeDo's Kitchen", "Pakistani Catering"),
    status: "available",
    area: "Berlin & Umgebung",
    address: "Berlin & umliegende Städte, Deutschland",
    phone: "",
    cat: "all",
    verified: true,
    dietary: ["Orient-Spezialitäten", "Vegetarisch"],
    about: {
      de: "VeeDo's Kitchen bietet Catering-Anfragen für Feiern, Hochzeiten und geschäftliche Events in Berlin und umliegenden Städten. Auswahl an Biryani, Spezialitäten vom Grill und traditionellen Nachspeisen. Alle Preise auf Anfrage.",
      en: "VeeDo's Kitchen offers catering enquiries for celebrations, weddings, and corporate events in Berlin and adjacent cities. Selection of Biryani, grill specialties, and traditional desserts. All prices on request.",
    },
    announcement_active: true,
    announcement_bg_color: "primary",
    announcement_text:
      "ℹ️ Ihre Anfrage ist unverbindlich. Der Caterer bestätigt Verfügbarkeit und Details separat.",
    packages: [
      {
        id: "biryani-party-menu",
        title: "Biryani Party Menu",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 20,
        short_summary: "Chicken Dum Biryani, Seekh Kebab Platter, Raita, Salad & Gulab Jamun",
        description:
          "Das ultimative Biryani-Party-Paket inkl. Chicken Dum Biryani, frisch gegrillten Seekh Kebabs, hausgemachtem Raita, frischem Salat und warmen Gulab Jamun.",
        included_items: [
          "Chicken Dum Biryani",
          "Seekh Kebab Platter",
          "Raita",
          "Fresh Salad",
          "Gulab Jamun",
        ],
      },
      {
        id: "traditional-dawat-menu",
        title: "Traditional Dawat Menu",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 25,
        short_summary: "Lahori Nihari, Chicken Karahi, Basmati Rice, Naan & Shahi Kheer",
        description:
          "Traditionelles Festtagsmenü mit zartem Lahori Nihari, Peshawari Chicken Karahi, aromatischem Basmatireis, frischem Naan und cremiger Shahi Kheer.",
        included_items: [
          "Lahori Khas Nihari",
          "Peshawari Chicken Karahi",
          "Plain Basmati Rice",
          "Garlic Naan",
          "Shahi Kheer",
        ],
      },
      {
        id: "mehndi-dholki-menu",
        title: "Mehndi & Dholki Menu",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 30,
        short_summary: "Chicken Tikka, Chapli Kebab, Samosa, Chana Chaat, Naan & Jalebi",
        description:
          "Buntes Fingerfood- & BBQ-Buffet für Pre-Wedding-Feiern inkl. Live-Style Starters, Grill-Spezialitäten, Naan und frischer Jalebi.",
        included_items: [
          "Chicken Tikka",
          "Chapli Kebab",
          "Samosa",
          "Chana Chaat",
          "Fresh Naan",
          "Jalebi",
        ],
      },
      {
        id: "wedding-shahi-buffet",
        title: "Wedding Shahi Buffet",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 50,
        short_summary: "Mutton Biryani, Chicken Handi, Malai Boti, Naan, Ras Malai & Kheer",
        description:
          "Exklusives Hochzeitsbuffet mit Shahi Mutton Biryani, cremiger Chicken Handi, Malai Boti, Naan-Auswahl sowie Ras Malai und Kheer.",
        included_items: [
          "Shahi Mutton Biryani",
          "Chicken Handi",
          "Malai Boti",
          "Garlic & Plain Naan",
          "Ras Malai",
          "Shahi Kheer",
        ],
      },
      {
        id: "aqeeqah-catering-menu",
        title: "Aqeeqah Catering Menu",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 30,
        short_summary: "Mutton Karahi, Mutton Pulao, Naan, Salad & Gajar Halwa",
        description:
          "Traditionelles Aqeeqah-Buffet mit frischem Mutton Karahi, Mutton Yakhni Pulao, Tandoori Breads, frischem Salat und Gajar Halwa.",
        included_items: [
          "Mutton Karahi",
          "Mutton Yakhni Pulao",
          "Tandoori Roti",
          "Fresh Salad",
          "Gajar Halwa",
        ],
      },
      {
        id: "ramadan-iftar-buffet",
        title: "Ramadan Iftar Buffet",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 25,
        short_summary: "Datteln, Samosa, Pakora, Dahi Bhalla, Rooh Afza, Chicken Biryani & Naan",
        description:
          "Reichhaltiges Iftar-Buffet mit Datteln, Samosas, Pakoras, Dahi Bhalla, kühlem Rooh Afza, gefolgt von Chicken Biryani und Naan.",
        included_items: [
          "Datteln & Iftar Snacks",
          "Samosa & Pakora",
          "Dahi Bhalla",
          "Rooh Afza Lassi",
          "Chicken Biryani",
          "Naan",
        ],
      },
      {
        id: "office-community-event-menu",
        title: "Office & Community Event Menu",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 20,
        short_summary: "Chicken Biryani, Daal Tarka, Naan, Salad & Mineral Water",
        description:
          "Unkompliziertes Catering für Firmen-Lunches und Community-Events inkl. Hauptgang, Beilage, Brot und Getränken.",
        included_items: ["Chicken Biryani", "Daal Tarka", "Fresh Naan", "Salad", "Mineral Water"],
      },
      {
        id: "vegetarian-pakistani-menu",
        title: "Vegetarian Pakistani Menu",
        price_amount: 0,
        price_type: "on_request",
        min_guests: 15,
        short_summary: "Vegetable Biryani, Palak Paneer, Daal Mash, Naan, Raita & Kheer",
        description:
          "100% vegetarisches Spezialitäten-Buffet mit gemischter Gemüserreis-Biryani, Palak Paneer, Daal Mash, Naan und Kheer.",
        included_items: [
          "Vegetable Biryani",
          "Palak Paneer",
          "Daal Mash",
          "Fresh Naan",
          "Raita",
          "Shahi Kheer",
        ],
      },
    ],
    menu: [
      // 1. Biryani & Rice
      {
        id: "item-biryani-chicken",
        category: "Biryani & Rice",
        name: "Chicken Dum Biryani",
        desc: {
          de: "Traditionell im Tonkrug gedämpfter Basmati-Safranreis mit zartem Hähnchenfleisch, orientalischen Gewürzen, Raita & Salat.",
          en: "Traditional dum-cooked saffron basmati rice with tender chicken, aromatic spices, raita & salad.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&h=600&fit=crop",
      },
      {
        id: "item-biryani-mutton",
        category: "Biryani & Rice",
        name: "Mutton Biryani",
        desc: {
          de: "Festliche Lamm-Biryani mit zart geschmortem Lammfleisch, Nüssen, Rosinen und erlesenem Basmatireis.",
          en: "Royal mutton biryani cooked with tender lamb meat, nuts, raisins, and aromatic basmati rice.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&h=600&fit=crop",
      },
      {
        id: "item-biryani-beef",
        category: "Biryani & Rice",
        name: "Beef Biryani",
        desc: {
          de: "Herzhafte Rinder-Biryani mit zartem Rindfleisch, aromatischen Gewürzen und duftendem Safran-Basmatireis.",
          en: "Savory beef biryani with tender beef cuts, spices, and fragrant saffron basmati rice.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&h=600&fit=crop",
      },
      {
        id: "item-biryani-veg",
        category: "Biryani & Rice",
        name: "Vegetable Biryani",
        desc: {
          de: "Aromatische Reispfanne mit frischem Saisongemüse, Erbsen, Paneer, Cashews und Safran.",
          en: "Aromatic basmati rice dish with fresh seasonal vegetables, peas, paneer, cashews & saffron.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=800&h=600&fit=crop",
      },
      {
        id: "item-pulao-chicken",
        category: "Biryani & Rice",
        name: "Chicken Pulao",
        desc: {
          de: "Milder Gewürzreis gekocht in kräftiger Hühnerbrühe mit Nelken, Zimt und Zwiebeln.",
          en: "Mildly spiced basmati rice simmered in rich chicken broth with whole spices.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&h=600&fit=crop",
      },
      {
        id: "item-pulao-mutton",
        category: "Biryani & Rice",
        name: "Mutton Pulao",
        desc: {
          de: "Traditioneller Lamm-Pulao mit feiner Note von schwarzem Pfeffer, Kardamom und geschmorten Zwiebeln.",
          en: "Traditional mutton pulao infused with black pepper, cardamom, and caramelized onions.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&h=600&fit=crop",
      },
      {
        id: "item-pulao-yakhni",
        category: "Biryani & Rice",
        name: "Yakhni Pulao",
        desc: {
          de: "Klassischer Yakhni-Reis in reduzierter Knochenbrühe gekocht für maximalen Geschmack.",
          en: "Classic Yakhni pulao cooked in reduced bone broth for deep aromatic flavor.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&h=600&fit=crop",
      },
      {
        id: "item-pulao-matar",
        category: "Biryani & Rice",
        name: "Matar Pulao",
        desc: {
          de: "Duftender Basmatireis mit süßen Erbsen, Kreuzkümmel und einem Hauch von Ghee.",
          en: "Fragrant basmati rice tossed with sweet green peas, cumin seeds, and ghee.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=800&h=600&fit=crop",
      },
      {
        id: "item-rice-zeera",
        category: "Biryani & Rice",
        name: "Zeera Rice",
        desc: {
          de: "Gedämpfter Basmatireis angeröstet mit gerösteten Kreuzkümmelsamen und frischem Koriander.",
          en: "Steamed basmati rice tempered with roasted cumin seeds and fresh coriander.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&h=600&fit=crop",
      },
      {
        id: "item-rice-basmati",
        category: "Biryani & Rice",
        name: "Plain Basmati Rice",
        desc: {
          de: "Reiner, langkörniger Basmatireis auf den Punkt gedämpft.",
          en: "Pure long-grain fluffy basmati rice steamed to perfection.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&h=600&fit=crop",
      },
      {
        id: "item-dessert-zarda-rice",
        category: "Biryani & Rice",
        name: "Zarda",
        desc: {
          de: "Süßer Festtags-Safranreis mit Mandeln, Pistazien, Rosinen und Kokosraspeln.",
          en: "Sweet festive saffron rice enriched with almonds, pistachios, raisins & coconut.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&h=600&fit=crop",
      },

      // 2. Traditional Pakistani Specialities
      {
        id: "item-lahori-nihari",
        category: "Traditional Pakistani Specialities",
        name: "Nihari",
        desc: {
          de: "Langsam über Nacht geschmortes Rinderfleisch in würziger Gravy-Sauce mit frischem Ingwer & Chili.",
          en: "Slow-cooked beef stew in rich aromatic gravy served with fresh ginger & green chili.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-shahi-haleem",
        category: "Traditional Pakistani Specialities",
        name: "Haleem",
        desc: {
          de: "Cremiger Eintopf aus Weizen, Gerste, Linsen und zart geschmortem Fleisch mit Röstzwiebeln.",
          en: "Creamy slow-cooked stew of wheat, barley, lentils, and tender meat garnished with fried onions.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-mutton-paya",
        category: "Traditional Pakistani Specialities",
        name: "Paya",
        desc: {
          de: "Traditionelle Lammhaxen-Suppe mit intensiver Gewürznote, perfekt zu frischem Naan.",
          en: "Traditional slow-simmered mutton trotters soup with rich aromatic spices.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-kunna-gosht",
        category: "Traditional Pakistani Specialities",
        name: "Kunna Gosht",
        desc: {
          de: "Chinioti Spezialität: Zartes Lammfleisch im Tonkrug geschmort mit Kreuzkümmel und dunkler Gravy.",
          en: "Chinioti specialty: Mutton slow-cooked in earthenware clay pot with cumin and rich gravy.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-aloo-gosht",
        category: "Traditional Pakistani Specialities",
        name: "Aloo Gosht",
        desc: {
          de: "Klassisches Lamm- oder Rinder-Curry mit Kartoffeln in herzhafter Tomaten-Zwiebel-Gravy.",
          en: "Home-style mutton or beef curry stewed with tender potatoes and fresh herbs.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop",
      },
      {
        id: "item-keema-matar",
        category: "Traditional Pakistani Specialities",
        name: "Keema Matar",
        desc: {
          de: "Würziges Rinderhackfleisch gebraten mit grünen Erbsen, Ingwer, Knoblauch und Garam Masala.",
          en: "Minced beef sautéed with green peas, ginger, garlic, and aromatic Garam Masala.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop",
      },
      {
        id: "item-kofta-curry",
        category: "Traditional Pakistani Specialities",
        name: "Kofta Curry",
        desc: {
          de: "Saftige Fleischbällchen aus Rinderhack geschmort in pikant gewürzter Joghurt-Gravy.",
          en: "Juicy minced beef meatballs simmered in a spiced yogurt and onion curry gravy.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop",
      },

      // 3. Chicken Dishes
      {
        id: "item-chicken-karahi",
        category: "Chicken Dishes",
        name: "Chicken Karahi",
        desc: {
          de: "Frisch zubereitetes Hähnchen-Curry aus dem Kadhai mit sonnengereiften Tomaten & schwarzem Pfeffer.",
          en: "Fresh wok-cooked chicken curry with ripe tomatoes, black pepper, and fresh coriander.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop",
      },
      {
        id: "item-chicken-handi",
        category: "Chicken Dishes",
        name: "Chicken Handi",
        desc: {
          de: "Cremiges Hähnchen-Curry im Tonkrug mit Sahne, Bockshornklee und milder Mandelsauce.",
          en: "Creamy boneless chicken curry prepared in clay pot with cream, fenugreek, and almonds.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop",
      },
      {
        id: "item-chicken-qorma",
        category: "Chicken Dishes",
        name: "Chicken Qorma",
        desc: {
          de: "Königliches Moghul-Hähnchen-Qorma geschmort mit Röstzwiebeln, Joghurt und Nüssen.",
          en: "Royal Mughlai chicken qorma braised with fried onions, yogurt, and aromatic spices.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop",
      },
      {
        id: "item-achari-chicken",
        category: "Chicken Dishes",
        name: "Achari Chicken",
        desc: {
          de: "Pikant-säuerliches Hähnchen-Curry gekocht mit traditionellem Einlegegewürz (Pickle Spices).",
          en: "Tangy and spicy chicken curry cooked with traditional pickling spices (Achar).",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop",
      },
      {
        id: "item-chicken-jalfrezi",
        category: "Chicken Dishes",
        name: "Chicken Jalfrezi",
        desc: {
          de: "Zartes Hähnchenbrustfilet gebraten mit bunten Paprikastreifen, Zwiebeln & Ei.",
          en: "Boneless chicken stir-fried with crisp bell peppers, onions, and spicy tomato sauce.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop",
      },
      {
        id: "item-butter-chicken",
        category: "Chicken Dishes",
        name: "Butter Chicken",
        desc: {
          de: "Gegrilltes Tikka-Hähnchen in samtiger Tomaten-Sahne-Butter-Sauce.",
          en: "Tandoori grilled chicken pieces in a silky smooth tomato, butter, and cream sauce.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop",
      },

      // 4. Mutton & Beef Dishes
      {
        id: "item-mutton-karahi",
        category: "Mutton & Beef Dishes",
        name: "Mutton Karahi",
        desc: {
          de: "Zartes Lammfleisch im Kadhai geschmort mit Tomaten, schwarzem Pfeffer, Ingwer & Koriander.",
          en: "Tender mutton cooked in Karahi wok with tomatoes, black pepper, ginger & cilantro.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-mutton-qorma",
        category: "Mutton & Beef Dishes",
        name: "Mutton Qorma",
        desc: {
          de: "Festliches Lamm-Qorma in dicker, aromatischer Joghurt-Kewra-Gravy.",
          en: "Festive mutton qorma slow-cooked in thick spiced yogurt and Kewra gravy.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-beef-karahi",
        category: "Mutton & Beef Dishes",
        name: "Beef Karahi",
        desc: {
          de: "Herzhaftes Rindfleisch-Karahi gebraten mit frischen Tomaten, grünen Chilis & Ingwer.",
          en: "Flavorful beef karahi sautéed with fresh tomatoes, green chilies, and julienned ginger.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-beef-qorma",
        category: "Mutton & Beef Dishes",
        name: "Beef Qorma",
        desc: {
          de: "Reichhaltiges Rinder-Qorma geschmort nach traditionellem Lahori Rezept.",
          en: "Rich beef qorma braised slowly according to traditional Lahori recipe.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },

      // 5. BBQ & Grilled Dishes
      {
        id: "item-bbq-chicken-tikka",
        category: "BBQ & Grilled Dishes",
        name: "Chicken Tikka",
        desc: {
          de: "In Joghurt & Gewürzen marinierte Hähnchenkeule auf Holzkohle gegrillt.",
          en: "Charcoal-grilled chicken leg marinated in spiced yogurt and herbs.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop",
      },
      {
        id: "item-bbq-chicken-boti",
        category: "BBQ & Grilled Dishes",
        name: "Chicken Boti",
        desc: {
          de: "Saftige Hähnchenbrust-Stücke gegrillt am Spieß mit Minzsauce.",
          en: "Juicy boneless chicken breast cubes skewered and grilled over charcoal.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop",
      },
      {
        id: "item-bbq-malai-boti",
        category: "BBQ & Grilled Dishes",
        name: "Malai Boti",
        desc: {
          de: "Zarte Hähnchenboti mariniert in Frischkäse, Sahne und weißem Pfeffer.",
          en: "Melt-in-mouth chicken pieces marinated in cream, cheese, and white pepper.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop",
      },
      {
        id: "item-seekh-kebabs",
        category: "BBQ & Grilled Dishes",
        name: "Seekh Kebab",
        desc: {
          de: "Saftig gegrillte Hackfleischspieße vom Lamm & Rind mit Minz-Chutney.",
          en: "Juicy grilled minced lamb and beef skewers seasoned with fresh herbs.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop",
      },
      {
        id: "item-bbq-chapli-kebab",
        category: "BBQ & Grilled Dishes",
        name: "Chapli Kebab",
        desc: {
          de: "Peshawari Rinderhack-Frikadellen gebraten mit Granatapfelkernen & Tomatenscheibe.",
          en: "Traditional Peshawari spiced minced beef patties with pomegranate seeds & tomato.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop",
      },
      {
        id: "item-bbq-reshmi-kebab",
        category: "BBQ & Grilled Dishes",
        name: "Reshmi Kebab",
        desc: {
          de: "Zarte Hähnchenhackspieße verfeinert mit Eiweiß, Sahne & Safran.",
          en: "Silky soft minced chicken skewers seasoned with mild aromatic cream & saffron.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop",
      },
      {
        id: "item-bbq-mixed-platter",
        category: "BBQ & Grilled Dishes",
        name: "Mixed Grill Platter",
        desc: {
          de: "Gemischte Grillplatte: Chicken Tikka, Malai Boti, Seekh Kebab & Chapli Kebab.",
          en: "Assorted grill platter featuring Chicken Tikka, Malai Boti, Seekh & Chapli Kebab.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop",
      },

      // 6. Daal & Vegetarian Dishes
      {
        id: "item-daal-chana",
        category: "Daal & Vegetarian Dishes",
        name: "Daal Chana",
        desc: {
          de: "Gelbe Kichererbsenlinsen langsam gekocht und mit Knoblauch-Kümmel-Tarka verfeinert.",
          en: "Yellow split chickpeas cooked slow and tempered with garlic, cumin & ghee.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-daal-mash",
        category: "Daal & Vegetarian Dishes",
        name: "Daal Mash",
        desc: {
          de: "Weiße Urid-Linsen trocken gebraten in Kadhai mit grünem Chili, Ingwer & Butter.",
          en: "Skinned white lentils wok-fried dry with green chili, ginger & butter.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-daal-tarka",
        category: "Daal & Vegetarian Dishes",
        name: "Daal Tarka",
        desc: {
          de: "Cremige gelbe Linsensuppe serviert mit knusprigem Anfragen-Tarka aus Ingwer & Zwiebeln.",
          en: "Creamy yellow lentils finished with aromatic butter garlic & chili tempering.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-chana-masala",
        category: "Daal & Vegetarian Dishes",
        name: "Chana Masala",
        desc: {
          de: "Kichererbsen in würziger Tomaten-Zwiebel-Sauce nach Lahori Art.",
          en: "Savory chickpeas stewed in spiced onion tomato curry Lahori style.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop",
      },
      {
        id: "item-aloo-palak",
        category: "Daal & Vegetarian Dishes",
        name: "Aloo Palak",
        desc: {
          de: "Frischer Spinat gekocht mit würzigen Kartoffelwürfeln.",
          en: "Fresh spinach cooked with spiced potato cubes and fenugreek.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=800&h=600&fit=crop",
      },
      {
        id: "item-palak-paneer",
        category: "Daal & Vegetarian Dishes",
        name: "Palak Paneer",
        desc: {
          de: "Cremiger Spinat mit hausgemachten indischen Käsewürfeln.",
          en: "Creamy spinach curry with soft homemade cottage cheese cubes.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=800&h=600&fit=crop",
      },
      {
        id: "item-mix-veg-curry",
        category: "Daal & Vegetarian Dishes",
        name: "Mixed Vegetable Curry",
        desc: {
          de: "Bunt gemischtes Saisongemüse (Karotten, Erbsen, Blumenkohl) in feiner Curry sauce.",
          en: "Seasonal garden vegetables cooked in a fragrant curry gravy.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=800&h=600&fit=crop",
      },

      // 7. Street Food & Starters
      {
        id: "item-starter-samosa",
        category: "Street Food & Starters",
        name: "Samosa",
        desc: {
          de: "Knusprige Teigtaschen gefüllt mit würzigem Kartoffel-Erbsen-Masala.",
          en: "Crispy fried pastry filled with spiced potato and green pea filling.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-starter-veg-pakora",
        category: "Street Food & Starters",
        name: "Vegetable Pakora",
        desc: {
          de: "In Kichererbsenteig frittierte Gemüsestücke (Zwiebeln, Kartoffeln, Spinat).",
          en: "Deep-fried crispy vegetable fritters coated in spiced chickpea batter.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-starter-chicken-pakora",
        category: "Street Food & Starters",
        name: "Chicken Pakora",
        desc: {
          de: "Saftiges Hähnchenbrustfilet in würziger Pakora-Panade goldbraun frittiert.",
          en: "Crispy fried spiced chicken tenders in chickpea flour batter.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-starter-spring-rolls",
        category: "Street Food & Starters",
        name: "Spring Rolls",
        desc: {
          de: "Knusprige Frühlingsrollen gefüllt mit Hähnchen und feinem Gemüse.",
          en: "Crispy rolls filled with shredded chicken and seasoned vegetables.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-starter-chana-chaat",
        category: "Street Food & Starters",
        name: "Chana Chaat",
        desc: {
          de: "Erfrischender Kichererbsensalat mit Tomaten, Zwiebeln, Tamarinden-Chutney & Chaat Masala.",
          en: "Tangy chickpea salad with onions, tomatoes, tamarind chutney & Chaat spices.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-starter-dahi-bhalla",
        category: "Street Food & Starters",
        name: "Dahi Bhalla",
        desc: {
          de: "Weiche Linsenbällchen in cremig gewürztem Joghurt mit süß-säuerlichen Chutneys.",
          en: "Soft lentil dumplings soaked in sweetened spiced yogurt with chutneys.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-starter-papri-chaat",
        category: "Street Food & Starters",
        name: "Papri Chaat",
        desc: {
          de: "Knusprige Teig-Papris mit Kichererbsen, Kartoffeln, Joghurt & Minz-Chutney.",
          en: "Crispy flour crackers topped with potatoes, chickpeas, yogurt & mint chutney.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-starter-gol-gappay",
        category: "Street Food & Starters",
        name: "Gol Gappay",
        desc: {
          de: "Knusprige Hohlkugeln gefüllt mit Kichererbsen & würzig-saurem Tamarindenwasser.",
          en: "Crispy hollow puris served with spiced chickpea filling & tangy tamarind water.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },

      // 8. Breads & Sides
      {
        id: "item-bread-naan",
        category: "Breads & Sides",
        name: "Naan",
        desc: {
          de: "Ofenfrisches Fladenbrot im Tandoor gebacken.",
          en: "Freshly baked leavened flatbread from the tandoor oven.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-bread-garlic-naan",
        category: "Breads & Sides",
        name: "Garlic Naan",
        desc: {
          de: "Ofenfrisches Naan bestrichen mit Knoblauchbutter & frischem Koriander.",
          en: "Tandoori naan brushed with garlic butter and fresh coriander.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-bread-tandoori-roti",
        category: "Breads & Sides",
        name: "Tandoori Roti",
        desc: {
          de: "Traditionelles Vollkorn-Fladenbrot aus dem Tonofen.",
          en: "Whole wheat flatbread baked crispy in clay tandoor.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-bread-chapati",
        category: "Breads & Sides",
        name: "Chapati",
        desc: {
          de: "Dünnes Vollkorn-Fladenbrot von der Gusseisenplatte (Tawa).",
          en: "Thin unleavened whole wheat flatbread cooked on tawa.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-bread-paratha",
        category: "Breads & Sides",
        name: "Paratha",
        desc: {
          de: "Mehrschichtiges, mit Ghee bestrichenes knuspriges Fladenbrot.",
          en: "Flaky layered whole wheat flatbread fried with Ghee.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop",
      },
      {
        id: "item-side-raita",
        category: "Breads & Sides",
        name: "Raita",
        desc: {
          de: "Erfrischender Joghurt mit Gurken, Minze und geröstetem Kreuzkümmel.",
          en: "Cooling yogurt dip with cucumber, mint, and roasted cumin.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&h=600&fit=crop",
      },
      {
        id: "item-side-salad",
        category: "Breads & Sides",
        name: "Fresh Salad",
        desc: {
          de: "Frischer Salat aus Gurken, Tomaten, Zwiebeln, Zitronenscheiben & grüner Chili.",
          en: "Fresh garden salad of sliced cucumber, tomatoes, onions & lemon.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=600&fit=crop",
      },
      {
        id: "item-side-chutney",
        category: "Breads & Sides",
        name: "Chutney",
        desc: {
          de: "Hausgemachte Dips: Grünes Minz-Koriander-Chutney & Süßes Tamarinden-Chutney.",
          en: "Homemade dip selection: Mint coriander green chutney & sweet tamarind chutney.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&h=600&fit=crop",
      },
      {
        id: "item-side-pickles",
        category: "Breads & Sides",
        name: "Pickles",
        desc: {
          de: "Traditionell eingelegtes pikantes Mango- & Chili-Achar.",
          en: "Traditional spicy mixed mango and chili pickle (Achar).",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&h=600&fit=crop",
      },

      // 9. Desserts
      {
        id: "item-dessert-gulab-jamun",
        category: "Desserts",
        name: "Gulab Jamun",
        desc: {
          de: "Warme, in Kardamom-Rosenwasser-Sirup getränkte Milchbällchen.",
          en: "Warm soft milk-solid dumplings soaked in cardamom rose syrup.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&h=600&fit=crop",
      },
      {
        id: "item-dessert-kheer",
        category: "Desserts",
        name: "Kheer",
        desc: {
          de: "Cremiger Safran-Reispudding garniert mit gehobelten Mandeln & Pistazien.",
          en: "Creamy saffron rice pudding garnished with slivered almonds & pistachios.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&h=600&fit=crop",
      },
      {
        id: "item-dessert-gajar-halwa",
        category: "Desserts",
        name: "Gajar Halwa",
        desc: {
          de: "Traditionelles Karotten-Halwa gekocht in Milch, Ghee, Khoya und Nüssen.",
          en: "Traditional sweet carrot pudding cooked with milk, ghee, khoya & nuts.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&h=600&fit=crop",
      },
      {
        id: "item-dessert-suji-halwa",
        category: "Desserts",
        name: "Suji Halwa",
        desc: {
          de: "Klassisches Grieß-Halwa geröstet in Ghee mit Kardamom.",
          en: "Classic sweet semolina pudding roasted in ghee with cardamom.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&h=600&fit=crop",
      },
      {
        id: "item-dessert-ras-malai",
        category: "Desserts",
        name: "Ras Malai",
        desc: {
          de: "Zarte Hüttenkäse-Klößchen serviert in eisgekühlter Safran-Milch.",
          en: "Soft cottage cheese patties served in chilled saffron cardamom milk.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&h=600&fit=crop",
      },
      {
        id: "item-dessert-jalebi",
        category: "Desserts",
        name: "Jalebi",
        desc: {
          de: "Knusprige frittierte Safranteig-Spiralen getränkt in Zucker-Sirup.",
          en: "Crispy fried saffron batter spirals soaked in warm sugar syrup.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&h=600&fit=crop",
      },

      // 10. Drinks
      {
        id: "item-drink-mango-lassi",
        category: "Drinks",
        name: "Mango Lassi",
        desc: {
          de: "Cremiges Joghurtgetränk zubereitet mit fruchtigem Alphonso-Mangomark.",
          en: "Creamy yogurt drink blended with sweet Alphonso mango pulp.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&h=600&fit=crop",
      },
      {
        id: "item-drink-sweet-lassi",
        category: "Drinks",
        name: "Sweet Lassi",
        desc: {
          de: "Traditionelles süßes Joghurtgetränk verfeinert mit Kardamom.",
          en: "Traditional sweet churned yogurt beverage flavored with cardamom.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&h=600&fit=crop",
      },
      {
        id: "item-drink-salted-lassi",
        category: "Drinks",
        name: "Salted Lassi",
        desc: {
          de: "Erfrischend-herbes Joghurtgetränk mit geröstetem Kreuzkümmel und Meersalz.",
          en: "Refreshing savory yogurt drink flavored with roasted cumin and sea salt.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&h=600&fit=crop",
      },
      {
        id: "item-drink-rooh-afza",
        category: "Drinks",
        name: "Rooh Afza",
        desc: {
          de: "Erfrischendes orientalisches Kräuter- & Rosen-Sirup-Getränk.",
          en: "Refreshing herbal rose syrup drink served chilled with ice.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&h=600&fit=crop",
      },
      {
        id: "item-drink-soft-drinks",
        category: "Drinks",
        name: "Soft Drinks",
        desc: {
          de: "Auswahl an Erfrischungsgetränken (Coca-Cola, Fanta, Sprite).",
          en: "Assorted soft drinks (Coca-Cola, Fanta, Sprite).",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&h=600&fit=crop",
      },
      {
        id: "item-drink-water",
        category: "Drinks",
        name: "Mineral Water",
        desc: {
          de: "Gekühltes Mineralwasser (still / spritzig).",
          en: "Chilled bottled mineral water (still / sparkling).",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&h=600&fit=crop",
      },
      {
        id: "item-drink-chai",
        category: "Drinks",
        name: "Pakistani Chai",
        desc: {
          de: "Heißer, gekochter Gewürz-Milchtee mit Kardamom & Ingwer.",
          en: "Hot brewed Pakistani spiced milk tea infused with cardamom & ginger.",
        },
        price_cents: 0,
        unit: "Preis auf Anfrage",
        serves: 1,
        is_available: true,
        image_url:
          "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&h=600&fit=crop",
      },
    ],
  },
  {
    id: "partyservice-kuepper",
    slug: "partyservice-kuepper",
    name: "Partyservice Küpper",
    tagline: {
      de: "Feine Buffets, Event-Catering, Firmen-Abos & Gemeinschaftsverpflegung",
      en: "Fine Buffets, Event Catering, Corporate Subscriptions & Institutional Catering",
    },
    rating: 5.0,
    reviewCount: 48,
    minOrder: 150,
    minGuests: 10,
    perPerson: 18,
    time: "48 Stunden Vorlauf",
    tags: ["Event Catering", "Firmen-Abo", "Gemeinschaftsverpflegung", "Buffet"],
    serviceCategories: ["events", "daily-catering-subscriptions", "institutional-catering"],
    img: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&h=900&fit=crop",
    logo: generateSvgLogo("Partyservice Küpper", "Event & B2B Catering"),
    status: "available",
    area: "Solingen & NRW",
    address: "Solingen, Deutschland",
    phone: "+49 212 1234567",
    cat: "all",
    verified: true,
    dietary: ["Buffet-Klassiker", "Deftige Spezialitäten", "Vegetarisch"],
    about: {
      de: "Ihr erfahrener Partner für Event-Catering, tägliche Firmenverpflegung und Institutionen. Wir bieten maßgeschneiderte Buffets und Frische-Konzepte.",
      en: "Your experienced partner for event catering, daily corporate meals, and institutional dining.",
    },
    packages: [],
    menu: [],
  },
  {
    id: "kampala-rolex-germany",
    slug: "kampala-rolex-germany",
    name: "Kampala Rolex Germany",
    tagline: {
      de: "Authentisches ugandisches & ostafrikanisches Catering · Live-Rolex-Station & Festtags-Buffets in München",
      en: "Authentic Ugandan & East African Catering · Live Rolex Station & Warm Buffet Experience in Munich",
    },
    rating: 5.0,
    reviewCount: 28,
    minOrder: 250,
    minGuests: 15,
    perPerson: 25,
    time: "48 Stunden Vorlauf",
    leadTimeDays: 2,
    tags: [
      "Ugandisches Catering",
      "Live-Cooking Station",
      "Ostafrikanisches Buffet",
      "Firmenfeiern & Hochzeiten",
      "Individuelle Menüs",
    ],
    serviceCategories: ["events", "wedding", "private", "corporate", "christmas"],
    img: "/caterers/kampala-rolex-muenchen/06_buffet_event_guests.jpg",
    logo: "/caterers/kampala-rolex-muenchen/logo.png",
    status: "available",
    area: "München & Umgebung (Bayernweit auf Anfrage)",
    address: "München & Umgebung, Deutschland",
    phone: "+49 152 14438923",
    cat: "all",
    verified: true,
    dietary: ["Vegetarische Varianten auf Anfrage", "Ostafrika-Klassiker"],
    about: {
      de: "Bringen Sie den echten Geschmack Ugandas zu Ihrer nächsten Veranstaltung! Kampala Rolex Germany bietet authentisches ostafrikanisches Catering mit großzügigem Buffetservice, ansprechender Präsentation und einem unverwechselbaren kulinarischen Erlebnis in München und Umgebung.\n\nUnser Herzstück: Die interaktive Live-Ugandan-Rolex-Station, bei der traditionelle Rolex-Wraps (frisch gebackenes Chapati, gerollt mit fluffigem Omelett, feinem Gemüse und mariniertem Fleisch) frisch vor den Augen Ihrer Gäste zubereitet werden. Dazu servieren wir duftenden Pilau-Gewürzreis, zarte geschmorte Fleisch- und Hähnchengerichte, Matooke, handgemachte Samosas und frisches Kachumbari. Ob Firmenfeier, Weihnachtsfeier, Hochzeit oder privates Jubiläum – wir machen Essen zum unvergesslichen Event-Highlight.",
      en: "Bring the vibrant taste of Uganda and East Africa to your next event! Kampala Rolex Germany offers authentic catering with generous buffet service in chafing dishes, stunning presentation, and a truly memorable culinary journey in and around Munich.\n\nOur showstopper is the interactive Live Ugandan Rolex Station, where signature Rolex wraps (warm, flaky chapatis rolled with seasoned omelette, fresh vegetables, and tender meat) are prepared fresh right in front of your guests. Complemented by aromatic Pilau rice, slow-simmered beef & chicken stews, Matooke, golden samosas, and crisp Kachumbari salad.",
    },
    announcement_active: true,
    announcement_bg_color: "primary",
    announcement_text:
      "🎉 Jetzt anfragen: Exklusive Live-Rolex-Station & ostafrikanisches Buffet für Sommerfeste, Hochzeiten & Firmenevents in München!",
    gallery: [
      {
        url: "/caterers/kampala-rolex-muenchen/02_veggie_rolex_signature.webp",
        caption: {
          de: "Original Ugandan Veggie Rolex – Frisch gerolltes Chapati mit saftigem Gemüse-Omelett",
          en: "Original Ugandan Veggie Rolex – Freshly rolled chapati with savory vegetable omelette",
        },
      },
      {
        url: "/caterers/kampala-rolex-muenchen/02_ugandan_rolex_duo_signature.jpg",
        caption: {
          de: "Ugandan Rolex Wraps (Classic Veggie & Chicken) – Live auf der Tawa gerollt",
          en: "Ugandan Rolex Wraps (Classic Veggie & Chicken) – Rolled live on the tawa",
        },
      },
      {
        url: "/caterers/kampala-rolex-muenchen/01_live_station_foodtruck.jpg",
        caption: {
          de: "Live-Station & Food-Truck Event Setup",
          en: "Live Station & Food Truck Event Setup",
        },
      },
      {
        url: "/caterers/kampala-rolex-muenchen/04_pilau_rice_buffet.png",
        caption: {
          de: "Aromatischer Pilau-Gewürzreis im Warmhaltebuffet",
          en: "Aromatic Pilau spiced rice in chafing dish buffet",
        },
      },
      {
        url: "/caterers/kampala-rolex-muenchen/05_beef_meat_stew_chafing.jpg",
        caption: {
          de: "Slow-Cooked Beef Stew in reichhaltiger Tomaten-Gewürzsauce",
          en: "Slow-Cooked Beef Stew in rich tomato herb sauce",
        },
      },
      {
        url: "/caterers/kampala-rolex-muenchen/08_chapati_potatoes_sauce.png",
        caption: {
          de: "Luftig-blätterige Chapati & traditionelle Beilagen",
          en: "Flaky East African Chapati & traditional sides",
        },
      },
      {
        url: "/caterers/kampala-rolex-muenchen/12_hanging_grill_crisp_chicken.jpg",
        caption: {
          de: "Hängender Grill für knuspriges Festtags-Geflügel",
          en: "Hanging carousel grill for crispy festive chicken",
        },
      },
      {
        url: "/caterers/kampala-rolex-muenchen/07_meat_and_pilau_heatlamp.png",
        caption: {
          de: "Heißer Chafing-Dish Buffet-Service unter Wärmelampen",
          en: "Hot Chafing Dish Buffet Service under heat lamps",
        },
      },
      {
        url: "/caterers/kampala-rolex-muenchen/06_buffet_event_guests.jpg",
        caption: {
          de: "Begeisterte Gäste am ostafrikanischen Buffet",
          en: "Happy guests at the East African buffet",
        },
      },
    ],
    packages: [
      {
        id: "live-rolex-streetfood-experience",
        title: "Live Ugandan Rolex Experience",
        price_amount: 25,
        price_type: "per_person",
        min_guests: 20,
        badge: "🔥 BELIEBTESTES EVENT-PAKET",
        is_bestseller: true,
        image_url: "/caterers/kampala-rolex-muenchen/02_ugandan_rolex_duo_signature.jpg",
        short_summary:
          "Live vor Ort zubereitete ugandische Rolex-Wraps (Classic Veggie & Chicken), Samosas & frisches Kachumbari",
        description:
          "Das interaktive Streetfood-Highlight direkt auf Ihrem Event: Unsere Köche rollen die berühmten ugandischen Rolex frisch vor den Gästen auf der heißen Platte. Warmes, handgemachtes Chapati gefüllt mit saftigem Gemüse-Omelett, Tomaten, Zwiebeln und wahlweise zartem Chicken. Dazu servieren wir knusprig frittierte Samosas und erfrischenden Kachumbari-Salat.",
        included_items: [
          "Interaktive Live-Rolex-Station vor Ort",
          "Classic Veggie Rolex (Chapati mit frischem Gemüse-Omelett)",
          "Chicken Rolex (mit marinierten Hähnchenstreifen)",
          "Knusprige Samosas mit pikantem Dip",
          "Frisches Kachumbari (Tomaten-Zwiebel-Koriander-Salat)",
          "Traditionelle ugandische Chilisaucen",
        ],
      },
      {
        id: "grosses-kampala-festtags-buffet",
        title: "Das Große Ostafrika Festtags-Buffet",
        price_amount: 29,
        price_type: "per_person",
        min_guests: 25,
        badge: "FESTTAGS-WARMBUFFET",
        image_url: "/caterers/kampala-rolex-muenchen/05_beef_meat_stew_chafing.jpg",
        short_summary:
          "Aromatischer Pilau-Reis, geschmorter Rindfleischeintopf, zartes Hähnchen, Chapati, Matooke & Saucen",
        description:
          "Unser reichhaltiges Haupt-Buffet mit professionellem Warmservice in Chafing-Dishes. Perfekt für Firmenfeiern, Hochzeiten, Jahresabschlüsse und Jubiläen. Eine harmonische Kombination aus würzigem Fleisch, duftendem Reis und traditionellen Beilagen.",
        included_items: [
          "Aromatischer Pilau (ostafrikanischer Gewürzreis)",
          "Gedämpfter weißer Basmati-Reis",
          "Herzhafter Fleischeintopf (Slow-Cooked Beef Stew)",
          "Ostafrikanisches Hähnchen (mariniert & saftig geschmort)",
          "Traditionelle Matooke (gedämpfte Kochbananen)",
          "Frisch gebackene Chapati-Fladenbrote",
          "Frisches Kachumbari",
          "Traditionelle Saucen & Dips",
        ],
      },
      {
        id: "ostafrika-fingerfood-flying-buffet",
        title: "Ostafrika Fingerfood & Flying Buffet",
        price_amount: 22,
        price_type: "per_person",
        min_guests: 15,
        badge: "FLYING FINGERFOOD",
        image_url: "/caterers/kampala-rolex-muenchen/08_chapati_potatoes_sauce.png",
        short_summary:
          "Mini-Rolex-Bites, handgefaltete Samosas, Mandazi-Swahili-Gebäck & pikante Dips",
        description:
          "Ideal für lockere Stehempfänge, Networking-Events, Produkt-Launches und Office-Partys: Handliche ostafrikanische Fingerfood-Spezialitäten, unkompliziert zu genießen ohne schweres Besteck.",
        included_items: [
          "Mini-Rolex Rolls (handliche Fingerfood-Größe)",
          "Handgefaltete Rindfleisch- & Gemüse-Samosas",
          "Goldbraune Mandazi (Swahili Donuts / Krapfen)",
          "Würzige Kartoffel-Wedges mit ostafrikanischem Dip",
          "Kachumbari-Salatcups",
          "Tamarinden- & Mango-Chili-Dips",
        ],
      },
      {
        id: "ultimate-kampala-vip-kombi",
        title: "The Ultimate Kampala VIP Kombi-Erlebnis",
        price_amount: 38,
        price_type: "per_person",
        min_guests: 30,
        badge: "👑 VIP ALL-INCLUSIVE",
        image_url: "/caterers/kampala-rolex-muenchen/01_live_station_foodtruck.jpg",
        short_summary:
          "Vollständiges warmes Chafing-Buffet PLUS Live-Cooking-Rolex-Station & Dessert",
        description:
          "Die Königsklasse für exklusive Events, Hochzeiten und große Firmengalas: Ihre Gäste genießen das komplette ostafrikanische Warmspeisen-Buffet und können sich zusätzlich an der Live-Cooking-Station ihren individuellen Rolex frisch rollen lassen.",
        included_items: [
          "Interaktive Live-Rolex-Station vor Ort (unbegrenzt live gerollt)",
          "Chafing-Dish Warmservice mit Beef Stew & Grillhähnchen",
          "Aromatischer Pilau-Gewürzreis & Basmatireis",
          "Matooke & geröstete Gewürzkartoffeln",
          "Frische Chapati-Körbe",
          "Samosa-Auswahl & Kachumbari-Salatbar",
          "Süße Mandazi mit Honig & Gewürzen als Dessert",
        ],
      },
    ],
    menu: [
      {
        id: "item-ugandan-rolex-veggie",
        category: "Live-Station & Signature Wraps",
        name: "Ugandan Veggie Rolex (Classic)",
        desc: {
          de: "Das originale Kultgericht Ugandas: Ein handgemachtes warmes Chapati, frisch gerollt mit einem saftigen Omelett aus Eiern, Tomaten, Zwiebeln und Weißkohl. 100% vegetarisch & live auf der Tawa gebraten.",
          en: "Uganda's iconic street food classic: Warm handmade chapati rolled live on the tawa with a fresh vegetable omelette (tomatoes, cabbage, onions). 100% vegetarian.",
        },
        price_cents: 1099,
        unit: "Stück (Live zubereitet)",
        serves: 1,
        is_available: true,
        image_url: "/caterers/kampala-rolex-muenchen/02_veggie_rolex_signature.webp",
      },
      {
        id: "item-ugandan-rolex-chicken",
        category: "Live-Station & Signature Wraps",
        name: "Ugandan Chicken Rolex (Signature)",
        desc: {
          de: "Die herzhafte Signature-Variante: Warmes Chapati, fluffiges Omelett und saftig marinierte Hähnchenstreifen mit traditionellen ugandischen Gewürzen, frisch gerollt vor den Gästen.",
          en: "The savory signature edition: Warm chapati, fluffy egg omelette, and tender marinated chicken strips with traditional Ugandan spices, rolled fresh before guests.",
        },
        price_cents: 1299,
        unit: "Stück (Live zubereitet)",
        serves: 1,
        is_available: true,
        image_url: "/caterers/kampala-rolex-muenchen/03_chicken_rolex_closeup_clean.jpg",
      },
      {
        id: "item-pilau-rice",
        category: "Reis & Beilagen",
        name: "Aromatischer Ostafrikanischer Pilau",
        desc: {
          de: "Traditionell gekochter Langkornreis mit warmen Gewürzen wie Kreuzkümmel, Kardamom, Zimt, Nelken und Knoblauch. Duftend, locker und voller Aroma.",
          en: "Fragrant East African spiced rice infused with cumin, cardamom, cinnamon, cloves, and garlic. Fluffy and deeply aromatic.",
        },
        price_cents: 0,
        unit: "Portion (Buffet)",
        serves: 1,
        is_available: true,
        image_url: "/caterers/kampala-rolex-muenchen/04_pilau_rice_buffet.png",
      },
      {
        id: "item-beef-stew",
        category: "Warme Hauptgerichte",
        name: "Traditioneller Fleischeintopf (Beef Stew)",
        desc: {
          de: "Stundenlang sanft geschmortes Rindfleisch in einer reichhaltigen, aromatischen Sauce mit Tomaten, Zwiebeln, Karotten und traditionellen Gewürzen. Butterzart.",
          en: "Slow-simmered tender beef stew in a rich tomato and herb gravy with root vegetables and traditional spices.",
        },
        price_cents: 0,
        unit: "Portion (Chafing Dish)",
        serves: 1,
        is_available: true,
        image_url: "/caterers/kampala-rolex-muenchen/05_beef_meat_stew_chafing.jpg",
      },
      {
        id: "item-chapati",
        category: "Brot & Teigwaren",
        name: "Handgemachte Ostafrikanische Chapati",
        desc: {
          de: "Schicht für Schicht handgerolltes, luftig-blätteriges Fladenbrot. Goldbraun ausgebacken – perfekt zum Dippen in Saucen und Eintöpfe.",
          en: "Flaky, multi-layered East African flatbread, pan-fried to golden perfection. Ideal for dipping into stews and sauces.",
        },
        price_cents: 0,
        unit: "Stück",
        serves: 1,
        is_available: true,
        image_url: "/caterers/kampala-rolex-muenchen/08_chapati_potatoes_sauce.png",
      },
      {
        id: "item-crispy-chicken",
        category: "Warme Hauptgerichte",
        name: "Ostafrikanisches Gewürz-Hähnchen",
        desc: {
          de: "Zart mariniertes Hähnchen mit ostafrikanischen Kräutern und Gewürzen, goldgelb gegrillt und saftig serviert.",
          en: "Marinated chicken seasoned with East African spices, roasted until golden and juicy.",
        },
        price_cents: 0,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/kampala-rolex-muenchen/12_hanging_grill_crisp_chicken.jpg",
      },
      {
        id: "item-samosas",
        category: "Vorspeisen & Fingerfood",
        name: "Knusprige Samosas (Rind & Veggie)",
        desc: {
          de: "Hausgemachte Dreieckstaschen mit knusprigem Teigmantel, gefüllt mit pikant gewürztem Rinderhackfleisch oder bunten Gemüsen.",
          en: "Crispy pastry triangles stuffed with spiced minced beef or seasonal vegetables.",
        },
        price_cents: 0,
        unit: "Stück",
        serves: 1,
        is_available: true,
        image_url: "/caterers/kampala-rolex-muenchen/06_buffet_event_guests.jpg",
      },
      {
        id: "item-mandazi",
        category: "Desserts & Gebäck",
        name: "Mandazi (Swahili Gebäck)",
        desc: {
          de: "Traditionelle ostafrikanische Krapfen, dezent mit Kardamom und Kokosmilch aromatisiert. Luftig, leicht süß und unwiderstehlich.",
          en: "Traditional Swahili fried dough pastries delicately spiced with cardamom and coconut milk. Fluffy and mildly sweet.",
        },
        price_cents: 0,
        unit: "Stück",
        serves: 1,
        is_available: true,
        image_url: "/caterers/kampala-rolex-muenchen/11_chapati_close_up.png",
      },
      {
        id: "item-kachumbari",
        category: "Salate & Frische",
        name: "Frisches Kachumbari",
        desc: {
          de: "Der erfrischende Klassiker Ostafrikas: Fein gewürfelte Tomaten, Zwiebeln, Gurken, Koriander, Limettensaft und eine Spur frische Chili.",
          en: "Refreshing East African salad with diced tomatoes, onions, cucumber, fresh cilantro, lime juice, and a hint of chili.",
        },
        price_cents: 0,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/kampala-rolex-muenchen/09_pilau_and_white_rice.png",
      },
    ],
  },
  {
    id: "maison-verde",
    name: "Maison Verde",
    tagline: { de: "Fine Dining · Privates Dinner", en: "Fine Dining · Private Dinner" },
    rating: 4.9,
    reviewCount: 128,
    minOrder: 600,
    time: "7 Tage Vorlauf",
    tags: ["Fine Dining", "Französisch", "Exklusiv"],
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=900&fit=crop",
    status: "available",
    area: "Berlin Mitte",
    address: "Auguststraße 14, 10117 Berlin",
    phone: "+49 30 4567 1234",
    cat: "private",
    minGuests: 10,
    perPerson: 85,
    verified: true,
    dietary: ["Vegetarian", "Vegan"],
    about: {
      de: "Intime Fine-Dining-Erlebnisse bei dir zuhause — saisonal, regional und persönlich serviert.",
      en: "Intimate fine dining experiences at your home — seasonal, regional and personally served.",
    },
    announcement_active: true,
    announcement_bg_color: "secondary",
    announcement_text: "Available for last-minute bookings this weekend! 🥂",
    packages: [],
    menu: [
      {
        name: "6-Gänge Fine Dining",
        desc: { de: "Saisonales Menü", en: "Seasonal menu" },
        price: 85,
        unit: { de: "Person", en: "person" },
        serves: 1,
        category: "Menü",
      },
      {
        name: "Weinbegleitung",
        desc: { de: "Passende Weine", en: "Matching wines" },
        price: 45,
        unit: { de: "Person", en: "person" },
        serves: 1,
        category: "Getränke",
      },
    ],
  },
  {
    id: "stadt-tafel",
    name: "Stadt & Tafel",
    tagline: { de: "Modern Sharing · Corporate", en: "Modern Sharing · Corporate" },
    rating: 4.7,
    reviewCount: 340,
    minOrder: 350,
    time: "3 Tage Vorlauf",
    tags: ["Sharing", "Bowls", "Team Lunch"],
    img: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&h=900&fit=crop",
    status: "busy",
    area: "Kreuzberg",
    address: "Lobeckstraße 30, 10969 Berlin",
    phone: "+49 30 4567 2345",
    cat: "business",
    minGuests: 20,
    perPerson: 25,
    verified: true,
    dietary: ["Vegetarian", "Gluten-free"],
    about: {
      de: "Sharing-Bowls und Plattenkonzepte für Team-Events, Konferenzen und Office-Lunches.",
      en: "Sharing bowls and platter concepts for team events, conferences and office lunches.",
    },
    packages: [],
    menu: [
      {
        name: "Sharing Bowl: Levantine",
        desc: { de: "Hummus, Falafel, Tabbouleh", en: "Hummus, falafel, tabbouleh" },
        price: 25,
        unit: { de: "Person", en: "person" },
        serves: 1,
        category: "Bowls",
      },
      {
        name: "Sharing Bowl: Asian",
        desc: { de: "Edamame, Teriyaki, Reis", en: "Edamame, teriyaki, rice" },
        price: 28,
        unit: { de: "Person", en: "person" },
        serves: 1,
        category: "Bowls",
      },
    ],
  },
  {
    id: "olivenhain",
    name: "Olivenhain",
    tagline: { de: "Levantinische Hochzeit", en: "Levantine Wedding" },
    rating: 4.8,
    reviewCount: 215,
    minOrder: 1500,
    time: "14 Tage Vorlauf",
    tags: ["Levantinisch", "Buffet", "Hochzeit"],
    img: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=1200&h=900&fit=crop",
    status: "available",
    area: "Neukölln",
    address: "Sonnenallee 88, 12045 Berlin",
    phone: "+49 30 4567 3456",
    cat: "wedding",
    minGuests: 50,
    perPerson: 45,
    verified: true,
    dietary: ["Halal", "Vegetarian"],
    about: {
      de: "Üppige levantinische Buffets für Hochzeiten — Mezze, Grill und süße Klassiker.",
      en: "Sumptuous Levantine buffets for weddings — mezze, grill and sweet classics.",
    },
    packages: [],
    menu: [
      {
        name: "Hochzeitsbuffet Premium",
        desc: { de: "Vollständiges Buffet mit Grillstation", en: "Full buffet with grill station" },
        price: 45,
        unit: { de: "Person", en: "person" },
        serves: 1,
        category: "Buffet",
      },
      {
        name: "Mezze Platte",
        desc: { de: "Verschiedene Mezze Variationen", en: "Various mezze variations" },
        price: 18,
        unit: { de: "Person", en: "person" },
        serves: 1,
        category: "Vorspeisen",
      },
    ],
  },
  {
    id: "khan-baba",
    slug: "khan-baba",
    name: "Khan Baba Berlin",
    tagline: {
      de: "Authentisches Pakistanisches Catering, Karachi Biryani Degs & Halal Buffets in Berlin",
      en: "Authentic Pakistani Catering, Karachi Biryani Cauldrons & Halal Buffets in Berlin",
    },
    rating: 4.9,
    reviewCount: 128,
    minOrder: 120,
    minGuests: 15,
    perPerson: 16.5,
    time: "24–48 Stunden Vorlauf",
    tags: [
      "100% Halal Zertifiziert",
      "Karachi Biryani Degs",
      "Traditionelle Nihari & BBQ",
      "Firmenevents & Hochzeiten Berlin",
      "Halal Catering Berlin",
    ],
    serviceCategories: ["events", "corporate", "private", "wedding", "ramadan"],
    img: "/caterers/khan-baba/01_hero_pakistani_buffet.webp",
    logo: "/caterers/khan-baba/official_logo.webp",
    status: "available",
    area: "Amsterdamer Str. 12, 13347 Berlin (Wedding) & ganzes Stadtgebiet (Lieferung in ganz Berlin)",
    address: "Amsterdamer Straße 12, 13347 Berlin",
    phone: "+49 178 2672163",
    cat: "all",
    verified: true,
    dietary: ["100% Halal", "Vegetarische Optionen", "Authentische Lahori & Karachi Rezepturen"],
    about: {
      de: "Willkommen bei Khan Baba Berlin! Wir bringen die unverfälschte, traditionsreiche Geschmackswelt Pakistans direkt zu deinem Firmenevent, deiner Konferenz oder privaten Familienfeier in ganz Berlin.\n\nUnser Markenzeichen: Authentische Festtagsküche in echter Meisterqualität. Von unserer legendären Karachi Student Biryani (auf Wunsch zubereitet und serviert in der traditionellen Deg für 30 bis 100+ Personen) über stundenlang schonend geschmorte Rinder-Nihari mit aromatischem Ingwer und frischem Koriander bis hin zu saftigem Chicken Karahi und frischen Seekh Kebabs aus dem Tandoor-Grill.\n\nFür Hochzeiten, Firmen-Lunches und Familienfeiern liefern wir alles pünktlich, ofenfrisch und heiß direkt zu deinem Veranstaltungsort in ganz Berlin.",
      en: "Welcome to Khan Baba Berlin! We bring the authentic, rich culinary heritage of Pakistan directly to your corporate event, team lunch, wedding, or private celebration across Berlin.\n\nOur signature: Handcrafted celebration feasts cooked with traditional recipes. From our renowned Karachi Student Biryani (available in traditional cooking Deg cauldrons for 30 to 100+ guests) to slow-braised beef Nihari with ginger juliennes and fresh herbs, sizzling tandoori Seekh Kebabs, and rich Chicken Karahi.\n\nWe deliver your feast freshly prepared, hot and punctual to your event location across Berlin.",
    },
    announcement_active: true,
    announcement_bg_color: "primary",
    announcement_text:
      "🇵🇰 Authentisches pakistanisches Catering & Biryani-Degs für Events & Firmenfeiern in Berlin: Jetzt anfragen!",
    gallery: [
      {
        url: "/caterers/khan-baba/karahi_specialty.webp",
        caption: {
          de: "Original Karahi-Pfanne frisch zubereitet mit Tomaten, Ingwer & Chilis im Eisen-Wok",
          en: "Authentic Karahi specialty cooked fresh in a traditional iron wok with ginger & chilies",
        },
      },
      {
        url: "/caterers/khan-baba/nihari_authentic.webp",
        caption: {
          de: "Original Rinder-Nihari mit frischem Ingwer, Zitrone & Roghani Naan im Brotkorb",
          en: "Authentic slow-simmered beef Nihari with ginger, lemon & fresh roghani naan",
        },
      },
      {
        url: "/caterers/khan-baba/halwa_puri_studio.webp",
        caption: {
          de: "Traditionelles Halwa Puri Chana Frühstück mit goldenen Puris, Kichererbsen & Halwa",
          en: "Traditional Halwa Puri Chana breakfast feast with crisp puris, chickpeas & halwa",
        },
      },
      {
        url: "/caterers/khan-baba/malai_boti_grill.webp",
        caption: {
          de: "Zarte Chicken Malai Boti Grillspieße aus dem Tandoor mit frischem Salat & Fladenbrot",
          en: "Succulent Chicken Malai Boti skewers grilled over charcoal, served with fresh salad & naan",
        },
      },
      {
        url: "/caterers/khan-baba/02_karachi_biryani_deg.webp",
        caption: {
          de: "Traditionelle Biryani-Deg für 30–50 Personen mit Safranreis & zartem Fleisch",
          en: "Traditional Biryani Deg for 30–50 guests with saffron rice & tender meat",
        },
      },
      {
        url: "/caterers/khan-baba/roghani_naan_chai.webp",
        caption: {
          de: "Ofenfrisches Tandoori Roghani Naan mit Sesam & Doodh Patti Chai",
          en: "Fresh tandoori Roghani Naan sprinkled with sesame seeds, served with authentic chai",
        },
      },
    ],
    packages: [
      {
        id: "karachi-student-biryani-deg",
        title: "Karachi Biryani Deg-Buffet (ab 15 Personen)",
        price_amount: 16.9,
        price_type: "per_person",
        min_guests: 15,
        is_bestseller: true,
        image_url: "/caterers/khan-baba/02_karachi_biryani_deg.webp",
        short_summary:
          "Originale Karachi Student Biryani: Basmati, Hähnchen, Raita & Salat – Deg-Großbestellungen auf Anfrage",
        description:
          "Die originale Festtags-Biryani von Khan Baba (16,90 € pro Person): Aromatisch gewürzter Basmatireis mit saftigem Hähnchen, traditionellen Kartoffeln, Minz-Raita und frischem Salat. Für ganze Biryani-Degs ab 30 bis 100+ Personen bieten wir rabattierte Paketpreise – kontaktiere uns einfach für ein maßgeschneidertes Großkunden-Angebot!",
        included_items: [
          "Karachi Student Biryani frisch zubereitet mit zartem Hähnchen & aromatischem Basmati",
          "Hausgemachtes Minz-Gurken-Raita & frischer Beilagensalat",
          "Heißanlieferung in Warmhalte-Transportboxen direkt zu deinem Eventort",
          "Großbestellungen: Deg-Staffelpreise ab 30 Personen auf Anfrage",
        ],
      },
      {
        id: "shahi-mughlai-festtags-buffet",
        title: "Shahi Mughlai Festtags-Buffet (ab 20 Personen)",
        price_amount: 22.5,
        price_type: "per_person",
        min_guests: 20,
        image_url: "/caterers/khan-baba/01_hero_pakistani_buffet.webp",
        short_summary: "Chicken Biryani, geschmorte Nihari, Chicken Karahi, Naans & Gulab Jamun",
        description:
          "Das ultimative Wohlfühl-Buffet für Hochzeiten, Firmenfeiern und Jubiläen: Karachi Chicken Biryani, stundenlang geschmorte Nihari, Chicken Karahi, ofenfrische Naans und warmes Dessert.",
        included_items: [
          "Karachi Chicken Biryani mit Raita & Salat",
          "Traditionelle Rinder-Nihari mit Ingwer, Koriander & Limetten",
          "Würzige Chicken Karahi aus der traditionellen Pfanne",
          "Frische Tandoori Naans & Garlic Naans",
          "Dessert: Warme Gulab Jamun in aromatischem Zuckersirup",
          "Pünktliche Heißanlieferung direkt zum Eventort in ganz Berlin",
        ],
      },
      {
        id: "lahori-bbq-grill-buffet",
        title: "Lahori Live-BBQ & Kebab Buffet (ab 20 Personen)",
        price_amount: 24.0,
        price_type: "per_person",
        min_guests: 20,
        image_url: "/caterers/khan-baba/04_seekh_kebab_bbq_grill.webp",
        short_summary: "Seekh Kebabs, Chicken Tikka Boti, Jeera-Reis, Naan & Chutneys",
        description:
          "Für BBQ-Liebhaber: Saftige Seekh Kebabs aus Rindfleisch, zart mariniertes Chicken Tikka Boti, serviert mit Duftreis, Naan, Salat und pikantem Minz-Tamarinden-Chutney.",
        included_items: [
          "Tandoori Seekh Kebabs (fein gewürztes Rinderhack)",
          "Chicken Tikka Boti (in Joghurt und Tandoori-Gewürzen mariniert)",
          "Aromatischer Jeera-Reis (Kreuzkümmel-Basmatireis)",
          "Frische Tandoori-Brote",
          "Minz-Koriander-Sauce & süß-saures Tamarinden-Chutney",
          "Große Salatplatte mit marinierten roten Zwiebeln & Chili",
        ],
      },
      {
        id: "halwa-puri-chana-brunch",
        title: "Halwa Puri Chana Frühstücks- & Brunch-Buffet (ab 15 Personen)",
        price_amount: 14.5,
        price_type: "per_person",
        min_guests: 15,
        image_url: "/caterers/khan-baba/03_nihari_tandoor_naan.webp",
        short_summary: "Frittierte Puris, Chana Masala, Aloo Bhujia & Sooji Halwa",
        description:
          "Der sonntägliche Klassiker: Goldbraun frittierte Puris, heiß serviert mit würzigem Kichererbsen-Curry (Chana Masala), Aloo Bhujia (Kartoffelcurry) und süßem Sooji Halwa (Grießpudding).",
        included_items: [
          "Ofenfrische warme Puris (3–4 Stück pro Person)",
          "Lahori Chana Masala (würzige Kichererbsen)",
          "Aloo Bhujia (mild gewürztes Kartoffelcurry)",
          "Traditionelles Sooji Halwa mit Mandeln & Kardamom",
          "Frische rote Zwiebeln, grüne Chilis & Mixed Pickles (Achar)",
        ],
      },
    ],
    menu: [
      {
        id: "kb-cat-1",
        category: "BIRYANI 🍛",
        name: "130. Student Biryani",
        desc: {
          de: "Aromatischer Basmatireis mit mariniertem Hähnchen und Kartoffeln nach originaler Karachi-Rezeptur, serviert mit Minz-Raita.",
          en: "Fragrant basmati rice layered with marinated chicken and spiced potatoes, served with mint raita.",
        },
        price_cents: 1690,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/02_karachi_biryani_deg.webp",
      },
      {
        id: "kb-cat-2",
        category: "BIRYANI 🍛",
        name: "133. Mutton Biryani",
        desc: {
          de: "Zartes geschmortes Lammfleisch im aromatischen Safran-Basmatireis mit Zwiebeln, Gemüse, Nüssen und Rosinen.",
          en: "Tender braised lamb layered with aromatic saffron basmati rice, onions, vegetables and raisins.",
        },
        price_cents: 1890,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/mutton_biryani.webp",
      },
      {
        id: "kb-cat-3",
        category: "Frühstück & Spezialitäten",
        name: "21. Nihari",
        desc: {
          de: "Stundenlang langsam geschmortes Kalb-/Rindfleisch in sämiger, tiefwürziger Sauce, garniert mit Ingwerstreifen und frischem Koriander.",
          en: "Slow-cooked tender beef in rich spiced gravy with ginger juliennes and fresh cilantro.",
        },
        price_cents: 1490,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/nihari_authentic.webp",
      },
      {
        id: "kb-cat-4",
        category: "Frühstück & Spezialitäten",
        name: "23. Haleem",
        desc: {
          de: "Fein zerzupftes Hähnchenfleisch langsam gekocht mit Weizen, Gerste und Linsen, getoppt mit Röstzwiebeln und grünem Chili.",
          en: "Slow-cooked shredded chicken with wheat and lentils, topped with caramelized onions and chili.",
        },
        price_cents: 1490,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/haleem_authentic.webp",
      },
      {
        id: "kb-cat-5",
        category: "Frühstück & Spezialitäten",
        name: "22. Paya",
        desc: {
          de: "Aromatisches Kalbhaxen-Gericht nach traditioneller Lahori-Art in kräftiger Knochenbrühe.",
          en: "Aromatic slow-cooked trotters stew in rich broth with tender bone marrow.",
        },
        price_cents: 1490,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/lahori_paye.webp",
      },
      {
        id: "kb-cat-6",
        category: "UNSERE EMPFEHLUNG",
        name: "65. Chicken Karahi für 1 pers.",
        desc: {
          de: "In der traditionellen Karahi-Pfanne frisch zubereitet mit Tomaten, Ingwer, Knoblauch und grünen Chilis, serviert mit 3 Soßen.",
          en: "Cooked in a traditional iron wok with fresh tomatoes, ginger, garlic, and green chilies, served with 3 sauces.",
        },
        price_cents: 1890,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/karahi_specialty.webp",
      },
      {
        id: "kb-cat-7",
        category: "UNSERE EMPFEHLUNG",
        name: "67. Mutton Karahi für 1 pers.",
        desc: {
          de: "Zartes Lammfleisch in der Karahi-Pfanne geschmort mit frischem Koriander und aromatischen Gewürzen, serviert mit 3 Soßen.",
          en: "Tender lamb cooked in wok with tomatoes, ginger, and fresh spices, served with 3 sauces.",
        },
        price_cents: 2190,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/mutton_karahi.webp",
      },
      {
        id: "kb-cat-8",
        category: "HÄHNCHEN GERICHTE",
        name: "126. Butter Chicken",
        desc: {
          de: "Mariniertes gegrilltes Hühnerfleisch in einer reichhaltigen, cremigen Tomaten-Butter-Sauce mit milden Gewürzen gekocht.",
          en: "Grilled marinated chicken in a velvety rich tomato-butter sauce with aromatic fenugreek.",
        },
        price_cents: 1690,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/chicken_tikka_masala.webp",
      },
      {
        id: "kb-cat-9",
        category: "TANDOOR & GRILL 🔥",
        name: "162. Seekh Kebab",
        desc: {
          de: "Im Tandoor gegrillte Hackfleischröllchen mit Paprika, Zwiebeln, Knoblauch, Tomaten und Ingwer, serviert mit Salat und Minz-Sauce.",
          en: "Minced spiced meat skewers grilled in the charcoal tandoor with salad and mint sauce.",
        },
        price_cents: 1490,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/04_seekh_kebab_bbq_grill.webp",
      },
      {
        id: "kb-cat-10",
        category: "TANDOOR & GRILL 🔥",
        name: "164. Chicken Malai Tikka",
        desc: {
          de: "Cremiges Hühnerfleisch in einer milden Joghurt- und Sahnemarinade eingelegt und im Tandoor gegrillt.",
          en: "Boneless chicken marinated in yogurt, cream and tandoori spices, flame grilled.",
        },
        price_cents: 1790,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/malai_boti_grill.webp",
      },
      {
        id: "kb-cat-11",
        category: "STREET FOOD",
        name: "04. Samosa Chaat",
        desc: {
          de: "Knusprige, zerbrochene Samosas serviert mit Joghurt, Tamarinden- und Kichererbsen.",
          en: "Crispy crushed samosas topped with seasoned yogurt, tamarind chutney, and spiced chickpeas.",
        },
        price_cents: 690,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/samosa_chaat.webp",
      },
      {
        id: "kb-cat-12",
        category: "STREET FOOD",
        name: "03. Golgapay",
        desc: {
          de: "Knusprige, hohle Bällchen, gefüllt mit würzigen Kartoffeln, Kichererbsen und würzigem Tamarindenwasser. Streetfood Klassiker!",
          en: "Crisp hollow pooris filled with potatoes and chickpeas, served with tangy spiced tamarind mint water.",
        },
        price_cents: 690,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/golgapay.webp",
      },
      {
        id: "kb-cat-13",
        category: "Frühstück & Spezialitäten",
        name: "20. Halwa Puri Chana",
        desc: {
          de: "Original pakistanisches Sonntagsfrühstück: Knusprige Puris mit würzigem Kichererbsen-Chana und süßem Sooji-Halwa.",
          en: "Traditional Pakistani breakfast: Freshly puffed puris served with spicy chickpea curry and sweet semolina halwa.",
        },
        price_cents: 1490,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/halwa_puri_studio.webp",
      },
      {
        id: "kb-cat-14",
        category: "BROT & BEILAGEN 🍚",
        name: "56. Garlic Naan",
        desc: {
          de: "Frisch im Tandoor-Ofen gebackenes Fladenbrot mit feiner Knoblauch-Koriander-Butter.",
          en: "Oven-baked flatbread topped with garlic and fresh cilantro butter.",
        },
        price_cents: 390,
        unit: "Stück",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/roghani_naan_chai.webp",
      },
      {
        id: "kb-cat-15",
        category: "LASSI",
        name: "200. Mango  0,5 L",
        desc: {
          de: "Erfrischendes traditionelles Joghurt-Getränk mit fruchtigem Mango-Püree.",
          en: "Traditional refreshing yogurt drink with sweet mango pulp.",
        },
        price_cents: 450,
        unit: "Glas",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/mango_lassi.webp",
      },
      {
        id: "kb-cat-16",
        category: "DESSERT",
        name: "175. Gulab Jamun",
        desc: {
          de: "Warme goldbraune Teigbällchen in aromatischem Rosen-Kardamom-Sirup.",
          en: "Warm golden milk-solid dumplings soaked in rose cardamom syrup.",
        },
        price_cents: 490,
        unit: "Portion",
        serves: 1,
        is_available: true,
        image_url: "/caterers/khan-baba/gulab_jamun.webp",
      },
    ],
  },
];

function mapCaterer(r: any): Caterer {
  const cData = r.caterers || {};
  const isGenerated = BRANDING_ASSISTANT_ENABLED && cData.use_generated_branding;
  const isBannerMissing = !r.banner_image_url;
  const isLogoMissing = !cData.logo_url;

  const resolvedBanner =
    isGenerated || isBannerMissing
      ? generateSvgBanner(r.business_name || "Caterer", "Catering Service")
      : r.banner_image_url.startsWith("http")
        ? r.banner_image_url
        : supabase.storage.from("storefront-assets").getPublicUrl(r.banner_image_url).data
            .publicUrl;

  const resolvedLogo =
    isGenerated || isLogoMissing
      ? generateSvgLogo(r.business_name || "Caterer", "Catering Service")
      : cData.logo_url && cData.logo_url.startsWith("http")
        ? cData.logo_url
        : cData.logo_url
          ? supabase.storage.from("storefront-assets").getPublicUrl(cData.logo_url).data.publicUrl
          : undefined;

  return {
    id: r.slug || r.id,
    slug: r.slug,
    name: r.business_name || "Caterer",
    tagline: { de: r.description || "Premium Catering", en: r.description || "Premium Catering" },
    rating: 4.8,
    reviewCount: 0,
    minOrder: Number(r.min_order_amount ?? 150),
    minGuests: 10,
    perPerson: 25,
    time: "3 Tage Vorlauf",
    tags: r.cuisine_type ? [r.cuisine_type] : ["Catering"],
    img: resolvedBanner,
    logo: resolvedLogo,
    use_generated_branding: cData.use_generated_branding || false,
    status: r.is_active || r.status === "published" ? "available" : "busy",
    area: r.city || "Berlin",
    address: r.business_address || "",
    phone: r.phone || "",
    cat: "corporate",
    verified: true,
    dietary: [],
    about: { de: r.description || "", en: r.description || "" },
    packages: [],
    menu: (r.products || []).map((p: any) => ({
      name: p.name,
      desc: { de: p.description || "", en: p.description || "" },
      price: p.price_cents ? p.price_cents / 100 : Number(p.price || 0),
      category: p.category || "Menu",
      dietary: p.dietary_tags || [],
    })),
  };
}

export function mapDbCaterer(c: any): Caterer {
  const defaultFoodImg =
    "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&h=900&fit=crop";
  let img = defaultFoodImg;
  if (c.banner_image_url && typeof c.banner_image_url === "string") {
    if (c.banner_image_url.startsWith("http")) {
      img = c.banner_image_url;
    } else {
      const supabaseUrl =
        import.meta.env.VITE_SUPABASE_URL || "https://athwccvgdovglcpluwnu.supabase.co";
      img = `${supabaseUrl}/storage/v1/object/public/storefront-assets/${c.banner_image_url}`;
    }
  }

  // Format service area cleanly instead of dumping 20+ raw postal codes
  let areaDisplay = c.service_areas || "Mönchengladbach & Region";
  if (areaDisplay.includes(",") && areaDisplay.split(",").length > 3) {
    if (areaDisplay.includes("41") || areaDisplay.includes("47")) {
      areaDisplay = "Mönchengladbach & Region";
    } else {
      areaDisplay = "Regionale Zustellung";
    }
  }

  // Determine appropriate dietary/specialty tags based on caterer profile
  let dietaryTags = ["Buffet-Klassiker", "Event-Service"];
  const catererNameLower = (c.name || "").toLowerCase();
  if (c.certifications && c.certifications.length > 0) {
    dietaryTags = c.certifications
      .split(",")
      .map((s: string) => s.trim())
      .filter(Boolean);
  } else if (
    catererNameLower.includes("kuepper") ||
    catererNameLower.includes("küpper") ||
    catererNameLower.includes("partyservice")
  ) {
    dietaryTags = ["Buffet-Klassiker", "Deftige Spezialitäten"];
  }

  // Parse service categories supported by this caterer (default: all 3 for comprehensive caterers like Partyservice Küpper)
  let categoriesSupported = ["events", "daily-catering-subscriptions", "institutional-catering"];
  if (
    c.service_categories &&
    typeof c.service_categories === "string" &&
    c.service_categories.trim()
  ) {
    categoriesSupported = c.service_categories
      .split(",")
      .map((s: string) => s.trim().toLowerCase())
      .filter(Boolean);
  }

  return {
    id: c.slug || c.id,
    slug: c.slug,
    name: c.name || "Caterer",
    tagline: {
      de: c.description || "Individuelle Catering-Erlebnisse",
      en: c.description || "Custom catering experiences",
    },
    rating: 5.0,
    reviewCount: 12,
    minOrder: c.min_delivery_cents ? c.min_delivery_cents / 100 : 0,
    minGuests: 10,
    perPerson: 15,
    time: "7 Tage Vorlauf",
    tags: ["Event", "B2B Subscriptions", "Gemeinschaftsverpflegung"],
    serviceCategories: categoriesSupported,
    img,
    logo: c.logo_url || undefined,
    status: "available",
    area: areaDisplay,
    address: c.business_address || "",
    phone: c.phone || "",
    cat: "corporate",
    verified: true,
    dietary: dietaryTags,
    about: { de: c.description || "", en: c.description || "" },
    packages: [],
    menu: [],
  };
}

let cachedCaterers: { data: Caterer[]; timestamp: number } | null = null;
const CATERER_CACHE_TTL_MS = 60 * 1000; // 60 seconds

export async function getCaterers(): Promise<Caterer[]> {
  const now = Date.now();
  if (cachedCaterers && now - cachedCaterers.timestamp < CATERER_CACHE_TTL_MS) {
    return cachedCaterers.data;
  }

  try {
    const list = await getPublicCatererList();
    const liveCaterers = (list || []).map(mapDbCaterer);

    const hasKuepper = liveCaterers.some((c) =>
      (c.slug || c.id || "").toLowerCase().includes("kuepper"),
    );
    let combined = [...liveCaterers];
    if (!hasKuepper) {
      const kuepperFallback = fallbackCaterers.find((c) => c.id === "partyservice-kuepper");
      if (kuepperFallback) {
        combined.unshift(kuepperFallback);
      }
    }

    const hasKampala = combined.some((c) =>
      (c.slug || c.id || "").toLowerCase().includes("kampala"),
    );
    if (!hasKampala) {
      const kampalaFallback = fallbackCaterers.find((c) => c.id === "kampala-rolex-germany");
      if (kampalaFallback) {
        combined.unshift(kampalaFallback);
      }
    }

    const hasKhanBaba = combined.some((c) =>
      (c.slug || c.id || "").toLowerCase().includes("khan-baba"),
    );
    if (!hasKhanBaba) {
      const khanBabaFallback = fallbackCaterers.find((c) => c.id === "khan-baba");
      if (khanBabaFallback) {
        combined.unshift({ ...khanBabaFallback, isShowcase: true });
      }
    }

    const MIN_DISPLAY_COUNT = 4;
    let result: Caterer[];
    if (combined.length >= MIN_DISPLAY_COUNT) {
      result = combined;
    } else {
      const needed = MIN_DISPLAY_COUNT - combined.length;
      const existingIds = new Set(combined.map((c) => c.id));
      const showcaseItems = fallbackCaterers
        .filter((c) => !existingIds.has(c.id))
        .slice(0, needed)
        .map((c) => ({
          ...c,
          isShowcase: true,
        }));
      result = [...combined, ...showcaseItems];
    }

    cachedCaterers = { data: result, timestamp: now };
    return result;
  } catch (err) {
    console.error("Failed to load caterers via server function, using fallbacks:", err);
    return fallbackCaterers.map((c) => ({ ...c, isShowcase: true }));
  }
}

export async function getCaterer(id: string): Promise<Caterer | undefined> {
  const cleanId = (id || "").toLowerCase().trim();

  try {
    const fetchPromise = (async () => {
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
      let query = supabase
        .from("storefront_settings")
        .select(
          "id, caterer_id, slug, description, banner_image_url, accepts_delivery, accepts_pickup, delivery_fee, min_order_amount, estimated_prep_time_minutes",
        )
        .eq("is_active", true);

      if (isUuid) {
        query = query.or(`slug.eq.${id},id.eq.${id}`);
      } else {
        query = query.eq("slug", id);
      }

      let { data: sfData } = await query.maybeSingle();

      if (!sfData) {
        // Fallback: Query caterers table directly
        const { data: catData } = await (isUuid
          ? supabase.from("caterers").select("*").or(`slug.eq.${id},id.eq.${id}`).maybeSingle()
          : supabase.from("caterers").select("*").ilike("slug", id).maybeSingle());

        if (catData) {
          sfData = {
            id: catData.id,
            caterer_id: catData.id,
            slug: catData.slug || id,
            description: catData.description || "",
            banner_image_url: catData.banner_image_url || null,
            accepts_delivery: true,
            accepts_pickup: true,
            delivery_fee: (catData.delivery_fee_cents || 0) / 100,
            min_order_amount: (catData.min_delivery_cents || 0) / 100,
            estimated_prep_time_minutes: 60,
          };
        } else {
          return null;
        }
      }

      const [catRes, menuRes] = await Promise.all([
        supabase
          .from("caterers")
          .select(
            "id, name, slug, approval_status, use_generated_branding, logo_url, owner_id, phone, business_address, service_areas",
          )
          .eq("id", sfData.caterer_id)
          .maybeSingle(),
        supabase
          .from("caterer_menu_items")
          .select(
            "id, caterer_id, category, name, description, price_cents, unit, serves, image_url, is_available",
          )
          .eq("caterer_id", sfData.caterer_id)
          .eq("is_available", true),
      ]);

      const caterer = catRes?.data;
      const products = menuRes?.data || [];

      if (!caterer) return null;

      const merged = {
        ...sfData,
        caterers: caterer,
        products: products,
      };

      return mapCaterer(merged);
    })();

    const timeoutPromise = new Promise<null>((resolve) =>
      setTimeout(() => {
        console.warn(`[getCaterer] Timeout fetching ${cleanId}, using fallback`);
        resolve(null);
      }, 2500),
    );

    const result = await Promise.race([fetchPromise, timeoutPromise]);
    if (result) return result;
  } catch (err) {
    console.error("Failed to load caterer details, checking fallback:", err);
  }

  // Fallback if not found in DB or timed out
  const fallbackAfter = fallbackCaterers.find(
    (c) => (c.id && c.id.toLowerCase() === cleanId) || (c.slug && c.slug.toLowerCase() === cleanId),
  );
  if (fallbackAfter) return { ...fallbackAfter, isShowcase: true };

  return undefined;
}

export type PromoCode = {
  code: string;
  discount_type: "percentage" | "fixed" | "free_delivery" | "free_item" | "bogo";
  discount_value: number;
  applies_to_product_name?: string;
  min_order_value_cents?: number;
  free_item_name?: string;
  required_qty?: number;
  starts_at?: string;
  ends_at?: string;
};

// Mock promo codes for Maison Verde
export const mockPromoCodes: Record<string, PromoCode[]> = {
  "maison-verde": [
    { code: "CATERING15", discount_type: "percentage", discount_value: 15 },
    { code: "WELCOME", discount_type: "fixed", discount_value: 50 },
  ],
};
