---
id: SRC-048
type: source
title: Statistics in atrium
status: captured
created: 2026-12-30
updated: 2026-12-30
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/statistics-in-atrium.md"
captured: 2026-12-30
sha256: beea6d9ef58e52441d347dfeaba623599cda5be989e350e532453c7f815b1a6e
captured-pages: ["[[FR-036-show-the-usage-statistics-after-the-login]]", "[[EIF-006-visitor-statistics-service]]", "[[CTX-001-atrium-context]]", "[[FR-033-show-the-services-an-account-may-use]]", "[[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible]]", "[[ISS-044-how-does-the-server-keep-the-statistics-page-and-its-shared]]"]
---

# Statistics in atrium

Note: the page "Usage statistics" shows Plausible's own dashboards, embedded behind the login, instead of numbers that atrium fetches.

## Closing round
1. Does the embedded dashboard replace the resolution of [[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible|ISS-038]]? → Yes. The Issue stays resolved.
2. Does the choice get a decision record of its own? → No, ISS-038 is enough: it shapes one page and is cheap to reverse.
3. Which websites does the page cover? → iSAQB's websites, first isaqb.org and public.isaqb.org. Others follow when someone needs their numbers. The product owner creates the shared links. The ban on clicks per provider applies to every dashboard.
4. May the statistics page load its dashboards from plausible.io? → Yes, this page only. For the public pages it stays open whether script and requests run through isaqb.org.
5. Does the privacy policy mention this? → Yes, it says that the statistics page loads its dashboards from plausible.io.
6. May the tile "Usage statistics" be open in the test version? → Yes, until the login is enforced.

## Decisions in the opening round
- Who may see the statistics? → Only accounts with the permission "may see usage statistics", not every account that is logged in.
- May they see the clicks per training provider? → No, only the total. The site reports a click to a provider to Plausible without the target address.
- What applies to a shared link that someone passes on? → The atrium page never opens without the permission. That a copied Plausible link works for everybody is an accepted risk. A link is replaced once a leak is known.
- Where do the shared links live? → The wiki sets only the requirement: nobody without the permission can read them, not even in the site repository. The solution is open, see [[ISS-044-how-does-the-server-keep-the-statistics-page-and-its-shared|ISS-044]]. The links in use today are replaced when the login is enforced. Until then the page may be open.
- Does FR-036 keep its list of six numbers? → Yes, all six. Plausible's dashboard has to answer them, if necessary with a filter.
