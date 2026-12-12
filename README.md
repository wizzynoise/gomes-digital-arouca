# Gomes IA Digital — business website

Source code of the website for **Gomes IA Digital**: websites and digital solutions for businesses across Portugal, plus practical technology help delivered locally. The main offer is a base website from 80 €. Site content is in European Portuguese.

**Live:** https://gomesiadigital.com

## Pages

- Home page with the main offers, portfolio highlights and contact
- `/servicos` — services
- `/trabalhos` — portfolio (live sites, apps in development and design concepts, each labelled for what it is)
- `/sobre` — about
- `/painellog` — PainelLog, the stock management app for wood-based panels (in development)
- `/politica-privacidade` — privacy policy
- `/demos/` — example pages and design concepts

## Features

- Static, responsive pages with no database and no build step
- Contact form that opens the visitor's email app with a prepared message; nothing is sent to a server
- WhatsApp contact through the business short link
- SEO and AI readiness: `sitemap.xml`, `robots.txt`, `llms.txt` and structured data (JSON-LD)
- Redirects handled by a Cloudflare Worker: `www` to the main domain, and `/projetos` to `/trabalhos`
- Privacy-friendly, cookieless analytics (Cloudflare Web Analytics)

## Stack

HTML · CSS · JavaScript · Cloudflare Workers (static assets)

## Screenshot


## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server
```

## Contact

sjgomesarouca@gmail.com · https://gomesiadigital.com
