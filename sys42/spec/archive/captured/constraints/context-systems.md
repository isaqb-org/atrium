## context diagram

we need a context diagram for atrium.

Neighbours are at least:

* DIWAN (for training data)
* LDAP 
  * for authentication, eg for provider self service
  * for information about accredited trainings (the self service might notify the provider during data updates that trainings they entered are not accredited in LDAP)
* Mailserver
  * e.g. for newsletter registrations workflow
  * e.g. to notify training providers of accreditation changes
* Map-Provider (optional)
  * academic partners required a geo-referencing or geo-location. In a future release, we would need map data
* Plausible as visitor-count and analytics provider
* public.isaqb.org (for public documents like curricula or mock-exams or similar)
