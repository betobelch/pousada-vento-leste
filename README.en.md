<div align="center">

# Pousada Vento Leste

**Demo website for a fictional guesthouse in Itacaré, Brazil, with booking requests and technical SEO for hospitality.**

![Node.js](https://img.shields.io/badge/Node.js-22+-0f4f5c) ![JavaScript](https://img.shields.io/badge/JavaScript-no_framework-6b7058) ![License](https://img.shields.io/badge/license-MIT-b4532a)

[Português](README.md) · English · [See the site](https://pousada-vento-leste.bittracos.workers.dev)

![Home page: the headline “Pousada em Itacaré, a 300 m da Praia da Ribeira”, a date search and an illustration of the beach at sunset](docs/inicio.webp)

</div>

The guesthouse, people, prices, phone numbers (`90000-0000`), emails (`.example`) and address are made up. The articles mention real places in Itacaré but are illustrative. The forms send nothing: data stays in the browser of whoever is testing. The site is in Portuguese.

## The problem

People looking for a guesthouse want to see the room, the price and the availability, and search engines need to read the same information without guessing. When price, capacity and address exist only as text, or differ from page to page, the site loses ground to booking agencies.

## The solution

- **Booking request with an estimate:** validated dates, room capacity enforced and the price calculated on the spot.
- **Structured data on every page:** `Organization` + `BedAndBreakfast` across the site, `HotelRoom` + `Offer` for rooms, `TouristTrip` for tours and `BlogPosting` for articles.
- **FAQ on four pages:** the visible text and the `FAQPage` come from the same data, so they never diverge.
- **Consent-based analytics (LGPD, Brazil’s privacy law):** GA4 and the Meta Pixel only after “Accept”, with the visit source (UTM) saved in the request.
- **“Behind the SEO” panel:** shows, inside the site, the page’s JSON-LD blocks, the analytics events and a UTM link builder. It exists only for the demo.
- **Original SVG illustrations:** one scene for the hero, one for each room and one for each article (`src/imagens/cenas.mjs`).

| ![Suíte Mar with rate and amenities](docs/suites.webp) | ![Booking request with an estimate](docs/reserva.webp) |
| --- | --- |
| ![Behind-the-SEO panel](docs/bastidores.webp) | ![Three phone screens](docs/celular.webp) |

## Technologies

Node.js with no dependencies (static generator), HTML, CSS and framework-free JavaScript, JSON-LD (schema.org), SVG and Cloudflare Workers (static assets). Bricolage Grotesque and DM Sans fonts, hosted on the site itself.

## Result

Measured on December 25, 2026, on the development computer:

- 10 pages, 30 JSON-LD blocks and 9 sitemap URLs, with no errors in the project’s validator.
- 8 of 8 flow tests passed: booking, dates, capacity, consent, panel and 404 page.
- WCAG AA contrast on the 705 texts measured; another 38, over images or gradients, were only checked by eye.
- No page scrolls sideways between 320 and 1600 px.

One caveat: since 2023 Google shows FAQ rich results only for government and health sites. The markup helps search engines and AI assistants understand the content, but does not guarantee the rich result.

## How to run

You only need [Node.js](https://nodejs.org) 22 or newer. There is nothing to install.

```bash
node gerar.mjs                 # builds the site into public/
node servidor.mjs              # serves it at http://localhost:8080
node ferramentas/validar.mjs   # technical SEO audit
node ferramentas/capturas.mjs  # screenshots + flow tests (uses Edge or Chrome)
node ferramentas/imagens.mjs   # rebuilds the logo, article covers and room images
```

To see the whole flow: pick dates on the home page, click **Consultar**, send the request and open **Bastidores → Medição e UTM**.

The data lives in `src/dados.mjs`. For production, replace the analytics IDs, set `medicao.modo` to `producao`, update `SITE.url` and connect the form to a delivery service. To publish: `node gerar.mjs` and `npx wrangler deploy`.

## Structure

```text
gerar.mjs            builds public/ (pages, sitemap, robots, llms.txt)
servidor.mjs         local server
src/dados.mjs        business data
src/artigos.mjs      travel guide articles
src/layout.mjs       head, header, footer, FAQ and JSON-LD
src/paginas.mjs      page content and panel list
src/estaticos/       CSS, JS, fonts, images and _headers
src/imagens/         SVG scenes and the template for generated images
ferramentas/         validator, screenshots and image generator
```

## License

Code under the [MIT](LICENSE) license. The fonts keep their own license (SIL OFL), in `src/estaticos/fontes/`.

---

Made by **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)
