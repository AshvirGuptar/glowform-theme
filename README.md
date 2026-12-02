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
- **Five ways to add to cart:** hero Quick Add, quick-shop cards, the buy box, a sticky bottom bar,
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
| Hero + Quick Add | `sections/gf-hero.liquid` | |
| Icon strip | `sections/gf-badges.liquid` | |
| Quick shop cards | `sections/gf-quick-shop.liquid` | `#shop` |
| The Science | `sections/gf-science.liquid` | `#science` |
| vs. Whey comparison | `sections/gf-compare.liquid` | `#vs-whey` |
| Buy box + sticky add-to-cart bar | `sections/gf-buy-box.liquid` | `#buy` |
| Learn (latest blog posts) | `sections/gf-learn.liquid` | `#learn` |
| FAQ | `sections/gf-faq.liquid` | `#faq` |
| Guarantee call to action | `sections/gf-cta.liquid` | |
| FDA disclaimer + company info | `sections/gf-disclaimer.liquid` | |

Shared pieces: `snippets/gf-offers.liquid` (purchase options), `snippets/gf-add-form.liquid`
(one-click add to cart), `assets/gf-base.css` (styles) and `assets/gf.js` (buy box, sticky bar,
header CTA, gallery). All GlowForm files start with `gf-`, so Dawn's own files stay close to
upstream.

## Store setup

1. **Product.** Create one product, *GlowForm Skin-Safe Protein*, with **three variants in this
   order**:

   | Variant | Shown as | Price | Compare-at |
   | --- | --- | --- | --- |
   | 1 Tub | One-Time Purchase | $49.99 | $59.99 |
   | 2 Tubs | Bundle Pack (2) | your price | $119.98 |
   | 3 Tubs | Three-Pack | your price | $179.97 |

   Upload the product photos to the product. Until you do, the theme shows the bundled images.
2. **Subscribe & Save.** Install **Shopify Subscriptions** (free) and add a plan to the *1 Tub*
   variant. The Subscribe option stays hidden until a plan exists.
3. **Theme settings → GlowForm.** Pick the product and edit offer titles, descriptions and badges.
4. **Reviews (optional).** Any reviews app that writes Shopify's standard `reviews.rating`
   metafields turns on the star rating. Nothing is shown without real reviews.
5. **SEO.** Set the homepage title and meta description in *Online Store → Preferences*, and write
   the full product description on the product.
6. **Learn.** Create a blog and pick it in the Learn section. Its latest three posts replace the
   placeholder cards.

## Connecting to Shopify

In Shopify admin go to *Online Store → Themes → Add theme → Connect from GitHub*, then choose this
repository and branch. Changes pushed here show up in Shopify, and edits made in the theme editor
are committed back.

No paid plan is needed while building: a free
[Shopify Partner](https://www.shopify.com/partners) development store works.

## Development

Theme Check runs automatically on every push (`.github/workflows/ci.yml`). To run it locally:

```bash
npx @shopify/cli theme check
```

To preview against a store with live reload:

```bash
npx @shopify/cli theme dev --store your-store.myshopify.com
```

## License

GlowForm branding, imagery and `gf-` customizations are © GlowForm Inc, all rights reserved.
The underlying Dawn code is © Shopify Inc and used under Shopify's Dawn license, which limits use
to Shopify themes. See [LICENSE.md](LICENSE.md) for both.
