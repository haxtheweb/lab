/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */

/**
 * The HAX network bar comes from the platform: site.json's theme variable
 * network: "hax" puts it above the theme (a static build draws it into each
 * page), and it finds Lab from the page's address. What stays here is
 * clean-two's part: clean-two scrolls its own container and the body
 * doesn't scroll, but the theme's scrollIntoView on page load still nudges
 * the document and hides the bar; put the document back at the top when
 * that happens.
 */
globalThis.addEventListener(
  "scroll",
  () => {
    if (
      globalThis.scrollY !== 0 &&
      globalThis.document.body &&
      globalThis.getComputedStyle(globalThis.document.body).overflow ===
        "hidden"
    ) {
      globalThis.scrollTo(0, 0);
    }
  },
  { passive: true },
);
