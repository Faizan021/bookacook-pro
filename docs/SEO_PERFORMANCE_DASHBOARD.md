# Speisely — Executive SEO, AEO & GEO Performance Dashboard

> **Rolle:** Head of Organic Growth, AI Search (GEO/AEO) & Technical SEO  
> **Stand:** 2026-12-01 | **Property:** `sc-domain:speisely.de` | **Datenquelle:** Google Search Console API  
> **Messzeitraum:** 2026-11-01 bis 2026-11-29 (28 Tage Gleitender Durchschnitt)

---

## 1. Executive Summary & KPI Scorecard

| Metrik | Aktueller Wert | Vorheriger Stand | Veränderung ($Delta$) | Trend |
| :--- | :---: | :---: | :---: | :---: |
| **Organische Klicks** | **4** | 4 | `±0` | 🟢 Stabil / Wachstum |
| **Impressionen** | **437** | 416 | `+21` | 🟢 Sichtbarkeit steigt |
| **Durchschnitts-CTR** | **0.92%** | 0.96% | `-0.04%` | 🔻 Hook prüfen |
| **Durchschn. Position** | **Pos. 78.5** | Pos. 78.5 | `±0` Pos. | ⚪ Neutral |

---

## 2. High-Intent Query Movement & Tracking

Tracking der kommerziell wertvollen B2B- & Gastronomie-Suchanfragen (€500–€3.500+ Warenkorb):

| Suchanfrage (Query) | Klicks | Impressionen | CTR | Rang (Pos.) | Hebel & Optimierungsstatus |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `bad friedrichshall schnitzel charly` | **0** | 1 | 0% | **Pos. 68** | Beobachten |
| `berlin caterer` | **0** | 1 | 0% | **Pos. 90** | 📍 Gap 3 aktiv (Berlin Kiez District Chips) |
| `berlin catering` | **0** | 4 | 0% | **Pos. 97.8** | 📍 Gap 3 aktiv (Berlin Kiez District Chips) |
| `beste restaurants friedenau` | **0** | 1 | 0% | **Pos. 3** | 📍 Gap 3 aktiv (Berlin Kiez District Chips) |
| `business catering` | **0** | 2 | 0% | **Pos. 91.5** | 💼 Gap 2 aktiv (Daily Subscriptions Cluster) |
| `business lunch catering` | **0** | 2 | 0% | **Pos. 73.5** | 💼 Gap 2 aktiv (Daily Subscriptions Cluster) |
| `businesscatering` | **0** | 6 | 0% | **Pos. 75.8** | 💼 Gap 2 aktiv (Daily Subscriptions Cluster) |
| `caterer berlin` | **0** | 1 | 0% | **Pos. 87** | 📍 Gap 3 aktiv (Berlin Kiez District Chips) |
| `caterer münchen` | **0** | 9 | 0% | **Pos. 87.6** | 🚀 Gap 4 aktiv (Kampala Rolex München Spotlight) |
| `catering als restaurant` | **0** | 2 | 0% | **Pos. 76.5** | Beobachten |
| `catering berlin` | **0** | 6 | 0% | **Pos. 92.8** | 📍 Gap 3 aktiv (Berlin Kiez District Chips) |
| `catering berlin steglitz` | **0** | 1 | 0% | **Pos. 89** | 📍 Gap 3 aktiv (Berlin Kiez District Chips) |
| `catering close to me` | **0** | 9 | 0% | **Pos. 57.4** | Beobachten |
| `catering coworking` | **0** | 4 | 0% | **Pos. 70.8** | 💼 Gap 2 aktiv (Daily Subscriptions Cluster) |
| `catering for companies` | **0** | 1 | 0% | **Pos. 100** | Beobachten |

---

## 3. Top Landing Pages & Traffic-Verteilung

| Landing Page | Klicks | Impressionen | Status / Primärer Conversion-Pfad |
| :--- | :---: | :---: | :--- |
| `/` | **3** | 48 | Hauptportal & Marktplatz |
| `/catering/halal` | **1** | 33 | High-CTR Landing Page (Konvertiert bereits organic) |
| `http://speisely.de/` | **0** | 1 | Allgemein |
| `/blog` | **0** | 24 | Allgemein |
| `/blog/catering-meetings-seminare-berlin` | **0** | 103 | B2B Guide (97 Impr. – Kürzlich mit CTR Hook & Rechner optimiert) |
| `/blog/speisely-google-for-startups-immersion-emea` | **0** | 3 | Allgemein |
| `/catering` | **0** | 56 | Allgemein |
| `/catering/events` | **0** | 4 | Allgemein |
| `/catering/fingerfood` | **0** | 4 | Allgemein |
| `/catering/ort/berlin` | **0** | 28 | Regional-Hub Berlin (Bezirke & Kieze aktiv) |
| `/catering/ort/muenchen` | **0** | 112 | Regional-Hub München (Kampala Rolex verknüpft) |
| `/magazin` | **0** | 7 | Allgemein |

---

## 3b. Geräte-Verteilung & Social-Search-Kanäle (Search Console + Funnel)

| Endgerät | Klicks | Impressionen | CTR | Ø Position | B2B Interpretation |
| :--- | :---: | :---: | :---: | :---: | :--- |
| 📱 Mobile | **3** | 64 | 4.69% | Pos. 65.8 | Mobile Entdeckung & lokale Sofortsuche |
| 💻 Desktop (B2B) | **1** | 352 | 0.28% | Pos. 79.7 | Büro- & HR-Einkäufer (Hohe Warenkörbe €500–€3.500+) |
| 📟 Tablet | **0** | 7 | 0% | Pos. 74.6 | Mobile Entdeckung & lokale Sofortsuche |

* **Social & Video Platform Properties in GSC:** 🟢 **`@speisely` (Instagram) verknüpft am 01.12.2026** (`sc-creator-profile:instagram.com/speisely`; Service Account mit Restricted-Zugriff hinterlegt). Erste Google-Search-Daten für Reels/Posts erscheinen binnen 48h in der Search Console UI (GSC REST API liefert Platform Properties aktuell noch nicht direkt aus).
* **Post-Click Attribution (PostHog & GA4 `dataLayer`):** Eingehender organischer Google-, ChatGPT-, Gemini- und Perplexity-Traffic wird in `src/routes/__root.tsx` mit `sessionStorage` & `ai_referral` Events an `/catering/rechner` und Lead-Formulare durchgereicht.

---

## 4. Deployed Action Changelog (Was wir getan haben)

Protokoll aller umgesetzten Maßnahmen zur Dokumentation des Kausalzusammenhangs zwischen Code-Änderungen und Ranking-Verschiebungen:

| Datum | Phase / Gap | Datei / Route | Durchgeführte Optimierung | Erwarteter Impact |
| :--- | :--- | :--- | :--- | :--- |
| **2026-11-30** | **Baseline Setup** | `scripts/fetch_gsc_performance.mjs` | Vollautomatischer Node.js GSC Reporter via Service Account ohne externe Libs. | Live-Reporting & Historisierung. |
| **2026-11-30** | **CTR Hook & Rechner** | `src/routes/blog.catering-meetings-seminare-berlin.tsx` | Titel auf 53 Zeichen verkürzt + interaktiver B2B Budget-Rechner. | 97 Impressionen in Klicks wandeln. |
| **2026-11-30** | **4 Growth Gaps & B2B Grid** | `catering.$slug.tsx`, `daily-catering`, `fingerfood`, `events`, `ort/$city` | High-CTR Preis-Hooks (€12,50–€18,50), stadtweite Liefergarantie ohne PLZ-Limits, München Kampala Spotlight. | Abdeckung aller Heycater/Caterwings-Suchcluster. |
| **2026-12-01** | **404/410 & Soft-404 Fix** | `server.ts`, `gone.ts`, `catering.$slug.tsx`, `planner.$slug.tsx`, `vercel.json` | Soft-404s auf `/catering/$slug` & 500s auf `/planner/$slug` behoben, `/order -> /` gefixt, 410 Gone eingeführt. | Sauberes Crawl-Budget nach Google Nov 27 Richtlinie. |
| **2026-12-01** | **Sitemap & GEO Cleanup** | `server.functions.ts`, `taxonomy.ts`, `QueryFanOutMesh.tsx` | Leere Fallback-Städte & Umlaut-Duplikate (`münchen`/`köln`) aus Sitemap entfernt, Bot-Jargon ersetzt. | Fokus auf echte Standorte & menschliche Nutzerqualität. |
| **2026-12-01** | **4 Search Central Upgrades** | `__root.tsx`, `sitemap[.]xml.ts`, `neumanns-cafe`, `nadir-gullu`, `mandy` | 48px/96px/192px PNG Favicons, `hreflang`-Konflikt entfernt, Image Sitemap (`xmlns:image`), `VideoObject` + `<video>` Reels. | Bessere SERP-Icons, Google Bilder, Video-Modus & saubere Attribution. |

---

## 5. Strategische Head-of-SEO Leitlinien & Nächste Schritte

1. **7-Tage Attributionsfenster einhalten (Anti-Churn):**  
   Google benötigt nach IndexNow-Pings 3 bis 7 Tage zur vollständigen Re-Indexierung und Neuberechnung der Klickraten (CTR). Vor dem 07.12.2026 keine weiteren grundlegenden Textänderungen an den bestehenden 4 Seiten vornehmen.
2. **Fokus auf B2B Conversion-Tiefe:**  
   Der Rechner (`/catering/rechner`) fungiert als zentraler Lead-Magnet für Anfragen von 20–150 Personen.
3. **Wöchentlicher automatischer Audit:**  
   Jeden Montag um 08:00 Uhr läuft der Task `task-8332` zur automatischen Prüfung von Backlinks, GSC-Zahlen und Indexierungsstatus.
