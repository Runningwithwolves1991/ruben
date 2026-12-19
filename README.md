# Running With Wolves — website

Statische marketingsite (19 pagina's) voor Running With Wolves.
Alle bestanden staan **plat in deze map**: geen submappen, geen build nodig om te bekijken.

## Snel bekijken

```bash
npx vite --host 127.0.0.1 --port 5180   # live preview met auto-reload
```

Of gewoon `index.html` openen in de browser: alle CSS, JS, afbeeldingen en video's
staan naast de pagina's, dus de site werkt ook zonder server.

## Publiceren

```bash
npm run build        # → dist/ (19 pagina's + assets)
```

`deploy.json` + `worker.js` horen bij de Sites-deploy (statische assets via `dist/`).
De video's en de volledige resultaatkaarten worden bij de build meegekopieerd naar
`dist/`, omdat ze via `data-src`, `srcset` en `href` verwijzen en niet door Vite
herschreven worden.

## Pagina's

| Bestand | Wat het is |
| --- | --- |
| `index.html` | Homepage: hero, cijfers, herkenning, 360°-wiel, bewijs, coach, team, sporten, start, voor wie, FAQ, agenda |
| `coaching.html` | RWW 360° Coaching: wiel, plan, pakketten zonder prijzen, tijdlijn, cases |
| `coaching-triathlon-ironman.html`, `coaching-marathon.html`, `coaching-ultra.html` | De drie sporten (hero, herkenning, wat je bereikt, aanpak, coach, bewijs, FAQ, agenda) |
| `werkwijze.html` | De 360°-aanpak + 9 overtuigingen |
| `resultaten.html` | Testimonialmuur: filters met aantallen, cases uit `cases.js`, deep links, video's, reviews |
| `over-ons.html` | Ruben, statstrip, manifest, tijdlijn, team, certificeringen |
| `kennis.html` + `kennis-*.html` | Blogindex en drie artikelen |
| `contact.html` | Contactformulier + agenda |
| `intake.html` | Agenda (`#plan-intake`) |
| `bedankt.html` | Bedankpagina na het boeken (noindex, buiten het menu) |
| `intake-bedankt.html` | Oude URL, stuurt door naar `bedankt.html` |
| `privacy.html`, `cookies.html`, `algemene-voorwaarden.html` | Juridisch (nog te vullen) |
| `style.css` | Volledig design system (tokens, typografie, componenten, responsive) |
| `main.js` | Header, menu, reveal, 360°-wiel, cases, filters, deep links, video's, agenda, formulier, UTM, consent |
| `cases.js` | **Alle resultaten** — één bron voor elke kaart op de site |
| `config.js` | Analytics-ID's, formulier-endpoint, WhatsApp, Instagram |

## Resultaten beheren

Open `cases.js`. Elke case is één object:

```js
{
  slug: 'bas',                 // anker: resultaten.html#bas
  naam: 'Bas',
  meta: 'Marathon · PR',       // regel onder de foto
  sport: 'Marathon',           // tag op de foto
  tags: ['marathon', 'pr'],    // filters: marathon, halve-marathon, triathlon, ultra, lijf, eerste, pr
  voor: '',                    // oude tijd, leeg laten als die er niet is
  resultaat: '3:02:13',        // groot getal / uitslag
  resultaatLabel: 'Marathon-PR',
  verschil: 'Vier PR’s in één jaar',
  wat: 'Wat we deden in één zin.',
  quote: 'Korte quote van de sporter.',
  foto: 'case-bas.webp',       // kaartbeeld (4:5)
  video_url: '',               // leeg = geen video, kaart opent de foto
  video_poster: '',
  video_duur: '',
}
```

**Regel: geen naam zonder bewijs.** Een case zonder `foto` én zonder `video_url`
wordt niet gerenderd. Voeg je een case toe, dan verschijnen de kaarten op Home,
Coaching, de sportpagina's en Resultaten automatisch. Nieuwe afbeeldingen horen in
deze map te staan; de build kopieert `case-*.webp` mee.

## Agenda (GoHighLevel)

De agenda staat als herbruikbaar blok met anker `#plan-intake` op Home, Coaching,
de drie sportpagina's, Resultaten, Werkwijze, Over ons, Kennis en Contact:

```
https://api.leadconnectorhq.com/widget/bookings/intakegesprek-rww
```

De GHL-embed (`https://link.msgsndr.com/js/form_embed.js`) staat op elke pagina met
een agenda en zorgt voor de auto-resize. Alle primaire CTA's scrollen naar
`#plan-intake` op dezelfde pagina; op pagina's zonder agenda linken ze naar
`intake.html#plan-intake`.

**Nog instellen in GHL:** de redirect na boeken naar
`https://runningwithwolves.nl/bedankt.html`.

## Beeld en video

- Foto's staan als WebP (max ~200 kB) met een 800 px-variant en `srcset`.
  Alleen `hero-home.jpg` blijft staan als social preview (og:image).
- Video's: `testimonial-1…4.mp4` + posters, en `testimonial-full.mp4` (38 s).
- Logo's: `mark-black.png` (header), `logo-rww-white.png` (footer), `favicon.png`.

## Nog aan te leveren

| Wat | Waar |
| --- | --- |
| WhatsApp-nummer | `config.js` → `whatsappNumber` (anders blijven de WhatsApp-knoppen verborgen) |
| GHL-formulier of webhook | `config.js` → `formEndpoint` |
| VSL's (Home, sporten, bedankt, 360°-uitleg, Ruben) | `data-vsl`-blokken staan klaar maar verborgen |
| Video's per case | `video_url` in `cases.js` |
| Tweede en derde coach (naam, foto, specialisatie, PR) | Team-secties op Home en Over ons |
| Product-screenshots (TrainingPeaks, FoodCoach, check-in, raceplan) | Coaching |
| 3–6 Google-reviewteksten | Home, Resultaten, Intake |
| Juridische teksten | Privacy, cookies, voorwaarden |
| Inhoud per pakket (Basis, Extended, All-in) | Coaching |
