---
id: SRC-049
type: source
title: Find an accredited training
status: captured
created: 2026-12-31
updated: 2026-12-31
tags: [source]
source-type: document
origin: "sys42/spec/archive/captured/training-finder/01-find-accredited-training.md"
captured: 2026-12-31
sha256: 42e704462caedaa46cdbad3f47582085d7f0ade3b6fc6000ad89833bc9e7ca4a
captured-pages: ["[[FR-053-find-an-accredited-training]]", "[[QR-010-the-training-finder-keeps-up-with-filtering]]", "[[DT-028-training-finder]]", "[[RDM-001-first-production-release-of-isaqb-org]]", "[[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited]]", "[[FR-034-maintain-training-dates-in-atrium-until-diwan-goes-live]]"]
---

# Find an accredited training

Use case: a certification prospect finds a training date in the training finder and gets to the provider's booking page.

## Closing round
1. What happens to the two older versions of this note and of the note on small screens? → Both are deleted from the inbox.
2. Do dates of providers without a valid accreditation appear? → No. How atrium checks this is open, see [[ISS-046-how-does-atrium-check-that-a-training-date-is-accredited]].
3. What does the finder show when its data is out of date? → A line above the list always names the date of the data.
4. Which training formats does the first release cover? → Classroom, online and hybrid. eLearning is deferred.

## Decisions in the opening round
- Only the provider filter takes several values, tag-style and combined with OR. All other filters take one value.
- The filter "period" becomes "month": one list with month and year, up to 18 months ahead.
- "Place" becomes "Location", with separate filters for country and city.
- A chosen country or city hides online and eLearning dates. With training format "online" or "eLearning", both filters are switched off.
- There is no separate view of a single training date. The list entry holds everything.
- The finder is part of the first release, with the provider filter. The trainer filter and trainer names follow later.
