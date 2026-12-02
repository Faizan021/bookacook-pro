# Speisely — AEO Query Fan-Out & NLWeb Benchmark (2026-12-02)

> Erzeugt via `npm run benchmark:aeo`. Bewertet Live-Schema-Struktur (ohne während des Core Updates bis **2026-12-08** bestehende HTML-Routen umzuschreiben) und NLWeb B2B-Grounding.

---

## 1. Live Money-Page JSON-LD Audit (`speisely.de`)

| Route | Fokus | HTTP | Gefundene `@type` | Fehlend (Pre-Built für **2026-12-08+**) |
| :--- | :--- | :---: | :--- | :--- |
| `/catering/halal` | B2B + Wedding Halal | **200** | `Organization`, `ImageObject`, `Country`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `Service` | `Offer`, `FAQPage` |
| `/catering/fingerfood` | B2B Meetings | **200** | `Organization`, `ImageObject`, `Country`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `Service`, `Offer`, `UnitPriceSpecification` | ✅ Vollständig |
| `/catering/rechner` | Funnel Calculator | **200** | `Organization`, `ImageObject`, `Country`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `BreadcrumbList`, `ListItem`, `WebApplication`, `Offer`, `FAQPage`, `Question`, `Answer` | ✅ Vollständig |
| `/catering/khan-baba` | Berlin Flagship Caterer | **200** | `Organization`, `ImageObject`, `Country`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `FoodService`, `PostalAddress`, `City`, `AdministrativeArea` | `OfferCatalog` |
| `/catering/rustiko` | Berlin Sicilian Caterer | **200** | `Organization`, `ImageObject`, `Country`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `FoodService`, `PostalAddress`, `City`, `AdministrativeArea` | `OfferCatalog` |
| `/catering/kampala-rolex-germany` | Munich Spotlight Caterer | **200** | `Organization`, `ImageObject`, `Country`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `FoodService`, `PostalAddress`, `City`, `AdministrativeArea` | `OfferCatalog` |
| `/catering/partyservice-kuepper` | NRW BBQ Partner | **200** | `Organization`, `ImageObject`, `Country`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `FoodService`, `PostalAddress`, `City`, `AdministrativeArea` | `OfferCatalog` |
| `/blog/catering-meetings-seminare-berlin` | B2B Editorial Hub | **200** | `Organization`, `ImageObject`, `Country`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `Article`, `NewsArticle`, `FAQPage`, `Question`, `Answer` | ✅ Vollständig |
| `/magazin/community/neumanns-cafe-berlin` | Multimodal Video Reel | **200** | `Organization`, `ImageObject`, `Country`, `ContactPoint`, `WebSite`, `SearchAction`, `EntryPoint`, `Article`, `WebPage`, `CafeOrCoffeeShop`, `PostalAddress`, `GeoCoordinates`, `OpeningHoursSpecification`, `BreadcrumbList`, `ListItem` | `VideoObject` |

---

## 2. NLWeb (`/api/ask`) B2B Commercial Prompt Benchmark

| B2B Query Fan-Out Prompt | HTTP | Treffer | Top Grounded Match |
| :--- | :---: | :---: | :--- |
| `Halal Firmen Catering Berlin 50 Personen` | **200** | 1 | Khan Baba Berlin (score 0.99) |
| `Sizilianisches Fingerfood Catering Firmenevent Berlin` | **200** | 2 | RuStiko (score 0.99) |
| `Event Catering München unter 25 EUR pro Person` | **200** | 1 | Kampala Rolex Germany (score 0.7) |
| `BBQ Catering Mönchengladbach Firmenfeier` | **200** | 0 | 0 Treffer |
| `Halal Restaurant Berlin Wedding Biryani bestellen` | **200** | 1 | Khan Baba Berlin (score 0.99) |
| `Hochzeitsplaner Deutschland Events` | **200** | 3 | Lumen Events (score 0.38) |
