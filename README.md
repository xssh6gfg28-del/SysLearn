# SysLearn

**Lernplattform für Systemadministratoren.** Eine installierbare Lern-App (PWA) für die Umschulung zum Fachinformatiker für Systemintegration. Sie läuft im Browser und lässt sich aufs Handy oder den PC installieren, danach funktioniert sie auch offline. Der Lernfortschritt bleibt lokal im Browser gespeichert, es gibt keinen Server und kein Konto.

Live: https://xssh6gfg28-del.github.io/wg1-quiz/

## Was drin ist

**Fächer**

| Fach | Inhalt |
|---|---|
| Netzwerke | OSI, Ethernet und WLAN, IPv4/Subnetting, IPv6, Routing, VLAN, IT-Sicherheit, VoIP |
| Hardware | Architektur, PC-Arbeitsplatz, Zahlensysteme, Strom, USV, Green IT, Backup, RAID |
| Service & QM | Qualitätsmanagement, ISO-Normen, Prozesse, ITSM, Tickets und SLA |
| Cyberphysische Systeme | Sensoren und Aktoren, Embedded, Protokolle, Regelung, Echtzeit, Cloud/Edge/Fog, Big Data und ETL, Sicherheit (STRIDE, Normen, Risiko) |
| Programmierung | Strukturierte Softwareentwicklung: Planung und Qualität, Algorithmen, Pseudocode, UML, Aktivitätsdiagramm, Software-Lebenszyklus, Vorgehensmodelle, UML: Diagramm ↔ Code, UML: Vom Text zur Klasse, Vokabeln (Grundbegriffe, OOP, Python gegen Java) |
| Java | Grundlagen, Datentypen, Operatoren, Verzweigungen, Schleifen, Arrays, Methoden, Klassen und Objekte, Multiple Choice prüft das Verständnis, Code wird im Szenario-Modus gelesen und geschrieben |
| Python | Basics zum Einstieg, Variablen und Typen, Kontrollfluss, Listen und Dictionaries, Funktionen, Dateien und Fehler, Module, Klassen, Python in der Administration, Vokabeln & Schlüsselwörter |
| Wirtschaft | WG1 und WG2 plus IHK-Prüfungsthemen (WiSo) in einem Fach, die Vertiefungsthemen (Kostenrechnung, Kalkulation, Deckungsbeitrag, Marketing, Daten) nur zum gezielten Üben |

**Lernen**
- **Multiple Choice** mit Sofort-Feedback und Erklärung, Themenwahl, Neu-Pool (neue und falsch beantwortete Fragen zuerst).
- **Stufen:** Jedes Thema hat Anfänger- und Fortgeschrittenen-Fragen. Fortgeschritten wird pro Thema freigeschaltet, sobald mindestens 80 % der Anfänger-Fragen des Themas zuletzt richtig beantwortet wurden. Oben in der Übung wählst du Alle, Anfänger oder Fortgeschritten. Prüfungen und Zufalls-Mix nutzen Anfänger plus freigeschaltete Fragen.
- **Szenario-Kartei:** offene Fälle im Stil der IHK-Aufgaben. Du schreibst die Antwort selbst und vergleichst mit Musterantwort und Stichwort-Checkliste. Die IT-Fächer (Hardware, Netzwerke, Service & QM, CPS, Programmierung, Python, Java) haben je einen **Großfall** mit ca. 20 aufeinander aufbauenden Aufgaben (zum Beispiel PC-Komplettaufbau, Heimnetz verkabeln), Wirtschaft behält Einzelfälle.
- **Zufall:** Fächer mischen, für Multiple Choice und Szenario.
- **Prüfungsmodus** wie die echte IHK-Abschlussprüfung, mit Timer, Note und Auswertung:
  - AP Teil 1 (Einrichten eines IT-gestützten Arbeitsplatzes)
  - FISI Teil A: Konzeption und Administration
  - FISI Teil B: Analyse und Entwicklung von Netzwerken
  - WiSo
  - FISI Teil 2 als offene Szenario-Prüfung (4 Aufgaben, 90 Minuten, Selbstbewertung)
- **Rechentrainer:** Subnetting, Umrechnen (Binär, Dezimal, Hex), RAID, Übertragungszeit, Strom und Energie, mit Rechenweg.
- **Üben-Reiter:** Unter „Üben“ liegen vier Bereiche zum Umschalten: Fragen, Rechnen, Vokabeln und Modellieren. Darüber stehen nur noch Üben, Statistik, Shop und Mehr.
- **Vokabeln:** Karteikarten zu Programmierbegriffen (Allgemein, Python, Java, Python gegen Java), ohne Noten. Karten, die du nicht kannst, kommen öfter dran.
- **Modellieren:** Du bekommst einen Text und Bausteine, ordnest Attribute und Methoden den Klassen zu, legst die Beziehungen fest und siehst danach die Musterlösung als Klassendiagramm. Sechs Aufgaben (`lab.js`).

**Dranbleiben**
- **Lernplan:** Prüfungsdatum eintragen, die App zeigt Countdown, Tagespensum und das schwächste Fach.
- **Eichhörnchen-Coach:** Tagesziel, Serie, Nüsse, Rang, Tipps zu Schwächen.
- **Nuss-Shop:** Hüte, Brillen, Schals und Farbthemen für die gesammelten Nüsse.
- **Frage melden:** falsche oder unklare Fragen markieren, die Liste lässt sich kopieren.
- **Sicherung:** Export und Import des gesamten Fortschritts als Datei (Mehr, Sicherung).
- Darstellung Hell, Dunkel oder Auto.

## Update einspielen

1. ZIP entpacken.
2. Im GitHub-Repo „Add file, Upload files", alle Dateien hochladen.
3. „Commit changes".
4. App 1 bis 2 Mal neu öffnen, bis die neue Version geladen ist.

Vor größeren Änderungen (Umbenennen des Repos oder des Accounts, Handy-Wechsel) eine Sicherung speichern, denn der Fortschritt liegt nur im jeweiligen Browser.

## Für Entwickler

Reines HTML, CSS und JavaScript ohne Build-Schritt auf der App-Seite.

| Datei | Zweck |
|---|---|
| `index.html` | App, Übungs- und Testlogik, Prüfungsmodus, Zufalls-Mix |
| `faecher.js` | `APP_VERSION`, Liste der Daten-Dateien (`FACH_FILES`), Fach-Gruppen (Wirtschaft) |
| `coach.js` | Eichhörnchen-Coach, Tagesziel, Nüsse, Darstellung |
| `szenario.js` | Szenario-Kartei und Modus-Leiste |
| `extras.js` | Rechentrainer, Mehr (Termin, Lernstand, Sicherung, Meldungen), Szenario-Prüfung, Lernplan |
| `shop.js` | Nuss-Shop |
| `bilder.js` | Diagramme (SVG) für Fragen, Einbindung im Fragetext mit `[[bild:name]]` |
| `data-<id>.js` | Fragen pro Fach |
| `data-szen-<id>.js` | Szenario-Fälle pro Fach |
| `sw.js`, `manifest.webmanifest` | Offline-Betrieb und Installation |
| `sq-*.webp` | Posen des Eichhörnchens |

**Fragen:** `FACH_DATA.<id> = {name, title, sub, tags, raw: [[Tag, Frage, RICHTIG, falsch1, falsch2, falsch3, Erklärung], ...]}`. Die Antworten werden zur Laufzeit gemischt. Die Frage-ID wird aus dem Fragetext berechnet, wer den Text ändert, setzt den Fortschritt dieser Frage zurück.

**Stufen:** Ein achtes Element `"F"` in einer Frage markiert sie als Fortgeschritten, ohne Eintrag gilt Anfänger. Freischaltung je Thema, gespeichert in `<fach>_unlock_v1`. Die Aufteilung wurde automatisch vorgenommen und lässt sich in den `data-*.js` per `"F"` anpassen.

**Großfall:** `SZEN_CASE.<id> = {title, intro, story}` in `data-szen-<id>.js`; die Einträge von `SZEN_DATA.<id>` mit `t` gleich dem Titel bilden die Aufgaben in fester Reihenfolge.

**Szenarien:** `SZEN_DATA.<id>.<id> = [{t, h, f, a, m, p: [[Punkt, [Stichwörter]]]}]` mit Thema, Überschrift, Fall, Aufgabe, Musterantwort und Prüfpunkten. Die Stichwörter werden ohne Groß- und Kleinschreibung, Umlaute und Bindestriche verglichen. Für Wirtschaft ist die id `wirtschaft`.

**Neues Fach:** `data-<id>.js` anlegen, in `faecher.js` bei `FACH_FILES` eintragen, optional Szenarien in `data-szen-<id>.js` (Code in Fragen und Fällen: ```` ``` ```` für Blöcke, Backticks für Inline-Code) und Symbole für die Themen in `TAG_ICON` (index.html) ergänzen.

**Bei jeder Änderung `APP_VERSION` in `faecher.js` erhöhen.** Sonst bleibt die alte Version im Cache des Service Workers.

**Antwortlängen:** Die richtige Antwort soll nicht schon an der Länge erkennbar sein. Falsche Optionen sind deshalb ähnlich lang und plausibel formuliert (Richtwert: richtige Antwort höchstens ca. 1,3-mal so lang wie die längste falsche). Frage-IDs hängen nur am Fragetext, Änderungen an den Optionen behalten den Lernfortschritt.


## v41
- Fächer-Menü: Gruppen zum Auf-/Zuklappen (IT-Systeme, Programmieren, Wirtschaft); die Gruppe des aktuellen Fachs ist offen.
- Üben-Seite ruhiger: nur „Heute dran“ im Kasten, Themen als einheitliche Liste, Test-Einstellungen einklappbar (`look.js`).
- Startseite (Tab „Start“): Tagesziel, Empfehlung, letzte 7 Tage, offene Fächer und Schwächen.
- Profile (links unten im Menü): jedes Profil hat eigenen Fortschritt auf diesem Gerät. Standard-Profil = bisherige Daten.
- Maskottchen wieder da (Start und Üben).
- v43: Vokabel-Fragen „Was bedeutet …?“ in Programmierung, Python und Java zu „Welche Aussage über … ist richtig?“ umformuliert (56 Fragen).
- v44: Kursablaufplan (`kursplan.js`): Startseite zeigt „Im Unterricht“ (aktuelles Modul, Modulprüfung, nächste Module); Empfehlung passt zum aktuellen Fach, aktuelles Fach im Menü mit ●.

## v45 – IHK-Prüfungsfragen
- Neues Fach „AP-Aufgaben“ (data-ihk.js): 132 Fragen im Prüfungsstil, in eigenen Worten, jeweils mit Prüfungs-Abzeichen.
- 48 bestehende Fragen tragen jetzt ebenfalls ein Abzeichen (ihk-marks.js).
- Einstellung „Nur Fragen aus IHK-Prüfungen“ und Probeprüfung „IHK-Prüfungsfragen (Mix)“.

## v46 – mehr IHK-Fragen
- 63 weitere Fragen aus AP2 FISI Sommer 2025 und Winter 2025/26 im Fach „AP-Aufgaben“ (jetzt 196).

## v47 – Heute fällig, Aufgaben, SQL
- **Heute fällig** (srs.js): jede beantwortete Frage bekommt einen Wiederholungstermin (1, 3, 7, 14, 30, 60 Tage; falsch = heute wieder). Auf der Startseite startet ein Knopf bis zu 20 fällige Fragen aus allen Fächern. Zuletzt falsch beantwortete ältere Fragen sind sofort fällig.
- **Aufgaben** (aufgaben.js): Unterreiter unter Üben. 38 offene Aufgaben mit Musterlösung und Punkte-Selbstbewertung, Entwurf wird gespeichert.
- **SQL & Datenbanken** (data-sql.js): 81 Fragen, Kursplan „Datenbanken und SQL 1“ verweist darauf.

## v48 – Vokabeln tippen
- Neuer Modus „Tippen“ unter Üben > Vokabeln (tippen.js): 51 Begriffe (Datentypen, Objektorientierung, Klassendiagramm, SQL, Programmieren). Begriff sehen und Bedeutung tippen (string → Text) oder umgekehrt. Kleine Tippfehler werden toleriert, „Zählt als richtig“ als Korrektur. Die Karteikarten bleiben als zweiter Modus erhalten.

## v49
- Vokabeln: eigene Java-Gruppen (Java Datentypen, Java Aufbau, Java Ablauf, Java Zeichen mit Klammern/Operatoren). `String` statt `string`; Zeichen wie `{ }` kann man als Symbol oder als Namen tippen. Neue Gruppen werden automatisch ausgewählt.
