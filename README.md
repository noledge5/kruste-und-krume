# Kruste und Krume: Backen mit Henni

90 Brotrezepte als Webseite: 60 mit Sauerteig, 30 Klassiker.
Mit Suche, Filtern, Mengenrechner, Zeitplan und gestaltetem A4-PDF je Rezept. Die Texte der Backschule stehen in `schule.js`, die Strips mit Henni und Kater Socke in `henni.js`.

Seite: https://noledge5.github.io/kruste-und-krume/

## Rezepte ändern

Die Texte stehen in `quellen/r1.txt` bis `r3.txt`. Danach neu bauen:

    cd quellen && python3 bau.py

Das Skript prüft Mengen und Bilder und schreibt `rezepte.js`. Fotos liegen als `bilder/<kürzel>.jpg` (680 × 680).

Die Fotos sind KI-generiert. Schriften: Grenze, Alegreya Sans und Patrick Hand (SIL Open Font License, siehe `fonts/`). PDF: jsPDF (MIT).
