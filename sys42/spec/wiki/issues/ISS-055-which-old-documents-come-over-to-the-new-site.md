---
id: ISS-055
type: issue
title: Which old documents come over to the new site?
status: resolved
created: 2027-01-02
updated: 2027-01-02
sources: ["[[SRC-077-decisions-of-the-product-owner-on-2027-01-02]]"]
related: ["[[FR-022-keep-today-s-download-links-working]]", "[[FR-031-keep-today-s-page-addresses-urls-working]]", "[[FR-021-offer-a-downloads-page-for-documents]]", "[[DT-039-site-repository]]", "[[EIF-001-public-isaqb-org]]", "[[FR-049-glossary-of-software-architecture-terms-on-the-site]]"]
tags: [issue]
severity: major
kind: question
category: content
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: 2027-01-02
---

# Which old documents come over to the new site?

**What's unresolved.** The new site does not hold 175 of the 210 documents of the former isaqb.org, and for 14 more it is not certain. Which of them the new site needs is not decided.

**Affects.** [[FR-022-keep-today-s-download-links-working|FR-022]], [[FR-021-offer-a-downloads-page-for-documents|FR-021]]

**Context / evidence.** [[FR-022-keep-today-s-download-links-working|FR-022]] sends the address of a document that no longer exists to the downloads page. The list of old addresses without a matching page names each of these documents ([[FR-031-keep-today-s-page-addresses-urls-working|FR-031]]). The former isaqb.org ends on 2027-01-07 ([[SRC-077-decisions-of-the-product-owner-on-2027-01-02|SRC-077]]). The question was put in the closing round of [[SRC-077-decisions-of-the-product-owner-on-2027-01-02#Closing round|SRC-077, Q6]] and got no answer.

The 175 addresses are 94 file names, because the English and the German media library of the former site list many files twice. Sorted by name on 2027-01-02:

- 41 names are curricula. The site links 35 of them on [[EIF-001-public-isaqb-org|public.isaqb.org]]. The other six are the Foundation Level curriculum in further languages, which public.isaqb.org holds too.
- 28 names are exam documents: exam rules, mock exams and the examination guide. The site links most of them on public.isaqb.org. No file was found there for the mock exam in Spanish and in Chinese.
- 8 names are the glossary as a PDF. public.isaqb.org holds it in German and English. No file was found there in Spanish, Italian, Portuguese, French and Chinese.
- 17 names are other documents. The site holds six of them under the name of another month, and public.isaqb.org holds the sample task of the Advanced Level in two languages. The site holds neither the info brochure of the Foundation Level in German and English nor four older files of the general flyer and of the application for personal membership. Three are test files.

**Options.**
1. Accept the state: each of these addresses leads to the downloads page.
2. The product owner goes through the list and names the documents to bring over, before the former site ends (recommended by the agent). After that day the files can no longer be fetched from it.

**Resolution.** Neither option as written: every document of the former isaqb.org is taken over. An exception is very rare and has a sound reason. A document counts as taken over when atrium or public.isaqb.org holds it and its old address leads to it ([[FR-022-keep-today-s-download-links-working|FR-022]]).

Decided with it:

- Curricula need no copy: public.isaqb.org holds them all.
- The mock exam in Spanish and Chinese is kept.
- The glossary as a PDF is not taken over: the site shows the glossary on pages of its own, from the glossary's data ([[FR-049-glossary-of-software-architecture-terms-on-the-site|FR-049]]).
- Three documents are saved in the [[DT-039-site-repository|site repository]], in a folder that the site does not publish, until someone has decided about each: the info brochure of the Foundation Level ([isaqb.org-site#167](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/167)), the older form of the application for personal membership ([isaqb.org-site#168](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/168)) and version 1.5 of the sample task of the Advanced Level ([isaqb.org-site#169](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/169)).
