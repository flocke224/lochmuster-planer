# Änderungen

Alle nennenswerten Änderungen am Lochmuster-Planer. Versionen nach [Semantic Versioning](https://semver.org/lang/de/).

## [2.2.1] – 2026-12-05

### Geändert
- **Mindestabstand 0,2 mm** zur Außenkante, zu Bohrungen und für einzelne Kanten. Kleinere Eingaben setzt der Planer auf 0,2 mm und zeigt einen kurzen Hinweis; ältere Einstellungen mit 0 mm werden beim Laden angepasst.

## [2.2.0] – 2026-12-04

### Neu
- **Doppelklick auf einen Regler** setzt ihn auf seinen Standardwert zurück; der Wert steht im Tooltip.
- **Eigene Materialien** mit Name und Dichte anlegen, ändern und löschen – sie bleiben im Browser gespeichert und stehen in der Liste unter „Eigene Materialien“.
- **Ursprung zurücksetzen**: Hinweis mit „Zurücksetzen“ unten links in der Ansicht, zweiter Klick auf die Bohrung in der Skizze, Knopf „Ursprung und Versatz zurücksetzen“.
- **Kante beim Bearbeiten rot markiert** – in 3D, in der Skizze und in der mitlaufenden Vorschau, sobald ein Feld unter „Kanten einzeln“ den Fokus hat. Die Vorschau erscheint dafür auch, wenn sie zuvor ausgeblendet war.
- Als **App installierbar** mit Manifest, Icons und Service Worker; offline nutzbar, installiert lassen sich STEP-, 3MF- und STL-Dateien direkt öffnen.
- **Anleitung komplett neu**: 21 Kapitel, 17 Beispielbilder aus dem echten Muster-Kern, Tastenkürzel-Tabelle, Fragen.

### Geändert
- „Kanten einzeln“ ist eine **einklappbare Gruppe**; die Überschrift zeigt Anzahl der Kanten und eigener Abstände.

## [2.1.0] – 2026-12-04

### Neu
- **Navigationswürfel ziehen** dreht das Modell; ein kurzer Klick springt weiterhin in die Ansicht.
- **Abstand je Kante**: Kanten werden wie im CAD erkannt (Geraden, Bögen, Bohrungen, Ausschnitte), in 3D und Skizze anklickbar (Umschalt für mehrere), eigener Abstand über ein Feld in der Ansicht oder in der Liste „Kanten einzeln“.
- **Klick-Modus** „Fläche / Löcher / Kanten“ statt „Löcher bearbeiten“.

## [2.0.0] – 2026-12-04

### Neu
- Oberfläche im Stil von Wandpaneel- und Wandrahmen-Planer: Navigationsleiste mit Planer/Anleitung, Seitenbreite, Rückgängig/Wiederherstellen, Tag/Nacht; iOS-Einstellungslisten; Ergebniskarte; mitlaufende Vorschau; Ergebnisleiste auf dem Handy.
- **Randlöcher anschneiden** (z. B. halbe Sechsecke) mit Mindestgröße.
- **Vorhandene Bohrungen**: aussparen, anschneiden oder ignorieren, mit eigenem Abstand.
- **n-Ecke** mit 3 bis 12 Ecken, **Formdrehung**.
- **Anordnung kreisförmig**, **Ursprung auf einer Bohrung**.
- **Größenverlauf** linear oder radial.
- **Löcher einzeln entfernen**.
- **Navigationswürfel** und **ISO-Ansicht**.
- **2D-Skizze** mit Maßen, Export als **SVG** und **DXF**.
- **Name des Bauteils** für Dateinamen, 3MF und STEP.
- Gewicht nach Material, Steg-Prüfung gegen die Düse, Vorlagen-Chips, eigene Vorlagen, Einstellungen als JSON.

## [1.0.0] – 2026-12-03

### Neu
- Erste Version: STEP, 3MF und STL laden, ebene Fläche anklicken, Sechseck-, Kreis-, Quadrat-, Rauten-, Dreieck-, Langloch- und Voronoi-Muster mit Größe, Steg, Eckenradius, Drehung und Versatz.
- Randabstand mit nur ganzen Löchern, Bereich Rechteck/Kreis, Tiefe „Diese Wand“, „Durch alles“ oder fest.
- Live-Schnitt mit Manifold, exakter STEP-Export mit OpenCascade, 3MF- und STL-Export.
- Mehrere Flächen nacheinander, Ergebnis mit Öffnungsgrad und eingespartem Material.
