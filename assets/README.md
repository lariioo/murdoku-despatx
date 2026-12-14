# Carpeta d'imatges (`assets/`)

Col·loca aquí les teves imatges personalitzades per al joc de Murdoku:

## 1. Personatges (quadrats, recomanat `256×256 px`, es retallen en cercle)
1. `personatge_1.png` — Pere (Víctima)
2. `personatge_2.png` — Marc
3. `personatge_3.png` — Yahu
4. `personatge_4.png` — Dani
5. `personatge_5.png` — Albert
6. `personatge_6.png` — Jose
7. `personatge_7.png` — Roger (Culpable)
8. `personatge_8.png` — Luis
9. `personatge_9.png` — César

- Mentre alguna imatge no existeixi, el joc mostra un cercle de color estil còmic amb les inicials del personatge.

## 2. Objectes / Mobles del tauler (PNG amb fons transparent)
- **1×1 casella (recomanat `256×256 px`):**
  - `objecte_taula_cuina.png` — Taula de la cuina (`C2`)
  - `objecte_armari.png` — Armari (`F1`)
  - `objecte_vater.png` — Vàter (`A6`)
  - `objecte_cotxe.png` — Punta del cotxe (`I9`)
- **1×2 caselles, vertical (recomanat `256×512 px`):**
  - `objecte_taula_gran.png` — Tots els mobles verticals 1×2 (`A2–A3`, `H2–H3`, `E6–E7` i `H6–H7`)
- **2×1 caselles, horitzontal (recomanat `512×256 px`):**
  - `objecte_moto.png` — Moto (`B9–C9`)

- Mentre algun fitxer no existeixi, el joc dibuixa automàticament el bloc fosc de reserva amb emoji i nom.

## 3. Tauler complet (opcional)
- `tauler.png` — Imatge de fons del tauler 9×9 (quadrat, recomanat `1080×1080 px`). Si no existeix, el joc dibuixa el plànol de colors automàticament i hi col·loca a sobre les imatges dels objectes.

Pots personalitzar noms, descripcions, pistes, mobles i missatge final a `GAME_CONFIG` al principi de `script.js`.
