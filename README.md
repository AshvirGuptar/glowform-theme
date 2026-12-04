<p align="center">
  <img src="assets/gf-logo.svg" alt="GlowForm" width="220">
</p>

<h1 align="center">GlowForm Shopify Theme</h1>

<p align="center">
  The storefront for <strong>GlowForm Skin-Safe Protein</strong>: plant-based, dairy-free protein
  built for your muscles, your gut, and your skin.
</p>

---

A one-product, conversion-focused Shopify theme built on Shopify's
[Dawn](https://github.com/Shopify/dawn) (v16.2.0). The homepage doubles as the product page: every
section is designed to get a shopper to **Add to Cart** in as few clicks as possible.

## Highlights

- **One buy box, everywhere.** The homepage and the product page share the same buy box, and every
  price, compare-at price and subscription comes live from the Shopify product.
- **Five ways to add to cart:** the buy box (the homepage hero), Instant Add cards, a sticky bottom bar,
  and a header button that turns into **Add · $price** once you scroll.
- **Subscribe & Save** via Shopify Subscriptions (selling plans), plus 2- and 3-tub bundles.
- **Built for every screen.** Tested from 320px phones through tablets to 1920px desktops.
- **SEO-ready.** One H1 per page, Product / Organization / FAQ structured data, responsive images,
  and a blog-powered Learn section.
- **Fully editable** in the Shopify theme editor: copy, offers, badges, images and section order.

## Page structure

| Section | File | Anchor |
| --- | --- | --- |
| Scrolling announcement banner | `sections/gf-marquee.liquid` | |
| Header (anchor nav, CTA, cart drawer) | `sections/gf-header.liquid` | |
| Hero (optional; homepage uses the buy box as its hero) | `sections/gf-hero.liquid` | |
| Icon strip | `sections/gf-badges.liquid` | |
| Instant Add cards | `sections/gf-quick-shop.liquid` | `#shop` |
| The Science | `sections/gf-science.liquid` | `#science` |
| vs. Whey comparison | `sections/gf-compare.liquid` | `#vs-whey` |
| Buy box + sticky add-to-cart bar | `sections/gf-buy-box.liquid` | `#buy` |
| Learn (latest blog posts) | `sections/gf-learn.liquid` | `#learn` |
| FAQ | `sections/gf-faq.liquid` | `#faq` |
| Guarantee call to action | `sections/gf-cta.liquid` | |
| Footer (links + company line) | `sections/gf-footer.liquid` | |
| Learn guide (long-form article page) | `sections/gf-article.liquid` + `templates/page.learn.json` | `/pages/learn` |

Shared pieces: `snippets/gf-offers.liquid` (purchase options), `snippets/gf-add-form.liquid`
(one-click add to cart), `assets/gf-base.css` (styles) and `assets/gf.js` (buy box, sticky bar,
header CTA, gallery). All GlowForm files start with `gf-`, so Dawn's own files stay close to
upstream.

## Design tokens

All styling lives in `assets/gf-base.css`. Every color is a token in its `:root` block; nothing
else in the theme hard-codes a hex value.

| Token | Value | Use |
| --- | --- | --- |
| `--gf-background` | `#FFFFFF` | Page background |
| `--gf-foreground` | `#0D1B2D` | Main text (deep navy ink) |
| `--gf-primary` | `#6B9FD4` | Brand blue: buttons, links, badges, nav CTA |
| `--gf-primary-foreground` | `#FFFFFF` | Text on blue |
| `--gf-primary-deep` | `#1A588F` | Button hover, small blue text |
| `--gf-secondary` | `#EFF6FD` | Pale blue panels, image frames |
| `--gf-muted` / `--gf-muted-foreground` | `#F1F6FA` / `#5C646F` | Soft fills / secondary copy |
| `--gf-accent` | `#DFF1FF` | Highlight fills |
| `--gf-gold` | `#F0C040` | Subscribe & Save badge, selected plan, guarantee, stars |
| `--gf-border` / `--gf-input` | `#DEE6EC` | Hairlines, steppers |
| `--gf-ring` | `#6B9FD4` | Focus rings |
| `--gf-destructive` | `#E62C2C` | Errors |

**Type:** DM Serif Display (display, `ss01`) and Plus Jakarta Sans (body, 400–800), self-hosted.
Hero H1 36 → 48 → 60 → 72px, leading 1.05 · H2 30 → 36px · body 16 → 18 → 20px · labels 10–11px
uppercase, 0.15em tracking · buttons 12–16px semibold.
**Shape:** radius 8 / 10 / 12 / 16 / 20 / 24 / 28px; buttons, badges and steppers are pills.
**Layout:** containers 1152px (nav, hero, product, sticky bar) and 1024px (comparison); gutters
16 → 24px; section padding 24 → 64 → 96px; breakpoints 640 / 768 / 1024.
**Motion & layers:** marquee 60s; drawers and sticky bars 300ms; z-index header 40, sticky bar 50,
cart backdrop 60, cart drawer 70. The sticky bar reserves its own height plus the safe-area inset.

The only fixed colors outside the tokens are files that can't read CSS: the favicon and logo files
(`gf-icon.svg`, `gf-logo.svg`), the browser `theme-color` meta tag, and Shopify's color-scheme
settings (which the admin stores as hex and are set to the same values).

## Store setup

1. **Product.** Create one product, *GlowForm Skin-Safe Protein*, with **three variants in this
   order**:

   | Variant | Shown as | Price | Compare-at |
   | --- | --- | --- | --- |
   | 1 Tub | One-Time Purchase | $54 | $69 |
   | 2 Tubs | Bundle Pack (2) | $99 | $138 |
   | 3 Tubs | Three-Pack | $125 | $207 |

   Upload the product photos to the product. Until you do, the theme shows the bundled images.
2. **Subscribe & Save ($44, save $25, free US shipping).** Install **Shopify Subscriptions** and add
   a monthly plan to the *1 Tub* variant with a **$10 fixed discount** ($54 → $44). To offer
   delivery every 30, 45 or 60 days, add one plan per frequency in the same plan group: the buy box
   then shows a "Deliver every" picker under Subscribe & Save automatically. The theme shows
   it against the $69 compare-at price automatically, and hides the option until a plan exists.
   For free shipping on subscriptions, add a free-shipping rate or automatic discount that applies
   to subscription orders, plus free US shipping on orders over $100.
3. **Theme settings → GlowForm.** Pick the product and edit offer titles, descriptions and badges.
4. **Reviews (optional).** Any reviews app that writes Shopify's standard `reviews.rating`
   metafields turns on the star rating. Nothing is shown without real reviews.
5. **Policies.** In *Settings → Policies*, add the refund policy (60-Day Glow Guarantee: returns within **60 days** of
   delivery, **opened or unopened**), the subscription policy (billing, shipping, skip/pause/cancel) and the
   privacy policy. The buy box links to the subscription policy automatically.
6. **SEO.** Set the homepage title and meta description in *Online Store → Preferences*, and write
   the full product description on the product.
7. **Learn guide.** In *Online Store → Pages*, add a page titled **Learn** (its URL becomes
   `/pages/learn`) and choose the **learn** template. Leave the content empty: the article lives in
   the template. Set its SEO title and description to the guide's headline and intro. Optional: in
   *Online Store → Navigation → URL redirects*, redirect `/learn` to `/pages/learn`.
8. **Learn section blog (optional).** Create a blog and pick it in the Learn section. Its latest three posts replace the
   placeholder cards.

## Connecting to Shopify

In Shopify admin go to *Online Store → Themes → Add theme → Connect from GitHub*, then choose this
repository and branch. Changes pushed here show up in Shopify, and edits made in the theme editor
are committed back.

No paid plan is needed while building: a free
[Shopify Partner](https://www.shopify.com/partners) development store works.

## Copy rules

- No em dashes in customer-facing copy; use commas, colons, periods or middle dots (·).
- Formula facts, prices, shipping and guarantee wording follow the GlowForm handoff document; don't
  change them without approval. The comparison table has no "Fillers" row.
- Reviews are text-only (no avatar photos), and ratings only show from a real reviews app.

## Development

Theme Check runs automatically on every push (`.github/workflows/ci.yml`). To run it locally:

```bash
npx @shopify/cli theme check
```

To preview against a store with live reload:

```bash
npx @shopify/cli theme dev --store your-store.myshopify.com
```

## Project docs

- [`CLAUDE.md`](CLAUDE.md): rules and context for AI coding sessions, plus the development log
- [`PLAN.md`](PLAN.md): roadmap and weekly deliverables
- [`LOG.md`](LOG.md): learning / time log

## License

GlowForm branding, imagery and `gf-` customizations are © GlowForm Inc, all rights reserved.
The underlying Dawn code is © Shopify Inc and used under Shopify's Dawn license, which limits use
to Shopify themes. See [LICENSE.md](LICENSE.md) for both.
