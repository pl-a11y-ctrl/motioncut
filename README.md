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

In der App werden importierte Videos, Bilder und das Projekt automatisch in `~/Filme/MotionCut` gespeichert
(`Medien/`, `Exporte/`, `Projekt.motioncut.json`) und beim nächsten Start wieder geladen.

Neue Version: `version` in `package.json` erhöhen und auf `main` pushen – GitHub Actions baut die DMGs und legt das Release an.

## Starten

Im Browser: `index.html` in Chrome, Edge oder Firefox öffnen.
Als Desktop-App aus dem Quellcode: `npm install && npm start`.

## Tastenkürzel

Leertaste abspielen · F Vollbild-Viewer (Hotkeys bleiben aktiv, Esc beendet) · ←/→ Bild · J/K Keyframe · I/O In/Out · B/N Arbeitsbereich · Alt+[ / Alt+] trimmen ·
Strg+Umschalt+D teilen · P S R T A U Eigenschaften · F9 Easy Ease · Strg+Z rückgängig

## Online

Über GitHub Pages: https://pl-a11y-ctrl.github.io/motioncut/
