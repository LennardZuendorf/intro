---
type: decision
updated: 2026-12-18
---

# Monorepo in the profile repo

**Decision:** the monorepo lives in `LennardZuendorf/LennardZuendorf`, the GitHub profile repo.
Its root `README.md` stays the profile README and is generated from the project catalogue;
development docs move to `docs/`. `LennardZuendorf/intro` is archived after the move.
**Why:** one place for everything public about the person: the profile, the personal site and the
indie dev site share one catalogue, so they never disagree (today the profile says DIB Travel while
the site still has a placeholder).
**Instead of:** keep `intro` and push a generated README into the profile repo; edit the profile by hand.
**Cost:** visitors to the profile repo see site code; the root README cannot hold developer docs.
**Move:** bring `intro`'s history in as-is (merge of unrelated histories, profile files kept),
transfer open issues, re-point both Vercel projects, then archive `intro`.
