import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/magazin/reader")({
  head: () => ({
    meta: [
      {
        title: "Speisely Journal — Digital Reader (Ausgabe 01)",
      },
      {
        name: "description",
        content:
          "Das interaktive digitale Speisely 3D-Magazin: King Tut, Alzaeem, Thronburger, Mandy und FoodTech-Trends 2026 im Vollbild-Reader.",
      },
      {
        property: "og:title",
        content: "Speisely Journal — Digital Reader (Ausgabe 01)",
      },
      {
        property: "og:description",
        content:
          "Das interaktive digitale Speisely 3D-Magazin: King Tut, Alzaeem, Thronburger, Mandy und FoodTech-Trends 2026 im Vollbild-Reader.",
      },
      { property: "og:image", content: "https://speisely.de/hero-cinematic.webp" },
      { property: "og:url", content: "https://speisely.de/magazin/reader" },
    ],
    links: [{ rel: "canonical", href: "https://speisely.de/magazin/reader" }],
  }),
  component: MagazineReaderPage,
});

function MagazineReaderPage() {
  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#EDEAE3] z-50 flex flex-col">
      <h1 className="sr-only">Speisely Journal — Digital Reader (Ausgabe 01)</h1>
      <nav
        aria-label="Magazin Reader Navigation"
        className="flex items-center justify-between gap-3 px-4 py-2 bg-[#14281D] text-[#FAF8F5] text-xs font-medium border-b border-white/10 shrink-0"
      >
        <div className="flex items-center gap-4 min-w-0">
          <Link to="/magazin" className="hover:text-[#E6B84A] transition-colors whitespace-nowrap">
            ← Speisely Magazin
          </Link>
          <Link
            to="/catering"
            className="hidden sm:inline hover:text-[#E6B84A] transition-colors whitespace-nowrap"
          >
            Catering entdecken
          </Link>
          <Link
            to="/restaurants"
            className="hidden sm:inline hover:text-[#E6B84A] transition-colors whitespace-nowrap"
          >
            Restaurants
          </Link>
        </div>
        <a
          href="/magazin/edition.html?v=7"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#E6B84A] hover:underline whitespace-nowrap"
        >
          Vollbild-Edition ↗
        </a>
      </nav>
      <iframe
        src="/magazin/edition.html?v=7"
        title="Speisely Magazin Digital Edition"
        className="w-full flex-1 border-0 block"
        allow="fullscreen; autoplay; clipboard-write"
      />
    </div>
  );
}
