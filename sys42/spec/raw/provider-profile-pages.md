# Provider-profile pages

Note written by Claude on 2026-12-16 at Gernot Starke's request. Sources: [atrium issue 21](https://github.com/isaqb-org/atrium/issues/21) with its [attribute comment](https://github.com/isaqb-org/atrium/issues/21#issuecomment-7565883601), and the live page of [Heise Medien](https://www.isaqb.org/isaqbproviders/heise-medien-gmbh-co-kg/), read on 2026-12-16.

## We need these pages

atrium needs a provider-profile page for every accredited training provider, as isaqb.org has today (66 profiles in the snapshot of 2026-12-08). This note is the basis for a concise, short description of the "provider-profile requirements".

## What a page shows today

The Heise Medien page shows:

- name and logo
- a description of the provider and its trainings
- postal address, phone, email and a link to the provider's website
- training formats (classroom, online/remote)
- the provider's training dates (level, course, date, location, language)
- a link back to the list of all providers

## Data

The attribute comment on issue 21 is the reference for types, value ranges and how often each attribute is filled. In short:

- **Maintained for the provider:** name, description, logo with alt text, postal address, phone, email, website, social media links, training formats, locations (country and city).
- **Set by iSAQB after accreditation:** accredited CPSA trainings.
- **Derived or set by the system:** URL slug, short description, last-modified date.
- **From the training finder, not part of the profile:** training dates.

## Self-service

Training providers shall be able to create (new providers) and update their profiles with all required data and metadata. The application sits behind the standard authentication (Keycloak, LDAP).
