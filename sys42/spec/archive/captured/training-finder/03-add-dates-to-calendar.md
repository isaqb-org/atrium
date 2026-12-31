# Story: add training dates to the calendar

Parent: find an accredited training, A4. Priority: should.

**As** a certification prospect **I want** to add a training date to my
calendar, **so that** I can check it against my schedule without keeping
atrium open.

**Acceptance criteria.**
- Given I look at a training date, when I choose "Add to calendar", then I
  get an ICS file with title (module and provider), location or "online",
  and the booking link in the description.
- Given the training date has a first and a last day, when I add it, then it
  appears as one all-day entry from the first to the last day, both
  included. It has no times, because the training data holds none.
- Given an eLearning date has only an availability period, when I add it,
  then it appears as an all-day span with the note "any time within this
  period".
- Given I open the ICS file in a common calendar (Apple, Google, Outlook),
  when it is imported, then title, days, location and booking link are
  correct. One file format serves all of them.

Origin: short version of FR-002 from the earlier isaqb-atrium wiki,
2026-11-25.
