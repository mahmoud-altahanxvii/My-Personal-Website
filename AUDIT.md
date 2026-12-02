# Portfolio audit

Baseline uses the original working tree, including Mahmoud’s local copy edits. File and line references in baseline findings refer to that version. The preview was served under `/My-Personal-Website/`.

## A. Impeccable critique and accessibility audit

The baseline critique used a single review context with a rendered Chromium inspection and the Impeccable detector. Independent critique assessments were omitted. The dark page reads as a personal link list, with limited visual distinction for the projects themselves. Its casual voice, clear overall purpose, and direct links are worth preserving. Recruiters and peers have to open projects to understand what they do, while event organizers have to read past the full list to find the mentoring role.

| Baseline usability heuristic | Score | Next improvement |
| --- | ---: | --- |
| Visibility of system status | 3/4 | Keep project names consistent across links, titles, and destination headings. |
| Match with users’ language | 2/4 | Name what each toy does in a short description. |
| User control and freedom | 2/4 | Add skip navigation and explicit return links. |
| Consistency and standards | 2/4 | Use consistent action labels, underlines, and landmarks. |
| Error prevention | 2/4 | Increase the space available to tap neighboring links. |
| Recognition rather than recall | 2/4 | Put descriptions and tags beside the projects they identify. |
| Flexibility and efficiency | n/a | A short public portfolio has no repeated expert workflow. |
| Aesthetic and minimalist design | 2/4 | Separate work, events, and the introduction with a clear hierarchy. |
| Error recognition and recovery | n/a | The homepage has no input or mutable state. |
| Help and documentation | n/a | The portfolio’s expected actions are ordinary links. |
| **Total** | **15/28** | |

| Severity | Finding and evidence | Fix |
| --- | --- | --- |
| P1 | The home page has a single H1, no H2s, header, main, nav, footer, or skip link. Two lists have direct `p` children (`index.html:10–35`). Lighthouse flagged both lists and the missing main landmark. | Use native landmarks, an H1 followed by section and project headings, valid lists, and a focusable main skip target. |
| P1 | All eight home links were 23px high in Chromium (`index.html:21–33`). Keyboard Tab reaches the anchors, with browser-default focus and no bypass. Link color carries the styling (`styles/style.css:23–30`). | Give actions 44px targets and a visible focus outline. Underline content links. |
| P1 | Shadow Swap reaches 404px scroll width at a 320px viewport (`styles/Shadow.css:28–54`). Homepage and both Google project pages fit at 320, 768, and 1280px. | Make the gallery shrink with its available width and preserve each image’s aspect ratio. |
| P2 | The intro takes precedence over the portfolio, and work and events share one undifferentiated container (`index.html:11–35`). The homepage uses Comic Sans throughout and its intro renders lines of about 90 characters (`styles/style.css:1–21`). | Lead with an illustrated featured project, give other projects short descriptions and tags, and use a fluid type scale with a comfortable text measure. |
| P2 | Daydream mentoring is buried in the event list. Events show names without years or individual role details. The intro provides a brief introduction, but there is no dedicated About or contact route (`index.html:13–34`). | Highlight mentoring, retain all five events, mark unknown fields as TODOs, and link to the repository owner’s GitHub profile. |
| P2 | Home titles mostly identify the destination, but “Chaotic google” differs from its destination’s “Reverse Google.” Detail CTAs include “here you go :)” and “Stomp’em here” (`reverseGoogle.html:24`, `dumbGoogle.html:25–27`, `Shadow-Swap.html:17–20`). Reverse Google also nests paragraphs in source and leaves its wrappers unclosed (`reverseGoogle.html:12–27`). | Use consistent project names, descriptive demo links, proper paragraph structure, and a home link on each detail page. |
| P2 | All pages declare `lang="en"` and have unique titles, but the homepage title is generic and inconsistently capitalized. All four have SVG favicon links with an ICO MIME hint and lack descriptions and social metadata (each HTML file’s `head`). | Add descriptive titles and descriptions, correct favicon declarations, and add home Open Graph and Twitter metadata. |
| P3 | Hover color transitions are unconditional (`styles/style.css:27–30`, `styles/Shadow.css:60–63`, `styles/reverseCss.css:30–33`, `styles/dumbCss.css:27–30`). | Limit optional motion to `prefers-reduced-motion: no-preference`. |

Apple Design lenses applied for this web review: `accessibility.md` (Vision, Mobility), `color.md` (Inclusive color), `typography.md` (Ensuring legibility and Conveying hierarchy), `layout.md` (Visual hierarchy and Adaptability), `dark-mode.md` (Icons and images, Text), `motion.md` (Best practices), `images.md` (Resolution and Formats), and `writing.md` (Best practices). The useful baseline strengths are short route names, a personal voice, and project detail you can read without a script.

## B. Colors and contrast

Authored CSS colors across all four sheets: `#02050e`, `#0b1123`, `#e2e8f0`, `#00f0ff`, `#38bdf8`, `#ff007f`, `#45c7ff` (home list markers), and `rgba(0, 0, 0, 0.1)` (shadow). The SVG icons repeat `#02050e`, `#0b1123`, `#00f0ff`, and `#38bdf8` with a background gradient. Raster image pixels are content, independent of the UI palette.

| Foreground / background | WCAG contrast |
| --- | ---: |
| `#e2e8f0` / `#0b1123` | 15.23:1 |
| `#e2e8f0` / `#02050e` | 16.53:1 |
| `#00f0ff` / `#0b1123` | 13.33:1 |
| `#38bdf8` / `#0b1123` | 8.76:1 |
| `#45c7ff` / `#0b1123` | 9.71:1 |
| `#02050e` / `#ff007f` (selection) | 5.39:1 |

- **P1.** Authored text/background pairs pass AA (body 4.5:1, large/UI 3:1). Inline links identified only by color fall below the 3:1 link-to-adjacent-text alternative: cyan/body **1.14:1**, hover/body **1.74:1** (`styles/dumbCss.css:23–29`, `styles/reverseCss.css:26–32`, `styles/Shadow.css:56–62`). Add persistent underlines.
- **P2.** The hard-coded dark palette ignores `prefers-color-scheme` and repeats values across all four stylesheets. Tokenize both appearance modes. Dark navy with neon cyan and pink is the main generic palette tendency. The README identifies it as AI-selected (`README.md:3`). There is no purple-blue page gradient, gray-on-colored body copy, or Inter. The icons have small navy gradients.
- **P2.** `npx impeccable detect .` reported one nested card (`Shadow-Swap.html:29`, `styles/Shadow.css:28–37`). Its parse-dependent rules were limited on the four CSS files. The local home URL returned one line-length finding, about 90 characters on two of three intro lines (`index.html:13–17`). Flatten the gallery and shorten/constrain prose.

## C. JavaScript and interaction

All four repository HTML pages have zero inline, external, module, or CDN scripts. There are no tracked JavaScript sources, libraries, handlers, timers, DOM mutations, globals, or render-blocking scripts to remove or defer. All homepage content is available as HTML. Browser navigation to each local page returned 200 and logged no console errors at all three baseline widths.

The three detail pages are static project writeups. Input, touch gestures, game loops, and runtime error handling belong to the linked demos, whose scripts reside outside this repo. Shadow Swap’s screenshots show left, right, and jump buttons. Those screenshots document the interface and do not establish runtime touch behavior. Keep the detail pages’ external destinations and test their link activation separately from game implementation.

## D. Asset inventory

| Asset under `Imgs/` | Format | Dimensions | Bytes | Baseline use |
| --- | --- | --- | ---: | --- |
| `Jump (32x32).png` | PNG | 32×32 | 737 | Shadow Swap sprite, line 23 |
| `ss1 better.jpg` | JPEG | 1920×1080 | 165,514 | Shadow Swap green first level, line 31 |
| `ss1.jpg` | JPEG | 1908×1080 | 196,227 | Shadow Swap orange second level, line 33 |
| `ss2 better.jpg` | JPEG | 1920×1080 | 211,081 | Shadow Swap pink third level, line 38 |
| `logo.svg` | SVG | 200×200 viewBox | 851 | Home favicon, line 8 |
| `logo (1).svg` | SVG | 200×200 viewBox | 1,468 | Dumb Google favicon, line 7 |
| `logo (2).svg` | SVG | 200×200 viewBox | 1,678 | Reverse Google favicon, line 8 |
| `logo (3).svg` | SVG | 200×200 viewBox | 2,059 | Shadow Swap favicon, line 8 |

- **P1.** The three gallery images total 572,822 bytes and display at about 353–356px wide. There are no dimensions, responsive sources, or lazy loading, and `ss1`/`ss2`/`ss3` and “img of the sprite” convey little (`Shadow-Swap.html:22–38`). Supply responsive WebP with JPEG fallback, intrinsic dimensions, and useful descriptions. Prioritize the first gallery photo and lazy-load the later entries.
- **P2.** Homepage has no content images, project thumbnail, or social artwork (`index.html:8–36`). Reuse the available game screenshot, create a favicon set and a 1200×630 social card, and collect real screenshots for the two external toys when available.
- **P3.** The already compact SVGs have an unused `xlink` namespace and repeated gradient scaffolding (`Imgs/logo*.svg:1`). They are all referenced. Use a compact favicon mark for the redesign and keep legacy paths valid. The 32px sprite is intentionally pixel art and only 737 bytes. The baseline has no GIF, video, or downloadable fonts.

## E. Mobile Lighthouse before and after

| Build | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Before, Lighthouse CLI 12.8.2 | 100 | 82 | 100 | 90 |
| After, Lighthouse CLI 12.8.2 | 100 | 100 | 100 | 100 |
| Before, Chrome DevTools mobile navigation | tool omits | 79 | 100 | 90 |

The comparable CLI runs used the default mobile profile and a local server with the GitHub Pages subpath. The baseline was measured on a saved copy of the original working tree after the initial CLI install finished. The separate DevTools run flagged `landmark-one-main`, `list`, `target-size`, and `meta-description`.

Measured LCP went from 0.91 s for the baseline text to 1.52 s for the redesigned page, with a prioritized project screenshot. FCP went from 0.76 s to 0.92 s. Final CLS was 0. An intermediate run exposed late layout movement. Reserving the image frame’s aspect ratio and preloading the two local fonts brought the final mobile Performance score back to 100. Critical CSS stays in stylesheets.

## F. Final browser verification

- Chromium checked all four pages at **320, 768, 1280, and 1440px** in both color schemes. No horizontal overflow or browser console errors. The homepage screenshots and all gallery images decoded. Visual captures at 320, 768, and 1280px were reviewed.
- The first Tab revealed the skip link, Enter focused main, and subsequent Tabs reached every content link. The keyboard opened Shadow Swap from the homepage with JavaScript disabled. All three projects remained readable with JavaScript disabled. At 320px emulated touch, tapping opened each project and returned home. Standalone controls met 44×44px, and project links had zero transition duration with reduced motion enabled.
- The root, explicit `index.html`, and all three project URLs returned HTTP 200 locally. Same-page fragment targets exist. The three original external demo landing URLs returned HTTP 200. Replay Alexandria’s retained domain now shows the current edition, so the specific edition Mahmoud attended remains a TODO.
- The 688px WebP variants total approximately 57.5 kB across the three levels, down from approximately 573 kB for the three original JPEGs. The homepage selected the 1376px variant at 2× desktop density. Forcing an unsupported source type loaded the lead JPEG fallback. Original asset URLs remain available. The sprite remains a 737-byte PNG, the 1200×630 social JPEG is about 57 kB, and the local fonts total about 60 kB.
- `npx impeccable detect .` and `npx impeccable detect http://127.0.0.1:8767/My-Personal-Website/` both exited 0 with no findings. The source scan still applies regex-only rules to CSS, so the rendered check and browser contrast measurements cover the computed styles.

### WCAG contrast after the redesign

| Text or focus color | Light paper | Light panel | Dark paper | Dark panel |
| --- | ---: | ---: | ---: | ---: |
| Body and headings | 13.32:1 | 14.52:1 | 15.41:1 | 13.43:1 |
| Secondary text and captions | 6.58:1 | 7.17:1 | 10.29:1 | 8.97:1 |
| Green links, focus indicators, and headline accent | 7.25:1 | 7.90:1 | 11.89:1 | 10.36:1 |

Selection foreground/background contrast is 7.90:1 in light mode and 11.89:1 in dark mode. The browser check of rendered text found minimum measured ratios of 6.58:1 in light and 10.29:1 in dark. Rules and tag outlines are decorative.

### Owner input

- Confirm the year or edition of Daydream, Replay Alexandria, Scrapyard, Swirl Workshop, and Counterspell, plus any event roles beyond those listed. The event entries contain explicit source TODOs.
- Supply a preferred public contact method if it should appear alongside GitHub. Screenshots for the two external toys can be added if desired.
- The Impeccable hook is installed and installer consent was accepted. Codex requires owner approval in `/hooks`. The detector was run directly for this redesign.
