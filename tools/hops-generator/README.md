# HOPS-Generator (Prototyp 0.1) – Hangboard-Bestellung → .hop

Maschine: Holz-Her Evolution 7405, NC-HOPS 6.6.2.207. Nur Python 3 (Standardbibliothek), keine Installation noetig.

```
python3 hops_generator.py beispiel_bestellung.json        # erzeugt HB-0001.hop + HB-0001_vorschau.svg
python3 -m unittest test_hops_generator.py -v             # 17 Tests
```

Bei jeder Grenzverletzung bricht der Generator ab und schreibt **keine** Datei.

**Nichts geht ungeprueft an die Maschine:** HOPS-Simulation, dann Testfraesung in MDF.

## Werkstueck-Nullpunkt (festgelegt)

Blick auf die Sichtseite des Bretts, so wie es in der Maschine steht:

| Achse | Null | positiv |
|---|---|---|
| X | linke Brettkante | nach rechts (Laenge, Endlosrichtung) |
| Y | **untere** Brettkante = Auflage-/Spannseite | nach oben (max. 900 mm Spannhoehe) |
| Z | Brettoberflaeche (Sichtseite) | aus dem Material heraus; Fraestiefen sind negativ |

Die Oberkante (Y = DY) ist frei, deshalb sitzt dort die Griffkante. Das Brett wird von hinten angesaugt, die ganze Vorderseite ist bearbeitbar (`spannzone_unten_y` = 0; bei Bedarf in `werkzeuge.json` erhöhen).

## Bestellung (JSON)

```json
{"bestellnummer": "HB-0001",
 "brett": {"laenge_x": 600, "hoehe_y": 150, "dicke_z": 35, "material": "Buche"},
 "elemente": [
   {"typ": "tasche", "name": "Fingerloch", "x": 300, "y": 85, "breite": 100, "hoehe": 32, "tiefe": 20, "eckradius": 8},
   {"typ": "griffkante", "name": "Griffkante oben", "werkzeug": "201"}]}
```

- `tasche`: x/y = Mitte, breite (X), hoehe (Y), tiefe (positiv), eckradius (≥ Fraeserradius). Optional `werkzeug`.
- `tasche` optional mit `sloper` (Grad, z. B. 30): die untere Auflageflaeche faellt nach vorne ab. Der Generator sucht dazu den V-Fraeser mit halbem Spitzenwinkel = Neigung (60° → 30°, 45° → 22,5°).
- optional auf oberster Ebene `"taschenrand": "204"`: alle Taschen bekommen rundum eine Kantenrundung mit diesem Abrundfraeser. Der Konfigurator setzt das aus `standard.taschenrand` in `werkzeuge.json` (leer/entfernt = Taschen nicht runden).
- `griffkante`: Oberkante ueber die ganze Laenge. Mit Abrundfraeser (201 R10, 202 R15, 203 R20) gerundet, optional `richtung` (`minus_x`/`plus_x`), `tiefe_zusatz` (0–0,5 mm). Mit V-Fraeser (301/302) als Fase, dann Pflichtfeld `fase_tiefe` (mm in Z).

## Was der Generator fraest

- **Tasche:** konzentrische Bahnen von innen nach aussen, letzte Bahn = Schlichtbahn an der Wand. Eintauchen per Zickzack-Rampe (8° bei D12), mehrere Zustellungen bis Endtiefe. Nur gerade Linien (G01) und Boegen im Uhrzeigersinn (G02C). Keine HOPS-Taschenmakros, weil unklar ist, welche Makroversion HOPS 6.6 hat.
- **Griffkante:** Abrundfraeser faehrt ausserhalb des Bretts an (X < 0 bzw. X > DX), Vorschnitt 1 mm weiter aussen, dann Fertigschnitt. Fraeserspitze buendig mit Oberkante, Tiefe = Radius.
- **Sloper (V-Fraeser, nur 3 Achsen):** Der Schaftfraeser raeumt die Tasche ohne den Keil an der Unterkante aus (Hoehe des Keils = Tiefe × tan Neigung). Dann faehrt der V-Fraeser den Keil in Ebenen von oben nach unten ab: Ebenenabstand 0,4 × Kegelhoehe, Bahnabstand 0,4 × D, die Fraeserflanke liegt immer genau auf der Schraege. So schneidet nur der Kegel, der Schaft beruehrt kein Material. An den Taschenenden laeuft die Schraege kegelfoermig aus.
- **Taschenrand (Abrundfraeser):** Die Spitze faehrt auf Tiefe R rundum an der Taschenwand (Vor- + Fertigschnitt), das Radiusprofil darueber rundet die Kante zur Sichtflaeche. Ecken mit Eckradius kleiner als halber Spitzen-D werden mit spitzer Bahn gefahren (kein Ueberfraesen, Rundung in der Ecke etwas kleiner). Beim Sloper laeuft die Spitze auf Tiefe R ueber der Schraege (untere Bahn um R × tan Neigung hoeher). Voraussetzung: Tasche mindestens R tief, mindestens Spitzen-D breit/hoch, Steg ≥ 2 R, Randabstand ≥ R.
- **Fase oben:** gleiches Verfahren mit dem V-Fraeser, Anfahren ausserhalb des Bretts.
- Reihenfolge (jedes Werkzeug nur einmal einwechseln): Taschen mit Schaftfraeser(n) → Sloper mit V-Fraeser → Fase oben (gleicher V-Fraeser) → Taschenrand mit Abrundfraeser → runde Oberkante (wenn gleicher Abrundfraeser: kein Wechsel). Der Bericht nennt am Ende die Anzahl der Werkzeuge und Wechsel.

## Werkzeugwechsel (Stand 29.11.2026)

| Brett | Werkzeuge | Wechsel |
|---|---|---|
| Classic 580 / Kompakt 450 | D12, R5 (Taschenrand), R10 (Oberkante) | 2 |
| Pro 650 (mit Sloper) | D12, V60°, R5, R10 | 3 |
| ohne Taschenrand (alt) | D12, R10 | 1 |

Maschine wechselt automatisch aus dem Magazin (6 oder 8 Plaetze, `maschine.magazin_plaetze` = 6 als sichere Annahme). Wechsel kosten also nur Sekunden; wichtiger ist, dass alle Fraeser einer Serie gleichzeitig ins Magazin passen. Vorschlag fuer die feste Belegung: D12 (Taschen), D8 (kleine Ecken), V 60° (Sloper/Fase), R5 (Griffraender), R10 (Oberkante), 1 Platz frei (z. B. R15/R20 oder V 45°). Der Bericht warnt, wenn ein Brett mehr Werkzeuge braucht als Plaetze da sind.

Radius der Griffraender, Vergleich (Stand 11/2026, Quellen: test4climbing.com, leon-do.github.io/mmono): Beastmaker ca. 8 mm, Lattice 10 mm, Crux/Forma 6 mm, Lanta 7,5 mm, Tension ca. 3 mm; Mikroleisten (≤ 10 mm) nur leicht gerundet. Uebliche Spanne 3–10 mm. R5 ist ein Kompromiss, der auch auf 6–8-mm-Leisten noch eine Auflage laesst.

Ideen fuer spaeter (erst mit Praxiszeiten aus HOPS/Maschine bewerten):
1. **Mehrere Bretter in einer Aufspannung** (Endlosmaterial, Spannhoehe 90 cm): ein Programm fuer 2–4 Bretter, jedes Werkzeug nur einmal pro Charge. Groesster Hebel.
2. **Oberkante und Taschenrand mit demselben Radius** (z. B. beide R6 oder R8): ein Abrundfraeser weniger, ein Wechsel weniger.
3. **Nur ein Schaftfraeser:** Eckradius im Konfigurator auf mindestens 6 mm begrenzen, dann reicht immer der D12 (heute schon Standard; D8/D6 nur bei kleinen Ecken).
4. **Fase statt Radius oben**, wenn das Brett ohnehin einen Sloper hat: V-Fraeser ist dann schon drin.
5. Wechselzeit der Maschine messen (Magazin oder Hand) und als Kosten je Wechsel in die Kalkulation nehmen.

## Pruefungen im Generator

Stufe 1 (Bestellung): Brettmasse in Grenzen und Spannhoehe ≤ 900; Werkzeug vorhanden und passender Typ; Eckradius ≥ Fraeserradius; Tasche breit genug und lang genug zum Rampen; Restboden ≥ 10 mm; Tiefe ≤ Schneidenlaenge − 2; Randabstand ≥ 10 mm; nicht in der Spannzone (Standard 0 mm, da das Brett von hinten angesaugt wird); Steg zwischen Taschen ≥ 10 mm; Abstand zur Griffkante; nur Zahlen akzeptiert.
Stufe 2 (fertiges Programm, unabhaengig nachgerechnet): kein Fraeserpunkt ausserhalb der Tasche, nicht tiefer als bestellt/erlaubt, Griffkanten-Spitze nicht im Brett, nur ASCII, CRLF.

## Werkzeugliste (fiktive Nummern, in `werkzeuge.json`)

| Nr. | Werkzeug | Einsatz | Startwerte n / Vorschub / Eintauch |
|---|---|---|---|
| 101 | Spiral-Schaftfraeser HW Z2 D18 (vorhanden) | grosse Taschen/Leisten | 16000 / 4500 / 1500 |
| 102 | Spiral-Schaftfraeser HW Z2 D12 (vorhanden) | **Standard Taschen** | 18000 / 4000 / 1500 |
| 103 | D8 (vorhanden) | kleine Taschen | 18000 / 2500 / 1000 |
| 104 | D6 (vorhanden) | Feinarbeit | 20000 / 2000 / 800 |
| 201 | **Abrundfraeser HW R10**, Spitzen-D 10 (Neukauf) | Griffkante | 16000 / 3000 / 1500 |
| 202 / 203 | Abrundfraeser R15 / R20 (optional) | Griffkante gross | 14000 / 12000 |
| 204 | **Abrundfraeser HW R5**, Spitzen-D 10, D20 (Neukauf) | Taschenrand (alle Griffe) | 18000 / 3500 / 1500 |
| 301 | **V-Nutfraeser HW 60°, D16** (Neukauf) | Sloper 30°, Fase 30° | 18000 / 2500 / 800 |
| 302 | V-Nutfraeser HW 45°, D16 (optional) | Sloper 22,5° | 18000 / 2500 / 800 |

Schnittdaten sind vorsichtige Startwerte fuer Hartholz, keine Herstellerangaben. Schneidenlaenge, Zustellung und Spitzendurchmesser bitte mit den echten Fraesern abgleichen.

Kaufempfehlung fuer die Serie: Abrundfraeser R10 (eventuell spaeter R6 und R15 fuer Varianten) mit CNC-tauglichem Schaft fuer deine Aufnahme, und ein D12-Spiralfraeser mit **Zentrumsschnitt** und mindestens 35 mm Schneidenlaenge, damit 20–25 mm tiefe Taschen in einem Werkzeug gehen.

## Was belegt ist und was angenommen

Quellen: echte HOPS-**6.6.2.213**-Dateien einer Holz-Her-Maschine (GitHub `sebastian-meckovski/CNC-File-Editor`, Ordner `TestFiles`, z. B. `Ben.hop`, `Styrearm.hop`), eine HOPS-7.0-Befehlsuebersicht (`saschpe/vscode-nc-hops`, `samples/Hops-Befehle.hop`, Apache-2.0) und das Python-Paket `nc-hops` 0.2.6 (MIT, fuer HOPS 7.8). Von dort wurde nur das Format abgelesen, kein Code kopiert.

**Belegt (wortgleich in HOPS-6.6-Dateien):**
- Kopfblock `;MAKROTYP=0 … ;DIMENSION_UNIT=0`, `;MASCHINE=HOLZHER`
- `VARS` mit `DX := 424.0;*VAR*Dimension X`, dann `START`
- `Fertigteil (DX,DY,DZ,0,0,0.00,0.00,0.00,'',0,0,0)` (12 Parameter; HOPS 7 hat 13)
- `TOOLM (nr,a,b,c,d,_ANF,'1')` als Fraeseraufruf
- `SP (x,y,z,0,0,_ANF,0,…)` mit 17 Nullen, `G01 (x,y,z,0,0,0)`, `G02C (x,y,z,mx,my,0,0,0,0)`, `EP (0,_ANF,0)`
- Z = 0 ist die Oberflaeche, negative Z sind Tiefen (z. B. −15 bei 15 mm Platte = durch)
- Senkrechtes Eintauchen mit G01 und G02C mit Z-Aenderung kommen in den Beispielen vor

**Angenommen (bitte in HOPS bestaetigen):**
1. Reihenfolge der vier TOOLM-Zahlen = Eintauchvorschub, Vorschub, Austauchvorschub, Drehzahl. Abgeleitet aus `WZF (nr,_VE,_V,_VA,_SD,…)` in HOPS 7 und Werten wie `1990,5970,1990,19890` in den 6.6-Dateien.
2. `TOOLM` statt `WZF`. Die 6.6-Dateien nutzen TOOLM, HOPS 7 nutzt WZF; ob das an der Version oder der Sprache liegt, ist offen. Umschalten in `werkzeuge.json` → `werkzeugbefehl`.
3. SP 4. Parameter 0 = keine Radiuskorrektur (Bahn = Fraesermitte). Der Generator rechnet den Versatz selbst.
4. G02C = Uhrzeigersinn bei Blick auf die Sichtseite. Folgerung bei rechtsdrehender Spindel: Taschen im Gleichlauf, Griffkante (Richtung minus_x) ebenfalls.
5. Werkzeuglaenge wird bis zur Spitze gemessen (wichtig fuer den Abrundfraeser).
6. `;WZGV=` muss der Name deiner Werkzeugverwaltung sein (Platzhalter `EVOLUTION_ANPASSEN`).
7. Kein Park-Makro. Die 6.6-Beispiele haben `CALL HH_Park (VAL PARK:=3,X:=0,Y:=0)` nach Fertigteil; falls deine Programme so etwas brauchen, in `park_makro` eintragen.

## Pruefliste fuer dich in HOPS

1. **Vorab, 2 Minuten:** In HOPS ein leeres Programm anlegen, einen Fraeser aufrufen, eine Linie fraesen und speichern. Die .hop im Editor oeffnen und mit `HB-0001.hop` vergleichen: Heisst der Fraeseraufruf `TOOLM` oder `WZF`? Was steht bei `;WZGV=`? Diese Datei hilft mir am meisten.
2. Werkzeuge 102 und 201 in der HOPS-Werkzeugverwaltung anlegen bzw. auf echte Nummern umstellen. Stimmen in der Werkzeuganzeige Vorschub und Drehzahl mit der TOOLM-Zeile?
3. `HB-0001.hop` oeffnen: Oeffnet sie ohne Fehlermeldung? Brett 600 × 150 × 35 richtig dargestellt?
4. Nullpunkt: Liegt X0/Y0 links unten an der Auflage? Liegt die Tasche bei X 250–350, Y 69–101 und die Griffkante oben?
5. Simulation Tasche: 4 Ebenen bis −20 mm, Rampe auf der Mittellinie, keine Bewegung durch die Wand, Ecken mit R8.
6. Simulation Griffkante: Faehrt der Fraeser ausserhalb des Bretts an? Spitze buendig mit Oberkante, Profil R10 sauber? Kollidiert unten oder seitlich nichts mit Spannzangen/Anschlaegen?
7. Fraesrichtung und Werkzeugradiuskorrektur in der Simulation anschauen (Annahmen 3 und 4).
8. Dann MDF-Brett 600 × 150 × 35, wenn deine Steuerung einen Z-Versatz erlaubt, erst ca. 40 mm ueber dem Brett in der Luft laufen lassen, danach echt.
9. Am MDF nachmessen: Taschenmasse, Tiefe 20, Restboden 15, Radius 10.
