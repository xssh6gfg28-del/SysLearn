/* Offene Aufgaben mit Musterlösung und Selbstbewertung (Unterreiter "Aufgaben" unter Üben) */
(function(){
const A = [
// [Thema, Quelle, Aufgabe, [Bewertungspunkte], Musterlösung]
["Projekt","AP1 Herbst 2021","Erkläre den Unterschied zwischen Gesamtpuffer und freiem Puffer im Netzplan und nenne jeweils die Formel.",
 ["Gesamtpuffer: Zeit, um die ein Vorgang sich verschieben darf, ohne das Projektende zu verändern","Formel GP = spätester Anfang − frühester Anfang (oder SEZ − FEZ)","Freier Puffer: Verschiebung ohne Auswirkung auf den frühesten Start des Nachfolgers","Formel FP = frühester Anfang des Nachfolgers − frühestes Ende des Vorgangs"],
 "Gesamtpuffer: GP = SAZ − FAZ. Der Vorgang darf sich so weit verschieben, dass das Projektende gleich bleibt. Freier Puffer: FP = FAZ des Nachfolgers − FEZ des Vorgangs. Der Vorgang darf sich verschieben, ohne dass der Nachfolger später beginnen muss. FP ist immer kleiner oder gleich GP."],
["Projekt","AP1 Herbst 2021","Formuliere das Ziel „Der Support soll schneller werden“ nach den SMART-Kriterien um.",
 ["Spezifisch: klar, was verbessert wird (z. B. Erstreaktionszeit)","Messbar: konkrete Zahl oder Kennwert","Terminiert: Datum oder Zeitraum","Realistisch und akzeptiert begründet oder erwähnt"],
 "Beispiel: „Bis zum 30.06. sinkt die durchschnittliche Erstreaktionszeit im IT-Support von 8 auf 4 Stunden.“ Spezifisch = Erstreaktionszeit, messbar = 8 auf 4 Stunden, terminiert = 30.06. Realistisch, wenn dafür z. B. ein Ticketsystem oder eine zusätzliche Stelle bereitsteht, akzeptiert, wenn das Team zustimmt."],
["Projekt","AP1 Herbst 2021, Frühjahr 2023, Herbst 2024","Erläutere den Unterschied zwischen Lastenheft und Pflichtenheft. Nenne zu jedem einen typischen Inhalt.",
 ["Lastenheft: vom Auftraggeber, beschreibt Anforderungen (Was und Wofür)","Typischer Inhalt Lastenheft, z. B. Ziel, Funktionen, Rahmenbedingungen","Pflichtenheft: vom Auftragnehmer, beschreibt die Umsetzung (Wie und Womit)","Typischer Inhalt Pflichtenheft, z. B. technische Lösung, Testkriterien, Zeitplan"],
 "Das Lastenheft schreibt der Auftraggeber: Er beschreibt, was gebraucht wird (Ziel, Funktionen, Termine, Budget). Das Pflichtenheft schreibt der Auftragnehmer darauf aufbauend: Er beschreibt, wie er es umsetzt (Technik, Komponenten, Abnahmekriterien). Das Pflichtenheft wird nach Prüfung zur Vertragsgrundlage."],
["Projekt","AP1 Frühjahr 2024","Zwei Angebote werden mit einer gewichteten Entscheidungsmatrix verglichen. Preis (40 %): A = 8, B = 6 Punkte. Leistung (35 %): A = 5, B = 9. Support (25 %): A = 7, B = 6. Berechne den Nutzwert und entscheide.",
 ["Rechenweg A: 0,4·8 + 0,35·5 + 0,25·7","Ergebnis A = 6,70","Rechenweg B: 0,4·6 + 0,35·9 + 0,25·6","Ergebnis B = 7,05 und Entscheidung für Angebot B"],
 "A: 3,20 + 1,75 + 1,75 = 6,70. B: 2,40 + 3,15 + 1,50 = 7,05. Angebot B hat den höheren Nutzwert und wird gewählt. K.-o.-Kriterien müssten vorher geprüft werden."],
["Projekt","AP1 Herbst 2025","Eine Rechnung über 1.190,00 € brutto (19 % USt) wird innerhalb der Skontofrist mit 2 % Skonto bezahlt. Wie hoch ist der Skontoabzug und wie viel wird überwiesen?",
 ["Rechenweg Skontoabzug: 1.190,00 € · 0,02","Skontoabzug 23,80 €","Rechenweg Überweisung: 1.190,00 € − 23,80 €","Überweisungsbetrag 1.166,20 €"],
 "Skonto = 1.190,00 € · 0,02 = 23,80 €. Überweisung = 1.190,00 € − 23,80 € = 1.166,20 €."],
["Projekt","AP1 Frühjahr 2023, Herbst 2024","Nenne zwei Vorteile und zwei Nachteile von Leasing gegenüber dem Kauf eines Servers.",
 ["Vorteil 1, z. B. geringere Liquiditätsbelastung","Vorteil 2, z. B. planbare Raten, neue Technik zum Vertragsende","Nachteil 1, z. B. über die Laufzeit meist teurer","Nachteil 2, z. B. Gerät gehört nicht dem Nutzer, Vertragsbindung"],
 "Vorteile: kein hoher Einmalbetrag, Raten sind planbar, Austausch nach Laufzeit. Nachteile: Gesamtkosten meist höher, der Leasinggeber bleibt Eigentümer, feste Vertragslaufzeit."],
["Projekt","AP1 Herbst 2022","Erläutere den Unterschied zwischen Werkvertrag und Dienstvertrag und nenne je ein Beispiel aus der IT.",
 ["Werkvertrag: ein Erfolg (Ergebnis) wird geschuldet","Beispiel Werkvertrag, z. B. Entwicklung einer Software","Dienstvertrag: nur die Tätigkeit wird geschuldet","Beispiel Dienstvertrag, z. B. IT-Beratung nach Stunden"],
 "Beim Werkvertrag wird ein vereinbartes Ergebnis geschuldet, z. B. eine abgenommene Software. Beim Dienstvertrag wird die Arbeitsleistung geschuldet, z. B. Beratung oder Administration nach Aufwand, egal ob das Ziel erreicht wird."],
["Hardware & Rechnen","AP1 Herbst 2021","Ein PC benötigt 120 W. Das Netzteil hat einen Wirkungsgrad von 85 %. Der PC läuft 200 Stunden im Monat, 1 kWh kostet 0,32 €. Berechne die monatlichen Stromkosten.",
 ["Aufgenommene Leistung: 120 W / 0,85","Ergebnis ca. 141,2 W","Energie: 141,2 W · 200 h = ca. 28,24 kWh","Kosten: 28,24 kWh · 0,32 € ≈ 9,04 €"],
 "P_auf = 120 W / 0,85 ≈ 141,18 W. E = 0,14118 kW · 200 h ≈ 28,24 kWh. Kosten = 28,24 · 0,32 € ≈ 9,04 € pro Monat."],
["Hardware & Rechnen","AP1 Frühjahr 2024","Die Komponenten eines PCs brauchen zusammen 480 W. Es soll eine Reserve von 20 % eingeplant werden. Welche Mindestleistung muss das Netzteil haben und welche Größe wählst du?",
 ["Rechenweg: 480 W · 1,2","Ergebnis 576 W","Wahl eines passenden Netzteils (nächstgrößere Stufe, z. B. 600 W)"],
 "480 W · 1,2 = 576 W. Das nächstgrößere übliche Netzteil hat 600 W."],
["Hardware & Rechnen","AP1 Frühjahr 2022","Eine 500-MiB-Datei wird mit 100 Mbit/s übertragen. Wie lange dauert das ungefähr?",
 ["Umrechnung in Bit: 500 · 1.024 · 1.024 · 8","Ergebnis ca. 4.194 Mbit","Division durch 100 Mbit/s","Dauer ca. 42 Sekunden"],
 "500 MiB = 500 · 1.048.576 Byte = 524.288.000 Byte = 4.194.304.000 Bit. Geteilt durch 100.000.000 Bit/s ergibt ca. 41,9 s."],
["Hardware & Rechnen","AP1 Herbst 2025","Ein Hersteller gibt 4 TB (dezimal) an. Wie viele TiB zeigt das Betriebssystem ungefähr an? Erkläre den Unterschied.",
 ["4 TB = 4 · 10^12 Byte","Division durch 1.024^4 (= 1,0995 · 10^12)","Ergebnis ca. 3,64 TiB","Erklärung: Hersteller rechnen mit 1.000, Systeme mit 1.024"],
 "4 · 10^12 / 1.099.511.627.776 ≈ 3,64 TiB. Der Hersteller nutzt Dezimalpräfixe (kilo = 1.000), das System Binärpräfixe (kibi = 1.024)."],
["Hardware & Rechnen","AP1 Herbst 2021, AP2 FISI Winter 2026/27","Vergleiche RAID 5 und RAID 6 bei 6 Festplatten à 4 TB: Mindestzahl der Platten, tolerierte Ausfälle, Nettokapazität.",
 ["RAID 5: mindestens 3 Platten, 1 Ausfall","RAID 5 Nettokapazität 20 TB (5 · 4)","RAID 6: mindestens 4 Platten, 2 Ausfälle","RAID 6 Nettokapazität 16 TB (4 · 4)"],
 "RAID 5: Parität verteilt, eine Platte darf ausfallen, (6 − 1) · 4 TB = 20 TB. RAID 6: zwei Paritäten, zwei Platten dürfen ausfallen, (6 − 2) · 4 TB = 16 TB."],
["Hardware & Rechnen","AP2 FISI Sommer 2025","Erkläre RAID 10 und berechne die Nettokapazität bei 12 Platten à 8 TiB. Wann gehen bei zwei Ausfällen Daten verloren?",
 ["RAID 10 = gespiegelte Paare (RAID 1), die zusammen gestriped werden (RAID 0)","Nettokapazität 50 %: 6 · 8 = 48 TiB","Datenverlust, wenn beide Platten desselben Spiegelpaars ausfallen","Bei Ausfall von Platten verschiedener Paare bleiben die Daten erhalten"],
 "RAID 10 kombiniert Spiegelung und Striping. Von 12 Platten sind 6 nutzbar: 6 · 8 TiB = 48 TiB. Zwei Ausfälle sind nur kritisch, wenn sie dasselbe Spiegelpaar treffen."],
["Backup","AP2 FISI Winter 2026/27","Erläutere Vollbackup, differentielles und inkrementelles Backup. Nenne je einen Vor- und Nachteil.",
 ["Voll: alles wird gesichert, Restore einfach, aber viel Speicher und Zeit","Differentiell: alles seit dem letzten Vollbackup","Differentiell: Restore mit Voll + letzter Differenz, aber wächst täglich","Inkrementell: nur Änderungen seit dem letzten Backup, wenig Speicher, Restore braucht die ganze Kette"],
 "Vollbackup: komplette Sicherung, einfacher Restore, großer Aufwand. Differentiell: alle Änderungen seit dem letzten Vollbackup, Restore mit zwei Medien. Inkrementell: nur Änderungen seit der letzten Sicherung (egal welcher Art), kleinste Sicherung, Restore braucht Voll + alle Inkremente."],
["Backup","AP2 FISI Winter 2025/26","Sonntag Vollbackup, Montag bis Donnerstag inkrementell, Freitag früh fällt der Server aus. Welche Sicherungen brauchst du? Wie wäre es bei differentieller Sicherung?",
 ["Inkrementell: Voll (So) und alle Inkremente Mo, Di, Mi, Do","Reihenfolge: erst Voll, dann die Inkremente in zeitlicher Reihenfolge","Differentiell: Voll (So) und nur die Differenz vom Donnerstag","Begründung: differentiell enthält alles seit dem Vollbackup"],
 "Inkrementell: Voll + Mo + Di + Mi + Do, nacheinander. Differentiell: Voll + Do, weil die Donnerstags-Differenz alles seit Sonntag enthält."],
["Backup","AP2 FISI Winter 2026/27","Erkläre die 3-2-1-Regel und begründe, warum zusätzlich regelmäßig ein Restore-Test durchgeführt werden sollte.",
 ["3 Kopien der Daten","2 verschiedene Medien","1 Kopie an einem anderen Ort (extern)","Restore-Test zeigt, ob sich die Daten wirklich wiederherstellen lassen"],
 "3 Kopien (Original + 2 Backups) auf 2 verschiedenen Medien, davon 1 außer Haus (z. B. Cloud oder Band). Nur ein Restore-Test beweist, dass Sicherungen vollständig und lesbar sind."],
["Backup","AP2 FISI Sommer 2025","Eine USV überbrückt 60 Minuten (100 % → 0 %). Ihr Akku darf bei 30 % enden, das Notstromaggregat braucht 3 Minuten zum Start. Bei welchem Ladestand muss der Start ausgelöst werden?",
 ["3 Minuten entsprechen 3/60 = 5 % Ladung","Rechenweg 30 % + 5 %","Ergebnis 35 %"],
 "60 Minuten = 100 %, also 3 Minuten = 5 %. Der Start muss bei 30 % + 5 % = 35 % ausgelöst werden."],
["Netzwerk","AP2 FISI Sommer 2025","Gegeben: 192.168.11.0/26. Bestimme Subnetzmaske, Anzahl nutzbarer Hosts, Broadcastadresse, erste und letzte Hostadresse.",
 ["Maske 255.255.255.192","Nutzbare Hosts 62","Broadcast 192.168.11.63","Hostbereich .1 bis .62"],
 "/26 = 26 Einsen, im letzten Oktett 192. 2^6 = 64 Adressen minus 2 = 62 Hosts. Netz .0, Broadcast .63, Hosts 192.168.11.1 bis 192.168.11.62 (Gateway z. B. .62)."],
["Netzwerk","AP2 FISI Winter 2026/27","Wie lautet die Subnetzmaske zu /21 und wie viele nutzbare Hosts hat das Netz? Zeige den Rechenweg.",
 ["Maske 255.255.248.0","Hostbits: 32 − 21 = 11","2^11 = 2.048","Abzug von 2: 2.046 nutzbare Hosts"],
 "/21: 8 + 8 + 5 Einsen = 255.255.248.0. Hostbits 11, 2.048 Adressen, minus Netz- und Broadcastadresse = 2.046 Hosts."],
["Netzwerk","AP2 FISI Sommer 2025","Dir wird das Präfix 2001:db8:9876::/56 zugeteilt. Du bildest /64-Subnetze. Wie viele Subnetze entstehen, wie lauten das erste und das letzte?",
 ["Präfix wächst um 8 Bit","Anzahl 2^8 = 256","Erstes Subnetz 2001:db8:9876::/64","Letztes Subnetz 2001:db8:9876:ff::/64"],
 "/64 − /56 = 8 Bit, 256 Subnetze. Die Subnetznummer steht im vierten Block: 0000 bis 00ff."],
["Netzwerk","AP2 FISI Sommer 2025","Erkläre, wie 20 PCs mit privaten Adressen über eine einzige öffentliche IPv4-Adresse ins Internet kommen.",
 ["Private Adressen werden im Internet nicht geroutet","Router ersetzt die Quell-IP durch seine öffentliche (NAT)","Quell-Ports werden umgeschrieben und eindeutig gemacht (PAT)","Antworten werden anhand der Port-Tabelle dem richtigen Gerät zugeordnet"],
 "Der Router führt NAT/PAT aus: Er tauscht ausgehend die private Quell-IP samt Port gegen seine öffentliche IP und einen eindeutigen Port. In einer Tabelle merkt er sich die Zuordnung, damit Antworten beim richtigen PC ankommen."],
["Netzwerk","AP2 FISI Winter 2026/27","Nenne drei Vorteile von VLANs und erkläre den Unterschied zwischen Access- und Trunk-Port.",
 ["Vorteil 1, z. B. logische Trennung unabhängig von der Verkabelung","Vorteil 2, z. B. weniger Broadcastverkehr oder höhere Sicherheit","Access-Port: ein VLAN, Endgerät, ohne Tag","Trunk-Port: mehrere VLANs getaggt (802.1Q) zwischen Switches oder zum Router"],
 "Vorteile: Trennung von Abteilungen, kleinere Broadcastdomänen, flexible Zuordnung, bessere Sicherheit. Access-Port gehört zu genau einem VLAN, Endgeräte sehen keine Tags. Trunk-Port überträgt mehrere VLANs mit 802.1Q-Tag."],
["Netzwerk","AP2 FISI Sommer 2025","Beschreibe die Schritte der DNS-Auflösung für www.ihk.de, wenn der Router den Namen nicht kennt.",
 ["Client fragt den Router bzw. konfigurierten DNS-Server","Rekursive Auflösung beginnt bei einem Root-Server","Danach .de-Server (TLD), dann der Nameserver von ihk.de","Antwort mit der IP-Adresse geht an den Client zurück"],
 "Client → Router/DNS-Resolver → Root-Server (verweist auf .de) → .de-Server (verweist auf ihk.de) → Nameserver von ihk.de liefert die IP → Resolver gibt sie an den Client zurück und merkt sie sich im Cache."],
["Netzwerk","AP1 Herbst 2024, AP2 FISI Sommer 2025","Ein PC zeigt die Adresse 169.254.x.x. Erkläre die Ursache und nenne zwei Prüfschritte.",
 ["Ursache: kein DHCP-Server erreicht, Gerät hat sich selbst eine APIPA-Adresse vergeben","Prüfschritt 1, z. B. Kabel oder Link-LED prüfen","Prüfschritt 2, z. B. DHCP-Server oder VLAN/Pool prüfen","Lösung: ipconfig /renew"],
 "APIPA tritt auf, wenn kein DHCP-Server antwortet. Prüfen: Kabel und Link-LED, richtiges VLAN, läuft der DHCP-Dienst, passt der Pool zum Netz. Dann ipconfig /renew."],
["Netzwerk","AP2 FISI Sommer 2025","Erkläre den Unterschied zwischen einer Stateful-Packet-Inspection-Firewall und einem reinen Paketfilter. Nenne zwei Regeln für einen Webserver in der DMZ.",
 ["Stateful speichert Verbindungszustände","Antwortpakete bestehender Verbindungen werden automatisch erlaubt","Paketfilter prüft jedes Paket einzeln ohne Zusammenhang","Regeln, z. B. allow TCP 443 in zum Server, deny any"],
 "Stateful Inspection merkt sich erlaubte Verbindungen und lässt Antworten automatisch zu. Ein Paketfilter prüft jedes Paket einzeln. Beispielregeln: allow TCP any → Server:443 in; deny any any."],
["Netzwerk","AP2 FISI Winter 2025/26","Erläutere Site-to-Site-VPN und Remote-Access-VPN und nenne je ein Einsatzbeispiel.",
 ["Site-to-Site: verbindet zwei Netze dauerhaft über Gateways","Beispiel Site-to-Site: Zentrale und Filiale","Remote-Access: einzelnes Endgerät baut Verbindung ins Firmennetz auf","Beispiel Remote-Access: Außendienst oder Homeoffice mit Laptop"],
 "Site-to-Site koppelt zwei Standorte über VPN-Gateways, Nutzer merken nichts. Remote-Access (End-to-Site) wird von einzelnen Geräten per Client aufgebaut, z. B. Homeoffice."],
["Sicherheit","AP1 Herbst 2021, Herbst 2023","Ordne zu, welches Schutzziel jeweils gestärkt wird: Festplattenverschlüsselung, Hashwert-Vergleich einer Download-Datei, RAID und USV.",
 ["Festplattenverschlüsselung: Vertraulichkeit","Hashwert-Vergleich: Integrität","RAID und USV: Verfügbarkeit","Kurze Begründung zu mindestens einer Zuordnung"],
 "Verschlüsselung → Vertraulichkeit (nur Berechtigte lesen). Hashvergleich → Integrität (Datei nicht verändert). RAID und USV → Verfügbarkeit (System läuft weiter)."],
["Sicherheit","AP2 FISI Sommer 2025","Nenne vier Maßnahmen zur Härtung eines Servers und erkläre das Least-Privilege-Prinzip.",
 ["Maßnahme 1, z. B. nicht benötigte Dienste deaktivieren","Maßnahme 2, z. B. Updates und Patches einspielen","Maßnahme 3, z. B. Firewall und Ports einschränken oder Standardkonten entfernen","Least Privilege: nur die Rechte, die für die Aufgabe nötig sind"],
 "Härtung: unnötige Dienste und Software entfernen, Updates, starke Passwörter und MFA, Firewall, Logging, Standardkonten ändern. Least Privilege: Benutzer und Programme erhalten nur minimale Rechte, z. B. rollenbasiert."],
["Sicherheit","AP1 Herbst 2024","Woran erkennst du eine Phishing-Mail und wie verhältst du dich richtig? Nenne drei Merkmale und zwei Verhaltensregeln.",
 ["Merkmal 1, z. B. unpersönliche Anrede oder Fehler im Text","Merkmal 2, z. B. Zeitdruck oder Drohung","Merkmal 3, z. B. verdächtiger Link oder Absender","Verhalten: nicht klicken, Anhänge nicht öffnen und der IT melden"],
 "Merkmale: seltsamer Absender, Zeitdruck, Links zu fremden Domains, Aufforderung zur Passworteingabe, Rechtschreibfehler. Verhalten: nichts anklicken, Mail der IT melden, im Zweifel beim Absender über einen anderen Weg nachfragen."],
["Sicherheit","AP1 Herbst 2025","Erläutere die digitale Signatur und nenne, welche Schutzziele sie sichert.",
 ["Hashwert der Nachricht wird gebildet","Hashwert wird mit dem privaten Schlüssel des Absenders verschlüsselt","Empfänger prüft mit dem öffentlichen Schlüssel und vergleicht Hashwerte","Schutzziele: Integrität und Authentizität"],
 "Der Absender hasht die Nachricht und verschlüsselt den Hash mit seinem privaten Schlüssel. Der Empfänger entschlüsselt mit dem öffentlichen Schlüssel und vergleicht mit dem selbst berechneten Hash. Das sichert Integrität und Authentizität."],
["SQL","AP1 Herbst 2023","Schreibe eine SQL-Abfrage, die die Tickets je Priorität zählt und nur Prioritäten mit mehr als 10 Tickets absteigend nach Anzahl ausgibt (Tabelle ticket, Spalten ticket_id, prioritaet).",
 ["SELECT prioritaet, COUNT(ticket_id)","FROM ticket und GROUP BY prioritaet","HAVING COUNT(ticket_id) > 10","ORDER BY COUNT(...) DESC"],
 "SELECT prioritaet, COUNT(ticket_id) AS anzahl FROM ticket GROUP BY prioritaet HAVING COUNT(ticket_id) > 10 ORDER BY anzahl DESC;"],
["SQL","AP1 Herbst 2025","Gegeben: kunde(id, name), bestellung(id, kunde_id, summe). Schreibe eine Abfrage, die für jeden Kunden Namen und die Summe aller Bestellungen zeigt, auch Kunden ohne Bestellung.",
 ["LEFT JOIN von kunde auf bestellung","Bedingung ON bestellung.kunde_id = kunde.id","SUM(summe) mit GROUP BY","Gruppierung nach Kunde (id oder name)"],
 "SELECT k.name, SUM(b.summe) AS gesamt FROM kunde k LEFT JOIN bestellung b ON b.kunde_id = k.id GROUP BY k.id, k.name; Kunden ohne Bestellung erscheinen mit NULL."],
["SQL","AP1 Herbst 2025","Gib die Anweisungen an: Kunde „Anna Lang“ aus „Beeskow“ einfügen, ihren Ort auf „Cottbus“ ändern und sie wieder löschen (Tabelle kunde mit name, ort).",
 ["INSERT INTO kunde (name, ort) VALUES (...)","UPDATE kunde SET ort = 'Cottbus' WHERE ...","DELETE FROM kunde WHERE ...","WHERE-Bedingungen in beiden Fällen vorhanden"],
 "INSERT INTO kunde (name, ort) VALUES ('Anna Lang', 'Beeskow'); UPDATE kunde SET ort = 'Cottbus' WHERE name = 'Anna Lang'; DELETE FROM kunde WHERE name = 'Anna Lang'; Besser mit der ID als Bedingung."],
["SQL","AP1 Herbst 2025","Eine Tabelle enthält in einer Spalte mehrere Telefonnummern durch Komma getrennt. Welche Normalform ist verletzt und wie löst du das Problem?",
 ["Erste Normalform ist verletzt (Werte nicht atomar)","Eigene Tabelle für Telefonnummern","Verweis über Fremdschlüssel auf die Personentabelle","Pro Zeile genau eine Nummer"],
 "Die 1NF verlangt atomare Werte. Lösung: Tabelle telefon(id, person_id, nummer) mit Fremdschlüssel auf person. Jede Nummer steht in einer eigenen Zeile (1:n)."],
["Software","AP1 Herbst 2025","Führe einen Schreibtischtest durch: summe = 0; für i von 1 bis 4: summe = summe + i * 2. Gib die Werte je Durchlauf und das Ergebnis an.",
 ["i = 1: summe = 2","i = 2: summe = 6","i = 3: summe = 12 und i = 4: summe = 20","Ergebnis 20"],
 "i = 1 → 2, i = 2 → 2 + 4 = 6, i = 3 → 6 + 6 = 12, i = 4 → 12 + 8 = 20. Ergebnis: 20."],
["Software","AP1 Herbst 2024","Erkläre den Unterschied zwischen Compiler und Interpreter. Nenne eine Sprache für jeden.",
 ["Compiler übersetzt vor der Ausführung das ganze Programm","Beispiel Compiler-Sprache, z. B. C, C++ oder Java (zu Bytecode)","Interpreter führt zur Laufzeit Zeile für Zeile aus","Beispiel Interpreter-Sprache, z. B. Python oder PowerShell"],
 "Compiler: Quelltext wird vorab übersetzt, schnell zur Laufzeit. Interpreter: Code wird zur Laufzeit gelesen und ausgeführt, leicht zu testen."],
["Server","AP2 FISI Sommer 2025","Nenne drei Vorteile und drei Nachteile der Servervirtualisierung. Unterscheide Typ-1- und Typ-2-Hypervisor.",
 ["Vorteile (drei), z. B. Hardwareauslastung, Kosten, Flexibilität","Nachteile (drei), z. B. Ausfall des Hosts, Lizenzkosten, komplexere Verwaltung","Typ 1 läuft direkt auf der Hardware","Typ 2 läuft als Anwendung auf einem Betriebssystem"],
 "Vorteile: bessere Auslastung, weniger Hardware und Strom, schnelle Wiederherstellung. Nachteile: Host-Ausfall betrifft viele VMs, Lizenzen, Verwaltung. Typ 1 (z. B. KVM, vSphere) direkt auf der Hardware, Typ 2 (z. B. VirtualBox) auf einem Betriebssystem."],
["Server","AP2 FISI Winter 2025/26","Erkläre, was MTBF und MTTF bedeuten und welche Angabe du für Backup-System und Festplatte betrachtest.",
 ["MTBF: mittlere Zeit zwischen zwei Ausfällen bei reparierbaren Systemen","MTTF: mittlere Zeit bis zum ersten Ausfall bei nicht reparierbaren Teilen","Backup-System: MTBF","Festplatte (wird getauscht): MTTF"],
 "Das Backup-System wird repariert und weiter genutzt, daher MTBF. Eine ausgefallene Festplatte wird ersetzt, daher MTTF."],
];
const T = {};
A.forEach((a,i)=>{ a.id = i; T[a[0]] = 1; });
const topics = Object.keys(T);
const css = `
#aufg .lrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}
#aufg .arow{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:2px solid var(--line);background:var(--card);color:var(--text);border-radius:12px;padding:11px 12px;margin:6px 0;cursor:pointer;font:inherit}
#aufg .arow .at{flex:1;line-height:1.35}
#aufg .arow small{display:block;color:var(--muted);margin-top:2px}
#aufg .arow .as{font-weight:700;white-space:nowrap}
#aufg .arow .as.ok{color:var(--ok)}#aufg .arow .as.mid{color:var(--accent)}#aufg .arow .as.low{color:var(--bad)}
#aufg textarea{width:100%;min-height:120px;box-sizing:border-box;font:inherit;padding:10px;border:2px solid var(--line);border-radius:12px;background:var(--card);color:var(--text);resize:vertical}
#aufg .muster{background:var(--ok-bg);border-radius:12px;padding:10px 12px;margin:10px 0;line-height:1.5}
#aufg .pt{display:flex;gap:10px;align-items:flex-start;padding:8px 4px;line-height:1.4}
#aufg .pt input{margin-top:3px;width:20px;height:20px;flex:0 0 auto}
`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
const S = $("aufg");
let flt = "Alle", cur = null, shown = false;
const key = "aufg_v1";
const get = () => load(key, {});
function pcls(p){ return p >= 80 ? "ok" : p >= 50 ? "mid" : "low"; }
function renderList(){
  const d = get();
  const items = A.filter(a => flt === "Alle" || a[0] === flt);
  const done = A.filter(a => d[a.id] && d[a.id].pct >= 80).length;
  S.innerHTML = '<div class="card"><h2 style="margin-top:0">Offene Aufgaben</h2>' +
    '<p class="hint">Wie in der Prüfung: erst selbst aufschreiben, dann Musterlösung ansehen und dir ehrlich Punkte geben. ' + done + ' von ' + A.length + ' Aufgaben mit mindestens 80 % gelöst.</p>' +
    '<div class="lrow">' + ["Alle"].concat(topics).map(t => '<button type="button" class="lchip" data-t="' + esc(t) + '" aria-pressed="' + (flt === t) + '">' + esc(t) + '</button>').join("") + '</div>' +
    '<div class="lrow"><button class="btn" id="aRand" type="button">Zufällige offene Aufgabe</button></div>' +
    items.map(a => { const r = d[a.id]; return '<button type="button" class="arow" data-i="' + a.id + '"><span class="at">' + esc(a[2].length > 110 ? a[2].slice(0, 107) + "…" : a[2]) + '<small>' + esc(a[0]) + ' · ' + esc(a[1]) + '</small></span><span class="as ' + (r ? pcls(r.pct) : "") + '">' + (r ? r.pct + " %" : "neu") + '</span></button>'; }).join("") + '</div>';
  S.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { flt = b.dataset.t; renderList(); });
  S.querySelectorAll("[data-i]").forEach(b => b.onclick = () => open(+b.dataset.i));
  $("aRand").onclick = () => { const pool = A.filter(a => (flt === "Alle" || a[0] === flt) && !(d[a.id] && d[a.id].pct >= 80)); const list = pool.length ? pool : A; open(list[Math.floor(Math.random() * list.length)].id); };
}
function open(i){ cur = i; shown = false; renderTask(); window.scrollTo(0, 0); }
function renderTask(){
  const a = A[cur], d = get(), r = d[cur];
  const draft = load("aufg_draft_" + cur, "");
  S.innerHTML = '<div class="card"><button type="button" class="lchip" id="aBack">← Alle Aufgaben</button>' +
    '<p class="hint" style="margin:12px 0 4px">' + esc(a[0]) + ' · ' + esc(a[1]) + '</p>' +
    '<p style="line-height:1.5;margin:4px 0 12px"><b>' + esc(a[2]) + '</b></p>' +
    '<textarea id="aTxt" placeholder="Deine Antwort, mit Rechenweg wenn gerechnet wird">' + esc(draft) + '</textarea>' +
    (shown ? '<div class="muster"><b>Musterlösung</b><br>' + esc(a[4]) + '</div>' +
      '<p class="hint" style="margin:10px 0 2px">Was hattest du, mindestens sinngemäß?</p>' +
      a[3].map((p, k) => '<label class="pt"><input type="checkbox" data-k="' + k + '"' + (r && r.k && r.k.includes(k) ? " checked" : "") + '><span>' + esc(p) + '</span></label>').join("") +
      '<div class="lrow"><button class="btn" id="aSave" type="button">Bewertung speichern</button><span class="hint" id="aMsg" style="margin:0"></span></div>'
      : '<div class="lrow"><button class="btn" id="aShow" type="button">Musterlösung zeigen</button></div>') + '</div>';
  $("aBack").onclick = renderList;
  $("aTxt").oninput = e => save("aufg_draft_" + cur, e.target.value);
  const sh = $("aShow"); if(sh) sh.onclick = () => { shown = true; renderTask(); };
  const sv = $("aSave"); if(sv) sv.onclick = () => {
    const k = [...S.querySelectorAll("[data-k]")].filter(c => c.checked).map(c => +c.dataset.k);
    const pct = Math.round(k.length / a[3].length * 100), dd = get();
    dd[cur] = {pct, k, ts: Date.now()}; save(key, dd);
    $("aMsg").textContent = k.length + " von " + a[3].length + " Punkten (" + pct + " %)" + (pct >= 80 ? " – sehr gut." : pct >= 50 ? " – nochmal anschauen." : " – bald wiederholen.");
  };
}
window.TabHooks = Object.assign(window.TabHooks || {}, {aufg: () => { if(cur === null) renderList(); else renderTask(); }});
window.AUFG = {count: A.length, tasks: A};
})();
