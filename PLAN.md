# GlowForm Theme Plan

## Goal
A live GlowForm Shopify store where a shopper can land on the homepage, see the product and price,
and add to cart in one tap on any device, with real subscriptions, policies and checkout working.
**Final deadline:** not set yet. *(Owner to confirm the TCSS 490 extra-credit due date.)*

## Calendar

| Week | Dates | Focus | Milestone |
| :--- | :--- | :--- | :--- |
| **Week 1 (now)** | Nov 29 – Dec 5 | Theme build, brand system, content, docs | Theme complete on `main`; static preview live; docs in repo |
| Week 2 | Dec 6 – Dec 12 | Connect to Shopify | Development store running the theme with real product data |
| Week 3 | Dec 13 – Dec 19 | Store readiness | Subscriptions, policies, shipping and checkout tested end to end |

Weeks 2 and 3 are proposed targets, not deadlines.

## Progress at a glance

| Feature | Planned | Status |
| :--- | :--- | :--- |
| Dawn fork + GlowForm sections | Week 1 | **Done** (Dec 1), on `main` |
| Shared buy box + sticky add-to-cart bar | Week 1 | **Done** (Dec 1) |
| Design tokens, fonts, softer prices | Week 1 | **Done** (Dec 1) |
| Buy box as homepage hero (Add to Cart on load) | Week 1 | **Done** (Dec 1) |
| Learn guide page + footer | Week 1 | **Done** (Dec 1) |
| Supplement Facts panel | Week 1 | **Done** (Dec 1) |
| Halo brand details | Week 1 | **Done** (Dec 1), revised after feedback |
| Private repo + passing CI | Week 1 | **Done** (Dec 1) |
| Static preview link | Week 1 | **Done** (Dec 1), private Claude artifact |
| Project docs (CLAUDE.md, PLAN.md, LOG.md) | Week 1 | **Done** (Dec 3) |
| Shopify development store | Week 2 | Not started: needs a Shopify Partner account |
| Subscriptions (selling plans) | Week 3 | Not started: needs the store + Shopify Subscriptions app |
| Real checkout test | Week 3 | Not started |

## Week 1: Theme build and docs
- [x] **Theme scaffolding** (Dec 1): Dawn 16.2.0 fork, `gf-` sections, shared buy box, live-data offers.
- [x] **Brand system** (Dec 1): tokens, DM Serif Display + Plus Jakarta Sans, logo SVG, favicon.
- [x] **Real photography** (Dec 1): owner's photos in, AI mockups with wrong labels out.
- [x] **Handoff rules** (Dec 1): pricing, header CTA, 5 buy-box icons, no em dashes.
- [x] **Content pages** (Dec 1): Learn guide, footer, styled policy pages, policy text ready to paste.
- [x] **Conversion pass** (Dec 1): buy box as homepage hero, sticky bar from load on phones.
- [x] **Repo hygiene** (Dec 1): private repo, Theme Check CI green, Dependabot monthly.
- [x] **Docs** (Dec 3): CLAUDE.md, PLAN.md, LOG.md.

## Week 2: Connect to Shopify
- [ ] **Development store** (about 30 min): free Shopify Partner account, create a dev store.
- [ ] **Connect theme** (about 10 min, needs the store): Online Store → Themes → Connect from GitHub → `glowform-theme` / `main`.
- [ ] **Product setup** (about 30 min): one product with 1 / 2 / 3 Tub variants in that order, prices and compare-at prices, photos.
- [ ] **Learn page** (about 5 min): create a page titled "Learn" with the `learn` template.
- [ ] **Live check:** open the store on a real phone and add to cart from every button.

## Week 3: Store readiness
- [ ] **Subscriptions** (about 1 h, needs the store): Shopify Subscriptions app, $10-off monthly plan on the 1 Tub variant; optional 30 / 45 / 60-day plans.
- [ ] **Policies** (about 20 min): paste the refund, subscription and privacy policies.
- [ ] **Shipping:** free over $100 and always free on subscriptions.
- [ ] **Checkout test:** a real test order (Shopify test payments), a refund and a subscription skip.
- [ ] **Claims review:** confirm "dermatologist-reviewed" and "3rd-party lab tested" before launch.

## Risks

| Risk | Plan |
| :--- | :--- |
| No store before the deadline | Use the static preview link and the repo history as the demo |
| Selling-plan behaviour differs from the local render | Test on the dev store first; the buy box falls back to one-time + bundles when no plan exists |
| Shopify editor commits conflict with branch work | Pull `main` at the start of every session; keep changes in `gf-` files |
| Generous guarantee gets abused | Tighten to one guarantee return per customer if needed |
| Marketing claims without proof | Remove or substantiate them before launch |
