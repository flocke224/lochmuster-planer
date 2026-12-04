# Verwendete Bibliotheken und Lizenzen

Der Lochmuster-Planer selbst steht unter der [MIT-Lizenz](LICENSE). Er lädt zur Laufzeit die folgenden Bibliotheken unverändert von [jsDelivr](https://www.jsdelivr.com/) (oder optional aus dem Ordner `vendor/`). Sie werden nicht in `index.html` eingebettet und stehen unter ihren eigenen Lizenzen.

| Bibliothek | Version | Lizenz | Quelle |
|---|---|---|---|
| three.js | 0.180.0 | MIT | https://github.com/mrdoob/three.js |
| three.js Addons (OrbitControls, BufferGeometryUtils, LineSegments2, LineSegmentsGeometry, LineMaterial) | 0.180.0 | MIT | https://github.com/mrdoob/three.js/tree/dev/examples/jsm |
| manifold-3d (Manifold) | 3.5.5 | Apache-2.0 | https://github.com/elalish/manifold |
| replicad | 1.2.1 | MIT | https://github.com/sgenoud/replicad |
| replicad-opencascadejs (OpenCascade Technology, Emscripten-Build) | 1.2.1 | LGPL-2.1-only | https://github.com/sgenoud/replicad · https://dev.opencascade.org |
| flatbush, opentype.js (Abhängigkeiten von replicad) | laut replicad 1.2.1 | ISC bzw. MIT | https://github.com/mourner/flatbush · https://github.com/opentypejs/opentype.js |
| fflate | 0.8.2 | MIT | https://github.com/101arrowz/fflate |
| Inter (Schrift, über Google Fonts) | – | SIL Open Font License 1.1 | https://rsms.me/inter/ |

## Hinweis zu OpenCascade (LGPL-2.1)

OpenCascade wird als eigenständige, unveränderte WebAssembly-Datei (`replicad_single.wasm`) samt Lademodul (`replicad_single.js`) zur Laufzeit geladen – und nur dann, wenn eine STEP-Datei geöffnet oder exportiert wird. Der Planer ist kein abgeleitetes Werk dieser Dateien im Sinne einer statischen Verlinkung. Nutzer können die Bibliothek jederzeit gegen eine andere, kompatible Version austauschen, indem sie die Adresse in `index.html` ändern oder eine eigene Datei im Ordner `vendor/` ablegen. Der Quelltext von OpenCascade ist unter https://github.com/Open-Cascade-SAS/OCCT verfügbar, der Build für replicad unter https://github.com/sgenoud/replicad.

## Lizenztexte

- MIT: https://opensource.org/license/mit
- Apache-2.0: https://www.apache.org/licenses/LICENSE-2.0
- LGPL-2.1: https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html
- ISC: https://opensource.org/license/isc-license-txt
- SIL OFL 1.1: https://openfontlicense.org
