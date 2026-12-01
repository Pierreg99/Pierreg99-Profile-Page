# CRYO Ultra Fusion — Command Center

![Command-Center-Schema](../../assets/command-center.svg)

[Portfolio](https://pierreg99.github.io/Pierreg99-Profile-Page/) · [Command Center](https://pierreg99.github.io/Pierreg99-Profile-Page/command-center/) · [English guide](../en/ULTRA-FUSION-EN.md)

## Funktionsumfang

| Modul | Vertrag |
| --- | --- |
| Kennzahlen | Originale, Forks, archivierte Einträge und gemeldete Sprachen aus dem versionierten öffentlichen Inventar |
| Domänenkarte | Anzahl der Projekte je Kategorie, keine Kompetenzbewertungen |
| Katalog | Kombinierbare Suche, Repository-Typ und Domäne, zurücksetzbar |
| Vergleich | Zwei Projekte auswählen, identische Auswahl wird nicht dupliziert |
| Belege | GitHub-Quellcode, JSON-Inventar, Forschungsarchiv |
| Barrierefreiheit | Native Bedienelemente, Beschriftungen, Fokus, Statusmeldungen und responsives Layout |

## Architektur

Öffentliches Inventar → Anreicherung → reine Kennzahlenfunktionen → statisches HTML → optionale Browserinteraktion.

Die neue Route verwendet den vorhandenen Build, die Sprachumschaltung und Design-Tokens. Ohne JavaScript bleiben sämtliche Projektkarten lesbar. Keine neuen Laufzeitabhängigkeiten und kein Tracking. Quellcode-Links werden aus validierten Repository-Namen gebildet.

## 20 Phasen

| Phasen | Abnahmekriterien |
| --- | --- |
| 01–04 Analyse, Inventar, Architektur, Tokens | Ausgangsrevision festhalten und Datenvertrag erhalten |
| 05–08 Hero, Kennzahlen, Domänen, Karten | Gemeinsames öffentliches Inventar |
| 09–12 Suche, Typ, Reset, Vergleich | Filter kombinieren, Auswahl bei Sprachwechsel erhalten |
| 13–16 Navigation, Responsive Design, Dokumentation, README | Lokale Links und Medien auflösbar |
| 17–20 Unit-Tests, Browser-Tests, CI, Deployment | Prüfungen vor Merge; Pages nach Deployment prüfen |

Die Phasen beschreiben Abnahmekriterien und sind kein Nachweis für erfolgreich ausgeführte CI oder Veröffentlichung. Prüfungen: `npm run check` und `npm run test:browser`. Rücknahme durch Revert des Release-Commits. Daten nur über den vorhandenen, autorisierten Sync aktualisieren.

## Grenzen

Repository-Metadaten belegen weder Produktionsreife noch Qualität, Sicherheit, Kompetenz oder kommerziellen Erfolg. Das Dashboard basiert auf dem versionierten öffentlichen Datenstand und fragt keine privaten Repositories ab.
