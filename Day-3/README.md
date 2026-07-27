# Day 3 – JavaScript Fundamentals

## Date
26 July 2026

## Objective
Learn core JavaScript concepts — variables, data types, operators, loops, functions, arrays, objects, and DOM manipulation — then apply them by making the Day 2 landing page fully interactive.

## Tasks Completed
- Learned variables (`let`, `const`, `var`) and data types (string, number, boolean, array, object)
- Learned operators (arithmetic, assignment, comparison, ternary)
- Learned loops (`for`, `for...of`) and array methods (`push`, `find`, `map`, `reduce`, `forEach`)
- Learned functions (declarations, arrow-style callbacks, return values)
- Learned objects (object literals, properties, `dataset`)
- Learned the DOM and DOM manipulation (`getElementById`, `querySelector`, `classList`, `addEventListener`)
- Made the Day 2 landing page fully interactive using vanilla JavaScript

## Project: Interactive Landing Page
**Folder:** `code/landing-page/`
**Files:** `index.html`, `style.css`, `script.js`

Built on top of the Day 2 "Kadam Coffee Roasters" landing page. New interactive features added with JavaScript:

| Feature | JS concepts used |
|---|---|
| **Mobile hamburger menu** | DOM manipulation, `classList.toggle`, event listeners |
| **Active nav link on scroll** | `IntersectionObserver`, `querySelector`, loops |
| **Header shadow on scroll** | `scroll` event, conditionals |
| **"Add to bag" on menu cards** | objects, arrays (`push`, `find`), `dataset` attributes |
| **Live bag panel (slide-in)** | DOM manipulation, template strings, `.map()`/`.join()` |
| **Bag total + item count** | loops (`for...of`), `.reduce()`, arithmetic operators |
| **Back-to-top button** | `scroll` event, `scrollTo()` with smooth behavior |

### How to view
Open `code/landing-page/index.html` in a browser, or serve it locally:
```
cd code/landing-page
python -m http.server 8000
```
Then visit `http://localhost:8000` and try:
- Clicking **"Add to bag"** on any coffee card — the bag icon count updates instantly
- Clicking the **Bag** button in the header — a slide-in panel shows items and total
- Shrinking the browser width — the nav becomes a hamburger menu
- Scrolling down — the active section highlights in the nav, and a back-to-top button appears

## Coding & DSA Practice
| File | Description |
|------|-------------|
| `code/practice/factorial.py` | Calculates the factorial of a number |
| `code/practice/fibonacci.py` | Generates the Fibonacci series up to N terms |
| `code/practice/find_duplicates.py` | Finds duplicate elements in an array |
| `code/practice/js-concepts-notes.js` | Written explanation + code examples: `let` vs `const` vs `var`, and what the DOM is |

All files tested and working — sample outputs recorded in `screenshots/outputs_log.txt`.

## Concepts Learned Along the Way

**let vs const vs var** — `var` is function-scoped and outdated; `let` is block-scoped and reassignable; `const` is block-scoped and cannot be reassigned (though objects/arrays declared with `const` can still have their contents modified). This project uses `const` by default and `let` only where a value genuinely changes.

**The DOM** — the browser's tree-shaped, in-memory representation of the HTML page, which JavaScript can read and modify after the page loads. This is what makes a static HTML/CSS page "interactive" — `script.js` finds elements with `getElementById`/`querySelector`, changes them with `.textContent`/`.classList`, and reacts to the user with `.addEventListener()`.

**Event handling** — attaching functions to user actions (`click`, `scroll`) so the page responds in real time instead of only rendering once.

## Deliverables
- [x] Interactive landing page (`code/landing-page/`)
- [x] JavaScript practice (factorial, Fibonacci, duplicates, let/const/var, DOM notes)
- [x] GitHub updated

## Status
✅ Completed
