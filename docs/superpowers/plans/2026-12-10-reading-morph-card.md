# Reading Morph Card Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the supplied morph-card interaction to the existing Approve category card.

**Architecture:** Keep the static site architecture. Extend the existing category card markup with a secondary information face and use CSS transitions with a small vanilla JS controller for touch toggling; existing CSS media queries and reduced-motion preferences govern responsive and motion behavior.

**Tech Stack:** HTML, CSS, vanilla JavaScript.

**Spec:** [2026-12-10-reading-morph-card-design.md](../specs/2026-12-10-reading-morph-card-design.md)

## Global Constraints

- No React, TypeScript, Tailwind, or new dependencies.
- Preserve current category links, image assets, branding, and page structure.
- Support hover/focus and touch; honor `prefers-reduced-motion`.

## Review Focus

- Keyboard focus must expose the same content as hover: inspect `:focus-visible` and tab navigation.
- Touch must toggle without blocking the category link; verify first tap opens and a following intentional link activation navigates, or use an explicit CTA.
- Narrow viewport content must remain readable and within the card.
- Reduced-motion preference must avoid animated transitions.
- Existing scroll reveal and image entrance animation must continue to work.

---

### Task 1: Add the morph treatment to the existing category card

**Files:**
- Modify: `index.html` — add the morph information face and CTA to the first category card, retaining its image and destination.
- Modify: `styles.css` — style the closed/open faces, card morph, controls, responsive layout, focus state, and reduced-motion behavior.
- Modify: `script.js` — add touch-only toggling for the first category card while leaving mouse and keyboard behavior CSS-driven.

**Interfaces:**
- Consumes: existing `.category-card`, `.card-caption`, `#shop`, and `motionAllowed` conventions.
- Produces: `.category-card` with `data-morph-card`, an open state class, and an accessible CTA linking to the same category destination.

- [ ] Inspect exact first-card markup and preserve its image, alt text, and URL.
- [ ] Add concise Portuguese supporting copy and an explicit CTA to the same category URL.
- [ ] Add transitions for the image frame and text layout on hover and `:focus-within`; retain clear focus indication.
- [ ] Add touch interaction that toggles the visual state without hijacking the navigation link.
- [ ] Add narrow-screen and reduced-motion rules.
- [ ] Review markup and CSS selectors for keyboard, touch, reduced-motion, and compatibility with existing scroll reveal.
- [ ] Report changed files and any limitation; do not add or run automated tests unless requested.
