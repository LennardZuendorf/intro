---
type: platform
updated: 2026-12-23
---

# Release per app (proposal)

**Status: proposal.** Decide in M1 before the second app exists.

## Today

`.github/workflows/release.yml` exists but has never run; Vercel still deploys `main` to production.
Intended: `main` is staging (Vercel preview). Publishing a GitHub Release checks
that the tag is on `main` and force-moves the `production` branch to it; Vercel deploys `production`.
One app; the `production` branch does not exist yet.

## Proposal

- **Tags name the app:** `intro@1.4.0`, `ignitr@0.3.0`. Each app versions on its own (intro rarely, ignitr often).
- **One branch per app:** `production-intro` and `production-ignitr`. Each Vercel project uses its own
  branch as production ([Vercel projects](vercel-projects.md)), so an ignitr release never redeploys zuendorf.me.
- **Workflow:** same trigger (`release: published`, manual `ref` input). A step parses the app from the tag
  (`${tag%%@*}`), rejects unknown apps, checks the commit is on `main`, then pushes `HEAD` to
  `production-<app>`.

```yaml
- name: Pick the app from the tag
  run: |
    tag='${{ github.event.release.tag_name || inputs.ref }}'
    app="${tag%%@*}"
    case "$app" in intro|ignitr) ;; *) echo "unknown app in $tag"; exit 1;; esac
    echo "APP=$app" >> "$GITHUB_ENV"
- run: git push --force origin HEAD:refs/heads/production-$APP
```

- **Changelog:** the GitHub Release notes are the changelog; generate them with
  `--notes-start-tag` set to the previous tag of the same app and paths filtered to the app and packages.
  ignitr.dev may show its latest release notes per product later (out of scope).

## Migration

1. In M1: create `production-intro`, make it the zuendorf.me project's production branch, update the workflow.
2. Existing plain tags (if any) stay; new releases use `intro@x.y.z`.
3. In M4: add `production-ignitr` with the first `ignitr@0.1.0` release.

## Alternatives

- Keep one `production` branch for both: simpler, but every release redeploys both sites
  (the ignored build step only helps when the app's files did not change).
- Changesets: adds per-package versioning; heavier than two apps need.
