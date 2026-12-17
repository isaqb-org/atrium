---
id: ISS-023
type: issue
title: Which language version does a link point to?
status: open
created: 2026-12-16
updated: 2026-12-16
sources: ["[[SRC-032-faq-page]]"]
related: ["[[GOAL-005-multilingual-platform]]", "[[DR-004-give-every-language-its-own-address-prefix-including-english]]", "[[FR-023-answer-frequent-questions-on-pages-of-their-own]]", "[[ISS-019-when-does-a-page-count-as-not-translated]]"]
tags: [issue]
severity: minor
kind: gap
category: requirements
raised-by: agent
owner: "[[STK-012-product-owner]]"
resolved: null
---

# Which language version does a link point to?

**What's unresolved.** When a page or document exists in several languages, no requirement says which version a link on an atrium page points to.

**Affects.** Every link between atrium pages and to documents, for example in [[FR-023-answer-frequent-questions-on-pages-of-their-own|FAQ entries]]. [[GOAL-005-multilingual-platform|GOAL-005]]'s fallback to English.

**Context / evidence.** Today's English FAQ on isaqb.org links the Advanced Level exam rules under a `/de/` path ([[SRC-032-faq-page|SRC-032]]). The human wants this rule settled for all of atrium together with the language rules, not in the FAQ alone ([[SRC-032-faq-page#Closing round|SRC-032, Q3]]). The i18n notes in the inbox are not captured yet.

**Options.**
1. A link points to the version in the page's language when one exists, otherwise to the English one. This matches GOAL-005's fallback (recommended by the agent).
2. A link always points to one fixed version chosen by its author.

**Resolution.** —
