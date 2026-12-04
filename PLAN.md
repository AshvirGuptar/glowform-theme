# GlowForm Theme Plan

## Goal
A Shopify-ready GlowForm **theme** (not a launched store): installable on any Shopify store, where a
shopper lands on the homepage, sees the product and price, and can add to cart in one tap on any
device. Done means the theme is complete on `main`, Theme Check passes, the preview link works and
the docs are in the repo. Setting up and launching a real store is outside this project.
**Final deadline:** Saturday, Dec 13, 2026, 11:59 PM Pacific (TCSS 490 extra credit). All times in
this repo are Pacific.

## Calendar

| Week | Dates | Focus | Milestone |
| :--- | :--- | :--- | :--- |
| **Week 1 (now)** | Nov 29 – Dec 5 | Theme build, brand system, content, docs | Theme complete on `main`; preview live; docs in repo |
| Week 2 | Dec 6 – Dec 13 | Final review and submission | Artifact submitted by Dec 13, 11:59 PM |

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

## Week 2: Final review and submission (due Dec 13, 11:59 PM)
- [ ] **Final review** (about 30 min): click through the preview on a phone and a laptop; note any last changes.
- [ ] **Update logs** (about 15 min): add Week 2 rows to `LOG.md` and the Development log.
- [ ] **Submit** (by Dec 13, 11:59 PM): share the preview link from its Share menu and add the
  instructor as a repo collaborator (the repo is private), or submit an export.

## Out of scope: launching a store (future)
Not part of this project. Kept here so a future session knows the next steps. Full steps are in `README.md`.
- [ ] **Development store:** free Shopify Partner account, create a store.
- [ ] **Connect theme:** Online Store → Themes → Connect from GitHub → `glowform-theme` / `main`.
- [ ] **Product setup:** one product with 1 / 2 / 3 Tub variants in that order, prices, compare-at prices, photos.
- [ ] **Learn page:** a page titled "Learn" using the `learn` template.
- [ ] **Subscriptions:** Shopify Subscriptions app, $10-off monthly plan on the 1 Tub variant; optional 30 / 45 / 60-day plans.
- [ ] **Policies and shipping:** paste the refund, subscription and privacy policies; free shipping over $100 and on subscriptions.
- [ ] **Checkout test:** a test order, a refund and a subscription skip.
- [ ] **Claims review:** confirm "dermatologist-reviewed" and "3rd-party lab tested" before launch.

## Risks

| Risk | Plan |
| :--- | :--- |
| Reviewer wants to see the theme running | Use the static preview link and the repo history as the demo |
| Instructor can't open the private repo or preview | Add them as a collaborator and share the preview link before submitting |
| Theme untested on a real store | Built on Dawn's standard cart and product forms; the buy box falls back to one-time + bundles when no subscription plan exists |
| Shopify editor commits conflict with branch work | Pull `main` at the start of every session; keep changes in `gf-` files |
| Generous guarantee gets abused | Tighten to one guarantee return per customer if needed |
| Marketing claims without proof | Remove or substantiate them before launch |
