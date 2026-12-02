---
name: landing-page-large-screens
description: Rules for new landing pages (content/lp, layouts lp-*.html) so they scale on large screens (2560px to 3800px+) and keep the footer at the bottom. Use when you create or edit a landing page layout or lp template.
---

# Landing pages on large screens

Landing pages must stay readable on 4K and ultrawide screens. Without scaling, the content looks small at 3800px.

## Site wide default

`styles.css` has a global rule `html { font-size: max(16px, min(0.85vw, 1.6vh)) }` from 1600px wide and 700px high. Every page without its own rule scales with it (workshops, about, course, blog, and so on). The page rules below use `html:has(...)`, which is more specific, so they win. A new page needs no extra CSS for this, it only needs rem based sizes (no `text-[Npx]`).

## How scaling works

- `themes/pragmatech-theme/assets/css/styles.css` has one rule: from 1600px width, `html:has(.lp-scale)` sets the root font size to `max(16px, min(1vw, 1.78vh))`.
- All rem based Tailwind sizes (text, spacing, `max-w-7xl`, card sizes) grow with it.
- The smaller of width and height is used, so a single screen layout still fits one screen.

## Pages that must fit one screen (no scroll)

Use `lp-fit-screen` instead of `lp-scale` on the main section. Example: `lp-bundle.html`.

- From 1024px wide, the section height is `calc(100dvh - 4rem)`. The 4rem is the minimal footer below it.
- The root font size is `clamp(9px, min(1.15vw, 2vh), 60px)`. It shrinks on small laptops and grows on 4K, so all rem content fits.
- Keep all content. Make the layout denser on `lg:` (side by side columns, one row for stat cards, smaller `lg:` text and spacing) instead of hiding content.
- Check: `section.scrollHeight - section.offsetHeight` must be 0 and `document.documentElement.scrollHeight` must equal the viewport height at 1280x720, 1440x900, 1920x1080, 2560x1440 and 3800x2100.

## Homepage

The homepage has its own rule: `.home-scale` on the outer section scales the root font size from 2400px wide with `max(16px, min(0.88vw, 1.6vh))`. The hero unit `--hero-unit` follows the same formula. Do not raise these values, 1vw was too big on 3800px.

Every homepage section scales through the root font size, so it needs rem based text. Never write `text-[15px]` (or any px size) in `partials/home`, `header.html` or `course-banner.html`. Use `text-[0.9375rem]` (px divided by 16). Fixed px text stays small on 3800px.

## Checklist for a new landing page

1. Add the class `lp-scale` to the main `<section>` of the layout in `themes/pragmatech-theme/layouts/_default/lp-*.html`. Existing examples: `lp-webinar-live.html`, `lp-bundle.html`.
2. Use rem based sizes only. Do not use fixed px sizes for text or layout, for example `text-[11px]`. Use `text-[0.6875rem]` instead. Tiny px labels stay tiny on a 4K screen.
3. Do not set `max-width` or sizes in px. Use Tailwind rem classes (`max-w-7xl`, `w-20`, ...).
4. For a standalone single screen page use `min-h-svh` (or `min-h-[calc(100dvh-4rem)]` with the site header) on the section.
5. Do not add `@media (max-height: ...)` rules in px for large screens. They only target small laptops.
6. The footer: `baseof.html` already makes `body` a full height flex column and `main` grows (`flex-1`). Keep that. Do not wrap `main` content in a fixed height.

## Verify before you finish

1. Start the dev server. The Tailwind CLI is not in a worktree, so add the main checkout to PATH:
   `PATH="<main checkout>/node_modules/.bin:$PATH" hugo serve -p 1399`
2. Open the page with Playwright at 3800x2100, then at 1440x900 and at 390x844 (mobile).
3. At 3800x2100 the text and the form must look big, not small. At 1440x900 the page must look the same as before.
4. If the Playwright page looks unstyled or measures wrong right after a CSS edit, load the page again with a new `?v=` query. The browser can keep an old stylesheet.
5. Pages live under `/lp/<name>/`, not `/p/`.
