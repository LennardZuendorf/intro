---
type: flow
updated: 2026-12-23
---

# Project lifecycle

How a project goes from idea to listed, and how it leaves. One source of facts:
[project catalogue](../concepts/project-catalogue.md).

## Listing

1. **Catalogue entry.** Add the project with status `idea`: name, slug, tagline, kind
   (product or tool), parent if a tool, repo. Nothing shows anywhere yet.
2. **ignitr.dev page as draft.** Write the landing page ([product](../concepts/ignitr-landing-page.md))
   or tool page ([tool](../concepts/ignitr-tool-page.md)). It renders on previews only.
3. **Preview.** Status `preview`: the page goes live with a "preview" badge, it appears on the
   [ignitr.dev index](../concepts/ignitr-index.md) and its subdomain short link starts working.
4. **Live.** Status `live` once it has an install line that works and a tagged release, or, for a hosted
   product, a public site.
5. **Story on zuendorf.me (optional).** Write the story (why, what was learned, role) in both
   languages and set it to published. The [switch](work-night-switch.md) now links story and product.
   Decision: [story here, product there](../decisions/story-here-product-there.md).
6. **Profile README.** Changing the catalogue regenerates the GitHub profile README; the check
   fails until the regenerated file is committed.
7. **Release.** The site with the change ships through the normal release of the app it touches.

## Changing

- A new version of the project only changes its catalogue facts (status, install line) and maybe
  its page; zuendorf.me changes only when the story does.

## Archiving

- Status `archived`: the ignitr.dev page stays with an "archived" badge and a note on what to
  use instead; the index moves it to the bottom section; the subdomain keeps redirecting.
- The zuendorf.me story stays, since it is proof of work, with an "archived" fact.
- The profile README drops archived projects.
- Removing a project entirely means deleting the entry and the page; its subdomain then falls
  to the unknown-subdomain rule ([subdomain redirect](subdomain-redirect.md)).
