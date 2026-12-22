# Redesign log — all pages

Frontend only. This repository has no server code; the backend is reached through `VITE_API_URL` and is untouched.
Every page now renders inside the editorial shell (`components/home/EditorialShell.tsx`): header, fullscreen menu, cursor, footer.

## Pages redesigned
Home `/` · About `/about` · Programs `/programs` · Program detail `/programs/:slug` · Membership `/membership` · Updates `/updates` ·
Update detail `/updates/:slug` and `/news/:slug` · Contact `/contact` · Register `/register` · Privacy `/privacy` · Terms `/terms` · 404

## API behaviour: unchanged
`src/lib`, `src/api`, `src/hooks`, `src/i18n`, `src/data`, `src/utils`, `src/theme`, `src/routes.tsx` and `src/translations.ts` are byte-for-byte identical to the original.
- **Contact:** the state, validation and submit logic is identical; the request body was compared against the original and matches exactly.
- **Updates:** tabs, `?type=` deep links, search, paging and error handling are the original code.
- **Register:** the form logic, field names and payload assembly are the original code (see the fix below).
- **One additional read:** `ProgramDetail` also calls the existing `GET /public/programs` to pick the page's default photograph by the program's position.

## ⚠ Fix to an existing bug in Register (please read)
In the original `Register.tsx` the field helpers (`Field`, `Select`, `FileSlot`, …) were declared **inside** the component. React therefore recreated their inputs on every render, which had two effects (reproduced against the original build):
1. A chosen document was discarded from the real `<input type="file">`. With the fields marked `required`, the form could not be submitted once a file had been chosen.
2. With `required` removed, the form submitted but all six document parts reached the API empty (`filename=""`, 0 bytes).
Typing also lost focus after a failed submit.

The helpers now keep a stable identity (`live()` in `Register.tsx`). Compared against the original, the same 98 text fields, the same `officialFormData` JSON and the same six file-field names are posted; the documents now arrive with their real contents.
To revert: restore the original `src/pages/Register.tsx` (you'll lose the redesign of that page too).

## Pictures
All photographs are chosen in `src/components/home/images.ts`. See `docs/PHOTO-GUIDE.md` and `docs/photo-catalog.jpg`. Optimised copies of all 29 supplied photographs are in `public/images/web/` (originals untouched).

## Name handling
Locale files and API records may still contain earlier spellings of the organisation name. `brandText()` (in `components/home/content.ts`) swaps them for the current full name at render time on About; non-English strings are not covered.
The registration form's own text uses the acronym **"OHPEA"** while the rest of the site uses **"OPHEA"**. That wording is unchanged; please confirm which is correct.

## Notes
- Removed from the design: the dark-mode toggle and the floating contact button. `Header`, `Footer`, `FloatingContact`, `PageBanner`, the card components and `components/registration/*` are still in `src/components`, unused and unchanged.
- Dev-only files used for testing are not included.

## Run
```
npm install
cp .env.example .env   # set VITE_API_URL
npm run dev            # or: npm run build
```


---

# Homepage v2 — logo-led design and signature effects

Frontend only; no API, hook, i18n-key or route changes.

## What changed
| Area | Change |
|---|---|
| Logo | Header now shows the real mark (`public/ohpea-mark.png`) in a cream chip; footer shows the full logo (`public/ohpea-logo.png`); section watermarks are the real mark's silhouette. |
| Hero | The photograph opens through an oval "gateway" (echoing the logo's window) once per visit, after the image has loaded; gentle pointer parallax; staged text entrance. |
| Colour morph ("sunset scroll") | `MorphBand`: North Star → focus areas → "A place to gather" → coffee chapter blend eucalyptus → olive → deep forest as you scroll. |
| "A place to gather" (flashlight) | `OdaaReveal`: line art of the logo's scene (sun, hills, river, Odaa-style tree, gathering circle) is lit by a light that follows the pointer, drifts on touch/idle. |
| Coffee ceremony (pour scroll) | `CoffeePour`: a sticky chapter; the stream draws, the cup fills, five stages advance with scroll. |
| Closing section (pond ripple) | `PondRipple` over the Langano sunset: rings from the pointer/tap and an occasional drop. |
| Liquid glass | Header and language menu (`.ohp-glass-dark`, `.ohp-glass-panel` in `index.css`). |
| Arch frames | Large "Association" photo, the membership portrait and the coffee photo use arch tops, echoing the logo's window. |

## Accessibility and performance
- Every effect honours `prefers-reduced-motion`: no gateway, static coffee layout with all stages readable, Odaa scene fully shown, no ripples.
- Animation loops run only while their section is on screen; nothing touches layout (colour, opacity, transform and canvas only).
- Colours were tuned for text: the three morph stops keep cream text at >= 4.5:1 along the whole blend (audited by scrolling the band and measuring every visible text node).
- The gateway waits for the hero photo (3 s safety timeout), so slow connections never see it finish early.

## Acronym: OHPEA vs OPHEA — your decision
Your logo spells **OHPEA**, which also matches the new name's word order. The site's older copy says **OPHEA**.
- One constant controls it everywhere it is shown through code: `ORG_SHORT` in `src/components/home/content.ts` (currently `'OHPEA'`).
- `brandText()` maps either spelling to `ORG_SHORT` on Home and About.
- Other pages' translated strings (`src/i18n/locales/*.json`) still contain "OPHEA"; a find-and-replace of `OPHEA` → `OHPEA` in those files finishes the job. The client-side fallback member-number prefix in `src/api/registration.ts` was deliberately left alone.

## Content to have reviewed before launch
- Coffee stages (`COFFEE_STAGES` in `content.ts`) are a general description; customs differ between communities.
- The "A place to gather" paragraph is ours; the UNESCO sentence (Gadaa inscribed 2016; assemblies under a sycamore tree, regarded as its symbol) is from UNESCO's record. Please have the Afaan Oromoo version written/checked by a native speaker.

## Housekeeping
- `web/` (≈48 MB) in your ZIP is an unreferenced older copy of the source with CRLF line endings. It is not part of the build and is left out of this delivery; delete it from the repo if it is not needed.
- `src/components/home/PageKit.tsx` is unused.

---

# Homepage v2.1 — refinements

## Crisp logo watermark
The watermark behind the North Star, membership and About bands was a soft image mask of `ohpea-mark.png`, which smudged the details (7.5 % of that file's pixels are semi-transparent anti-aliasing). It is now the real mark **traced into vector paths** (`src/components/home/markPaths.ts`, drawn by `OdaaMark.tsx`): the gateway arch, oval window, acacia, hills, sun and river stay sharp at any size. Regenerate with `scripts/trace-logo-mark.py` if the logo file changes.

## "A place to gather": redrawn Odaa tree
New line-art tree (`odaaTree.ts`, generated by `scripts/generate-odaa-tree.cjs`; seeded, so it never changes): scalloped umbrella crown with a calm arched underside, tapering limbs that arch up and outward, an S-curved trunk with root flare, and leaf marks. Proportions follow the acacia in the logo. The sun now sits beside the crown, and the river winds out from the tree's roots.

## Coffee ceremony: sini and a darker roast
- The mug is replaced by **three sini** (small handleless porcelain cups) on a tray with a lozenge border, each with the traditional tulip-and-leaf sprig.
- Coffee is a dark roast, seen rising inside each cup.
- The stream travels cup to cup as you scroll ("cup after cup"); steam rises over each cup once it is full.
- Layout: photo column is slightly narrower so the cups render larger. Reduced motion shows all three cups full.

## Tests
`.harness` is not shipped, but these behaviours were verified in a browser: cups fill in sequence (0→1, 1→2, 2→3), the stream moves left → centre → right, steam only over full cups, the watermark is vector art, the coffee stage fits 1440×900, 1280×720, 390×844 and 360×640, all 13 routes load on desktop and mobile, and the text-contrast audit still passes.
