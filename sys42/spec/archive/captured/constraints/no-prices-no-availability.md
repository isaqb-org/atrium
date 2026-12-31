# No training prices, no availability

Status: collection, 2026-11-27. Taken over and shortened from the previous
atrium requirements (worktree `wt-atrium-dr038`, CON-004).

atrium never shows training prices or availability: no booking status, no
"seats left", "almost full", "fully booked" or "waiting list". This holds for
the training list, date details, provider pages, exports and every other
view.

Exception: the fees the iSAQB sets for the CPSA exams at Foundation, Advanced
and Expert Level.

- A training date has no price and no booking status in the data.
- Providers manage booking and seats in their own systems. atrium only links
  there via the booking URL.
- Providers cannot add prices or seats through free text either. The review
  checks this.

Reason: prices and availability would make providers comparable and favour
some of them, against provider neutrality. The exam fees are the same at
every certification body, so they do not touch the competition between
providers.
