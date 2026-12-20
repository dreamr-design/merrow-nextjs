<p align="center"><!-- theme:hero --><img src=".github/assets/hero.gif" width="100%" alt="Scrolling through the Merrow &amp; Lisle home page"><!-- /theme:hero --></p>

<!-- theme:title --><h1 align="center">Merrow</h1><!-- /theme:title -->

<p align="center"><!-- theme:tagline -->A luxury real estate brokerage: listings, services, fees<!-- /theme:tagline --></p>

<!-- theme:badges -->
<p align="center">
  <a href="https://dreamr-design.github.io/dreamr-web/websites/merrow/preview"><img src="https://img.shields.io/badge/demo-live-2a1822" alt="demo: live"></a>
  <a href="https://github.com/dreamr-design/merrow-nextjs"><img src="https://img.shields.io/badge/format-Next.js-2a1822" alt="format: Next.js"></a>
  <img src="https://img.shields.io/badge/version-0.1.0-2a1822" alt="version: 0.1.0">
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/license-free-2a1822" alt="license: free"></a>
  <a href="https://dreamr-design.github.io/dreamr-web"><img src="https://img.shields.io/badge/more%20themes-Dreamr-2a1822" alt="more themes: Dreamr"></a>
</p>
<!-- /theme:badges -->

Merrow & Lisle Private Real Estate, a fictional six-principal brokerage on the Connecticut Gold Coast (Greenwich, Darien, Westport) since 1998, selling a few remarkable houses a year, many off-market, under four published mandates: Buyer Search, Private Treaty, Signature Listing and Estate Mandate.

Live demo: https://dreamr-design.github.io/dreamr-web/websites/merrow/preview

Source repo: https://github.com/dreamr-design/merrow-nextjs

<!-- theme:callout -->

> [!NOTE]
> This theme is free to use on any site, personal or commercial. The "Free theme by Dreamr" credit in the footer stays; to remove it, get a [credit-removal license](https://dreamr-design.github.io/dreamr-web/license).

<!-- /theme:callout -->

## Quick start

Install the dependencies, then start a live-reloading preview at http://localhost:3000:

```
npm install
npm run dev
```

Write the finished static site to `out/`:

```
npm run build
```

Every service setting lives in `site.config.js`, with the site title and description, which only a page that sets none of its own shows. Pages are `app/<route>/page.jsx`, each setting its title and description in its `metadata` export; the shared shell is `app/layout.jsx`, with the header and footer in `components/`; styles, scripts and images sit in `public/assets/`. Links are plain `<a>` tags, so every page load runs `public/assets/js/main.js`. Blog posts are `posts/*.html`, each opening with a front matter block; `app/blog/page.jsx` and `app/blog/page/[number]/page.jsx` list them 6 at a time through `components/post-list.jsx`, and `app/blog/[slug]/page.jsx` shows one.

To deploy, connect the repo to Netlify: the included `netlify.toml` runs that same build and publishes `out`. Any static host works the same way.

## Contents

- [Pages](#pages)
- [Settings](#settings)
- [Built-in services](#built-in-services)
- [Design DNA](#design-dna)
- [Fonts](#fonts)
- [License](#license)

## Pages

- `/` Merrow & Lisle
- `/pricing/` Fees
- `/about/` About
- `/contact/` Contact
- `/blog/` The Avenue Letter

The pages show the email address support@dreamr.design: replace it with your own.

## Settings

- `chatsy_agent_id`: Chatsy agent id. Create a free AI chat agent at https://chatsy.ai, paste its id here, and a chat button appears on every page. Leave empty for no chat button.
- `slapform_form_id`: Slapform form id. Create a free form at https://slapform.com and paste its id here; every form on the site then delivers to your inbox with spam protection.

## Built-in services

### AI chat with Chatsy

Set `chatsy_agent_id` and a chat button in the theme's accent color appears on every page. Create an agent free at [chatsy.ai](https://chatsy.ai): it answers visitors from your own knowledge base.

### Working forms with Slapform

Set `slapform_form_id` and every form on the site (contact) delivers to your inbox. Create a form free at [slapform.com](https://slapform.com); no server needed. A form's `data-slapform-success` attribute sets its thank-you text.

## Design DNA

[DESIGN.md](DESIGN.md) describes the palette, type, spacing and signature moves so a designer or an AI assistant can extend the site in the same voice.

## Fonts

Google Fonts: Albert Sans, Marcellus, Newsreader.

## License

The `free` license: use it on any site and keep the footer credit. See `LICENSE.md`.

---

A free theme by [Dreamr](https://dreamr-design.github.io/dreamr-web). More themes: https://dreamr-design.github.io/dreamr-web
