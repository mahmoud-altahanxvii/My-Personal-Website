---
name: Mahmoud Altahan
description: A personal portfolio for games, web experiments, and Hack Club work.
colors:
  paper-light: "#edf2eb"
  surface-light: "#f9fbf7"
  ink-light: "#1d291f"
  muted-light: "#455a49"
  accent-light: "#28583d"
  on-accent-light: "#f9fbf7"
  rule-light: "#bac7b9"
  paper-dark: "#141e17"
  surface-dark: "#1e2a21"
  ink-dark: "#eef5ed"
  muted-dark: "#bdcdbd"
  accent-dark: "#a5e6b6"
  on-accent-dark: "#141e17"
  rule-dark: "#455c49"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2.8rem, 7.8vw, 5.9rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Chivo, Trebuchet MS, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
  section:
    fontSize: "clamp(2rem, 4vw, 3.15rem)"
  project:
    fontSize: "clamp(1.65rem, 3vw, 2.6rem)"
  detail-title:
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
  detail-section:
    fontSize: "clamp(1.6rem, 3vw, 2.25rem)"
  introduction:
    fontSize: "clamp(1.0625rem, 2vw, 1.25rem)"
  site-name:
    fontSize: "1.125rem"
  tag:
    fontSize: "0.875rem"
rounded:
  featured: "14px"
  featured-image: "13px"
  tag: "999px"
---

## Overview

The homepage puts the portfolio’s working projects up front. The first Shadow Swap level supplies the image and the green palette. The intro keeps Mahmoud’s casual voice and calls out his Daydream mentorship.

## Colors

CSS custom properties in `styles/accessibility.css` hold the palette. The browser’s color preference sets the theme. The paper color covers the page, the lighter or deeper surface holds the lead project panel, and quiet rules separate sections. A single green accent carries links, the headline period, selection, and focus outlines.

## Typography

Young Serif gives headlines and project titles weight and character. Chivo handles descriptions, navigation, tags, and captions. Both are local Latin WOFF2 subsets with SIL Open Font Licenses and `font-display: swap`. Fluid title sizes use `clamp()`. Prose stays at or below 65 characters in width where space permits.

## Layout

The homepage is at most 70rem wide. Shadow Swap uses a split screenshot and description, followed by two project entries and a compact events list. At 68rem and above, the intro puts the headline and supporting copy side by side. At 43rem and below, the lead project and events collapse to one column. At 34rem and below, the two web toy entries stack. Detail pages use a narrower 43rem reading width.

## Shapes

A 14px radius frames the featured project. The screenshot uses a 13px inner radius to account for the frame’s 1px border. Small informational tags use a pill outline. Horizontal rules separate other entries.

## Components

Project titles are the links. Tags name tools, genres, or events. Action and navigation links offer a 44px target. A 3px accent outline marks keyboard focus. Project links animate their underline offset for 160ms only when users allow motion.

## Do's and Don'ts

- Use actual project imagery and keep its aspect ratio.
- Keep short descriptions specific to what each project does.
- Let individual links and tags communicate their purpose without explanatory labels.
- Keep unknown dates and role details in clearly marked source TODOs until Mahmoud can confirm them.
