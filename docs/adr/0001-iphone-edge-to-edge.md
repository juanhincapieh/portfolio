# 0001. Use the whole screen on iPhone

- Status: Accepted
- Date: 2026-12-28
- Adapted from ADR 0007 (iOS edge-to-edge) of `fresani-portfolio`

## Context

The page is drawn under the iPhone's notch and Safari's bars (`viewport-fit=cover`). iOS 26 Safari
ignores `theme-color` there. If a `position: fixed` or `sticky` element touches the top or bottom
edge, Safari paints a solid band behind its bars. If none does, it shows the page itself.

The navbar and the blur behind it were fixed to the top edge, and the open menu filled the screen.

## Decision

- On touch devices (`pointer-coarse`), nothing `fixed` or `sticky` touches the top or bottom edge.
- There, the navbar is a pill as wide as its content, below the notch. It grows into a card with the
  menu, not a full-screen panel, and the blur strip is hidden.
- With a mouse, the full-width bar, its blur and the full-screen menu stay as they were.
- `html` has the page's background color, which Safari shows past the ends of the page.
- `page-gutter` keeps content clear of the notch when the phone is on its side.

## Consequences

- Don't add full-width fixed bars, cookie notices or footers at an edge on touch devices.
- Computers, emulators and the dev server (Nuxt DevTools is a fixed element) don't show the band
  reliably. Check changes here on a real iPhone with the deployed site.

## Pointers

- `nuxt.config.ts` (`app.head`), `app/components/Navbar/Navbar.vue`
- `app/assets/css/main.css`: `page-gutter`, `html` background
