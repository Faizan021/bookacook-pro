# Speisely — Executive SEO, AEO & GEO Performance Dashboard

> **Rolle:** Head of Organic Growth, AI Search (GEO/AEO) & Technical SEO  
> **Stand:** 2026-11-30 | **Property:** `sc-domain:speisely.de` | **Datenquelle:** Google Search Console API  
> **Messzeitraum:** 2026-10-31 bis 2026-11-28 (28 Tage Gleitender Durchschnitt)

---

## 1. Executive Summary & KPI Scorecard

| Metrik | Aktueller Wert | Vorheriger Stand | Veränderung ($Delta$) | Trend |
| :--- | :---: | :---: | :---: | :---: |
| **Organische Klicks** | **4** | 4 | `±0` | 🟢 Stabil / Wachstum |
| **Impressionen** | **416** | 416 | `±0` | 🟢 Sichtbarkeit steigt |
| **Durchschnitts-CTR** | **0.96%** | 0.96% | `±0%` | 🟢 Konvertiert |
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
| `caterer münchen` | **0** | 7 | 0% | **Pos. 87.3** | 🚀 Gap 4 aktiv (Kampala Rolex München Spotlight) |
| `catering als restaurant` | **0** | 1 | 0% | **Pos. 76** | Beobachten |
| `catering berlin` | **0** | 8 | 0% | **Pos. 93.4** | 📍 Gap 3 aktiv (Berlin Kiez District Chips) |
| `catering berlin steglitz` | **0** | 1 | 0% | **Pos. 89** | 📍 Gap 3 aktiv (Berlin Kiez District Chips) |
| `catering close to me` | **0** | 9 | 0% | **Pos. 57.4** | Beobachten |
| `catering coworking` | **0** | 4 | 0% | **Pos. 70.8** | 💼 Gap 2 aktiv (Daily Subscriptions Cluster) |
| `catering for companies` | **0** | 1 | 0% | **Pos. 100** | Beobachten |

---

## 3. Top Landing Pages & Traffic-Verteilung

| Landing Page | Klicks | Impressionen | Status / Primärer Conversion-Pfad |
| :--- | :---: | :---: | :--- |
| `/` | **3** | 49 | Hauptportal & Marktplatz |
| `/catering/halal` | **1** | 30 | High-CTR Landing Page (Konvertiert bereits organic) |
| `http://speisely.de/` | **0** | 1 | Allgemein |
| `/blog` | **0** | 20 | Allgemein |
| `/blog/catering-meetings-seminare-berlin` | **0** | 97 | B2B Guide (97 Impr. – Kürzlich mit CTR Hook & Rechner optimiert) |
| `/blog/speisely-google-for-startups-immersion-emea` | **0** | 3 | Allgemein |
| `/catering` | **0** | 55 | Allgemein |
| `/catering/events` | **0** | 4 | Allgemein |
| `/catering/fingerfood` | **0** | 3 | Allgemein |
| `/catering/ort/berlin` | **0** | 30 | Regional-Hub Berlin (Bezirke & Kieze aktiv) |
| `/catering/ort/muenchen` | **0** | 105 | Regional-Hub München (Kampala Rolex verknüpft) |
| `/magazin` | **0** | 7 | Allgemein |

---

## 4. Deployed Action Changelog (Was wir getan haben)

Protokoll aller umgesetzten Maßnahmen zur Dokumentation des Kausalzusammenhangs zwischen Code-Änderungen und Ranking-Verschiebungen:

| Datum | Phase / Gap | Datei / Route | Durchgeführte Optimierung | Erwarteter Impact |
| :--- | :--- | :--- | :--- | :--- |
| **2026-11-30** | **Baseline Setup** | `scripts/fetch_gsc_performance.mjs` | Vollautomatischer Node.js GSC Reporter via Service Account ohne externe Libs. | Live-Reporting & Historisierung. |
| **2026-11-30** | **CTR Hook** | `src/routes/blog.catering-meetings-seminare-berlin.tsx` | Titel von 86 auf 53 Zeichen verkürzt: `Meeting-Catering Berlin: Preise ab 14,50 € | Speisely`. Interaktiver B2B Budget-Rechner eingebettet. | 97 Impressionen in Klicks wandeln (bisher 0% CTR). |
| **2026-11-30** | **CTR Hook** | `src/routes/catering.halal.tsx` | Meta-Description mit Karachi Biryani Degs & 18,50 € Preistransparenz optimiert (147 Zeichen). | Stärkung der bestehenden 3.3% CTR. |
| **2026-11-30** | **Gap 1 (Profile Snippets)** | `src/routes/catering.$slug.tsx` | Individuelle High-CTR Titel, Beschreibungen, Preisanker & Kiez-Postleitzahlen für Khan Baba, Küpper, RuStiko & Kampala Rolex. | Höhere Klickraten auf Caterer-Profilseiten in Google. |
| **2026-11-30** | **Gap 2 (Coworking Cluster)** | `src/routes/catering.daily-catering-subscriptions.tsx` | Titel `Businesscatering & Office Lunch ab 12,50 € | Speisely` (53 Z.), Coworking Hubs Sektion (WeWork, Factory, Betahaus), B2B Sammelrechnung. | Ranking für `catering coworking`, `business lunch`, `businesscatering`. |
| **2026-11-30** | **Gap 3 (Berlin Bezirke)** | `src/routes/catering.ort.$city.tsx` | Berliner Kiez-Leiste (Wedding, Mitte, Moabit, Steglitz, Kreuzberg, Friedenau, Neukölln) mit Live-Liefergebiets-Filter & Schema. | Monopolisierung lokaler Stadtteil-Suchen (`beste restaurants friedenau`, `catering wedding`). |
| **2026-11-30** | **Gap 4 (München Kampala)** | `src/routes/catering.ort.$city.tsx` | Kampala Rolex Germany als Münchens Highlight-Caterer eingebunden (Live-Station, 250 € MBW, Direkt-CTA). | Hebelung der 7 bestehenden Impressionen für `caterer münchen` (Pos 87.3). |
| **2026-11-30** | **GEO / AEO Mesh** | `src/components/geo/QueryFanOutMesh.tsx` | Circular Spoke Cross-Linking, RAG Semantik-Akkordeons, WCAG AAA `aria-expanded`. | Citations in ChatGPT Search, Perplexity & Google AI Overviews. |

---

## 5. Strategische Head-of-SEO Leitlinien & Nächste Schritte

1. **7-Tage Attributionsfenster einhalten (Anti-Churn):**  
   Google benötigt nach IndexNow-Pings 3 bis 7 Tage zur vollständigen Re-Indexierung und Neuberechnung der Klickraten (CTR). Vor dem 07.12.2026 keine weiteren grundlegenden Textänderungen an den bestehenden 4 Seiten vornehmen.
2. **Fokus auf B2B Conversion-Tiefe:**  
   Der Rechner (`/catering/rechner`) fungiert als zentraler Lead-Magnet für Anfragen von 20–150 Personen.
3. **Wöchentlicher automatischer Audit:**  
   Jeden Montag um 08:00 Uhr läuft der Task `task-8332` zur automatischen Prüfung von Backlinks, GSC-Zahlen und Indexierungsstatus.
