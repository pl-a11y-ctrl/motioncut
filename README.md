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

## Als Mac-App

In der Claude-Desktop-App das MotionCut-Artifact öffnen und „Als App installieren“ wählen (oder den Button „Als Mac-App installieren“ in der Kopfzeile). Die App bekommt ein eigenes Fenster, Icon und eine Menüleiste (Ablage, Bearbeiten, Ebene, Ansicht, Hilfe).

## Starten

Keine Installation nötig: `index.html` in einem aktuellen Browser (Chrome, Edge, Firefox) öffnen.

## Tastenkürzel

Leertaste abspielen · ←/→ Bild · J/K Keyframe · I/O In/Out · B/N Arbeitsbereich · Alt+[ / Alt+] trimmen ·
Strg+Umschalt+D teilen · P S R T A U Eigenschaften · F9 Easy Ease · Strg+Z rückgängig

## Online

Über GitHub Pages: https://pl-a11y-ctrl.github.io/motioncut/
