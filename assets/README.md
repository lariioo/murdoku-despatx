# Carpeta d'imatges (`assets/`)

Col·loca aquí les teves imatges personalitzades per al joc de Murdoku:

- `tauler.png` — Imatge de fons del tauler 9×9 (recomanat: format quadrat, p. ex. `900×900 px` o `1080×1080 px`).
  - Mentre no existeixi, el joc dibuixa automàticament un plànol de reserva amb les 6 habitacions i els 3 objectes (`☕` a C3, `🪴` a I4, `🖨️` a B5).
- `personatge_1.png` fins a `personatge_9.png` — Retrats dels 9 personatges (recomanat: quadrat, p. ex. `256×256 px`, fons transparent o circular).
  - Mentre no existeixin, el joc mostra un cercle de color estil còmic amb les inicials de cada personatge.

Pots canviar les rutes, noms, descripcions, pistes i missatge final directament a l'objecte `GAME_CONFIG` al principi de `script.js`.
