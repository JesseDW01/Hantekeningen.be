# Hantekeningen.be

Portfolio en winkel voor een Vlaamse cartoonist en graphic-novelschrijver.

**Live:** [hantekeningen.be](https://hantekeningen.be)

## Stack

- Astro 6 met statische output.
- Tailwind CSS 4 via de Vite-plugin.
- Snipcart voor digitale en fysieke producten.
- Netlify voor hosting.

## Ontwikkelen

Node.js 22.12 of hoger is vereist.

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # Productie-output in dist/
npm run preview   # Lokale preview van de build
npx astro check   # Astro- en TypeScript-controle
```

## Content

- `src/data/products.json` — productcatalogus.
- `src/data/portfolio.json` — portfolio-items.
- `src/data/albums.json` — stripalbums.
- `src/pages/` — Astro-pagina's.
- `src/components/` en `src/layouts/` — herbruikbare presentatie.
- `public/images/` — publieke afbeeldingen.

Snipcart wordt geconfigureerd in `src/pages/winkel.astro`. Beheer de publieke API-sleutel, EUR-valuta, Nederlandse winkelinstellingen, verzendregels en digitale downloads in Snipcart en die pagina.

## Deployment

Netlify voert `npm run build` uit en publiceert `dist/`. Pushes naar `main` triggeren de productie-deployment.

## Stripverwerking

De Python-tools in `scripts/` optimaliseren ingescande pagina's, verwijderen ringbandgaatjes en maken digitale boeken.

```bash
cd scripts
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt

python process_comic_pages.py          # Originele penkleur behouden
python process_comic_pages.py --bw     # Zwart-wit
python remove_comic_holes.py           # Optionele nabewerking
python create_comic_book.py --web      # Boeken in albums/
```
