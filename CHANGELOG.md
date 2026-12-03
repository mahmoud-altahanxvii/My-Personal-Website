# Changelog

## Classic and Futuristic themes

- Restored Classic from `fc1c99e` and kept its green light/dark colors, Young Serif headings, Chivo body type, and content layout. The intentional Classic differences are the shared header switch and reserved space, the M favicon and manifest, and the scripts and font preload used to select the theme.
- Kept Futuristic as the default, with Orbitron headings, glowing project cards, cyan links, and the CSS night-drive horizon. The hero remains clock-free.
- Added a keyboard and touch-accessible switch to all four pages. The saved choice applies before first paint, and only the active heading font and shared body font load on a fresh visit.
- Added scroll and fine-pointer parallax with a ten-second idle sun motion. The scene stops off-screen, in hidden tabs, and under reduced motion. Classic tears down the scene listeners, observer, and pending frame.
- Added a shared 204-byte SVG favicon, a 32px ICO, a 180px Apple touch icon, and 192px and 512px manifest icons with subpath-safe URLs.
- The Impeccable glow exception remains scoped to the homepage terminal styling, with its reason in `.impeccable/config.json`.

### Verification

- Keyboard and touch checks covered all routes, persistence on reload and navigation, and both color preferences at 320, 768, and 1280px. With JavaScript off, Futuristic renders with a static horizon.
- Classic content styles and positions matched the `fc1c99e` render across 24 route, viewport, and appearance combinations. The different heading faces and sizes can reflow text immediately after a deliberate switch. Those changes produced no unexpected CLS.
- The saved Classic selection was applied before first paint on all four pages. The parallax module received zero network requests on fresh Classic loads. Instrumented switching found no remaining parallax inputs or frames after switching to Classic.
- Internal routes and the favicon set returned HTTP 200. [Contrast measurements](DESIGN.md#colors) cover both themes and the brightest composited Futuristic backdrop.
- The Impeccable source scan and all eight rendered checks passed with the existing homepage-only glow exception.

Mobile Lighthouse 12.8.2 used matched software-rendered Chrome settings with `--disable-gpu`. The baseline is the clock-free `623a329` restyle before adding the switch. Every route scored **100 Performance, 100 Accessibility, 100 Best Practices, and 100 SEO** before and after. CLS was **0** on every run.

| Route | Before | Classic after | Futuristic after |
| --- | --- | --- | --- |
| Homepage | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Shadow Swap | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Reverse Google | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Dumb Google | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

## Retro-futuristic restyle

- Restyled the homepage and project detail chrome with navy surfaces, cyan links and focus rings, pink trim, and a static CSS perspective horizon. The existing layout, copy, project imagery, and URLs are preserved.
- Removed the time-circuit panel and its clock script from the homepage.
- Added a 6.5 kB self-hosted Orbitron Latin subset and kept Chivo for body text. Both faces preload and use `font-display: swap`.
- Gave project cards a brighter border on hover and keyboard focus, and highlighted Daydream’s Godot mentor role in the intro and events list.
- Scoped the Impeccable glow exception to the homepage for the requested terminal lighting.

### Verification

Mobile Lighthouse 12.8.2 compared the initial restyle with `fc1c99e` on the same local server configuration. Both runs used Chrome with `--disable-gpu` after default headless runs showed intermittent GPU stalls.

| Page | Performance before → after | Accessibility before → after | Final CLS |
| --- | ---: | ---: | ---: |
| Homepage | 100 → 100 | 100 → 100 | 0 |
| Shadow Swap | 99 → 100 | 100 → 100 | 0 |
| Reverse Google | 100 → 100 | 100 → 100 | 0 |
| Dumb Google | 100 → 100 | 100 → 100 | 0 |

Best Practices and SEO scored 100 before and after on all four routes. Chromium checks covered 320–1440px, both color preferences, keyboard navigation, reduced motion, and the no-JavaScript clock fallback. The clock updates once per second in regular mode and once per minute in reduced motion. [Contrast measurements](DESIGN.md#colors) include the brightest possible backdrop.

In a separate default headless Chrome cross-check, Reverse Google scored 100 and the homepage scored 70 for Performance with a long renderer stall and zero CLS. Diagnostic homepage runs with the clock, backdrop, or glow individually removed still scored 70, so the comparable table uses the software-rendered runs.

## Portfolio redesign

- Added a projects-first homepage with a featured Shadow Swap screenshot, descriptions and tags for all three projects, a Hack Club and events section, and a GitHub contact link.
- Highlighted the Daydream Godot mentor role and kept the casual voice and kaomoji. Event years and additional role details remain source TODOs.
- Gave all pages a skip link, a main landmark, visible keyboard focus, descriptive calls to action, and a shared light/dark color system. Kept the three original project filenames and demo URLs.
- Made the Shadow Swap gallery fit narrow screens, supplied intrinsic dimensions and descriptive alt text, and loaded further screenshots lazily. Added responsive WebP sources with JPEG fallbacks and prioritized the lead image.
- Self-hosted Latin subsets of Young Serif and Chivo, and added a homepage favicon set, page descriptions, and a 1200×630 social preview.
- Kept the pages fully readable without JavaScript. The baseline shipped no local scripts, and the demos run at their original external URLs.
- Kept motion to a short underline transition on project links when reduced motion is off.
