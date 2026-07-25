# Day 2 – HTML & CSS Fundamentals

## Date
25 July 2026

## Objective
Learn HTML document structure, semantic elements, CSS selectors, Flexbox, CSS Grid, and responsive design basics — then apply all of it by building a responsive landing page.

## Tasks Completed
- Learned HTML document structure (`<!DOCTYPE>`, `<head>`, `<body>`, meta tags)
- Learned semantic HTML elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<address>`, `<footer>`)
- Learned CSS selectors (type, class, pseudo-class, descendant, `::after`)
- Learned Flexbox (used for the nav bar, hero stats, and process timeline)
- Learned CSS Grid (used for the About facts panel, menu cards, and visit section)
- Learned responsive design basics (mobile-first media queries, `clamp()`, `auto-fit`/`minmax()`)
- Built a fully responsive landing page: **Kadam Coffee Roasters**

## Project: Landing Page
**Folder:** `code/landing-page/`
**Files:** `index.html`, `style.css`

A single-origin coffee roastery landing page featuring:
- Semantic HTML5 structure throughout (no generic `<div>` soup)
- Sticky header with **Flexbox** navigation
- Hero section with a Flexbox stats bar
- About section using a **CSS Grid** two-column layout
- A 4-step process timeline built with **Flexbox**
- A responsive product grid using **CSS Grid** `auto-fit`/`minmax()` (reflows from 3 columns → 1 column automatically, no media query needed)
- Mobile-first responsive breakpoints (nav collapses, grids stack, type scales with `clamp()`)
- Accessible focus states and `prefers-reduced-motion` support

### How to view
Open `code/landing-page/index.html` directly in a browser, or serve it locally:
```
cd code/landing-page
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Coding Practice
| File | Description |
|------|-------------|
| `code/variable_constant.py` | Difference between a Variable and a Constant in Python |
| `code/count_vowels.py` | Counts vowels in a user-input string |
| `code/palindrome.py` | Checks whether a user-input string is a palindrome |

All files tested and working — sample outputs recorded in `screenshots/`.

## Concepts Learned Along the Way
**Semantic HTML** — using tags that describe their content's meaning (`<nav>`, `<article>`) instead of only `<div>`/`<span>`, which improves accessibility and SEO.

**Flexbox vs Grid** — Flexbox is one-dimensional (arranges items in a single row or column, great for nav bars and toolbars); CSS Grid is two-dimensional (arranges items in rows AND columns at once, great for card layouts and page structure). This project uses Flexbox for the nav/timeline and Grid for the About panel/menu cards to demonstrate both.

**Box Model** — every element is a content box wrapped by padding, border, and margin; `box-sizing: border-box` (used globally in this project) makes width calculations predictable.

**Mobile-first design** — base styles target small screens first, then `min-width`/`max-width` media queries layer on enhancements for larger screens.

## Deliverables
- [x] Responsive landing page (`code/landing-page/`)
- [x] Proper folder structure (`code/`, `screenshots/`, `README.md`)
- [x] GitHub updated

## Status
✅ Completed
