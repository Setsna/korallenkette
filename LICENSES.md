# Lizenzen und Quellen

Alle fremden Dateien liegen lokal im Repository. Die App lädt nichts von fremden Servern.

## Schrift Andika – `fonts/andika-*.woff2`

- Quelle: SIL International (https://software.sil.org/andika/), Dateien übernommen aus dem Fischtrio (ursprünglich Seepferdchen-Schach / Lernlagune)
- Lizenz: **SIL Open Font License 1.1** – vollständiger Text in `fonts/OFL-Andika.txt`

## Steinbilder und Maskottchen – `img/`

- Dateien: `krabbe-`, `schildkroete-`, `krake-`, `seepferdchen-`, `wal-` × `rot`, `gelb`, `gruen`, `blau`, `rosa` (25 Steinbilder, 256 × 256 px), `maskottchen-winkt`, `maskottchen-jubelt`, `maskottchen-denkt` (512 × 512 px) sowie der Seitenhintergrund `hintergrund-quer.jpg` und `hintergrund-hoch.jpg` (als JPEG gespeichert).
- **KI-generiert** mit ChatGPT (Bildgenerierung, OpenAI) am 11.12.2026 im Konto des Projektinhabers. Bildaufträge: eigene Texte (Stil „flat sticker“, Umriss #0B3155, Farben #E2382C / #F0E442 / #009E73 / #1F4FA3 / #F49AC1, Maskottchen #F6894B / #FFC09A / #E9D3A6, Hintergrund Verlauf #E6F2EF → #12425F mit gedämpften Korallen nur am unteren Rand).
- Rechte: Laut OpenAI Terms of Use (Stand „Effective: January 1, 2026“, Abschnitt „Ownership of content“): „you … own the Output“; OpenAI überträgt alle eigenen Rechte am Output an den Nutzer. Die Bedingungen verlangen, KI-Bilder nicht als von Menschen gemacht auszugeben → Hinweis „mit KI erzeugt“ auf der Infoseite (Etappe 6).
- Nachbearbeitung (`tools/bilder_aufbereiten.py` im Projektordner): Schleier außerhalb des Umrisses entfernt, zugeschnitten, verkleinert, Körperfarbe auf den Zielton angeglichen. Die Seite lädt Steine und Maskottchen als WebP (Qualität 85); die gleichnamigen PNG-Dateien sind die verlustfreie Vorlage, `krabbe-rot.png` dient als Favicon und App-Symbol. Originale liegen außerhalb des Repos in `Dateien/Originale/bilder-chatgpt/`.

## Eigener Code

- Spielidee nach dem allgemeinen Prinzip „Steine mit zwei Merkmalen in Reihen legen, Reihe teilt ein Merkmal, nichts doppelt“. Name, Steine, Grafik, Regeltexte und Code sind eigene Gestaltung.
- Regelkern, Partie-Ablauf und Tests: für dieses Projekt geschrieben.
- Gestensperre (iPad) und Grundgerüst übernommen aus den eigenen Projekten Seepferdchen-Schach und Fischtrio.
