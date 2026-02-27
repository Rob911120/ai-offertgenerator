# AI Offertgenerator

Professionell offertgenerator for hantverkare och konsulter. Skapa snygga, utskriftsvanlinga offerter direkt i webblasaren -- helt utan externa beroenden.

## Funktioner

- **Komplett offertformular** med foretags- och kunduppgifter, uppdragsbeskrivning, offertrader och betalningsvillkor
- **Dynamiska offertrader** -- lagg till/ta bort rader, automatisk berakning av radsummor och totalsumma
- **Moms (25%)** beraknas automatiskt, med stod for omvand skattskyldighet
- **10 jobbtyper**: Renovering, Malning, VVS, El, Bygg, Tradgard, IT-konsult, Managementkonsult, Design, Ovrigt
- **Smarta forslag** per jobbtyp med vanliga poster, priser och standardvillkor
- **Professionell utskrift** i A4-format med foretagshuvud, kundinfo, specifikationstabell, summering och allmanna villkor
- **Kopiera som text** for att enkelt klistra in i e-post
- **Spara/ladda offerter** via localStorage
- **Automatiska offertnummer** i YYYY-NNNN-format
- **Dark theme** pa inmatningsformuaret, ren vit utskrift
- **Responsiv design** som fungerar pa mobil och desktop
- **Helt pa svenska**

## Kom igang

```bash
node server.js
```

Oppna sedan http://localhost:3465 i din webblasare.

## Krav

- Node.js (vilken version som helst med stod for `http`-modulen)
- Inga externa paket -- zero dependencies

## Anvandning

1. Fyll i foretagsuppgifter och kunduppgifter
2. Valj jobbtyp och klicka "Forslag for vald jobbtyp" for att fa exempelrader
3. Justera poster, antal och priser
4. Klicka "Forhandsgranska offert" for att se den fardiga offerten
5. Skriv ut, exportera som PDF eller kopiera som text
6. Spara offerten for att atervanda till den senare

## Teknik

- En enda `server.js`-fil med inbaddad HTML, CSS och JavaScript
- Ingen npm, inga node_modules, inga externa beroenden
- Anvander enbart Node.js inbyggda moduler (`http`)
