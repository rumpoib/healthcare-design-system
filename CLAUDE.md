# CLAUDE.md

This repository is the **Healthcare Design System** (React 19 + Tailwind CSS 4 + TypeScript),
generated from the Figma file "Rumen's Design System".

**Before writing any UI, read [AGENTS.md](./AGENTS.md) and follow it.** Component details are in `docs/components/`.

## Commands

- `npm run dev` — preview: `#components`, `#tokens`, and the DocPortal app screens `#home` `#appointments` `#patients` `#balance` `#medications` `#reports` (`?theme=dark` for dark)
- `npm run build` — regenerates tokens, runs the WCAG contrast check, type-checks, builds
- `npm run tokens` — regenerate `src/styles/tokens.css` from `tokens/tokens.json`
- `npm run check:contrast` — contrast check only
- `npm run check:a11y` — axe accessibility check (WCAG 2.2 A/AA) of every screen and main state, light/dark, desktop/phone

## Changing the design system itself

- Tokens: edit `tokens/tokens.json` (never `src/styles/tokens.css`, it is generated). Keep it in sync with Figma variables.
- New semantic color: add it with a light value and a `$extensions.mode.dark` value, then add the
  pairs it is used with to `scripts/check-contrast.mjs`.
- New component: `src/components/<Name>/<Name>.tsx`, export it from `src/index.ts`, add it to the
  preview page, the catalog in `AGENTS.md`, and `docs/components/<Name>.md`. Put the Figma source in the JSDoc.
- Write all code, comments and docs in English.
