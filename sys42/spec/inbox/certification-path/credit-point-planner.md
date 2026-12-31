# Credit point planner

Status: idea from the layout round, 2026-12-17. Built in the clickable
prototype, on the page "Your way to the certificate". Not yet confirmed as a
requirement. Proposed priority: could.

**As** a certification prospect with a Foundation Level certificate **I want**
to tick the Advanced Level modules I have done or plan to do, **so that** I
see whether they are enough to register for the Advanced Level exam.

Serves the objective "clear path to certification". Belongs to "understand
the certification requirements".

**Acceptance criteria.**
- Given the planner, when it opens, then it lists every Advanced Level module
  alphabetically, with its credit points per competence area, and none is
  preselected.
- Given I tick or untick a module, then the total and the points per
  competence area update at once.
- Given the total is below 70, or one area is below 10, then the planner
  names what is missing, for example "10 points in total, 10 methodical".
- Given at least 70 points and at least 10 in each area, then the planner
  says that the points are enough to register for the exam. It does not say
  that the person is admitted: the exam has further requirements.
- Given JavaScript is off, then the modules and their credit points still
  show as a list.
- The planner works by keyboard alone and on a phone.
- The planner needs no login and sends no choice to a server.

**Open.**
- "Credit point" has no definition in the wiki yet (ISS-006). Settle it in the
  same capture.
- Where do the credit points per module come from, so that they exist in one
  place only? iSAQB may revalue them every 12 months.
- Which value counts when a module was revalued after the training?
- Should the choice survive a later visit, or be shareable as a link?
