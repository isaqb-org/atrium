# noch Fragen zu DIWAN + atrium, Content-Repository

Email of 2026-12-11 from GernotS to the DIWAN team (SönkeM, AlexanderL), copy to atrium@isaqb.org, MischaS, MichaelS and GerritB. Copied on 2026-12-16 from the `.eml` file; email addresses and full last names in the header are left out.

Hoi DIWAN-Team,

also - hiermit festgehalten:

* DIWAN -> UI/App für provider-self-service von Trainingsterminen (kommt oft vor, 1000+ Termine pro Jahr)

* atrium -> UI/App für self-service von Anbieter- und Academic-Partner Profilen (kommt nur selten vor, low traffic)

Mit Gerrit abgesprochen ist, dass wir den Content von atrium (also zuerst: isaqb.org <https://isaqb.org/>) ein einem git-Repo auf Forgejo hosten,
unserer eigenen git-Instanz. Das hat den Vorteil, dass wir vollständige Kontrolle über Build-Pipeline(s) haben.

Eine mögliche Konsequenz für DIWAN ist es, eure Trainingsdaten ebenfalls in ein Forgejo Repo zu pushen
(also nach jeder erfolgten Änderung commit/push dort zu triggern).

Wir lassen die Dokumentation von atrium auf GitHub, dort liegen insb. die Anforderungen und Entscheidungen,
öffentlich und max transparent.
Lediglich prüfungsrelevante Informationen (etwa: die internen Host-Infos für sensible Daten) bleiben aussen vor.

Anmerkungen dazu?

vG
Gernot
