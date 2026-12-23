---
description: Draft the next entry from the content calendar and open a pull request
---

Draft the next due entry from `content/calendar.json`, following the rules in `docs/CONTENT-PLAN.md`.

1. Run `node scripts/next-entry.mjs` to get the entry. If it names an alternative ("X or Y"), pick the better-documented one. If the subject cannot be verified, say so and choose the next reserve instead.
2. Research with web search and official pages. Confirm it exists. Collect only facts you can attach to a named source. Prefer two sources for headline figures. State uncertainty and conflicting figures on the page. Never invent numbers, dates or counts.
3. Set `published` to the entry's calendar date. If the calendar entry has a `slug`, use it as the file name. Add the slug to the right part of the city in `src/data/city-parts.mjs` (studies or tools list).
4. Match the format of an existing entry (case study: `src/content/case-studies/*.md`; tool: `src/content/tools/*.md`) and the schema in `src/content.config.ts`. Include a "Sources" section with links. Do not add `citedBy`.
5. Case study photo: run `node scripts/commons-photo.mjs search "<query>"`, look at candidates on Commons, then `get "<File:Title>" <name>`. Add the printed frontmatter lines (write an accurate `imageAlt`).
6. Tools: pick `license` from the enum honestly (`Proprietary-Free` means free to use, not open source). Use the tool's own page as `homepage`. Set `startWith` from what the tool's own page says you need for a first result: `place` (a place name or area is enough), `city` (maps, GIS layers or city-wide data) or `site` (detailed site measurements).
7. Run `npm run og` (regenerates the share images that must be committed), then `npm run build`, and fix errors. Run `node scripts/social-drafts.mjs <new file>` to confirm it works.
8. Create a branch `entry/<slug>`, commit (do NOT add a Co-Authored-By line: the owner's global rule forbids it), push, and open a pull request using the template. In the PR body, list each headline figure with its source URL and anything you could not verify.
9. Do NOT merge and do NOT add a `publish:` label. The owner reviews, then labels the PR `publish:<date>` to release it on schedule.
