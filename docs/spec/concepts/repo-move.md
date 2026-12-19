---
type: concept
updated: 2026-12-19
---

# Repo move (M2 runbook)

Move this repo into `LennardZuendorf/LennardZuendorf` ([decision](../decisions/monorepo-in-profile-repo.md))
without breaking the profile or zuendorf.me. Starts after M1, so the site already lives in `apps/intro`.

## Before

1. Freeze merges on `intro`; note open PRs and branches to carry over (close or rebase later).
2. List Vercel env vars, GitHub secrets, branch protection and the release workflow settings of `intro`.
3. Confirm the profile repo has no history worth special care (README, `img/`).

## Move

4. In a clone of the profile repo: `git remote add intro <intro url>`, `git fetch intro main`.
5. Move the profile files out of the way: `git mv README.md profile-README.md` (keep `img/`); commit.
6. `git merge --allow-unrelated-histories intro/main`. Conflicts are limited to `README.md`, `.gitignore`.
7. Resolve: the developer README goes to `docs/README.md`; `profile-README.md` becomes
   `scripts/readme/template.md` seed and `README.md` again (generator arrives in M3, see [profile README](profile-readme.md)).
8. Fix paths that assume the repo name (badges, links to `LennardZuendorf/intro` in docs and spec).
9. Push to a branch, open a PR in the profile repo, let CI pass, merge to `main`.

## Re-wire

10. Enable issues in the profile repo; transfer open issues from `intro` (GitHub "Transfer issue", same owner).
11. Copy secrets, recreate branch protection for `main` and `production`, check the release workflow runs.
12. Vercel: in the zuendorf.me project, change the Git repository to the profile repo, root `apps/intro`,
    production branch `production` ([Vercel projects](../platform/vercel-projects.md)). Deploy a preview, then a release.
13. Check the domain, analytics and speed insights still report for zuendorf.me.

## Close

14. Replace `intro`'s README with a pointer to the new repo; archive `LennardZuendorf/intro`.
15. Update the spec: tech hub paths, links to issues (new numbers), this runbook marked done.

## Rollback

Until step 14, `intro` is untouched: re-point the Vercel project back to `intro` and production
returns with the next deploy. The profile repo can revert the merge commit to restore the old profile.
