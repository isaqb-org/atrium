# Find an accredited training

Status: collection, 2026-11-27. Taken over and shortened from the previous
atrium requirements (worktree `wt-atrium-dr038`, UC-003). Use case, Must.

A certification prospect filters all published dates of accredited
trainings, compares them and follows the provider's booking link. atrium
never books.

## Main flow

1. The prospect opens the training finder, without login.
2. atrium shows all upcoming dates of all accredited providers, the hit
   count and the filters.
3. The prospect sets filters. List and hit count update at once.
4. atrium lists the matching dates by the rules below.
5. The prospect opens a date and sees zero to three trainers, the provider
   (logo, name, description, link to the provider page) and the booking link.
6. The booking link opens the provider's page in a new tab. The finder keeps
   its filters. Booking and payment happen at the provider.

## Filters

All filters are optional and combine with AND. Several values in one filter
combine with OR. Each set filter is visible and can be removed on its own.

| Filter | Rule | Priority |
| :-- | :-- | :-- |
| Level | Foundation, Advanced. Expert Level has no trainings and is no filter value. | Must |
| Module | Only modules with upcoming dates, each with its count. Depends on the level, and choosing a module sets the level. Can be passed in preset. | Must |
| Training format | Classroom, online, eLearning, hybrid. | Must |
| Language | The language the training is held in. | Must |
| Country, city | City lists only cities of the chosen country that have dates. Hybrid counts as classroom. If "online" is also chosen, online dates stay visible. | Must |
| Period | The start lies in the period. eLearning with an availability window matches if the window overlaps. | Must |
| Provider | Alphabetical, no emphasis, each with its count. Never preset. | Should |
| Trainer | Alphabetical. Finds every date that names the trainer, across providers. | Should |

## Rules

- Order: grouped by month, then by start date, then by provider ID. The
  order is fixed, never random. eLearning without a start date goes into a
  last group, "eLearning, available any time".
- No date is shown larger, coloured or otherwise preferred. No paid
  placement.
- A list entry shows module, level, start and end, training format,
  language, place (city and country, "online", or both for hybrid) and
  provider. Online dates show time and time zone. No prices, no availability.
- A date disappears after its end date. Dates of providers without a valid
  accreditation do not appear.
- The provider is responsible for its booking link. atrium does not check it.
- The provider page lists that provider's upcoming dates in the same form,
  with a note that it is not the provider's official site.

## Alternatives

- No date matches all filters: atrium says "No dates for …" and names every
  set filter in plain words. The prospect removes single filters. If the
  module has no dates at all, the note links the module page and the
  provider list.
- Many matches: the prospect narrows down further.
- The published date list is out of date: atrium says so. Not worked out
  yet.

Open: when an accreditation ends.
