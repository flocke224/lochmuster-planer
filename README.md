# Lochmuster-Planer

**Lochmuster in STEP-, 3MF- und STL-Bauteile schneiden – bevor gedruckt wird.**

Ein kostenloses Web-Tool, mit dem du Sechsecke, Kreise, n-Ecke, Langlöcher oder Voronoi-Zellen in ebene Flächen deiner Bauteile schneidest: für Lüftungsgitter, Lautsprecherblenden, Leichtbau, Sichtblenden oder einfach als Gestaltung. Du lädst das Bauteil, klickst eine Fläche an, stellst das Muster ein – und die Löcher werden sofort geschnitten. Am Ende stehen 3MF und STL für den Slicer, eine exakt geschnittene STEP-Datei für das CAD und die Fläche als SVG oder DXF für Laser und Fräse. Läuft komplett im Browser, ohne Anmeldung und ohne Installation – auf Computer, Tablet und Handy. Deine Dateien verlassen dabei nie deinen Rechner.

👉 **Direkt ausprobieren: [flocke224.github.io/lochmuster-planer](https://flocke224.github.io/lochmuster-planer/)**

![Lochmuster-Planer: Beispiel-Platte mit Wabenmuster in der 3D-Ansicht](docs/ueberblick.jpg)

---

## Inhalt

- [Warum?](#warum)
- [Funktionen](#funktionen)
- [Anleitung](#anleitung)
- [Auf dem Handy](#auf-dem-handy)
- [Schnellstart](#schnellstart)
- [Tastenkürzel und Bedienkniffe](#tastenkürzel-und-bedienkniffe)
- [Technik](#technik)
- [Auf GitHub Pages veröffentlichen](#auf-github-pages-veröffentlichen)
- [Datenschutz](#datenschutz)
- [Grenzen und bekannte Einschränkungen](#grenzen-und-bekannte-einschränkungen)
- [Fehlerbehebung](#fehlerbehebung)
- [Mitwirken](#mitwirken)
- [Lizenz](#lizenz)

---

## Warum?

Ein Lochmuster sieht einfach aus – bis man es konstruiert. Im CAD heißt das: Skizze anlegen, Polygon zeichnen, Muster aufziehen, an jeder Bohrung und jeder Kante die Löcher von Hand löschen, die zu nah kommen, Randlöcher nachbearbeiten, und bei jeder Änderung der Schlüsselweite von vorne anfangen. Im Slicer geht es gar nicht, und Netze aus 3MF oder STL lassen sich im CAD kaum sinnvoll bearbeiten.

Der Lochmuster-Planer macht daraus ein paar Klicks: Er erkennt die Fläche, ihre Kanten und vorhandenen Bohrungen, hält überall den gewünschten Abstand ein, schneidet Randlöcher auf Wunsch an und rechnet bei jeder Änderung sofort neu – inklusive Öffnungsgrad, eingespartem Material und Gewicht. Für STEP-Dateien wird am Ende mit einem echten CAD-Kern exakt geschnitten.

Er ist der Bruder des [Wandpaneel-Planers](https://flocke224.github.io/wandpaneel/) und des [Wandrahmen-Planers](https://flocke224.github.io/wandrahmen/) und genauso aufgebaut.

## Funktionen

### Bauteile laden

- **STEP / STP** aus Fusion, SolidWorks, Inventor, FreeCAD, Onshape & Co. – gelesen mit dem CAD-Kern **OpenCascade**, mehrere Volumenkörper, Erkennung ebener Flächen
- **3MF** aus Bambu Studio, PrusaSlicer, OrcaSlicer, Cura – auch **Projektdateien mit mehreren Teilen** und Komponenten in Unterdateien, Einheiten werden umgerechnet
- **STL** binär oder als Text
- Laden per Knopf oder **Ziehen und Ablegen** irgendwo auf die Seite
- **Name des Bauteils** frei vergebbar – er landet in Dateinamen, 3MF-Objektnamen, STEP-Produktnamen und SVG-Titel
- Eingebaute **Beispiel-Platte** mit Bohrungen und Ausschnitt zum Ausprobieren

### Ansicht und Navigation

- **3D-Ansicht** mit Drehen, Verschieben und Zoomen per Maus oder Touch
- **Navigationswürfel** unten rechts wie bei Fusion oder SolidWorks: Flächen, Kanten und Ecken anklicken für Oben, Vorne, Rechts … und alle Zwischenansichten, **gedrückt halten und ziehen dreht das Modell**
- **ISO-Ansicht** und **Draufsicht** auf die gewählte Fläche per Knopf
- **Skizze**: die gewählte Fläche als maßstäbliche 2D-Zeichnung mit Außenmaßen, Abstandslinie, Ursprung, angeschnittenen und entfernten Löchern
- **Klick-Modus** „Fläche“, „Löcher“ oder „Kanten“ – ein Klick wählt Flächen, entfernt einzelne Löcher oder wählt Kanten für eigene Abstände
- **Vergrößern** auf Vollbild, **Seitenbreite** iPad / Laptop / Monitor / Voll oder frei an den Griffen ziehen
- **Tag- und Nachtmodus** (automatisch, hell, dunkel)

| Skizze mit angeschnittenen Waben | Abstand je Kante in 3D |
|---|---|
| ![Skizze der Fläche mit angeschnittenen Sechsecken](docs/skizze.jpg) | ![Kante gewählt, eigener Abstand von 14 mm](docs/kanten.jpg) |

### Mustertypen

| Typ | Größe | Besonderheiten |
|---|---|---|
| **Sechseck** | Schlüsselweite | Wabe mit überall gleichem Steg, Spitze oben oder flach |
| **Kreis** | Durchmesser | versetzt, Raster oder kreisförmig |
| **Quadrat** | Kantenlänge | Eckenradius, Formdrehung, versetzt wie Mauersteine |
| **n-Eck** | Umkreis-Ø | 3 bis 12 Ecken, Formdrehung, Eckenradius |
| **Raute** | Breite × Höhe | hohe Rauten drucken in senkrechten Wänden ohne Stützen |
| **Dreieck** | Kantenlänge | stehend und hängend, gleichmäßiger Steg – klassischer Leichtbau |
| **Langloch** | Breite × Länge | halbrunde Enden, Formdrehung |
| **Voronoi** | Zellgröße | organische Zellen, Gleichmäßigkeit, „Neu mischen“ |

Für alle Muster: **Steg** (Material zwischen zwei Löchern), **Eckenradius**, **Drehung**, **Versatz**. Jeder Regler springt per **Doppelklick** auf seinen Standardwert zurück.

![Acht Vorlagen nebeneinander: Lüftungsgitter, Wabe angeschnitten, Lautsprecher, Schlitze, Leichtbau, Fünfecke, Kranz um Bohrung, Voronoi](docs/muster.jpg)

### Anordnung und Ursprung

- **Versetzt** bzw. **Wabe**, **Raster** oder **Kreisförmig** in Ringen
- **Drehung** des ganzen Musters und **Formdrehung** der einzelnen Löcher – der Steg bleibt dabei erhalten
- **Ursprung** in der Flächenmitte oder **auf einer vorhandenen Bohrung** – auch per Klick in der Skizze; ein zweiter Klick, der Hinweis unten links oder „Zurücksetzen“ führt zurück zur Flächenmitte
- Kreisförmig mit **Start-Radius** und **Formen mitdrehen** – etwa ein Lochkranz um eine Bohrung oder strahlenförmige Langlöcher
- **Versatz X/Y** in mm

### Rand, Bohrungen und einzelne Kanten

- Außenkante: **nur ganze Löcher** oder **anschneiden** (z. B. halbe Sechsecke am Rand)
- Vorhandene Bohrungen und Ausschnitte: **aussparen**, **anschneiden** oder **ignorieren**
- **Getrennte Abstände** für Außenkante und Bohrungen
- **Abstand je Kante**: Kanten werden wie im CAD erkannt (Geraden, Bögen, Bohrungen, Ausschnitte), nummeriert und benannt („Gerade oben · 126,0 mm“, „Bogen unten rechts · R 7,0“). Per Klick in 3D oder Skizze wählen, mit Umschalt mehrere – oder in der einklappbaren Liste **„Kanten einzeln“** eintragen. Die gerade bearbeitete Kante wird **rot markiert**, auch in der mitlaufenden Vorschau.
- **Mindestgröße** angeschnittener Löcher gegen Splitter
- Schutz vor **losen Ringen**: Löcher, die eine Bohrung komplett umschließen würden, fallen mit Hinweis weg

| Liste „Kanten einzeln“ mit roter Markierung | Gehäuse mit Mustern auf zwei Wänden |
|---|---|
| ![Kantenliste, Kante 5 rot markiert in der Vorschau](docs/kanten-liste.jpg) | ![STEP-Gehäuse mit Waben vorne und Lochkranz rechts](docs/gehaeuse.jpg) |

### Bereich, Verlauf, Tiefe

- **Bereich**: Muster nur in einem Rechteck oder Kreis, frei positioniert – z. B. vor einem Lüfter
- **Größenverlauf** linear (mit Richtung) oder radial vom Ursprung, Anfangs- und Endgröße in Prozent
- **Löcher einzeln entfernen** und zurückholen, alle auf einmal zurückholen
- Schnitttiefe **„Diese Wand“** (gemessene Wandstärke – ideal für Gehäuse), **„Durch alles“** oder **feste Tiefe** für Taschen
- **Mehrere Flächen**: Muster übernehmen, nächste Fläche anklicken, übernommene Muster einzeln wieder entfernen

### Ergebnis

- **Lochanzahl**, **Öffnungsgrad**, **Raster/Teilung**
- **Material entfernt** in cm³ und Prozent
- **Gewicht vorher → nachher** mit 14 voreingestellten Materialien (PLA, PETG, ABS, ASA, PA, TPU, PC, Resin, Acryl, Sperrholz, Aluminium, Stahl, Edelstahl, Messing) und **eigenen Materialien mit Dichte**
- **Prüfungen**: Steg schmaler als zwei Linienbreiten der Düse, sehr kleine Löcher, weggelassene Ringe, „Durch alles“ trifft Wände dahinter, viele Löcher für STEP

### Export

| Format | Inhalt |
|---|---|
| **3MF** | Jeder Körper als eigenes Objekt mit Bauteilnamen – direkt in den Slicer |
| **STL** | Binäre STL, alle Körper in einer Datei |
| **STEP** | Nur bei STEP-Dateien: alle Muster **exakt** mit OpenCascade aus dem Original geschnitten – Kreise und Radien bleiben echte Bögen, Bauteilname als Produktname |
| **SVG** | Die gewählte Fläche 1:1 in mm, Bögen als echte Bögen, Nullpunkt unten links |
| **DXF** | R12, mm, Ebenen `KONTUR` und `LOECHER`, Bögen als echte Wölbung – für Laser, Fräse, Blech und CAD-Skizze |
| **JSON** | Alle Mustereinstellungen und der Bauteilname zum Sichern und Weitergeben |

### Sichern und Bedienen

- **Vorlagen** zum Antippen: Lüftungsgitter, Wabe angeschnitten, Lautsprecher, Lochblech, Schlitze, Leichtbau, Fünfecke, Kranz um Bohrung, Voronoi, Verlauf
- **Eigene Vorlagen** im Browser speichern, laden, löschen
- **Einstellungen** als JSON sichern und öffnen
- **Rückgängig und Wiederherstellen** (Strg+Z / Strg+Umschalt+Z), auch für einzeln entfernte Löcher und Kantenabstände
- Letzte Einstellungen, Darstellung, Seitenbreite, Ansicht, eigene Materialien bleiben gespeichert
- Als **App installierbar** und **offline** nutzbar; installiert lassen sich STEP-, 3MF- und STL-Dateien direkt damit öffnen

| Einstellungen und Ergebniskarte | Nachtmodus |
|---|---|
| ![Einstellungen links, Ergebniskarte rechts](docs/einstellungen.jpg) | ![Planer im Nachtmodus mit Dreiecksmuster](docs/nacht.jpg) |

## Anleitung

Eine ausführliche Bedienungsanleitung mit 17 Beispielbildern ist im Tool eingebaut – oben in der Navigation auf **Anleitung** tippen oder direkt [#anleitung](https://flocke224.github.io/lochmuster-planer/#anleitung) öffnen. Einzelne Kapitel lassen sich verlinken, z. B. [#g-kanten](https://flocke224.github.io/lochmuster-planer/#g-kanten) für „Abstand je Kante“.

Die Beispielbilder in der Anleitung werden nicht als Bilddateien mitgeliefert, sondern beim Öffnen vom echten Muster-Kern des Planers gezeichnet – sie stimmen also immer mit dem Verhalten des Tools überein.

![Anleitung im Tool: Rand und vorhandene Bohrungen](docs/anleitung.jpg)

## Auf dem Handy

![Planer auf dem Handy](docs/handy.jpg)

Auf dem Handy stehen Ansicht, Einstellungen und Ergebnis untereinander. Eine mitlaufende Vorschau oben und eine Ergebnisleiste unten behalten Lochanzahl und Öffnung im Blick; „Export“ springt zur Ergebniskarte. Über „Zum Home-Bildschirm“ (Safari) bzw. „App installieren“ (Chrome) lässt sich der Planer wie eine App einrichten.

## Schnellstart

1. **Bauteil laden** – „Öffnen“ oder Datei in die Ansicht ziehen. Namen des Bauteils prüfen.
2. **Fläche anklicken** – sie leuchtet beim Überfahren blau auf.
3. **Muster wählen** – Vorlage antippen oder Typ, Größe, Steg und Eckenradius einstellen.
4. **Anordnung und Abstände** festlegen – bei Bedarf Ursprung auf eine Bohrung und eigene Abstände für einzelne Kanten.
5. **Ergebnis prüfen** – Lochanzahl, Öffnungsgrad, Gewicht, Hinweise; in der Skizze kontrollieren.
6. **Exportieren** – 3MF für den Slicer, STEP für das CAD, SVG oder DXF für Laser und Zeichnung.

## Tastenkürzel und Bedienkniffe

| Aktion | So geht's |
|---|---|
| Rückgängig | <kbd>Strg</kbd>+<kbd>Z</kbd> · Mac: <kbd>⌘</kbd>+<kbd>Z</kbd> |
| Wiederherstellen | <kbd>Strg</kbd>+<kbd>Umschalt</kbd>+<kbd>Z</kbd> oder <kbd>Strg</kbd>+<kbd>Y</kbd> |
| Auswahl aufheben · zurück zu „Fläche“ · Vollbild beenden | <kbd>Esc</kbd> |
| Mehrere Kanten wählen | <kbd>Umschalt</kbd>, <kbd>Strg</kbd> oder <kbd>⌘</kbd> + Klick |
| Regler auf Standard zurücksetzen | Doppelklick auf den Regler |
| Modell drehen am Würfel | Würfel gedrückt halten und ziehen |
| Normalansicht | Fläche, Kante oder Ecke des Würfels anklicken |
| Ursprung zurücksetzen | Bohrung in der Skizze erneut anklicken oder „Zurücksetzen“ unten links |
| Seitenbreite | Griffe links/rechts ziehen, Pfeiltasten auf dem Griff, Doppelklick setzt zurück |

## Technik

- **Eine einzige `index.html`** mit HTML, CSS und JavaScript – kein Build, kein Framework, keine Installation
- Bibliotheken werden als ES-Module bzw. WebAssembly von [jsDelivr](https://www.jsdelivr.com/) geladen, Versionen fest angepinnt:

| Bibliothek | Version | Aufgabe | Lizenz |
|---|---|---|---|
| [three.js](https://threejs.org/) | 0.180.0 | 3D-Ansicht, Navigationswürfel, Linien | MIT |
| [Manifold](https://github.com/elalish/manifold) (`manifold-3d`) | 3.5.5 | Boolesche Operationen auf Netzen (Vorschau, 3MF/STL), 2D-Versatz und -Schnitt (Abstände, Anschneiden, Voronoi) | Apache-2.0 |
| [replicad](https://replicad.xyz/) | 1.2.1 | Zugriff auf OpenCascade: STEP lesen, exakt schneiden, STEP schreiben | MIT |
| [OpenCascade](https://dev.opencascade.org/) (`replicad-opencascadejs`) | 1.2.1 | CAD-Kern (WebAssembly, rund 23 MB, nur bei STEP geladen) | LGPL-2.1 |
| [fflate](https://github.com/101arrowz/fflate) | 0.8.2 | 3MF lesen und schreiben (ZIP) | MIT |
| [Inter](https://rsms.me/inter/) | – | Schrift über Google Fonts (Fallback hinter SF Pro) | OFL-1.1 |

Einzelheiten zu den Lizenzen stehen in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

### Aufbau

```
Hauptthread                                   Web Worker (Geometrie)
───────────────────────────────────────────   ──────────────────────────────────────────
Oberfläche, Formulare, Verlauf (Undo/Redo)    Manifold: Netze laden, prüfen, schneiden
three.js-Ansicht, Würfel, Auswahl             OpenCascade: STEP lesen und vernetzen,
Flächenerkennung (ebene Bereiche, Kanten)       ebene Flächen erkennen,
Muster-Engine: Raster, Ringe, Voronoi,          exakter Schnitt für den STEP-Export
  Klassifizierung ganz/angeschnitten/weg      3MF/STL-Schnitt der Vorschau
2D-Manifold: Abstandsflächen, Anschneiden     ← Lochformen + Ebene + Tiefe
Skizze (SVG), Exporte 3MF/STL/SVG/DXF/JSON    → geschnittene Netze, Volumen, STEP
```

So läuft ein Schnitt ab:

1. Der Planer sucht im Netz zusammenhängende, ebene Dreiecksbereiche. Ein Klick wählt einen davon; aus seinem Rand entstehen die Konturen der Fläche in einem eigenen 2D-Koordinatensystem und daraus die Kanten (Geraden, Bögen, Bohrungen).
2. Die Muster-Engine legt das Raster oder die Ringe über die Fläche und prüft jede Lochposition gegen Kanten und Bohrungen – mit dem Abstand der jeweiligen Kante. Ergebnis: passt ganz, wird angeschnitten oder fällt weg.
3. Angeschnittene Löcher werden mit Manifold in 2D an der Abstandsfläche (Kontur minus Abstand je Kante) abgeschnitten.
4. Alle Lochformen gehen als eine 2D-Querschnittsfläche an den Worker, werden auf die Tiefe extrudiert, in die Lage der Fläche gedreht und vom Bauteil abgezogen. Das dauert typischerweise Millisekunden.
5. Beim STEP-Export baut der Worker jede Lochform als OpenCascade-Skizze mit echten Bögen, extrudiert sie und schneidet alle Muster aus dem Original-Volumenkörper.

### Speicherung

Nur lokal im Browser (`localStorage`), nichts wird hochgeladen:

| Schlüssel | Inhalt |
|---|---|
| `lochmuster.p` | Letzte Mustereinstellungen |
| `lochmuster.ui` | Darstellung, Seitenbreite, Ansicht, Bauteilname |
| `lochmuster.tpl` | Eigene Vorlagen |
| `lochmuster.mat` | Eigene Materialien |

### Dateien

```
index.html               Der Planer inkl. Anleitung
manifest.webmanifest     App-Manifest (Installation, Datei-Öffnen)
sw.js                    Service Worker (offline)
icon-*.png               App-Icons, favicon-32.png
social.jpg               Vorschaubild für Links (Open Graph)
docs/                    Screenshots für diese README
.github/ISSUE_TEMPLATE/  Vorlagen für Fehlermeldungen und Ideen
.nojekyll                GitHub Pages ohne Jekyll ausliefern
CHANGELOG.md             Änderungen je Version
CONTRIBUTING.md          Hinweise zum Mitwirken
THIRD-PARTY-NOTICES.md   Lizenzen der verwendeten Bibliotheken
LICENSE                  MIT-Lizenz
```

### Lokal starten

Für Module, Web Worker und Service Worker einen kleinen Webserver nutzen:

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

Eine Internetverbindung braucht der Planer beim ersten Start für die Bibliotheken. Danach hält der Service Worker sie vor.

## Auf GitHub Pages veröffentlichen

1. Auf GitHub ein neues, öffentliches Repository **`lochmuster-planer`** anlegen.
2. Alle Dateien dieses Ordners ins Hauptverzeichnis legen – per „Add file → Upload files“ im Browser oder mit Git:
   ```bash
   git init
   git add .
   git commit -m "Lochmuster-Planer"
   git branch -M main
   git remote add origin https://github.com/flocke224/lochmuster-planer.git
   git push -u origin main
   ```
   Wichtig: Die versteckten Dateien `.nojekyll` und den Ordner `.github` mit hochladen. Beim Upload im Browser werden versteckte Dateien unter macOS nur angezeigt, wenn im Finder <kbd>⌘</kbd>+<kbd>Umschalt</kbd>+<kbd>.</kbd> gedrückt ist.
3. Unter **Settings → Pages** bei „Build and deployment“ als Quelle **Deploy from a branch**, den Branch `main` und den Ordner `/ (root)` wählen und speichern.
4. Nach ein bis zwei Minuten ist der Planer unter `https://flocke224.github.io/lochmuster-planer/` erreichbar.
5. Optional unter **About** (Zahnrad rechts auf der Repo-Startseite) die Adresse als Website eintragen und Themen wie `3d-printing`, `cad`, `step`, `3mf`, `pattern`, `honeycomb`, `voronoi` vergeben.

Anderer Repository-Name? Dann in `index.html` die beiden Adressen bei `og:url` und `og:image` anpassen, sonst zeigt die Linkvorschau auf die falsche Seite. Alles andere arbeitet mit relativen Pfaden.

### Aktualisieren

Nach Änderungen an `index.html` in `sw.js` die Versionsnummer hochzählen (`lochmuster-v1` → `lochmuster-v2` usw.), damit installierte Apps und bereits geöffnete Browser die neue Version sicher laden. Und in [CHANGELOG.md](CHANGELOG.md) eintragen, was neu ist.

### Optional: Bibliotheken selbst hosten

Der Planer lädt die WebAssembly-Dateien zuerst von jsDelivr und versucht es sonst im Unterordner `vendor/`. Wer ganz ohne CDN auskommen oder strenge Sicherheitsrichtlinien erfüllen muss, legt dort ab:

```
vendor/manifold.wasm          aus dem npm-Paket manifold-3d@3.5.5 (rund 0,5 MB)
vendor/replicad_single.wasm   aus dem npm-Paket replicad-opencascadejs@1.2.1, Ordner dist (rund 23 MB)
```

```bash
npm pack manifold-3d@3.5.5 replicad-opencascadejs@1.2.1
tar -xzf manifold-3d-3.5.5.tgz package/manifold.wasm
tar -xzf replicad-opencascadejs-1.2.1.tgz package/dist/replicad_single.wasm
mkdir -p vendor && mv package/manifold.wasm package/dist/replicad_single.wasm vendor/
```

Die JavaScript-Module kommen weiterhin von jsDelivr; für eine vollständig CDN-freie Version müssten auch sie lokal abgelegt und die Adressen in `index.html` angepasst werden.

## Datenschutz

- Bauteile, Einstellungen, Vorlagen und Materialien bleiben **auf deinem Gerät**. Es gibt keinen Server, keine Anmeldung, keine Auswertung, keine Cookies.
- Beim Laden der Seite fragt der Browser die Bibliotheken bei **jsDelivr** und die Schrift bei **Google Fonts** an. Dabei sieht der jeweilige Anbieter wie bei jeder Webseite deine IP-Adresse. Mit dem selbst gehosteten `vendor/`-Ordner und ohne Google Fonts lässt sich das vermeiden.
- GitHub Pages protokolliert Zugriffe auf die Seite nach den [Bedingungen von GitHub](https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement).

## Grenzen und bekannte Einschränkungen

- Muster gehen nur auf **ebene** Flächen, nicht auf Zylinder oder Freiformflächen.
- Vorschau, 3MF und STL arbeiten mit einem **Dreiecksnetz**; Rundungen sind dort fein facettiert. Exakt ist nur der STEP-Export.
- **Netze müssen geschlossen sein** („manifold“). Defekte 3MF/STL bitte vorher im Slicer reparieren.
- Den **exakten STEP-Export** gibt es nur, wenn eine STEP-Datei geladen ist.
- Der 3MF-Export enthält **nur Geometrie** – keine Slicer-Einstellungen, Farben, Modifier oder Plattenbelegung.
- Sehr viele Löcher (mehrere tausend) machen Vorschau und vor allem den STEP-Export langsamer.
- Die Kantenerkennung arbeitet auf der Kontur. Sehr unregelmäßige Konturen (z. B. aus Scans) zerfallen in viele kleine Kanten.
- Im **Claude-Artifact** kommen 3MF, STL, STEP und DXF als ZIP, weil die Umgebung nur bestimmte Dateitypen direkt speichert. Auf GitHub Pages gibt es diese Einschränkung nicht.

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| „Kein geschlossener Volumenkörper“ | Netz im Slicer reparieren („Modell reparieren“) und neu exportieren, oder STEP verwenden |
| STEP lädt nicht / „CAD-Kern konnte nicht geladen werden“ | Internetverbindung prüfen; der Kern ist rund 23 MB groß. Werbe- oder Skriptblocker für jsdelivr.net ausnahmsweise erlauben |
| Fläche leuchtet nicht auf | Sie ist gebogen oder sehr klein – oder oben ist nicht „Klick wählt: Fläche“ aktiv |
| STEP-Knopf ist grau | Es ist keine STEP-Datei geladen |
| An einer Stelle passt kein Loch | „Anschneiden“ einschalten, Abstand dieser Kante unter „Kanten einzeln“ verringern oder das Muster verschieben |
| Neue Version kommt nicht an | Seite neu laden; bei installierter App einmal schließen und neu öffnen. Bei eigener Änderung die Version in `sw.js` hochzählen |
| Gewicht passt nicht | Material prüfen oder ein eigenes mit der Dichte aus dem Datenblatt anlegen; das Gewicht gilt für 100 % Füllung |
| Viele kleine Kanten in der Liste | Kontur aus einem Netz mit unregelmäßiger Vernetzung – den umlaufenden Abstand nutzen oder STEP laden |

## Mitwirken

Fehler gefunden oder eine Idee? Gern ein [Issue](../../issues) anlegen – die Vorlagen fragen alles Nötige ab. Wie der Code aufgebaut ist und worauf bei Änderungen zu achten ist, steht in [CONTRIBUTING.md](CONTRIBUTING.md).

## Lizenz

[MIT](LICENSE) © 2026 Florian Krämer

Die eingebundenen Bibliotheken stehen unter ihren eigenen Lizenzen, siehe [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). OpenCascade (LGPL-2.1) wird unverändert als eigenständige WebAssembly-Datei geladen und kann jederzeit durch eine andere Version ersetzt werden.

## Hinweise

Alle Werte sind Richtwerte. Wandstärken, Stege und Gewichte vor der Fertigung am Bauteil prüfen; für tragende oder sicherheitsrelevante Teile ersetzt der Planer keine Festigkeitsberechnung. Produktnamen von Slicern und CAD-Programmen dienen nur der Orientierung. Der Planer ist ein privates Projekt.
