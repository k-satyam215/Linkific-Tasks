/* ==========================================================================
   Day 3 — Frontend Concept Notes
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. Difference between let, const, and var
   -------------------------------------------------------------------------- */

// var  — function-scoped, can be re-declared and updated, hoisted with
//         a default value of `undefined`. Considered outdated in modern JS
//         because it can leak outside blocks (if/for/while) and cause bugs.
var oldStyle = "I am function-scoped";

// let  — block-scoped (only exists inside the { } it was declared in),
//         can be updated but NOT re-declared in the same scope. Hoisted,
//         but not initialized ("temporal dead zone") — using it before
//         declaration throws an error, unlike var.
let counter = 0;
counter = counter + 1; // allowed — value can change

// const — block-scoped like let, but CANNOT be reassigned after
//          declaration. Must be initialized at the time of declaration.
//          Note: for objects/arrays, the reference is constant, but the
//          contents can still be modified (e.g. bagItems.push(...) is fine
//          even though bagItems itself is declared with const).
const MAX_ITEMS_PER_ORDER = 10;

/*
Example showing the difference in scope:

if (true) {
  var a = "var value";
  let b = "let value";
}
console.log(a); // works — "var value" (leaked outside the if block)
console.log(b); // ReferenceError — b does not exist outside the block

Rule of thumb used in this project:
- Use `const` by default (bagItems, TAX_RATE, all DOM element references).
- Use `let` only when a value genuinely needs to change (bagOpen, lastScrollY).
- Avoid `var` entirely — it is not used anywhere in script.js.
*/


/* --------------------------------------------------------------------------
   2. What is the DOM (Document Object Model)?
   -------------------------------------------------------------------------- */

/*
The DOM is the browser's in-memory, tree-shaped representation of an HTML
page. When a browser loads index.html, it doesn't just display the raw
text — it parses it into a tree of "node" objects (elements, text, and
attributes) that JavaScript can read and change while the page is running.

For example, this HTML:

  <ul id="bagItems">
    <li>Coffee</li>
  </ul>

becomes a DOM tree where <ul id="bagItems"> is a node with one child node
<li>. JavaScript can then do things like:

  document.getElementById("bagItems")   // find a node
  element.textContent = "New text"      // change its content
  element.classList.add("open")         // change its style/state
  element.addEventListener("click", fn) // react to user actions

This is exactly what script.js does throughout this project:
- document.getElementById() / querySelector() / querySelectorAll() to
  FIND elements already in the page (the bag button, nav links, menu cards).
- .textContent / .innerHTML to CHANGE what's displayed (updating the bag
  count and bag total whenever an item is added).
- .classList.add() / .remove() / .toggle() to CHANGE appearance and state
  (opening the mobile nav, showing the bag panel, adding the scrolled shadow
  to the header).
- .addEventListener() to RESPOND to user actions (clicking "Add to bag",
  clicking the hamburger menu, scrolling the page).

In short: HTML defines the initial structure, CSS defines how it looks,
and the DOM + JavaScript is what lets the page change and respond to the
user after it has already loaded — which is what makes it "interactive"
rather than a static document.
*/
