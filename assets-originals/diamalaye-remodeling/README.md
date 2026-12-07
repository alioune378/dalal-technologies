# Diamalaye Home Remodeling: case-study assets

Originals as supplied (Dec 2026), kept out of the deployed site. The web-optimized copies live in
`public/case-studies/diamalaye-remodeling/` (JPG + WebP, 860–900 px wide).

| Folder | Original | Web file(s) | Processing |
|---|---|---|---|
| website | IMG_1941.jpeg, IMG_1942.jpeg | `website/diamalaye-website-mobile-home`, `…-services` | Resized |
| google-review | IMG_1943.jpeg | `google-review/diamalaye-google-review-qr-card` | Headline changed from "Happy with your project?" to "How did we do?" (7 Dec 2026), resized |
| digital-cards | IMG_1946.png | `digital-cards/diamalaye-electronic-business-card` | Phone status bar (WhatsApp, time, battery) and browser bar cropped |
| apps | IMG_1945.jpeg | `apps/diamalaye-business-books-app` | Resized (all values $0.00, no private data) |
| apps | IMG_1944.jpeg (**not stored here**) | `apps/diamalaye-quotes-invoices-app-demo` | Real customer names, project and amount replaced with demo data (Sample Client / Demo Customer / $4,250.00), quote numbers made unique, "Demonstration data" label added |
| apparel | IMG_1686, 1687, 1689, 1692, 1695, 1698, 1699, 1716 | `apparel/diamalaye-*` | Resized. These are product mockups, labeled "Design mockups" on the page |
| vehicle | 0301451A….png (**not stored here**) | `vehicle/diamalaye-cargo-van-wrap-concept` | Licence plate blurred. Labeled "Concept · not yet installed" |
| brand | Diamalaye logo package (repo `Diamalaye-Website-Demo`, `public/brand/package/SVG`) | `brand/*.svg` | Copied unchanged |

Two originals are deliberately **not** committed because this repository is public:
the unedited quotes screenshot (real customer names and amounts) and the unblurred van photo (licence plate).
Keep those on your own computer.

The printed business card on the page is drawn in HTML/CSS from the approved design and the logo SVG
(`src/components/Showcase.tsx → BusinessCards`), so it stays sharp at any size.
No files were supplied for the hard-hat sticker or the door magnets; they are listed in text only.

To regenerate the social images and the portfolio preview after changing screenshots:
`npm run build && npm run serve` then `node scripts/make-case-og.mjs`.
