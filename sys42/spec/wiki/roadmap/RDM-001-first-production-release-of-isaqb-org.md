---
id: RDM-001
type: roadmap-entry
title: First production release of isaqb.org
status: draft
created: 2026-12-22
updated: 2027-01-01
sources: ["[[SRC-037-roadmap-first-production-release-of-isaqb-org]]", "[[SRC-038-login-on-the-public-site]]", "[[SRC-043-topic-tags-for-blog-posts]]", "[[SRC-045-one-vocabulary-for-the-names-on-the-site]]", "[[SRC-049-find-an-accredited-training]]", "[[SRC-051-add-training-dates-to-the-calendar]]", "[[SRC-053-check-training-dates-by-rules]]", "[[SRC-054-clear-up-dubious-training-dates]]", "[[SRC-056-easter-egg-in-the-site-search-the-game-credit-crunch]]", "[[SRC-063-usage-statistics-without-cookies]]", "[[SRC-066-search-aliases-other-words-visitors-use]]", "[[SRC-067-how-filtering-in-the-training-finder-stays-fast]]", "[[SRC-069-partners-page]]", "[[SRC-070-no-literature-page]]", "[[SRC-071-events-page]]", "[[SRC-073-context-notes]]", "[[SRC-075-internationalisation-i18n]]"]
related: ["[[FR-001-site-search]]", "[[RDM-002-first-version-of-the-provider-profile-self-service]]", "[[RDM-003-complete-site-search]]", "[[CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner]]", "[[DR-002-build-the-isaqb-org-site-with-astro]]", "[[GOAL-005-multilingual-platform]]", "[[DT-020-training-date]]", "[[DT-026-diwan]]", "[[ISS-013-how-does-atrium-get-the-training-data-from-diwan]]", "[[RDM-006-curriculum-pages-and-certification-body-maintenance]]", "[[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]]", "[[ISS-027-what-do-the-automated-tests-in-the-build-check]]", "[[ISS-028-how-long-do-the-old-addresses-redirect]]", "[[ISS-029-which-server-answers-with-the-redirects]]", "[[ISS-030-what-does-the-login-page-offer-each-group]]", "[[ISS-031-which-special-addresses-does-isaqb-org-need]]", "[[ISS-032-how-does-the-search-handle-incomplete-input-and-weigh-result]]", "[[ISS-033-who-translates-content-that-is-missing-in-german]]", "[[ISS-034-who-decides-whether-the-first-release-goes-ahead]]", "[[DT-045-topic-tag]]", "[[FR-039-tag-articles-from-one-list]]", "[[FR-040-show-the-topic-tags-of-an-article]]", "[[DT-047-site-vocabulary]]", "[[FR-047-use-one-name-for-each-part-of-the-site]]", "[[FR-059-find-a-small-game-in-the-search]]", "[[FR-064-count-the-visits-without-cookies]]", "[[ISS-049-may-isaqb-org-count-visits-without-consent]]", "[[ISS-050-who-looks-after-google-search-console-for-isaqb-org]]", "[[DT-054-search-alias]]", "[[BB-002-training-finder]]"]
tags: [roadmap-entry]
kind: release
release-key: "isaqb-org-1.0"
target-date: "2027-01-09"
responsible: "[[STK-012-product-owner]]"
targets:
  - { to: "[[FR-002-show-results-while-typing]]" }
  - { to: "[[FR-003-show-all-results-on-a-results-page]]" }
  - { to: "[[FR-004-rank-and-group-results]]" }
  - { to: "[[FR-005-tolerate-typos-and-spellings]]" }
  - { to: "[[FR-068-find-a-page-by-an-alias]]" }
  - { to: "[[FR-007-search-all-public-content]]" }
  - { to: "[[FR-008-operate-the-search-by-keyboard]]" }
  - { to: "[[FR-015-show-the-public-provider-page]]" }
  - { to: "[[FR-016-find-the-right-contact-for-a-concern]]" }
  - { to: "[[FR-018-show-the-public-certification-body-page]]" }
  - { to: "[[FR-020-show-the-list-of-certification-bodies]]" }
  - { to: "[[FR-021-offer-a-downloads-page-for-documents]]" }
  - { to: "[[FR-022-keep-today-s-download-links-working]]" }
  - { to: "[[FR-023-answer-frequent-questions-on-pages-of-their-own]]" }
  - { to: "[[FR-031-keep-today-s-page-addresses-urls-working]]" }
  - { to: "[[FR-032-log-in-from-every-page]]" }
  - { to: "[[FR-033-show-the-services-an-account-may-use]]" }
  - { to: "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]" }
  - { to: "[[FR-053-find-an-accredited-training]]" }
  - { to: "[[FR-054-share-the-search-as-a-link]]" }
  - { to: "[[FR-055-add-a-training-date-to-the-calendar]]" }
  - { to: "[[FR-056-use-the-finder-s-filters-on-small-screens]]" }
  - { to: "[[FR-057-check-training-dates-by-rules]]" }
  - { to: "[[FR-058-clear-up-dubious-training-dates]]" }
  - { to: "[[FR-064-count-the-visits-without-cookies]]" }
  - { to: "[[FR-069-show-both-kinds-of-partner-on-one-page]]" }
  - { to: "[[FR-070-show-the-list-of-academic-partners]]" }
  - { to: "[[FR-071-show-the-public-academic-partner-page]]" }
  - { to: "[[FR-072-point-to-the-curricula-instead-of-recommending-books]]" }
  - { to: "[[FR-073-show-upcoming-and-past-events]]" }
  - { to: "[[FR-076-switch-the-language-on-every-page]]" }
  - { to: "[[FR-077-show-untranslated-text-in-english-with-a-note]]" }
uses: []
---

# First production release of isaqb.org

**Deliverable.** The new isaqb.org, built with Astro ([[DR-002-build-the-isaqb-org-site-with-astro|DR-002]]), replaces today's site at www.isaqb.org.

**Contains.**
- All news, blog posts, provider profiles and academic partners of today's site, in German and English. Content that exists only in English is not translated for this release ([[ISS-033-who-translates-content-that-is-missing-in-german|ISS-033]]). It is shown in English with a note ([[FR-077-show-untranslated-text-in-english-with-a-note|FR-077]]).
- The language switcher on every page ([[FR-076-switch-the-language-on-every-page|FR-076]]).
- The page on both kinds of partner ([[FR-069-show-both-kinds-of-partner-on-one-page|FR-069]]), the list of academic partners ([[FR-070-show-the-list-of-academic-partners|FR-070]]) and a page for each of them ([[FR-071-show-the-public-academic-partner-page|FR-071]]).
- The events page with upcoming and past [[DT-055-event|events]] ([[FR-073-show-upcoming-and-past-events|FR-073]]).
- Pages for the certification bodies and their list, the contact page, the downloads page and the FAQ, which also replaces today's literature page ([[FR-072-point-to-the-curricula-instead-of-recommending-books|FR-072]]). Curriculum pages follow with [[RDM-006-curriculum-pages-and-certification-body-maintenance|RDM-006]].
- The [[FR-001-site-search|site search]] with popup, results page, grouping, typo tolerance, a first list of [[DT-054-search-alias|search aliases]] ([[FR-068-find-a-page-by-an-alias|FR-068]]) and keyboard use. The release does not wait for the aliases ([[SRC-066-search-aliases-other-words-visitors-use#Closing round|SRC-066, Q1]]). The search also finds a word by its beginning ([atrium#51](https://github.com/isaqb-org/atrium/issues/51)). The rest follows with [[RDM-003-complete-site-search|RDM-003]].
- All redirects from today's page addresses and download links, for a grace period ([[ISS-028-how-long-do-the-old-addresses-redirect|ISS-028]]).
- A login page, reached through the hamburger menu of the top navigation. It uses Keycloak ([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap|CON-003]]) and shows each account its services ([[FR-032-log-in-from-every-page|FR-032]], [[FR-033-show-the-services-an-account-may-use|FR-033]], [[ISS-030-what-does-the-login-page-offer-each-group|ISS-030]]).
- Special addresses such as `/brand`, `/imprint`, `/privacy`, `/terms` and `/.well-known/security.txt` ([[ISS-031-which-special-addresses-does-isaqb-org-need|ISS-031]]).
- The [[DT-028-training-finder|training finder]] ([[FR-053-find-an-accredited-training|FR-053]]) without its trainer filter and without eLearning, with the search as a link ([[FR-054-share-the-search-as-a-link|FR-054]]), "Add to calendar" ([[FR-055-add-a-training-date-to-the-calendar|FR-055]]) and filters for small screens ([[FR-056-use-the-finder-s-filters-on-small-screens|FR-056]]).
- An interim app in which [[DT-016-training-provider|training providers]] maintain their [[DT-020-training-date|training dates]] until [[DT-026-diwan|DIWAN]] is live. It stores them in SQLite ([[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live|FR-034]]), checks them by rules ([[FR-057-check-training-dates-by-rules|FR-057]]) and shows the [[STK-016-training-dates-admin|training dates admin]] the dubious ones ([[FR-058-clear-up-dubious-training-dates|FR-058]]). More requirements are collected in [atrium#52](https://github.com/isaqb-org/atrium/issues/52), its interface to DIWAN is open ([[ISS-013-how-does-atrium-get-the-training-data-from-diwan|ISS-013]]).
- The visit counter, without cookies ([[FR-064-count-the-visits-without-cookies|FR-064]]). The site starts with it even if the data protection officer has not answered yet ([[ISS-049-may-isaqb-org-count-visits-without-consent|ISS-049]]).

**If the interim app is late.** The release does not wait for it. The site then shows the training dates from a static data file, filled from today's site on 2027-01-07, and changes are entered by hand.

**On the way to the release.**

- **2026-12-22, done:** Proof of concept on iSAQB's infrastructure with parts of today's site.
- **Done:** Proof of concept for capturing today's isaqb.org, German and English content.
- **2027-01-04:** The layout prototype runs on isaqb.dev, the test environment, with a fully automated build and deployment.
- **2027-01-05:** Automated tests run in that build and check at least all internal links ([[ISS-027-what-do-the-automated-tests-in-the-build-check|ISS-027]], [atrium#57](https://github.com/isaqb-org/atrium/issues/57)).
- **2027-01-07:** Final import of the content of today's site. From then on nobody edits today's site. The automated tests run again ([atrium#35](https://github.com/isaqb-org/atrium/issues/35)).
- **Before the release:** The old addresses that need a redirect are collected ([[ISS-028-how-long-do-the-old-addresses-redirect|ISS-028]], [atrium#16](https://github.com/isaqb-org/atrium/issues/16)).
- **Before the release:** Proof of concept for the redirects: a container with Caddy and the redirect rules ([atrium#49](https://github.com/isaqb-org/atrium/issues/49)).
- **Before the release:** Login page, needed by the interim app for training dates ([[ISS-030-what-does-the-login-page-offer-each-group|ISS-030]], [atrium#58](https://github.com/isaqb-org/atrium/issues/58)).
- **Before the release:** Fuzzy search ([[ISS-032-how-does-the-search-handle-incomplete-input-and-weigh-result|ISS-032]], [atrium#51](https://github.com/isaqb-org/atrium/issues/51)).
- **Before the release:** Special addresses ([[ISS-031-which-special-addresses-does-isaqb-org-need|ISS-031]], [atrium#59](https://github.com/isaqb-org/atrium/issues/59)).
- **Before the release:** Filtering in the [[BB-002-training-finder|training finder]] is measured once each in Safari and Firefox ([[SRC-067-how-filtering-in-the-training-finder-stays-fast#Closing round|SRC-067, Q3]]).
- **Before the final import:** The list of [[DT-045-topic-tag|topic tags]] and a table that assigns them to every existing blog post are written and reviewed ([atrium#74](https://github.com/isaqb-org/atrium/issues/74)).
- **Before the final import and the German review:** The menu, the page titles and the search take their names from the [[DT-047-site-vocabulary|site vocabulary]] ([[FR-047-use-one-name-for-each-part-of-the-site|FR-047]], [atrium#93](https://github.com/isaqb-org/atrium/issues/93)). The release does not wait for this ([[SRC-045-one-vocabulary-for-the-names-on-the-site#Closing round|SRC-045, Q1]]).
- **Before the release, if time allows:** The small game in the search ([[FR-059-find-a-small-game-in-the-search|FR-059]]). The release does not wait for this.
- **After the final import, if time allows:** A script writes the new topic tags into the blog posts, and the site shows them ([[FR-039-tag-articles-from-one-list|FR-039]], [[FR-040-show-the-topic-tags-of-an-article|FR-040]]). The release does not wait for this.
- **2027-01-09:** Release. At least two of the [[STK-012-product-owner|product owners]] decide together with the [[STK-011-executive-board|executive board]] and GerritB whether it goes ahead ([[ISS-034-who-decides-whether-the-first-release-goes-ahead|ISS-034]]).
