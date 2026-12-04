# Giulitec Roofing Template (Astro 7 + Tailwind 4)

    npm install && npm run dev      # local
    npm run build                   # static output in dist/

## Customizing for a client
1. `src/data/site-config.ts`: company, phone, services, gallery, FAQs, SEO, form endpoint, trust items. Search for `[PLACEHOLDER]`.
2. `astro.config.ts`: set `site` to the real domain (canonical, sitemap, robots.txt, OG).
3. `src/styles/global.css`: brand color tokens in `@theme`.
4. Replace images in `src/assets/images/` and update imports at the top of site-config.
5. Form: set `form.endpoint` (Formspree, Getform, etc.). Empty = form validates but says it is not connected.
6. Enable `seo.schema.enabled` only once real business data is filled in.
7. Replace the logo SVG in `Header.astro` and `public/favicon.svg`.
