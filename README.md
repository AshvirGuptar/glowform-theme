# GlowForm Shopify theme

A one-product, conversion-focused Shopify theme for **GlowForm Skin-Safe Protein**, built on
[Dawn 16.2.0](https://github.com/Shopify/dawn). All GlowForm code is prefixed `gf-`, so Dawn's own
files stay close to upstream.

## How it's put together

| Piece | File |
| --- | --- |
| Scrolling announcement banner | `sections/gf-marquee.liquid` |
| Header (anchor nav, "Shop" → "Add · $price" after scroll, cart drawer) | `sections/gf-header.liquid` |
| Hero + one-click Quick Add | `sections/gf-hero.liquid` |
| Quick shop cards (one click per offer) | `sections/gf-quick-shop.liquid` |
| **Buy box + sticky add-to-cart** (homepage *and* product page) | `sections/gf-buy-box.liquid` |
| The Science / vs. Whey / Learn / FAQ / CTA / icon strip | `sections/gf-science`, `gf-compare`, `gf-learn`, `gf-faq`, `gf-cta`, `gf-badges` |
| FDA disclaimer + company info (footer) | `sections/gf-disclaimer.liquid` |
| Purchase options, rendered from live product data | `snippets/gf-offers.liquid` |
| Styles / behaviour | `assets/gf-base.css`, `assets/gf.js` |

The homepage and the product page use the **same buy box section**, and every price comes from
the Shopify product. Change a price in Shopify and it updates everywhere.

## Store setup (one time)

1. **Product**: create one product, "GlowForm Skin-Safe Protein", with an option such as
   `Size` and **three variants in this order**:
   | Variant | Shown as | Price | Compare-at price |
   | --- | --- | --- | --- |
   | 1 Tub | One-Time Purchase | 49.99 | 59.99 |
   | 2 Tubs | Bundle Pack (2) | *your call* | 119.98 |
   | 3 Tubs | Three-Pack | *your call* | 179.97 |
   Upload the product photos to the product. The theme falls back to the bundled tub renders until you do.
2. **Subscribe & Save**: install **Shopify Subscriptions** (free) and add a subscription plan
   (e.g. every 30 days, x% off) to the *1 Tub* variant. Until a plan exists, the Subscribe option is hidden automatically.
3. **Theme settings → GlowForm**: pick the product, and edit offer titles, descriptions and badges.
4. **Reviews (optional)**: any reviews app that writes Shopify's standard `reviews.rating`
   metafields makes the star rating appear in the hero and buy box. Nothing is shown without real reviews.
5. **SEO**: set the homepage title and meta description in *Online Store → Preferences*, and write
   the full product description in the product admin (it feeds Google's product data).
6. **Learn**: create a blog (e.g. "Learn") and choose it in the Learn section. Its latest 3 posts
   replace the placeholder cards.

## Connecting to Shopify

*Online Store → Themes → Add theme → Connect from GitHub* → pick this repo and branch. Edits in the
theme editor are committed back to the branch. No paid plan is needed to build: a free
[Shopify Partner](https://www.shopify.com/partners) development store works.

## Local checks

```bash
npx @shopify/cli theme check
```

## License

Dawn is © Shopify, MIT-licensed (see `LICENSE.md`). The GlowForm additions belong to GlowForm Inc.
