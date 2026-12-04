# GlowForm Learning / Time Log

Human-facing log of the work on this theme, grouped into 3–4 entries per week. Times are local
(Pacific) and come from the repository's commit history.

> **Owner to confirm:** Location, Pace and Eng (engagement) below are placeholders filled in by the
> AI. Start times are estimated from the previous entry's end and the first upload; the 12/03 end time
> is estimated.

## Learning log: Week 1 (Nov 29 – Dec 5)

| Date | Start | End | Mins | Pace | Location | Eng | Type | Activity | Wow moment | Bugs |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 12/01 | 5:54 PM | 7:23 PM | 89 | Fast | Home (Remote) | 5 | Building | Turned Shopify's Dawn theme into a one-product GlowForm store from Lovable mockups, the logo files and product photos. The homepage and product page share one buy box so prices stay in sync. | Claude spotted "100% Whey Protein Isolate" printed on an AI-generated product mockup, which would have been a disaster for a no-whey brand, and cropped it out. | The phone layout was wider than the screen because a hidden screen-reader label escaped its card; a custom element also ignored its spacing until made block-level. |
| 12/01 | 7:23 PM | 8:13 PM | 50 | Normal | Home (Remote) | 4 | Building | Applied the brand design spec (exact colors, fonts, type scale) and the handoff doc's pricing and copy rules. Moved the code to a new private repo because a fork of a public repo can't be made private. | Prices felt harsh; switching them to the sans font with a small raised "$" and no ".00" made them read much softer. | Theme Check failed with "Resource not accessible by integration": new repos give GitHub Actions read-only access until the workflow asks for `checks: write`. |
| 12/01 | 8:13 PM | 10:00 PM | 107 | Normal | Home (Remote) | 5 | New Feature | Added the Learn guide, a clean footer, policy text, the full Supplement Facts panel and small halo/sparkle brand details. Then made the buy box the homepage hero so Add to Cart shows on page load on every device. | Claude measured exactly where Add to Cart lands on 8 real device sizes and tuned the layout until it was visible on load everywhere. | The halo ring around the hero product looked tacky and the ring bullets read like wedding rings, so both were replaced with brand sparkles. |
| 12/03 | 5:45 PM | 6:05 PM | 20 | Normal | Home (Remote) | 3 | Documentation | Added CLAUDE.md, PLAN.md and this log for the TCSS 490 extra-credit artifact, built from the real commit history. | | |
