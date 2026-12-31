# Story: clear up dubious training dates

Related: story 05. Priority: must.

**As** a training dates admin **I want** to see all dubious training dates of
all providers, **so that** I can clear them up without searching the whole
list by hand.

**Acceptance criteria.**
- Given a published date breaks any rule, then it counts as dubious, and I
  can filter the dates of all providers for it.
- Given a dubious date, then I see which rule it breaks and, for R3 and R4,
  which other date is involved.
- Given I have looked at a warning and the dates are right, when I mark it as
  checked, then it no longer counts as dubious until one of the dates
  changes.
- Given a dubious date is wrong, then I can correct or remove it on behalf of
  the provider.
- atrium never removes a published date on its own.

The role is held by the product owners, support and probably others, such as
members of the editorial team.

Origin: email from the executive board, 2026-12-30, and the discussion of it.
