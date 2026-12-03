---
name: Mahmoud Altahan
description: A portfolio styled like a 1980s night-drive dashboard.
colors:
  paper: "#07060f"
  paper-light-preference: "#0c0b17"
  surface: "#141325"
  surface-light-preference: "#19182a"
  screen: "#0b0a14"
  ink: "#f1f3ff"
  muted: "#b9bbd2"
  link-and-focus: "#65f4ff"
  pink-trim: "#ff77c8"
  pink-text: "#ffa0dc"
  rule: "#494664"
  terminal-edge: "#386172"
  circuit-amber: "#ffd076"
  circuit-red: "#ff8b93"
  circuit-green: "#93f9ab"
  unlit-segment: "#30202f"
typography:
  display:
    fontFamily: "Orbitron, Arial, sans-serif"
    fontSize: "clamp(2.05rem, 5.9vw, 4.55rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Chivo, Trebuchet MS, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
  section:
    fontSize: "clamp(1.65rem, 3.6vw, 2.75rem)"
  project:
    fontSize: "clamp(1.35rem, 2.7vw, 2.2rem)"
  detail-title:
    fontSize: "clamp(2.1rem, 5.6vw, 4rem)"
  detail-section:
    fontSize: "clamp(1.4rem, 3vw, 2.25rem)"
  introduction:
    fontSize: "clamp(1.0625rem, 2vw, 1.25rem)"
  site-name:
    fontSize: "1.125rem"
  label:
    fontSize: "0.8125rem"
  tag-and-readout:
    fontSize: "0.875rem"
rounded:
  terminal: "14px"
  terminal-image: "13px"
  tag: "999px"
---

## Overview

Near-black navy, a receding grid, and a magenta horizon evoke a 1980s idea of the future. The homepage’s three-row time-circuit panel carries the dashboard look. Existing project screenshots and content retain their original roles.

## Colors

The palette and translucent atmosphere colors live in CSS custom properties in `styles/accessibility.css`. Both system appearances use dark surfaces. The light-preference version raises the canvas and panel tones slightly. Cyan identifies links and keyboard focus. Hot pink provides trim and lighter pink marks small hover text and the Daydream mentor role. Amber, red, and green are reserved for the labeled clock rows and status details.

WCAG contrast is checked against the brighter fallback terminal and a conservative background with the horizon, sun, and both grid strokes composited at maximum strength.

| Color | Brighter terminal | Maximum ambient background |
| --- | ---: | ---: |
| Body text | 15.77:1 | 8.12:1 |
| Muted text | 9.21:1 | 4.74:1 |
| Cyan links and focus | 13.22:1 | 6.81:1 |
| Pink hover and mentor text | 9.39:1 | 4.83:1 |

The large hot-pink headline period reaches 3.73:1 against the maximum ambient background. On the clock screen, amber reaches 13.61:1, red 8.77:1, and green 15.34:1.

## Typography

Orbitron 700 sets headings and the panel title. Chivo sets reading copy, labels, and navigation. Both are self-hosted Latin WOFF2 subsets with `font-display: swap` and SIL Open Font Licenses. Seven-segment shapes in the live display are drawn in CSS. Text remains available to assistive technology and in forced-colors mode.

## Layout

The homepage keeps its 70rem content width and current section order. At 68rem the intro becomes a two-column header with the time circuits beneath it. The featured project and events return to one column at 43rem. The project pair stacks at 34rem, as do the time-circuit labels and values. The project details retain their 43rem reading width.

## Elevation & Depth

The static ambient sky and perspective grid sit behind the page. Terminals use a restrained cyan box shadow that brightens on focus or hover.

## Shapes

The 14px terminal radius and 13px inset image radius match across the project cards. Thin separators divide the clock’s three readouts inside one frame. Small informational tags retain their pill outlines.

## Components

- The three time-circuit labels identify destination, present, and last departure without relying on LED colors. The two unset times show TODOs. Present time shows the visitor’s local date and time, with second updates only when motion is allowed. The fallback is readable text.
- Project title links stay underlined and show a 3px cyan focus ring. Hover and focus add a 2px lift with a 160ms transition only when motion is allowed. Focus and hover still change the border and glow with reduced motion.
- Event rows use the same terminal treatment. The Daydream volunteer and mentoring status stands out in green.

## Do's and Don'ts

- Use the existing project imagery and keep atmosphere in CSS.
- Keep text on opaque terminal surfaces where possible. Use the lighter pink for small text over the horizon.
- Keep the grid static and reserve color changes for interaction or the live clock.
