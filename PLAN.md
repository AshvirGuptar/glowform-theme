# GlowForm Theme Plan

## Goal
A live GlowForm Shopify store where a shopper can land on the homepage, see the product and price,
and add to cart in one tap on any device, with real subscriptions, policies and checkout working.
**Final deadline:** Saturday, Dec 13, 2026, 11:59 PM Pacific (TCSS 490 extra credit). All times in
this repo are Pacific.

## Calendar

| Week | Dates | Focus | Milestone |
| :--- | :--- | :--- | :--- |
| **Week 1 (now)** | Nov 29 – Dec 5 | Theme build, brand system, content, docs | Theme complete on `main`; static preview live; docs in repo |
| Week 2 | Dec 6 – Dec 13 | Connect to Shopify, store readiness, submit | Theme on a dev store with real product data; artifact submitted by Dec 13, 11:59 PM |

Optional items in Week 2 can slip past the deadline without affecting the submission.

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
| Subscriptions (selling plans) | Week 2 (optional) | Not started: needs the store + Shopify Subscriptions app |
| Real checkout test | Week 2 (optional) | Not started |
| Extra-credit submission | Week 2 | Not started: due Dec 13, 11:59 PM |

## Week 1: Theme build and docs
- [x] **Theme scaffolding** (Dec 1): Dawn 16.2.0 fork, `gf-` sections, shared buy box, live-data offers.
- [x] **Brand system** (Dec 1): tokens, DM Serif Display + Plus Jakarta Sans, logo SVG, favicon.
- [x] **Real photography** (Dec 1): owner's photos in, AI mockups with wrong labels out.
- [x] **Handoff rules** (Dec 1): pricing, header CTA, 5 buy-box icons, no em dashes.
- [x] **Content pages** (Dec 1): Learn guide, footer, styled policy pages, policy text ready to paste.
- [x] **Conversion pass** (Dec 1): buy box as homepage hero, sticky bar from load on phones.
- [x] **Repo hygiene** (Dec 1): private repo, Theme Check CI green, Dependabot monthly.
- [x] **Docs** (Dec 3): CLAUDE.md, PLAN.md, LOG.md.

## Week 2: Connect to Shopify and submit (due Dec 13, 11:59 PM)
- [ ] **Development store** (about 30 min): free Shopify Partner account, create a dev store.
- [ ] **Connect theme** (about 10 min, needs the store): Online Store → Themes → Connect from GitHub → `glowform-theme` / `main`.
- [ ] **Product setup** (about 30 min): one product with 1 / 2 / 3 Tub variants in that order, prices and compare-at prices, photos.
- [ ] **Learn page** (about 5 min): create a page titled "Learn" with the `learn` template.
- [ ] **Live check:** open the store on a real phone and add to cart from every button.
- [ ] **Submit** (by Dec 13, 11:59 PM): share the preview link and add the instructor as a repo
  collaborator (the repo is private), or submit an export. Update LOG.md and the Development log first.

### Optional, if time allows before Dec 13
- [ ] **Subscriptions** (about 1 h, needs the store): Shopify Subscriptions app, $10-off monthly plan on the 1 Tub variant; optional 30 / 45 / 60-day plans.
- [ ] **Policies** (about 20 min): paste the refund, subscription and privacy policies.
- [ ] **Shipping:** free over $100 and always free on subscriptions.
- [ ] **Checkout test:** a real test order (Shopify test payments), a refund and a subscription skip.
- [ ] **Claims review:** confirm "dermatologist-reviewed" and "3rd-party lab tested" before launch.

## Risks

| Risk | Plan |
| :--- | :--- |
| No store before the Dec 13 deadline | Use the static preview link and the repo history as the demo |
| Instructor can't open the private repo or preview | Add them as a collaborator and share the preview link before submitting |
| Selling-plan behaviour differs from the local render | Test on the dev store first; the buy box falls back to one-time + bundles when no plan exists |
| Shopify editor commits conflict with branch work | Pull `main` at the start of every session; keep changes in `gf-` files |
| Generous guarantee gets abused | Tighten to one guarantee return per customer if needed |
| Marketing claims without proof | Remove or substantiate them before launch |
