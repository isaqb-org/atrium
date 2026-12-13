# Motion can be paused and disabled

Status: collection, 2026-11-27. Taken over and shortened from the previous
atrium requirements (worktree `wt-atrium-dr038`, QR-027). Must.

Wherever atrium moves content on its own, such as the partner logo marquee
on the start page:

- Any motion that lasts longer than 5 seconds has a visible control to stop
  it, reachable by keyboard (WCAG 2.2.2, level A).
- With "reduce motion" set in the operating system (`prefers-reduced-motion`),
  nothing moves on any page. The content is then shown complete and static.

Helps visitors with balance or attention disorders and screen reader users.
WCAG AA does not require the reduced-motion part. Costs nothing as long as
nothing moves.
