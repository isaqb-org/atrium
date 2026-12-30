# File format for training dates: `trainings.v1.json`

- **Date:** 2026-12-30
- **Full description and to-do list:** [isaqb.org-site, issue 56](https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/56)
- **Concept:** [td-concept-v2.md](training-dates/td-concept-v2.md), chapter 3
- **Binding definition:** `src/lib/export.ts` in the [training dates self-service](https://forgejo.isaqb.org/atrium/training-dates-self-service)

Training dates reach isaqb.org through one JSON file. The self-service app delivers it now. DIWAN is to deliver the same
format later, so that only the address changes.

**One training date has:** `id`, `provider_id`, `cooperating_provider_ids` (0 to 3), `level`, `module`, `start`, `end`,
`duration_days`, `format`, `language`, `location`, `booking_url`, `trainer`, `updated_at`.

**Rules**

- Countries and languages are codes (`DE`, `de`). The site writes them, and the dates, in the language of the page.
- The file holds published dates only. A date without a booking link is left out.
- A breaking change gets a new version number and a new address.

**Status:** the app delivers the file. The site still reads its older format. Until it is changed, `make export-site` in the
app's repository converts the dates by hand.

**Open**

- Which LDAP attribute becomes the `provider_id`? For now it is the provider's address name on isaqb.org.
- 41 current dates have no booking link. Without one they would disappear from the training finder.
