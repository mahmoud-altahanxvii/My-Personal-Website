---
name: Mahmoud Altahan
description: A personal portfolio with Classic and Futuristic themes.
colors:
  classic-light-paper: "#edf2eb"
  classic-light-surface: "#f9fbf7"
  classic-light-ink: "#1d291f"
  classic-light-muted: "#455a49"
  classic-light-accent: "#28583d"
  classic-dark-paper: "#141e17"
  classic-dark-surface: "#1e2a21"
  classic-dark-ink: "#eef5ed"
  classic-dark-muted: "#bdcdbd"
  classic-dark-accent: "#a5e6b6"
  futuristic-paper: "#07060f"
  futuristic-surface: "#141325"
  futuristic-light-preference-paper: "#0c0b17"
  futuristic-light-preference-surface: "#19182a"
  futuristic-ink: "#f1f3ff"
  futuristic-muted: "#b9bbd2"
  futuristic-accent: "#65f4ff"
  futuristic-pink: "#ff77c8"
  futuristic-pink-text: "#ffa0dc"
  futuristic-status-green: "#93f9ab"
typography:
  classic-display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2.8rem, 7.8vw, 5.9rem)"
    fontWeight: 400
    lineHeight: 1.08
  futuristic-display:
    fontFamily: "Orbitron, Arial, sans-serif"
    fontSize: "clamp(2.05rem, 5.9vw, 4.55rem)"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "Chivo, Trebuchet MS, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
  classic-section:
    fontSize: "clamp(2rem, 4vw, 3.15rem)"
  classic-project:
    fontSize: "clamp(1.65rem, 3vw, 2.6rem)"
  classic-detail-title:
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
  classic-detail-section:
    fontSize: "clamp(1.6rem, 3vw, 2.25rem)"
  futuristic-section:
    fontSize: "clamp(1.65rem, 3.6vw, 2.75rem)"
  futuristic-project:
    fontSize: "clamp(1.35rem, 2.7vw, 2.2rem)"
  futuristic-detail-title:
    fontSize: "clamp(2.1rem, 5.6vw, 4rem)"
  futuristic-detail-section:
    fontSize: "clamp(1.4rem, 3vw, 2.25rem)"
  introduction:
    fontSize: "clamp(1.0625rem, 2vw, 1.25rem)"
  site-name:
    fontSize: "1.125rem"
  tag-and-switch:
    fontSize: "0.875rem"
rounded:
  terminal: "14px"
  terminal-image: "13px"
  pill: "999px"
---

## Overview

Classic restores the green portfolio from `fc1c99e`, including its system light and dark appearances. Futuristic uses a navy night-drive backdrop, cyan links, pink trim, and dark terminal panels. The header switch and M favicon are shared by all four pages.

## Colors

CSS custom properties in `styles/style.css` are scoped to the `data-theme` value on the root element. The light-preference Futuristic version uses slightly brighter dark surfaces. Pink text has a lighter tone for hover and the Daydream highlight. Green marks the Daydream volunteer status.

| Theme and background | Body text | Muted text | Links and focus | Hover text |
| --- | ---: | ---: | ---: | ---: |
| Classic light page | 13.32:1 | 6.58:1 | 7.25:1 | 7.25:1 |
| Classic light panel | 14.52:1 | 7.17:1 | 7.90:1 | 7.90:1 |
| Classic dark page | 15.41:1 | 10.29:1 | 11.89:1 | 11.89:1 |
| Classic dark panel | 13.43:1 | 8.97:1 | 10.36:1 | 10.36:1 |
| Futuristic dark page | 18.24:1 | 10.65:1 | 15.30:1 | 10.86:1 |
| Futuristic dark panel | 16.53:1 | 9.66:1 | 13.86:1 | 9.84:1 |
| Futuristic light-preference page | 17.66:1 | 10.32:1 | 14.81:1 | 10.52:1 |
| Futuristic light-preference panel | 15.77:1 | 9.21:1 | 13.22:1 | 9.39:1 |
| Maximum composited Futuristic backdrop | 7.95:1 | 4.64:1 | 6.67:1 | 4.73:1 |

The ambient bound composites the brightest sky, sun, glow, and grid colors. The large pink headline period reaches 3.65:1 against that bound. Green status text reaches at least 13.59:1 on the terminal. Selection reaches 7.90:1 in Classic light, 11.89:1 in Classic dark, and 15.30:1 in Futuristic.

## Typography

Classic uses Young Serif 400. Futuristic uses Orbitron 700. Both share the Chivo body face. Each is a self-hosted Latin WOFF2 subset with `font-display: swap`. The head script preloads the selected display face, and the switch waits for the incoming face to avoid an intermediate font swap.

## Layout

The homepage keeps its 70rem content width, projects, events, and about section order. The intro uses two columns from 68rem. The featured project and events stack at 43rem, with the secondary project pair stacking at 34rem. Detail pages retain their 43rem reading width. The 44px header switch uses reserved space at larger widths and the existing two-row mobile header.

## Elevation & Depth

The Futuristic CSS scene sits behind the content. Scroll moves the sun and grid through 30% and 22% of the scroll distance. Fine pointers add a small eased offset in the opposite direction. The sun breathes over ten seconds. Motion pauses off-screen and while the tab is hidden, and the scene is static in reduced motion.

## Shapes

Futuristic cards use a 14px terminal radius, with a 13px inset for the featured image. Tags and the switch use pill outlines. The favicon is an off-white M on a navy rounded square.

## Components

- The theme switch uses a native button with `role="switch"`, a 3px focus outline, and a visible current-theme label. Futuristic is the default. The saved choice is read before paint, and the default remains readable when JavaScript is off.
- Decorative header and list rules transition their color for 240ms when motion is allowed. Foreground and background colors update together for legibility.
- Project cards can lift 2px on hover or focus in Futuristic. Reduced motion keeps the brighter border and focus outline.
- Theme changes disconnect Futuristic’s observer and animation listeners, cancel its pending frame, and clear its CSS offsets.

## Do's and Don'ts

- Keep Classic visual choices traceable to `fc1c99e`.
- Keep the Futuristic atmosphere in CSS, and preserve the existing project imagery.
- Use foreground colors from the measured palette for text over the horizon.
