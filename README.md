# MotionCut

Ein Compositing- und Schnitteditor im Browser im Stil von After Effects – mit **Auto-Schnitt per Hotkey**.

## Auto-Schnitt

Während der Wiedergabe einen Hotkey drücken: MotionCut setzt einen Clip von *Vorlauf* Sekunden vor bis *Nachlauf* Sekunden nach dem Abspielkopf.

| Taste | Preset    | Vorlauf | Nachlauf |
|-------|-----------|---------|----------|
| C     | Kurz      | 3 s     | 3 s      |
| V     | Highlight | 8 s     | 2 s      |
| X     | Lang      | 10 s    | 10 s     |

- Presets (Name, Taste, Farbe, Zeiten) frei editierbar
- Ziel: Ebenen mit Scheren-Symbol, ausgewählte Ebenen oder alle Footage-Ebenen
- Pro Ebene eigene Vor-/Nachlaufzeiten
- Modus „Clip markieren“ oder „Sofort schneiden“
- Überlappende Clips zusammenführen
- Schnittliste: abspielen, löschen, an Grenzen teilen, nur Clips behalten
- Highlight-Komposition mit Überblendung
- Export der Schnittliste als CSV oder EDL (CMX3600)

## Text

„Text“ in der Kopfzeile (Mac-App: Ebene → Neue Textebene) öffnet den Text-Dialog mit Live-Vorschau:
Vorlagen (Titel, Untertitel, Bauchbinde, Zitat, Kontur-Text), Schrift, Größe, Stil, Farbe, Ausrichtung, Kontur,
Hintergrundbox, Schatten, Position, Dauer ab Abspielkopf und sanftes Ein-/Ausblenden.
Doppelklick auf einen Text im Bild (oder im Clip-Menü „Text bearbeiten“) öffnet ihn wieder.

## Spuren und Ordner

- Clips lassen sich nicht vor 00:00 schieben.
- Clip in der Timeline nach oben/unten ziehen: wechselt die Spur.
- **Doppelklick auf einen Clip** öffnet ein Menü: in einen Ordner verschieben oder kopieren, neuen Ordner anlegen, oder nur den Auto-Schnitt-Clip kopieren.
- **Ordner** (Projekt-Panel → „Neuer Ordner“): Clips aus der Timeline oder Einträge der Schnittliste auf einen Ordner ziehen.
  Jeder Ordner ist eine eigene Montage, die Clips werden hintereinander angehängt. Ordner anklicken zum Schneiden, „Rendern“ exportiert ihn.
  Aus der Timeline wird verschoben, mit gedrückter Alt-/Wahltaste kopiert. Clips aus der Schnittliste werden immer kopiert.

## Weitere Funktionen

Kompositionen, Import von Video/Bild/Audio, Text- und Farbflächen-Ebenen, Timeline mit Verschieben/Trimmen/Teilen,
Keyframes mit Easy Ease, Effekte, Mischmodi, Rückgängig/Wiederholen und Rendern als MP4/WebM mit Ton.

## Download für den Mac

**[MotionCut für macOS herunterladen](https://github.com/pl-a11y-ctrl/motioncut/releases/latest)**

- `MotionCut-…-arm64.dmg` für Apple-Silicon-Macs (M1–M4)
- `MotionCut-…-x64.dmg` für Intel-Macs

DMG öffnen, MotionCut in den Ordner „Programme“ ziehen. Die App ist nicht von Apple notarisiert, deshalb
blockiert macOS sie beim ersten Start einmal: **Systemeinstellungen → Datenschutz & Sicherheit** → ganz unten
**Dennoch öffnen**. Meldet macOS „beschädigt“, im Terminal ausführen:

```bash
xattr -cr /Applications/MotionCut.app
```

### Projekte speichern

MotionCut speichert automatisch alle 2 Sekunden. Beim nächsten Start öffnet sich das zuletzt bearbeitete Projekt.

- **Mac-App:** Projekte liegen in `~/Filme/MotionCut/Projekte/<Name>.motioncut.json`, importierte Videos und Bilder in `Medien/`, gerenderte Videos in `Exporte/`.
- **Browser:** Projekt und importierte Videos werden im Browser-Speicher abgelegt.
- Über **„Projekte“** oben (oder Cmd/Strg+O): neues Projekt, Projekt öffnen, umbenennen, **Speichern unter…**, löschen.
- **Cmd/Strg+S** speichert sofort.
- **„Als Datei herunterladen (.motioncut)“** sichert das Projekt als Datei (ohne Videos). Mit **„Projektdatei öffnen…“** lädt man sie wieder – fehlende Videos einfach erneut importieren, sie werden automatisch verknüpft.

### Automatische Updates

Ab Version 1.1.0 aktualisiert sich die App selbst:

- **Bei jedem Start** lädt sie die neueste `index.html` vom Branch `main`. Jede Änderung, die dort landet, ist also beim nächsten Start in der App – ohne neue DMG.
- **Während sie läuft**, prüft sie alle 10 Minuten. Gibt es eine Änderung, erscheint oben der Button **„Update bereit – neu laden“** (das Projekt wird vorher gespeichert).
- **Ohne Internet** startet die zuletzt geladene Version.
- **Neue App-Versionen** (Änderungen an `main.js`/`preload.js`) meldet die App über den Button **„Neue App-Version …“**, der zum Release führt.

Änderungen an `index.html` erreichen die App automatisch. Neue DMG (nur bei Änderungen an `main.js`, `preload.js` oder dem Icon): `version` in `package.json` erhöhen und auf `main` pushen – GitHub Actions baut die DMGs und legt das Release an.

## Starten

Im Browser: `index.html` in Chrome, Edge oder Firefox öffnen.
Als Desktop-App aus dem Quellcode: `npm install && npm start`.

## Tastenkürzel

Leertaste abspielen · F Vollbild-Viewer (Hotkeys bleiben aktiv, Esc beendet) · ←/→ Bild · J/K Keyframe · I/O In/Out · B/N Arbeitsbereich · Alt+[ / Alt+] trimmen ·
Strg+Umschalt+D teilen · P S R T A U Eigenschaften · F9 Easy Ease · Strg+Z rückgängig

## Online

Über GitHub Pages: https://pl-a11y-ctrl.github.io/motioncut/
