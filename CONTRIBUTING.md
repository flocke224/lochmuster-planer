# Mitwirken

Danke, dass du den Lochmuster-Planer besser machen willst! Fehlermeldungen, Ideen und Verbesserungen sind willkommen.

## Fehler melden

Bitte über [Issues](../../issues/new/choose) mit der Vorlage **„Fehler melden“**. Am meisten hilft:

- **Browser und Gerät** (z. B. Chrome 131 auf Windows 11, Safari auf iPhone 15)
- **Dateityp** des Bauteils (STEP, 3MF oder STL) und woher es stammt (CAD-Programm, Slicer, Plattform)
- **Was du getan hast** – Schritt für Schritt
- **Was du erwartet hast** und **was stattdessen passiert ist**
- Wenn möglich die **Einstellungsdatei** (Ergebniskarte → „Einstellungen sichern“) und – falls du sie teilen darfst – das **Bauteil** selbst
- Einen **Screenshot** und ggf. Meldungen aus der Browser-Konsole (F12 → Konsole)

## Ideen vorschlagen

Mit der Vorlage **„Idee vorschlagen“**. Beschreibe am besten, wofür du die Funktion brauchst – ein konkretes Bauteil oder Anwendungsfall hilft mehr als eine fertige Lösung.

## Code

Der Planer ist absichtlich **eine einzige `index.html`** ohne Build-Schritt und ohne Framework. Bitte dabei bleiben.

### Aufbau der Datei

| Abschnitt | Inhalt |
|---|---|
| `<style>` im Kopf | Gestaltung: Farben (`--bg`, `--card`, `--acc` …) mit `light-dark()`, Navigationsleiste, Listen, Ergebniskarte, Ansicht, Skizze, Anleitung |
| `<nav>`, `<main id="planner">` | Navigationsleiste, Ansicht mit Würfel, Vorlagen, Einstellungsgruppen, Ergebniskarte |
| `<main id="guide">` | Anleitung; Beispielbilder über `data-demo="…"` |
| `<script type="text/plain" id="wsrc">` | Quelltext des **Geometrie-Workers** (Manifold, OpenCascade), wird zur Laufzeit als Blob-Worker gestartet |
| `<script type="module">` | Hauptprogramm, gegliedert durch Kommentare `// ===== … =====` |

Wichtige Teile im Hauptprogramm:

- **Einstellungen & Verlauf** – `DEF` (Standardwerte), `FLD` (Reglerbereiche), `sanitize()`, Undo/Redo über `hist`/`fut`
- **3D-Ansicht** – three.js-Szene, Navigationswürfel (`cubeParts`, `orbitBy`, `viewDir`)
- **Topologie** – `buildTopo()` findet ebene Bereiche, `computeFace()` und `faceFromLoops()` bauen die Fläche, `buildEdges()` erkennt Kanten, `buildAccel()` legt Suchgitter an
- **Formen** – `lattice()` liefert Lochform und Raster je Typ, `finalize()` wandelt Linien/Bögen in Polygone
- **Passt ein Loch?** – `makeClassifier()` (0 = ganz, 1 = anschneiden, 2 = weg), `allowedArea()` (Abstandsfläche mit Abstand je Kante), `clipSoft()` (Anschneiden)
- **Muster erzeugen** – `genPattern()`, `genVoronoi()`, `finish()`
- **Skizze** – `sketchSVG()` für Ansicht, Mini-Vorschau und Anleitung
- **Export** – `write3MF()`, `writeSTL()`, `writeSVG()`, `writeDXF()`, `saveFile()`

### Regeln

- **Deutsch** in Oberfläche und Anleitung, Du-Form, kurze klare Sätze.
- Gestaltung wie Wandpaneel- und Wandrahmen-Planer: iOS-Einstellungslisten (`.group` / `.li`), Segmente (`.seg`), Schalter (`.sw`), Ergebniskarte (`.res`).
- Jede neue Einstellung bekommt einen Standardwert in `DEF`, ggf. einen Bereich in `FLD` und eine Prüfung in `sanitize()`.
- Werte aus Dateien oder Nutzereingaben nie als HTML einsetzen – `textContent` oder `esc()` verwenden.
- Bibliotheksversionen fest angeben; bei Updates `sw.js` mitziehen.
- Neue Funktionen in der **Anleitung** beschreiben und in **CHANGELOG.md** eintragen.

### Vor einem Pull Request prüfen

- [ ] Beispiel-Platte lädt, Muster erscheint
- [ ] STEP-, 3MF- und STL-Datei laden, Fläche wählen, Muster ändern
- [ ] Export 3MF, STL, STEP (mit STEP-Datei), SVG und DXF öffnet sich in Slicer bzw. CAD
- [ ] Hell, dunkel und automatisch sehen richtig aus
- [ ] Handy-Breite (390 px): nichts ragt über den Rand, Ergebnisleiste erscheint
- [ ] Keine Fehler in der Browser-Konsole
- [ ] Anleitung und CHANGELOG ergänzt, Version in `sw.js` hochgezählt

## Lizenz

Mit einem Beitrag erklärst du dich einverstanden, dass er unter der [MIT-Lizenz](LICENSE) des Projekts veröffentlicht wird.
