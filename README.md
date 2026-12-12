# Gomes IA Digital Arouca

Website for **Gomes IA Digital**, Pedro Gomes, based in Arouca, Portugal. Visible copy is European Portuguese, in the company voice ("nós"). The main offer is websites and digital solutions for businesses across Portugal, with a base site from 80 €. Practical technology help (PCs and phones, for businesses and individuals) is the second offer, delivered in person in Arouca. Arouca never appears in the homepage headline, H1 or title.

## Stack

Static HTML pages, with styles and scripts in each file. No database, no build step, and no paid services. A visit from `github.io` is sent to `https://gomesiadigital.com`.

## Contact

The only public email on the site is `sjgomesarouca@gmail.com`. Do not add any other address.

Every WhatsApp control is a link to `https://wa.me/message/5VB7SV74VVEKE1` with `target="_blank"`. Do not add a `?text=` query: it breaks this short link. The homepage contact form only opens the visitor's email app with a prepared message to `sjgomesarouca@gmail.com` (button: "Abrir o email com o pedido"). It sends nothing to a server. After the click it shows a neutral note with the WhatsApp link, and the form stays visible. The phone number is not in the repository. Cloudflare Web Analytics (cookieless) is loaded on each HTML page.

## Social links and AI readiness

Every page footer links to Instagram (`https://www.instagram.com/gomesiadigital`), Facebook (`https://www.facebook.com/GomesWebAi`) and the Google business profile (`https://share.google/a1hyusn6K3qFjSb0c`). The same URLs are in `sameAs` of the homepage JSON-LD.

- `llms.txt` is a short pt-PT summary for AI assistants (who we are, services, price from 80 €, coverage, contact, key URLs). It is served as `text/plain; charset=utf-8` by `_headers`. Keep it in line with the visible copy.
- The homepage JSON-LD is a `@graph` with the `LocalBusiness`/`ProfessionalService` (areaServed Portugal, `priceRange`, `makesOffer` with one `Service` per offer), a `WebSite` and a `FAQPage`. The FAQ in JSON-LD must match the visible FAQ word for word.
- Inner pages (`/servicos`, `/trabalhos`, `/sobre`, `/painellog`, `/demos/foto-para-excel/`) have their own JSON-LD that refers to the organisation by `@id`.
- `robots.txt` allows all crawlers, with explicit `Allow: /` groups for the main AI crawlers. Opening hours are not published anywhere until they are confirmed.
- The "No ar" cards show the business name in the browser bar, not the preview hostname. The links still point to the live sites.

## Portfolio

The homepage hero shows the live SjGomes site in an animated browser window. Below the sectors, the homepage shows 7Jardins (live) and PainelLog (still in development, example-data screen only). SjGomes is not repeated in that section.

`/trabalhos` (`trabalhos.html`) is the portfolio, headed "Trabalhos". `/projetos`, `/projetos/` and `/projetos.html` 301 to `/trabalhos` in `worker.js`. The canonical URL and the sitemap entry are `/trabalhos`. Do not use the word "demo" in visible text. Concept pieces are labeled "Conceito de design, não é um cliente." Pieces, in this order:

| Name | Kind | Link | Screenshot |
| --- | --- | --- | --- |
| SjGomes — Sistemas de som | Live site | https://sjgomes.sjgomesarouca.workers.dev | `assets/shots/sjgomes-desktop.webp`, `assets/shots/sjgomes-mobile.webp` |
| 7Jardins — Serviços de jardinagem | Live site | https://7jardins26.vercel.app/ | `assets/shots/7jardins-desktop.webp`, `assets/shots/7jardins-mobile.webp` |
| PainelLog | App in development | `/painellog` | `assets/painellog/stock.webp` (example data only) |
| Foto para Excel | Concept (simulation with fictitious data, example of a custom automation) | `/demos/foto-para-excel/` | `assets/shots/foto-para-excel-desktop.webp` |
| Barbearia Leme | Design concept | `/demos/barbearia-leme/` | `assets/shots/barbearia-leme-desktop.webp` |
| Mesa da Encosta | Design concept | `/demos/mesa-da-encosta/` | `assets/shots/mesa-da-encosta-desktop.webp` |
| Atelier Nórd | Design concept | `/demos/atelier-nord/` | `assets/shots/atelier-nord-desktop.webp` |
| Leonor Matos | Design concept | `/demos/leonor-matos/` | `assets/shots/leonor-matos-desktop.webp` |
| BRUMA Coffee | Design concept | `/demos/bruma/` | `assets/shots/bruma-desktop.webp` |

The SjGomes captures do not show a phone number. Nexora Inventory, Casa do Vale and Barro & Linho stay on disk and are not linked from the homepage or `/trabalhos`.

## Pages

`servicos.html`, `trabalhos.html`, and `sobre.html` are served at `/servicos`, `/trabalhos`, and `/sobre`. They are listed in `sitemap.xml`, together with `/painellog`, `/painellog/termos`, `/politica-privacidade` and `/demos/foto-para-excel/`. `/servicos#assistencia` is the technology-help block.

## Demonstration sites

Example pages live under `demos/`. They are `noindex` and are not listed in `sitemap.xml`, except `demos/foto-para-excel/`, which is indexed and listed. Photo sources are in `CREDITS.md`.

| Path | Page |
| --- | --- |
| `demos/atelier-nord/` | Architecture studio example |
| `demos/leonor-matos/` | Personal-brand example |
| `demos/nexora/` | Inventory prototype, in the browser only |
| `demos/bruma/` | Coffee storefront; each Comprar button uses the WhatsApp short link |
| `demos/barbearia-leme/` | Barbershop concept linked from `/trabalhos` |
| `demos/mesa-da-encosta/` | Restaurant concept linked from `/trabalhos` |
| `demos/casa-do-vale/` | Kept on disk, not linked from the homepage or `/trabalhos` |
| `demos/barro-e-linho/` | Kept on disk, not linked from the homepage or `/trabalhos` |
| `demos/foto-para-excel/` | Photo-to-spreadsheet tool, linked from `/trabalhos` and listed in `sitemap.xml`. The file never leaves the browser |

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server
```

Check the host redirects without deploying:

```bash
node test/redirects.mjs
```

## Deploy

The repository root is a Cloudflare Worker with static assets, connected to Workers Builds. `.nojekyll` is included for GitHub Pages. `worker.js` runs before the assets (`run_worker_first`). It returns 301 to `https://gomesiadigital.com`, with the same path and query, for `www.gomesiadigital.com` and `gomes-digital-arouca.sjgomesarouca.workers.dev`. Any other `*.workers.dev` host, including versioned previews, is served on that host. The apex is served in place. `env.ASSETS.fetch` still applies `_headers` and the default extensionless HTML redirect (307). The exception is `/googlef7be4e9e08c807ca.html`: the Worker returns that Google verification file with status 200, because the clean-URL rule would otherwise 307 it to the extensionless path. That file is not listed in `sitemap.xml`. The empty `previews` block lets preview URLs inherit this config. `.assetsignore` keeps non-site files out of the asset upload. The public address in the pages, `robots.txt`, and `sitemap.xml` is `https://gomesiadigital.com/`.

## Files

| File | Role |
| --- | --- |
| `index.html` | Homepage, search metadata, JSON-LD and contact script |
| `llms.txt` | Summary for AI assistants |
| `assets/home.css` | Homepage styles |
| `assets/bibo-widget.js` | Bibo chatbot code. Not loaded on any page since 12/12/2026 (Bibo was retired). Kept in the repository only |
| `assets/projects/` | Older screenshots kept on disk |
| `assets/shots/` | WebP captures used on the homepage hero and `/trabalhos` |
| `assets/ui.js` | Portfolio filters, scroll reveal, and the hero tilt |
| `servicos.html` | Services page at `/servicos` |
| `trabalhos.html` | Portfolio at `/trabalhos` |
| `sobre.html` | About page at `/sobre` |
| `politica-privacidade.html` | Privacy policy in European Portuguese |
| `demos/` | Example pages. `noindex`, except `demos/foto-para-excel/` |
| `assets/demos/` | Compressed WebP photographs for the concepts |
| `CREDITS.md` | Photograph authors and source URLs |
| `assets/monograma.svg` | GIA monogram |
| `assets/logo-gomes-ia.webp` | Gomes IA Digital logo in the header |
| `assets/og.jpg` | Image used when the link is shared |
| `assets/icon-180.png` | Home-screen icon |
| `favicon.svg` | Browser-tab icon |
| `googlef7be4e9e08c807ca.html` | Google Search Console file, served at the `.html` URL with status 200 |
| `worker.js` | 301 from www and the production workers.dev host to the apex, and from `/projetos` to `/trabalhos` |
| `wrangler.jsonc` | Worker and static-assets config, including previews |
| `test/redirects.mjs` | Local checks for the host redirects |
| `.assetsignore` | Files left out of the Worker asset upload |
| `.nojekyll` | Keeps GitHub Pages from running Jekyll |
| `robots.txt`, `sitemap.xml` | Point crawlers at the homepage and the privacy page |
