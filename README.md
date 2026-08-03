# Redesign-Entwurf – Privatpraxis Dr. Wenzl (frauenarzt-muenchen.de)

Ein vollständig programmierter, responsiver Design-Entwurf der Startseite als
Grundlage für das Redesign. Ziel: **höhere Conversion** bei erhaltener
SEO-Struktur.

## Anschauen

```bash
cd redesign
python3 -m http.server 8080
# Browser: http://localhost:8080
```

Reines HTML/CSS/JS – kein Build-Schritt nötig. Dateien:
`index.html`, `styles.css`, `script.js`.

---

## Die Design-Strategie (das Conversion-Problem)

**Problem der Ist-Seite:** Der Arzt ist auf fast jedem Bild zu sehen – inkl.
Untersuchungs-/Behandlungssituationen (Ultraschall am Hero, in jeder
Konzept-Kachel). Das wirkt auf viele Patientinnen distanziert bis abschreckend
und untergräbt das Gefühl von Ruhe und Geborgenheit.

**Neuer Ansatz – Vertrauen · Ruhe · Professionalität · Wohlbefinden:**

- **Keine Behandlungs-/Untersuchungsbilder mehr.** Vollständig entfernt.
- **Der Arzt erscheint genau einmal** – als würdevolles, professionelles
  Porträt im Abschnitt „Im Herzen von München".
- **Bildwelt = Praxis & Atmosphäre:** heller Empfang, Wartebereich, ruhige
  Räume, hochwertige Details, dezente Lifestyle-Motive – warm, feminin,
  hochwertig (Tonalität angelehnt an die als Inspiration genannte Praxis
  Ellen Hahn).
- **Einfühlsame, persönliche Ansprache** („Willkommen in einem Raum, in dem
  Sie ankommen dürfen …", Ich-Perspektive, auf Augenhöhe).
- **Klare Conversion-Führung:** klebriger Header-CTA, Hero-CTAs, schwebende
  „Termin"/„Anrufen"-Buttons, Öffnungszeiten-Karte, CTAs in jedem Abschnitt.

### Vom Kunden gewünschte Schwerpunkte (umgesetzt)

1. **Allgemeingynäkologie** als erstes, prominentes Feature („Das Herzstück
   unserer Praxis").
2. **Keine Wartezeit · nur eine Patientin** – als USP im Hero, in Trust-Chips
   und im eigenen Highlight-Band.
3. **Komplettvorsorge: Gynäkologie + Innere Medizin an einem Termin =
   Zeitersparnis** – eigenes Band „Zwei Fachbereiche. Ein Termin.".
4. **Schwangerschaft** als zweites Feature, inkl. Hinweis auf **Homöopathie &
   Naturheilverfahren** und „nur eine Patientin".

---

## SEO – bewusst erhalten

Struktur, Reihenfolge und Kern-Keywords der bestehenden (gut rankenden) Seite
wurden übernommen:

- **H1:** „Ihre private Frauenarztpraxis in München …"
- Erhaltene H2-Abschnitte: *Ihre Gesundheit im Einklang*, *Was uns besonders
  macht*, *Unsere Konzepte / Für Ihre Gesundheit*, *Einblick in unsere
  Frauenarztpraxis*, *Das sagen unsere Patientinnen*, *FAQ*,
  *Kompetente frauenärztliche Betreuung / Im Herzen von München*.
- Alle bestehenden Konzepte/Leistungen bleiben verlinkt (Check-up,
  Krebsvorsorge, Kinderwunsch, Schwangerschaft, 4D-Ultraschall,
  Naturheilverfahren, Verhütung, Wechseljahre, EMS-Stuhl/Beckenboden,
  Gewichtsmanagement).
- FAQ-Inhalte übernommen und um die Komplettvorsorge-Frage ergänzt.
- Keywords wie *Frauenarzt München, Privatpraxis, Maxvorstadt, nahe Stachus,
  Gynäkologie, Naturheilverfahren, Vorsorge* bleiben im Text erhalten.
- `<title>` und Meta-Description keyword-optimiert.

---

## Design-System

- **Schrift:** Fraunces (Display-Serif, warm/hochwertig) + Mulish (Fließtext).
- **Farbwelt:** warmes Creme/Ivory, Greige/Taupe, Beeren-/Pflaumen-Akzent
  (aus bestehendem Branding abgeleitet), zartes Rosé/Blush, sanftes Salbeigrün
  für die Naturheilkunde.
- Großzügiger Weißraum, weiche Schatten, dezente Scroll-Animationen,
  Akkordeon-FAQ, mobiles Menü – voll responsiv.

---

## ⚠️ Bilder – Platzhalter bitte ersetzen

Der Entwurf zeigt die **gewünschte Bildwirkung**. Vor dem Livegang durch echte,
hochwertige Praxisfotos ersetzen:

| Stelle | Aktuell im Entwurf | Empfehlung |
|---|---|---|
| **Arzt-Porträt** | Stock-Porträt (mit Hinweis überschrieben) | **Professionelles Porträt von Dr. Wenzl** (Studio/on-location, neutraler Hintergrund) |
| Hero, Wartebereich, Lounge, Details | Hochwertige Stockbilder (Unsplash) | Echte Fotos von Empfang, Wartebereich, Räumen & Details der Praxis |
| Behandlungsraum (hell), Empfang, Entrée | **Echte Praxisfotos** von der bestehenden Website übernommen | können bleiben |
| Schwangerschaft | Stockbild (dezent, nicht-klinisch) | echtes/kuratiertes Motiv möglich |

Die Konzept-Kacheln (Krebsvorsorge, Kinderwunsch etc.) nutzen bewusst
**Icons statt Fotos** – so bleibt der Fokus auf Ruhe und es entstehen keine
Behandlungsbilder.

**Bewertungen:** Die drei Testimonials sind Beispiel-Platzhalter. Bitte durch
echte Google-Rezensionen ersetzen (Widget/Einbindung).

Weitere To-dos für den Livegang: echten Doctolib-Link hinterlegen, Google-Maps
einbetten, Impressum/Datenschutz verlinken.
# f-m
