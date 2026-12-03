# Changelog

## Retro-futuristic restyle

- Restyled the homepage and project detail chrome with navy surfaces, cyan links and focus rings, pink trim, and a static CSS perspective horizon. The existing layout, copy, project imagery, and URLs are preserved.
- Added an original three-row time-circuit panel to the homepage. Present Time shows the visitor’s local clock. Destination and Last Time Departed have visible TODOs. With JavaScript disabled the clock displays a plain fallback. Reduced motion uses minute updates and keeps cards stationary.
- Added a 6.5 kB self-hosted Orbitron Latin subset and kept Chivo for body text. Both faces preload and use `font-display: swap`.
- Gave project cards a brighter border on hover and keyboard focus, and highlighted Daydream’s Godot mentor role in the intro and events list.
- Scoped the Impeccable glow exception to the homepage for the requested terminal lighting.

### Verification

Mobile Lighthouse 12.8.2 compared the restyle with `fc1c99e` on the same local server configuration. Both runs used Chrome with `--disable-gpu` after default headless runs showed intermittent GPU stalls.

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
