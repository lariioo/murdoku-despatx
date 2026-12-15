/* ==========================================================================
   CONFIGURACIÓ DEL JOC (EDITA AQUÍ PER PERSONALITZAR EL TEU AMIC INVISIBLE!)
   ========================================================================== */

const GAME_CONFIG = {
  // 1. Títol, etiqueta superior i premissa del cas
  titol: 'Un cafè amb gust tràgic',
  subtitol: "EXPEDIENT DOSI",
  premissa:
    "Algú ha matat en Pere! Qui haurà sigut? Només hi pot haver un personatge per fila i un per columna, i ningú no pot trepitjar els mobles/objectes. El culpable és l'única persona que es troba sola a la mateixa habitació que en Pere.",

  // 2. Imatge de fons del tauler 9x9
  // Si el fitxer no existeix encara, el joc dibuixa automàticament el plànol de reserva
  // amb les 6 habitacions, els mobles foscos i el vidre entre Despatx i Carrer.
  imatgeTauler: 'assets/tauler.png',

  // 3. Regla de victòria:
  // - true:  cal encertar el culpable I tenir tot el tauler 9x9 resolt correctament.
  // - false: es pot guanyar només encertant qui és el culpable al modal d'acusació.
  requereixTaulerComplet: true,

  // 4. Missatge personalitzat de victòria per a l'Amic Invisible
  missatgeVictoria: {
    titolModal: 'Cas resolt, superdetectiu!',
    titolCarta: 'Missatge del teu Amic Invisible',
    cosCarta:
      "Enhorabona! Has descobert qui ha matat en Pere a la cuina.\n\nEspero que t'hagis divertit resolent aquest Murdoku del despatx fet especialment per a tu. Recorda vigilar a la cuina!",
    signatura: '— El teu Amic Invisible 🎁✨',
  },

  // 5. Personatges (9 personatges, un per fila i un per columna)
  // - id: identificador únic
  // - nom: nom que es mostra a la targeta i al tauler
  // - descripcio: frase divertida curta
  // - imatge: ruta dins d'assets/ (si no existeix, es mostra un cercle de color amb les inicials)
  // - inicials: text del cercle de reserva
  // - color: color de fons del cercle de reserva
  // - posicioCorrecta: casella solució (columna A-I + fila 1-9)
  // - esVictima: true per al personatge fix inicial que no es pot moure
  // - esCulpable: true per al culpable del cas
  personatges: [
    {
      id: 'pere',
      nom: 'Pere',
      descripcio: 'Estava fent un café quan l\'han matat.',
      imatge: 'assets/personatge_1.png',
      inicials: 'PE',
      color: '#ffd166',
      posicioCorrecta: 'B2',
      esVictima: true,
      esCulpable: false,
    },
    {
      id: 'marc',
      nom: 'Marc',
      descripcio: 'Diu que ha portat un formatge boníssim (caducat).',
      imatge: 'assets/personatge_2.png',
      inicials: 'MA',
      color: '#8ce4ea',
      posicioCorrecta: 'A5',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'yahu',
      nom: 'Yahu',
      descripcio: 'No treballa, ni ho fa veure.',
      imatge: 'assets/personatge_3.png',
      inicials: 'YA',
      color: '#dbe685',
      posicioCorrecta: 'E3',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'dani',
      nom: 'Dani',
      descripcio: 'Diu que estava amb el MacBook (fent builds que no funcionen).',
      imatge: 'assets/personatge_4.png',
      inicials: 'DA',
      color: '#95d5b2',
      posicioCorrecta: 'F7',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'albert',
      nom: 'Albert',
      descripcio: 'Diu que estava fent una «putivuelta».',
      imatge: 'assets/personatge_5.png',
      inicials: 'AL',
      color: '#ffa69e',
      posicioCorrecta: 'H9',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'jose',
      nom: 'Jose',
      descripcio: 'Diu que estava en una reunió.',
      imatge: 'assets/personatge_6.png',
      inicials: 'JO',
      color: '#8ecae6',
      posicioCorrecta: 'I4',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'roger',
      nom: 'Roger',
      descripcio: 'Diu que estava reunit amb l\'Aleu.',
      imatge: 'assets/personatge_7.png',
      inicials: 'RO',
      color: '#ff9ebb',
      posicioCorrecta: 'D1',
      esVictima: false,
      esCulpable: true,
    },
    {
      id: 'luis',
      nom: 'Luis',
      descripcio: 'Diu que estava fent una pujada urgent al servidor.',
      imatge: 'assets/personatge_8.png',
      inicials: 'LU',
      color: '#cdb4db',
      posicioCorrecta: 'G6',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'cesar',
      nom: 'César',
      descripcio: 'Diu que estava aparcant la moto al carrer.',
      imatge: 'assets/personatge_9.png',
      inicials: 'CE',
      color: '#ffb703',
      posicioCorrecta: 'C8',
      esVictima: false,
      esCulpable: false,
    },
  ],

  // 6. Pistes del cas (sense coordenades directes — cal deduir combinant pistes, mobles i vidre!)
  // Nota: «tocant» sempre vol dir en una casella adjacent horitzontal o vertical (no diagonal).
  pistes: [
    'En Dani és al Despatx, tocant una de les dues taules i enganxat al vidre.',
    'En Marc està sol a una de les sales.',
    'En Jose és en alguna cantonada de la Sala de reunions.',
    "En Luis és al Despatx, també tocant una taula, exactament una fila per sobre d'en Dani i una columna a la seva dreta.",
    "L'Albert és al Carrer, al cantó del cotxe, i se'l pot veure des del Despatx a través del vidre.",
    'En César és al Carrer, tocant la moto.',
    'En Yahu és al Passadís, una fila sota del Pere.',
    "En Roger és a la mateixa fila que l'armari.",
  ],

  // 7. Definició de les 6 habitacions del plànol (suporta sales en forma de L amb múltiples zones)
  // posicionsEtiqueta: posicions candidates perquè el nom de la sala s'aparti automàticament si hi poses un personatge o una X
  habitacionsFallback: [
    {
      id: 'cuina',
      nom: 'Cuina',
      classe: 'room-cuina',
      color: '#f3c18b',
      zones: [{ filaIni: 1, filaFi: 3, colIni: 'A', colFi: 'D' }],
      posicionsEtiqueta: [
        { topPct: 1.0, leftPct: 1.0, caselles: ['A1', 'B1'] },
        { topPct: 1.0, leftPct: 23.2, caselles: ['C1', 'D1'] },
        { topPct: 28.8, leftPct: 12.1, caselles: ['B3', 'C3'] },
        { topPct: 28.8, leftPct: 23.2, caselles: ['C3', 'D3'] },
        { topPct: 12.1, leftPct: 34.3, caselles: ['D2'] },
        { topPct: 1.0, leftPct: 1.0, caselles: ['A1'] },
      ],
    },
    {
      id: 'passadis',
      nom: 'Passadís',
      classe: 'room-passadis',
      color: '#dbe685',
      zones: [
        { filaIni: 1, filaFi: 3, colIni: 'E', colFi: 'F' },
        { filaIni: 4, filaFi: 4, colIni: 'A', colFi: 'F' },
      ],
      posicionsEtiqueta: [
        { topPct: 34.3, leftPct: 1.0, caselles: ['A4', 'B4'] },
        { topPct: 34.3, leftPct: 23.2, caselles: ['C4', 'D4'] },
        { topPct: 34.3, leftPct: 45.4, caselles: ['E4', 'F4'] },
        { topPct: 12.1, leftPct: 45.4, caselles: ['E2', 'F2'] },
        { topPct: 23.2, leftPct: 45.4, caselles: ['E3', 'F3'] },
        { topPct: 1.0, leftPct: 45.4, caselles: ['E1'] },
      ],
    },
    {
      id: 'reunions',
      nom: 'Sala de reunions',
      classe: 'room-reunions',
      color: '#8ec9eb',
      zones: [{ filaIni: 1, filaFi: 4, colIni: 'G', colFi: 'I' }],
      posicionsEtiqueta: [
        { topPct: 1.0, rightPct: 1.0, caselles: ['G1', 'H1', 'I1'] },
        { topPct: 40.0, rightPct: 1.0, caselles: ['G4', 'H4', 'I4'] },
        { topPct: 1.0, rightPct: 1.0, caselles: ['H1', 'I1'] },
      ],
    },
    {
      id: 'lavabos',
      nom: 'Lavabos',
      classe: 'room-lavabos',
      color: '#8ce4ea',
      zones: [{ filaIni: 5, filaFi: 7, colIni: 'A', colFi: 'C' }],
      posicionsEtiqueta: [
        { topPct: 73.3, leftPct: 1.0, caselles: ['A7', 'B7'] },
        { topPct: 45.4, leftPct: 12.1, caselles: ['B5', 'C5'] },
        { topPct: 45.4, leftPct: 1.0, caselles: ['A5', 'B5'] },
        { topPct: 73.3, leftPct: 12.1, caselles: ['B7', 'C7'] },
        { topPct: 56.5, leftPct: 12.1, caselles: ['B6', 'C6'] },
      ],
    },
    {
      id: 'despatx',
      nom: 'Despatx',
      classe: 'room-despatx',
      color: '#8ad495',
      zones: [{ filaIni: 5, filaFi: 7, colIni: 'D', colFi: 'I' }],
      posicionsEtiqueta: [
        { topPct: 45.4, rightPct: 1.0, caselles: ['H5', 'I5'] },
        { topPct: 45.4, leftPct: 34.3, caselles: ['D5', 'E5'] },
        { topPct: 45.4, leftPct: 56.5, caselles: ['F5', 'G5'] },
        { topPct: 56.5, leftPct: 56.5, caselles: ['F6', 'G6'] },
        { topPct: 56.5, rightPct: 1.0, caselles: ['I6'] },
      ],
    },
    {
      id: 'carrer',
      nom: 'Carrer',
      classe: 'room-carrer',
      color: '#bdbab5',
      zones: [{ filaIni: 8, filaFi: 9, colIni: 'A', colFi: 'I' }],
      posicionsEtiqueta: [
        { topPct: 78.8, leftPct: 45.4, caselles: ['E8', 'F8'] },
        { topPct: 78.8, leftPct: 1.0, caselles: ['A8', 'B8'] },
        { topPct: 78.8, leftPct: 67.6, caselles: ['G8', 'H8'] },
        { topPct: 95.0, leftPct: 45.4, caselles: ['E9', 'F9'] },
        { topPct: 95.0, leftPct: 67.6, caselles: ['G9', 'H9'] },
        { topPct: 78.8, leftPct: 23.2, caselles: ['C8', 'D8'] },
      ],
    },
  ],

  // 8. Mobles i objectes foscos del plànol (ocupen caselles on no es pot col·locar cap personatge)
  // - imatge: ruta dins d'assets/ (PNG amb fons transparent; si no existeix, es dibuixa el bloc fosc amb emoji)
  objectesTauler: [
    {
      id: 'cafetera-nevera',
      nom: 'Cafetera i nevera',
      etiquetaCurta: 'Cafetera / Nevera',
      emoji: '☕🧊',
      imatge: 'assets/objecte_taula_gran.png',
      caselles: ['A2', 'A3'],
      colIni: 'A',
      filaIni: 2,
      ampleCols: 1,
      altFiles: 2,
    },
    {
      id: 'taula-cuina',
      nom: 'Taula de la cuina',
      etiquetaCurta: 'Taula',
      emoji: '🪑',
      imatge: 'assets/objecte_taula_cuina.png',
      caselles: ['C2'],
      colIni: 'C',
      filaIni: 2,
      ampleCols: 1,
      altFiles: 1,
    },
    {
      id: 'armari',
      nom: 'Armari',
      etiquetaCurta: 'Armari',
      emoji: '🗄️',
      imatge: 'assets/objecte_armari.png',
      caselles: ['F1'],
      colIni: 'F',
      filaIni: 1,
      ampleCols: 1,
      altFiles: 1,
    },
    {
      id: 'taula-rodona',
      nom: 'Taula rodona',
      etiquetaCurta: 'Taula rodona',
      emoji: '⭕',
      imatge: 'assets/objecte_taula_gran.png',
      caselles: ['H2', 'H3'],
      colIni: 'H',
      filaIni: 2,
      ampleCols: 1,
      altFiles: 2,
      estil: 'round',
    },
    {
      id: 'vater',
      nom: 'Vàter',
      etiquetaCurta: 'Vàter',
      emoji: '🚽',
      imatge: 'assets/objecte_vater.png',
      caselles: ['A6'],
      colIni: 'A',
      filaIni: 6,
      ampleCols: 1,
      altFiles: 1,
    },
    {
      id: 'taula-despatx-1',
      nom: 'Taula del despatx',
      etiquetaCurta: 'Taula',
      emoji: '💻',
      imatge: 'assets/objecte_taula_gran.png',
      caselles: ['E6', 'E7'],
      colIni: 'E',
      filaIni: 6,
      ampleCols: 1,
      altFiles: 2,
    },
    {
      id: 'taula-despatx-2',
      nom: 'Taula del despatx',
      etiquetaCurta: 'Taula',
      emoji: '🖥️',
      imatge: 'assets/objecte_taula_gran.png',
      caselles: ['H6', 'H7'],
      colIni: 'H',
      filaIni: 6,
      ampleCols: 1,
      altFiles: 2,
    },
    {
      id: 'moto',
      nom: 'Moto',
      etiquetaCurta: 'Moto',
      emoji: '🏍️',
      imatge: 'assets/objecte_moto.png',
      caselles: ['B9', 'C9'],
      colIni: 'B',
      filaIni: 9,
      ampleCols: 2,
      altFiles: 1,
    },
    {
      id: 'cotxe',
      nom: "Punta d'un cotxe",
      etiquetaCurta: 'Cotxe',
      emoji: '🚗',
      imatge: 'assets/objecte_cotxe.png',
      caselles: ['I9'],
      colIni: 'I',
      filaIni: 9,
      ampleCols: 1,
      altFiles: 1,
      estil: 'corner-car',
    },
  ],

  // 9. Vidre que separa el Despatx (fila 7) del Carrer (fila 8)
  vidre: {
    despresDeFila: 7,
    colIni: 'D',
    colFi: 'I',
    etiqueta: 'Vidre',
  },
};

/* ==========================================================================
   MOTOR DEL JOC MURDOKU 9x9
   ========================================================================== */

(() => {
  const COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
  const ROWS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const STORAGE_KEY = `murdoku_v2_${GAME_CONFIG.titol.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;

  // Estat de la partida
  const state = {
    placements: {}, // { 'B2': 'pere', 'D1': 'roger', ... }
    xMarks: new Set(), // Set<'A1' | ...>
    notes: {}, // { 'D7': Set<'dani' | ...>, ... }
    checkedClues: new Set(), // Set<number>
    selectedCharId: null,
    modeX: false,
    modeMaybe: false,
    pickedSuspectId: null,
    imageStatus: {}, // { charId: true | false }
    furnitureImageStatus: {}, // { objId: true | false }
    customBoardLoaded: false,
  };

  // Mapa ràpid de caselles ocupades per mobles
  const furnitureByCoord = new Map();
  GAME_CONFIG.objectesTauler.forEach((obj) => {
    obj.caselles.forEach((coord) => {
      furnitureByCoord.set(coord, obj);
    });
  });

  // Referències al DOM
  const els = {
    caseSubtitle: document.getElementById('case-subtitle'),
    caseTitle: document.getElementById('case-title'),
    casePremise: document.getElementById('case-premise'),
    placedCount: document.getElementById('placed-count'),
    charactersList: document.getElementById('characters-list'),
    activeToolBar: document.getElementById('active-tool-bar'),
    activeToolValue: document.getElementById('active-tool-value'),
    btnModeMaybe: document.getElementById('btn-mode-maybe'),
    btnModeX: document.getElementById('btn-mode-x'),
    feedbackBanner: document.getElementById('feedback-banner'),
    coordCols: document.getElementById('coord-cols'),
    coordRows: document.getElementById('coord-rows'),
    boardStage: document.getElementById('board-stage'),
    roomLabelsLayer: document.getElementById('room-labels-layer'),
    furnitureLayer: document.getElementById('furniture-layer'),
    boardGrid: document.getElementById('board-grid'),
    roomsLegend: document.getElementById('rooms-legend'),
    btnCheck: document.getElementById('btn-check'),
    btnReset: document.getElementById('btn-reset'),
    btnAccuse: document.getElementById('btn-accuse'),
    cluesList: document.getElementById('clues-list'),
    cluesProgress: document.getElementById('clues-progress'),
    // Modals
    modalAcusar: document.getElementById('modal-acusar'),
    modalAcusarSubtitle: document.getElementById('modal-acusar-subtitle'),
    suspectsGrid: document.getElementById('suspects-grid'),
    accuseFeedback: document.getElementById('accuse-feedback'),
    btnConfirmAccuse: document.getElementById('btn-confirm-accuse'),
    modalVictoria: document.getElementById('modal-victoria'),
    victoryTitle: document.getElementById('modal-victoria-title'),
    victoryCulpritCard: document.getElementById('victory-culprit-card'),
    victoryGiftTitle: document.getElementById('victory-gift-title'),
    victoryGiftMessage: document.getElementById('victory-gift-message'),
    victoryGiftSignature: document.getElementById('victory-gift-signature'),
    btnMoreConfetti: document.getElementById('btn-more-confetti'),
    modalReiniciar: document.getElementById('modal-reiniciar'),
    modalReiniciarSubtitle: document.getElementById('modal-reiniciar-subtitle'),
    btnConfirmReset: document.getElementById('btn-confirm-reset'),
    confettiCanvas: document.getElementById('confetti-canvas'),
  };

  /* ------------------------------------------------------------------------
     UTILITATS DE PERSONATGES, HABITACIONS I MOBLES
     ------------------------------------------------------------------------ */

  function getCharacterById(id) {
    return GAME_CONFIG.personatges.find((p) => p.id === id) || null;
  }

  function getVictim() {
    return GAME_CONFIG.personatges.find((p) => p.esVictima) || GAME_CONFIG.personatges[0];
  }

  function getCharacterPosition(charId) {
    for (const [coord, id] of Object.entries(state.placements)) {
      if (id === charId) return coord;
    }
    return null;
  }

  function getRoomAt(colLetter, rowNum) {
    const colIdx = COLS.indexOf(colLetter);
    return (
      GAME_CONFIG.habitacionsFallback.find((room) =>
        room.zones.some((z) => {
          const cIni = COLS.indexOf(z.colIni);
          const cFi = COLS.indexOf(z.colFi);
          return rowNum >= z.filaIni && rowNum <= z.filaFi && colIdx >= cIni && colIdx <= cFi;
        })
      ) || null
    );
  }

  function getFurnitureAt(coord) {
    return furnitureByCoord.get(coord) || null;
  }

  function isFixedCell(coord) {
    const victim = getVictim();
    return victim && victim.posicioCorrecta === coord;
  }

  function getNotesAt(coord) {
    const set = state.notes[coord];
    if (!set || set.size === 0) return [];
    return GAME_CONFIG.personatges.filter((p) => set.has(p.id)).map((p) => p.id);
  }

  function getCharacterNoteCoords(charId) {
    const coords = [];
    for (const [coord, set] of Object.entries(state.notes)) {
      if (set && set.has(charId)) coords.push(coord);
    }
    return coords.sort();
  }

  function clearNotesAt(coord) {
    delete state.notes[coord];
  }

  function clearNotesForChar(charId) {
    for (const [coord, set] of Object.entries(state.notes)) {
      if (!set) continue;
      set.delete(charId);
      if (set.size === 0) {
        delete state.notes[coord];
      }
    }
  }

  /* ------------------------------------------------------------------------
     PERSISTÈNCIA LOCAL
     ------------------------------------------------------------------------ */

  function saveState() {
    try {
      const serializedNotes = {};
      for (const [coord, set] of Object.entries(state.notes)) {
        if (set && set.size > 0) {
          serializedNotes[coord] = Array.from(set);
        }
      }
      const payload = {
        placements: state.placements,
        xMarks: Array.from(state.xMarks),
        notes: serializedNotes,
        checkedClues: Array.from(state.checkedClues),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignora errors si localStorage està bloquejat
    }
  }

  function loadState() {
    const victim = getVictim();
    state.placements = {};
    state.xMarks = new Set();
    state.notes = {};
    state.checkedClues = new Set();

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.placements && typeof parsed.placements === 'object') {
            for (const [coord, charId] of Object.entries(parsed.placements)) {
              if (getCharacterById(charId) && !getFurnitureAt(coord)) {
                state.placements[coord] = charId;
              }
            }
          }
          if (Array.isArray(parsed.xMarks)) {
            parsed.xMarks.forEach((coord) => {
              if (!getFurnitureAt(coord)) state.xMarks.add(coord);
            });
          }
          if (parsed.notes && typeof parsed.notes === 'object') {
            for (const [coord, charIds] of Object.entries(parsed.notes)) {
              if (
                !Array.isArray(charIds) ||
                getFurnitureAt(coord) ||
                state.placements[coord] ||
                state.xMarks.has(coord)
              ) {
                continue;
              }
              const validSet = new Set();
              charIds.forEach((charId) => {
                const char = getCharacterById(charId);
                if (char && !char.esVictima) validSet.add(charId);
              });
              if (validSet.size > 0) {
                state.notes[coord] = validSet;
              }
            }
          }
          if (Array.isArray(parsed.checkedClues)) {
            parsed.checkedClues.forEach((idx) => state.checkedClues.add(idx));
          }
        }
      }
    } catch (_) {
      // Si falla la lectura, comença de zero
    }

    // Assegura sempre la víctima fixa a la seva posició inicial
    if (victim) {
      for (const [coord, id] of Object.entries(state.placements)) {
        if (id === victim.id && coord !== victim.posicioCorrecta) {
          delete state.placements[coord];
        }
      }
      state.placements[victim.posicioCorrecta] = victim.id;
      state.xMarks.delete(victim.posicioCorrecta);
      clearNotesAt(victim.posicioCorrecta);
    }
  }

  /* ------------------------------------------------------------------------
     DETECCIÓ D'IMATGES PERSONALITZADES (AMB RESERVA AUTOMÀTICA)
     ------------------------------------------------------------------------ */

  function probeCustomImages() {
    if (GAME_CONFIG.imatgeTauler) {
      const boardImg = new Image();
      boardImg.onload = () => {
        state.customBoardLoaded = true;
        els.boardStage.classList.add('has-custom-board');
        els.boardStage.style.backgroundImage = `url("${GAME_CONFIG.imatgeTauler}")`;
      };
      boardImg.onerror = () => {
        state.customBoardLoaded = false;
        els.boardStage.classList.remove('has-custom-board');
        els.boardStage.style.backgroundImage = '';
      };
      boardImg.src = GAME_CONFIG.imatgeTauler;
    }

    GAME_CONFIG.personatges.forEach((personatge) => {
      state.imageStatus[personatge.id] = false;
      if (!personatge.imatge) return;

      const img = new Image();
      img.onload = () => {
        state.imageStatus[personatge.id] = true;
        renderCharacters();
        renderBoard();
      };
      img.onerror = () => {
        state.imageStatus[personatge.id] = false;
      };
      img.src = personatge.imatge;
    });

    GAME_CONFIG.objectesTauler.forEach((obj) => {
      state.furnitureImageStatus[obj.id] = false;
      if (!obj.imatge) return;

      const img = new Image();
      img.onload = () => {
        state.furnitureImageStatus[obj.id] = true;
        renderFurnitureLayer();
      };
      img.onerror = () => {
        state.furnitureImageStatus[obj.id] = false;
      };
      img.src = obj.imatge;
    });
  }

  function createAvatarElement(personatge, extraClass = 'char-avatar') {
    const avatar = document.createElement('div');
    avatar.className = extraClass;
    avatar.style.backgroundColor = personatge.color || '#ffd24c';

    if (state.imageStatus[personatge.id]) {
      const img = document.createElement('img');
      img.src = personatge.imatge;
      img.alt = personatge.nom;
      img.draggable = false;
      img.onerror = () => {
        state.imageStatus[personatge.id] = false;
        avatar.innerHTML = '';
        avatar.textContent = personatge.inicials;
      };
      avatar.appendChild(img);
    } else {
      avatar.textContent = personatge.inicials;
    }

    return avatar;
  }

  /* ------------------------------------------------------------------------
     DETECCIÓ DE CONFLICTES DE SUDOKU (FILA I COLUMNA)
     ------------------------------------------------------------------------ */

  function computeConflicts() {
    const rowCounts = {};
    const colCounts = {};

    for (const coord of Object.keys(state.placements)) {
      const col = coord[0];
      const row = Number(coord.slice(1));
      colCounts[col] = (colCounts[col] || 0) + 1;
      rowCounts[row] = (rowCounts[row] || 0) + 1;
    }

    const conflictCols = new Set(
      Object.entries(colCounts)
        .filter(([, count]) => count > 1)
        .map(([col]) => col)
    );
    const conflictRows = new Set(
      Object.entries(rowCounts)
        .filter(([, count]) => count > 1)
        .map(([row]) => Number(row))
    );

    return { conflictCols, conflictRows };
  }

  function isBoardCompletelyCorrect() {
    if (Object.keys(state.placements).length !== GAME_CONFIG.personatges.length) {
      return false;
    }
    return GAME_CONFIG.personatges.every(
      (p) => state.placements[p.posicioCorrecta] === p.id
    );
  }

  /* ------------------------------------------------------------------------
     FEEDBACK VISUAL
     ------------------------------------------------------------------------ */

  function showFeedback(message, type = 'info') {
    els.feedbackBanner.textContent = message;
    els.feedbackBanner.className = `feedback-banner type-${type}`;
  }

  function hideFeedback() {
    els.feedbackBanner.className = 'feedback-banner hidden';
    els.feedbackBanner.textContent = '';
  }

  function syncConflictBanner() {
    const { conflictCols, conflictRows } = computeConflicts();
    if (conflictCols.size > 0 || conflictRows.size > 0) {
      const parts = [];
      if (conflictRows.size > 0) {
        const list = Array.from(conflictRows)
          .sort((a, b) => a - b)
          .join(', ');
        parts.push(conflictRows.size === 1 ? `la fila ${list}` : `les files ${list}`);
      }
      if (conflictCols.size > 0) {
        const list = Array.from(conflictCols).sort().join(', ');
        parts.push(conflictCols.size === 1 ? `la columna ${list}` : `les columnes ${list}`);
      }
      showFeedback(
        `⚠️ Conflicte de Sudoku! Hi ha més d'un personatge a ${parts.join(' i ')}.`,
        'error'
      );
    } else if (els.feedbackBanner.classList.contains('type-error')) {
      hideFeedback();
    }
  }

  /* ------------------------------------------------------------------------
     RENDERITZAT DE LA INTERFÍCIE
     ------------------------------------------------------------------------ */

  function renderHeader() {
    const victim = getVictim();
    document.title = `Murdoku — ${GAME_CONFIG.titol}`;
    els.caseSubtitle.textContent = GAME_CONFIG.subtitol;
    els.caseTitle.textContent = GAME_CONFIG.titol;
    els.casePremise.textContent = GAME_CONFIG.premissa;

    if (victim) {
      els.modalAcusarSubtitle.textContent = `Escull el sospitós que creus que és l'única persona sola a la mateixa habitació que en ${victim.nom}.`;
      els.modalReiniciarSubtitle.innerHTML = `Es trauran tots els personatges col·locats i totes les marques <strong>✕</strong> i <strong>?</strong> (en ${victim.nom} continuarà fix a ${victim.posicioCorrecta}).`;
    }
  }

  function renderCoords() {
    els.coordCols.innerHTML = '';
    COLS.forEach((col) => {
      const span = document.createElement('span');
      span.className = 'coord-label';
      span.dataset.col = col;
      span.textContent = col;
      els.coordCols.appendChild(span);
    });

    els.coordRows.innerHTML = '';
    ROWS.forEach((row) => {
      const span = document.createElement('span');
      span.className = 'coord-label';
      span.dataset.row = String(row);
      span.textContent = String(row);
      els.coordRows.appendChild(span);
    });
  }

  function renderRoomsLegend() {
    if (!els.roomsLegend) return;
    els.roomsLegend.innerHTML = '';
    GAME_CONFIG.habitacionsFallback.forEach((room) => {
      const pill = document.createElement('span');
      pill.className = 'room-legend-pill';

      const swatch = document.createElement('span');
      swatch.className = 'room-legend-swatch';
      swatch.style.backgroundColor = room.color || '#ffffff';

      pill.appendChild(swatch);
      pill.appendChild(document.createTextNode(room.nom));
      els.roomsLegend.appendChild(pill);
    });
  }

  function isCellMarked(coord) {
    return Boolean(
      state.placements[coord] ||
        state.xMarks.has(coord) ||
        (state.notes[coord] && state.notes[coord].size > 0) ||
        getFurnitureAt(coord)
    );
  }

  function renderRoomLabels() {
    els.roomLabelsLayer.innerHTML = '';
    GAME_CONFIG.habitacionsFallback.forEach((room) => {
      const candidates = room.posicionsEtiqueta || (room.etiqueta ? [room.etiqueta] : []);
      if (candidates.length === 0) return;

      // Escull la primera posició lliure de personatges, X i mobles;
      // si totes tenen alguna marca, escull la menys ocupada i la difumina suaument per sota
      let bestSpot = candidates[0];
      let bestBlockedCount = Infinity;

      for (const spot of candidates) {
        const blocked = (spot.caselles || []).filter((c) => isCellMarked(c)).length;
        if (blocked === 0) {
          bestSpot = spot;
          bestBlockedCount = 0;
          break;
        }
        if (blocked < bestBlockedCount) {
          bestBlockedCount = blocked;
          bestSpot = spot;
        }
      }

      const tag = document.createElement('span');
      tag.className = `room-label-tag${bestBlockedCount > 0 ? ' is-dimmed' : ''}`;
      tag.textContent = room.nom;
      if (bestSpot.topPct !== undefined) tag.style.top = `${bestSpot.topPct}%`;
      if (bestSpot.leftPct !== undefined) tag.style.left = `${bestSpot.leftPct}%`;
      if (bestSpot.rightPct !== undefined) tag.style.right = `${bestSpot.rightPct}%`;
      els.roomLabelsLayer.appendChild(tag);
    });
  }

  function renderFurnitureLayer() {
    els.furnitureLayer.innerHTML = '';

    // 1. Mobles i objectes foscos (combinats sobre les caselles que ocupen)
    GAME_CONFIG.objectesTauler.forEach((obj) => {
      const colIdx = COLS.indexOf(obj.colIni);
      const rowIdx = obj.filaIni - 1;

      const block = document.createElement('div');
      block.className = 'furniture-block';
      if (obj.estil === 'round') block.classList.add('is-round');
      if (obj.estil === 'corner-car') block.classList.add('is-corner-car');

      block.style.left = `${(colIdx / 9) * 100}%`;
      block.style.top = `${(rowIdx / 9) * 100}%`;
      block.style.width = `${(obj.ampleCols / 9) * 100}%`;
      block.style.height = `${(obj.altFiles / 9) * 100}%`;

      if (state.furnitureImageStatus[obj.id]) {
        block.classList.add('has-image');
        const img = document.createElement('img');
        img.className = 'furniture-img';
        img.src = obj.imatge;
        img.alt = obj.nom;
        img.draggable = false;
        img.onerror = () => {
          state.furnitureImageStatus[obj.id] = false;
          renderFurnitureLayer();
        };
        block.appendChild(img);
      } else {
        const inner = document.createElement('div');
        inner.className = 'furniture-inner';

        const emoji = document.createElement('span');
        emoji.className = 'furniture-emoji';
        emoji.textContent = obj.emoji;

        const label = document.createElement('span');
        label.className = 'furniture-label';
        label.textContent = obj.etiquetaCurta || obj.nom;

        inner.appendChild(emoji);
        inner.appendChild(label);
        block.appendChild(inner);
      }

      els.furnitureLayer.appendChild(block);
    });

    // 2. Vidre (entre Despatx i Carrer)
    const vidre = GAME_CONFIG.vidre;
    if (vidre) {
      const cIni = COLS.indexOf(vidre.colIni);
      const cFi = COLS.indexOf(vidre.colFi);
      const bar = document.createElement('div');
      bar.className = 'glass-window-bar';
      bar.style.top = `${(vidre.despresDeFila / 9) * 100}%`;
      bar.style.left = `${(cIni / 9) * 100}%`;
      bar.style.width = `${((cFi - cIni + 1) / 9) * 100}%`;

      if (vidre.etiqueta) {
        const tag = document.createElement('span');
        tag.className = 'glass-window-tag';
        tag.textContent = vidre.etiqueta;
        bar.appendChild(tag);
      }

      els.furnitureLayer.appendChild(bar);
    }
  }

  function renderActiveTool() {
    els.btnModeX.classList.toggle('is-active', state.modeX);
    els.btnModeX.setAttribute('aria-pressed', String(state.modeX));

    if (els.btnModeMaybe) {
      els.btnModeMaybe.classList.toggle('is-active', state.modeMaybe);
      els.btnModeMaybe.setAttribute('aria-pressed', String(state.modeMaybe));
    }

    els.activeToolBar.classList.remove('is-mode-x', 'is-mode-maybe', 'is-char-active');

    if (state.modeX) {
      els.activeToolBar.classList.add('is-mode-x');
      els.activeToolValue.textContent = 'Mode ✕ · descarta caselles';
      return;
    }

    if (state.modeMaybe) {
      els.activeToolBar.classList.add('is-mode-maybe');
      if (state.selectedCharId) {
        const char = getCharacterById(state.selectedCharId);
        els.activeToolValue.textContent = `Possible (?): ${char.nom}`;
      } else {
        els.activeToolValue.textContent = 'Mode ? · tria un sospitós';
      }
      return;
    }

    if (state.selectedCharId) {
      const char = getCharacterById(state.selectedCharId);
      els.activeToolBar.classList.add('is-char-active');
      els.activeToolValue.textContent = `Col·locant: ${char.nom}`;
      return;
    }

    els.activeToolValue.textContent = 'Selecciona un sospitós';
  }

  function renderCharacters() {
    els.charactersList.innerHTML = '';
    const placedTotal = Object.keys(state.placements).length;
    els.placedCount.textContent = String(placedTotal);

    GAME_CONFIG.personatges.forEach((personatge) => {
      const pos = getCharacterPosition(personatge.id);
      const noteCoords = getCharacterNoteCoords(personatge.id);
      const isSelected = !state.modeX && state.selectedCharId === personatge.id;
      const isFixed = Boolean(personatge.esVictima);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'char-card';
      card.id = `char-card-${personatge.id}`;
      card.style.setProperty('--char-color', personatge.color || '#ffd24c');
      card.setAttribute('role', 'option');
      card.setAttribute('aria-selected', String(isSelected));

      if (isFixed) card.classList.add('is-fixed');
      if (isSelected) card.classList.add('is-selected');
      if (pos && !isFixed) card.classList.add('is-placed');

      const avatar = createAvatarElement(personatge, 'char-avatar');
      card.appendChild(avatar);

      if (isFixed) {
        const badge = document.createElement('span');
        badge.className = 'char-status-badge badge-fixed';
        badge.textContent = `🔒 ${personatge.posicioCorrecta}`;
        badge.title = `Víctima fixa a ${personatge.posicioCorrecta}`;
        card.appendChild(badge);
      } else if (isSelected && state.modeMaybe) {
        const badge = document.createElement('span');
        badge.className = 'char-status-badge badge-selected-maybe';
        badge.textContent = noteCoords.length > 0 ? `? (${noteCoords.length})` : '? Actiu';
        badge.title =
          noteCoords.length > 0
            ? `Mode ? actiu — Possibles: ${noteCoords.join(', ')}`
            : 'Mode ? actiu — Clica caselles possibles';
        card.appendChild(badge);
      } else if (isSelected) {
        const badge = document.createElement('span');
        badge.className = 'char-status-badge badge-selected';
        badge.textContent = pos ? `Mou (${pos})` : 'Actiu';
        card.appendChild(badge);
      } else if (pos) {
        const badge = document.createElement('span');
        badge.className = 'char-status-badge badge-placed';
        badge.textContent = `✓ ${pos}`;
        card.appendChild(badge);
      } else if (noteCoords.length > 0) {
        const badge = document.createElement('span');
        badge.className = 'char-status-badge badge-maybe';
        badge.textContent = `? ${noteCoords.length}`;
        badge.title = `Possibles caselles: ${noteCoords.join(', ')}`;
        card.appendChild(badge);
      }

      const nameEl = document.createElement('span');
      nameEl.className = 'char-name';
      nameEl.textContent = personatge.nom;

      const descEl = document.createElement('p');
      descEl.className = 'char-desc';
      descEl.textContent = personatge.descripcio;

      card.appendChild(nameEl);
      card.appendChild(descEl);

      card.addEventListener('click', () => handleCharacterClick(personatge));
      els.charactersList.appendChild(card);
    });
  }

  function renderBoard() {
    const { conflictCols, conflictRows } = computeConflicts();
    renderRoomLabels();

    // Actualitza etiquetes de coordenades en conflicte
    els.coordCols.querySelectorAll('.coord-label').forEach((el) => {
      el.classList.toggle('is-conflict', conflictCols.has(el.dataset.col));
    });
    els.coordRows.querySelectorAll('.coord-label').forEach((el) => {
      el.classList.toggle('is-conflict', conflictRows.has(Number(el.dataset.row)));
    });

    els.boardGrid.innerHTML = '';

    ROWS.forEach((rowNum, rIdx) => {
      COLS.forEach((colLetter, cIdx) => {
        const coord = `${colLetter}${rowNum}`;
        const room = getRoomAt(colLetter, rowNum);
        const furniture = getFurnitureAt(coord);
        const placedCharId = state.placements[coord] || null;
        const placedChar = placedCharId ? getCharacterById(placedCharId) : null;
        const hasX = state.xMarks.has(coord);
        const noteIds = getNotesAt(coord);
        const hasNotes = noteIds.length > 0;
        const fixed = isFixedCell(coord);

        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'board-cell';
        cell.id = `cell-${coord}`;
        cell.dataset.coord = coord;
        cell.setAttribute('role', 'gridcell');

        const ariaParts = [`Casella ${coord}`];
        if (room) {
          cell.classList.add(room.classe);
          ariaParts.push(room.nom);
        }
        if (furniture) {
          cell.classList.add('is-furniture');
          ariaParts.push(`ocupada per ${furniture.nom}`);
        } else if (placedChar) {
          ariaParts.push(fixed ? `${placedChar.nom} (fix)` : placedChar.nom);
        } else if (hasX) {
          ariaParts.push('descartada amb X');
        } else if (hasNotes) {
          const names = noteIds.map((id) => getCharacterById(id)?.nom).filter(Boolean);
          ariaParts.push(`possible: ${names.join(', ')}`);
        }
        cell.setAttribute('aria-label', ariaParts.join(', '));

        // Parets gruixudes entre habitacions diferents (plànol de reserva)
        if (room) {
          if (rIdx > 0) {
            const topRoom = getRoomAt(colLetter, ROWS[rIdx - 1]);
            if (topRoom && topRoom.id !== room.id) cell.classList.add('wall-top');
          }
          if (rIdx < ROWS.length - 1) {
            const bottomRoom = getRoomAt(colLetter, ROWS[rIdx + 1]);
            if (bottomRoom && bottomRoom.id !== room.id) cell.classList.add('wall-bottom');
          }
          if (cIdx > 0) {
            const leftRoom = getRoomAt(COLS[cIdx - 1], rowNum);
            if (leftRoom && leftRoom.id !== room.id) cell.classList.add('wall-left');
          }
          if (cIdx < COLS.length - 1) {
            const rightRoom = getRoomAt(COLS[cIdx + 1], rowNum);
            if (rightRoom && rightRoom.id !== room.id) cell.classList.add('wall-right');
          }
        }

        if (conflictCols.has(colLetter) || conflictRows.has(rowNum)) {
          cell.classList.add('is-conflict');
        }
        if (fixed) cell.classList.add('is-fixed-cell');
        if (placedChar) cell.classList.add('has-token');
        if (hasX) cell.classList.add('has-x');
        if (hasNotes) {
          cell.classList.add('has-notes');
          if (!state.modeX && state.selectedCharId && noteIds.includes(state.selectedCharId)) {
            cell.classList.add('has-selected-note');
          }
        }

        // Fitxa de personatge, marca X o notes d'interrogant (només en caselles lliures de mobles)
        if (furniture) {
          cell.title = `${coord} — ${furniture.nom} (casella ocupada)`;
        } else if (placedChar) {
          const token = document.createElement('div');
          token.className = 'board-token';

          const avatar = createAvatarElement(placedChar, 'token-avatar');
          const namePill = document.createElement('span');
          namePill.className = 'token-name';
          namePill.textContent = placedChar.nom;

          token.appendChild(avatar);
          token.appendChild(namePill);

          if (fixed) {
            const lock = document.createElement('span');
            lock.className = 'token-lock';
            lock.textContent = '🔒';
            lock.title = 'Personatge fix';
            token.appendChild(lock);
          }

          cell.appendChild(token);
          cell.title = fixed
            ? `${placedChar.nom} (víctima, fix a ${coord})`
            : `${placedChar.nom} a ${coord} — Clica per treure del tauler`;
        } else if (hasX) {
          const xEl = document.createElement('span');
          xEl.className = 'cell-x-mark';
          xEl.textContent = '✕';
          cell.appendChild(xEl);
          cell.title = `${coord} descartada — Clic dret per treure la X`;
        } else if (hasNotes) {
          const noteChars = noteIds.map((id) => getCharacterById(id)).filter(Boolean);
          if (noteChars.length === 1) {
            const c = noteChars[0];
            const noteWrap = document.createElement('div');
            noteWrap.className = 'board-note-single';

            const avatar = createAvatarElement(c, 'note-avatar');
            const namePill = document.createElement('span');
            namePill.className = 'note-name';
            namePill.textContent = `${c.nom}?`;

            const qBadge = document.createElement('span');
            qBadge.className = 'note-q-badge';
            qBadge.textContent = '?';

            noteWrap.appendChild(avatar);
            noteWrap.appendChild(namePill);
            noteWrap.appendChild(qBadge);
            cell.appendChild(noteWrap);
          } else {
            const notesGrid = document.createElement('div');
            notesGrid.className = `board-notes-multi ${noteChars.length === 2 ? 'count-2' : 'count-many'}`;

            noteChars.forEach((c) => {
              const chip = document.createElement('span');
              chip.className = 'note-chip';
              chip.style.setProperty('--note-color', c.color || '#ffd24c');
              if (!state.modeX && state.selectedCharId === c.id) {
                chip.classList.add('is-selected-char');
              }

              const qSpan = document.createElement('span');
              qSpan.className = 'note-chip-q';
              qSpan.textContent = '?';

              const labelText = noteChars.length === 2 ? c.nom : c.inicials;
              chip.appendChild(qSpan);
              chip.appendChild(document.createTextNode(labelText));
              notesGrid.appendChild(chip);
            });

            cell.appendChild(notesGrid);
          }

          const namesList = noteChars.map((c) => c.nom).join(', ');
          cell.title = `${coord} — Possible: ${namesList} (Mode ? o Shift+clic per editar)`;
        } else {
          cell.title = room ? `${coord} (${room.nom})` : coord;
        }

        cell.addEventListener('click', (e) => handleCellLeftClick(coord, e));
        cell.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          handleCellRightClick(coord);
        });

        els.boardGrid.appendChild(cell);
      });
    });
  }

  function renderClues() {
    els.cluesList.innerHTML = '';
    els.cluesProgress.textContent = `${state.checkedClues.size}/${GAME_CONFIG.pistes.length}`;

    GAME_CONFIG.pistes.forEach((pista, index) => {
      const checked = state.checkedClues.has(index);
      const li = document.createElement('li');
      li.className = `clue-item${checked ? ' is-checked' : ''}`;

      const label = document.createElement('label');
      label.className = 'clue-label';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'clue-checkbox';
      checkbox.id = `clue-check-${index + 1}`;
      checkbox.checked = checked;
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          state.checkedClues.add(index);
        } else {
          state.checkedClues.delete(index);
        }
        saveState();
        renderClues();
      });

      const textSpan = document.createElement('span');
      textSpan.className = 'clue-text';

      const numBadge = document.createElement('span');
      numBadge.className = 'clue-number';
      numBadge.textContent = String(index + 1);

      textSpan.appendChild(numBadge);
      textSpan.appendChild(document.createTextNode(pista));

      label.appendChild(checkbox);
      label.appendChild(textSpan);
      li.appendChild(label);
      els.cluesList.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------------
     INTERACCIONS DEL JUGADOR
     ------------------------------------------------------------------------ */

  function handleCharacterClick(personatge) {
    if (personatge.esVictima) {
      showFeedback(
        `🔒 En ${personatge.nom} és la víctima i sempre resta fix a la casella ${personatge.posicioCorrecta}.`,
        'info'
      );
      return;
    }

    state.modeX = false;
    if (state.selectedCharId === personatge.id) {
      state.selectedCharId = null;
    } else {
      state.selectedCharId = personatge.id;
    }

    renderActiveTool();
    renderCharacters();
    renderBoard();
  }

  function toggleXMark(coord) {
    if (isFixedCell(coord) || getFurnitureAt(coord) || state.placements[coord]) {
      return;
    }
    if (state.xMarks.has(coord)) {
      state.xMarks.delete(coord);
    } else {
      clearNotesAt(coord);
      state.xMarks.add(coord);
    }
    saveState();
    renderCharacters();
    renderBoard();
  }

  function toggleNote(coord, charId) {
    if (isFixedCell(coord) || getFurnitureAt(coord) || state.placements[coord] || !charId) {
      return;
    }
    if (!state.notes[coord]) {
      state.notes[coord] = new Set();
    }
    if (state.notes[coord].has(charId)) {
      state.notes[coord].delete(charId);
      if (state.notes[coord].size === 0) {
        delete state.notes[coord];
      }
    } else {
      state.xMarks.delete(coord);
      state.notes[coord].add(charId);
    }
    saveState();
    hideFeedback();
    renderActiveTool();
    renderCharacters();
    renderBoard();
  }

  function handleCellLeftClick(coord, event) {
    const furniture = getFurnitureAt(coord);
    if (furniture) {
      showFeedback(
        `${furniture.emoji} Aquesta casella està ocupada per «${furniture.nom}»! Els personatges només poden anar a caselles lliures.`,
        'info'
      );
      return;
    }

    if (isFixedCell(coord)) {
      const victim = getVictim();
      showFeedback(
        `🔒 En ${victim.nom} és fix a ${victim.posicioCorrecta} i no es pot moure.`,
        'info'
      );
      return;
    }

    // Si el Mode X està actiu, el clic esquerre posa o treu la X
    if (state.modeX) {
      if (state.placements[coord]) {
        showFeedback(
          'Aquesta casella ja té un personatge. Desactiva el Mode X si el vols treure.',
          'info'
        );
        return;
      }
      toggleXMark(coord);
      return;
    }

    // Mode ? actiu (o Shift+clic amb un sospitós seleccionat): marca o treu un interrogant
    const isShiftMaybe = Boolean(event && event.shiftKey && state.selectedCharId);
    if (state.modeMaybe || isShiftMaybe) {
      if (state.placements[coord]) {
        showFeedback(
          'Aquesta casella ja té un personatge col·locat. Desactiva el Mode ? si el vols treure.',
          'info'
        );
        return;
      }
      if (!state.selectedCharId) {
        showFeedback(
          '❓ Primer selecciona un sospitós al panell esquerre per marcar on podria estar.',
          'info'
        );
        return;
      }
      toggleNote(coord, state.selectedCharId);
      return;
    }

    // Si hi ha un personatge col·locat a la casella, el treu del tauler
    if (state.placements[coord]) {
      delete state.placements[coord];
      saveState();
      renderCharacters();
      renderBoard();
      syncConflictBanner();
      return;
    }

    // Casella buida: col·loca el personatge seleccionat
    if (!state.selectedCharId) {
      showFeedback(
        '👆 Primer selecciona un sospitós al panell esquerre, o activa el Mode ? / Mode X.',
        'info'
      );
      return;
    }

    // Si el personatge ja era en una altra casella, el movem automàticament
    const previousCoord = getCharacterPosition(state.selectedCharId);
    if (previousCoord) {
      delete state.placements[previousCoord];
    }

    state.xMarks.delete(coord);
    clearNotesAt(coord);
    clearNotesForChar(state.selectedCharId);
    state.placements[coord] = state.selectedCharId;
    state.selectedCharId = null;

    saveState();
    hideFeedback();
    renderActiveTool();
    renderCharacters();
    renderBoard();
    syncConflictBanner();
  }

  function handleCellRightClick(coord) {
    toggleXMark(coord);
  }

  function handleToggleModeMaybe() {
    state.modeMaybe = !state.modeMaybe;
    if (state.modeMaybe) {
      state.modeX = false;
    }
    renderActiveTool();
    renderCharacters();
    renderBoard();
  }

  function handleToggleModeX() {
    state.modeX = !state.modeX;
    if (state.modeX) {
      state.modeMaybe = false;
      state.selectedCharId = null;
    }
    renderActiveTool();
    renderCharacters();
    renderBoard();
  }

  function handleCheckProgress() {
    const { conflictCols, conflictRows } = computeConflicts();
    const totalChars = GAME_CONFIG.personatges.length;
    const placedEntries = Object.entries(state.placements);
    const placedCount = placedEntries.length;

    if (conflictCols.size > 0 || conflictRows.size > 0) {
      syncConflictBanner();
      return;
    }

    if (placedCount <= 1) {
      showFeedback(
        '🔎 Encara no has col·locat cap sospitós! Selecciona un personatge i comença amb les pistes.',
        'info'
      );
      return;
    }

    let wrongCount = 0;
    for (const [coord, charId] of placedEntries) {
      const char = getCharacterById(charId);
      if (char && !char.esVictima && char.posicioCorrecta !== coord) {
        wrongCount += 1;
      }
    }

    if (wrongCount > 0) {
      const plural =
        wrongCount === 1
          ? 'hi ha 1 personatge que no és a la casella correcta'
          : `hi ha ${wrongCount} personatges que no són a la casella correcta`;
      showFeedback(
        `🤔 Tens ${placedCount}/${totalChars} personatges col·locats, però ${plural}. Revisa bé les pistes!`,
        'warning'
      );
      return;
    }

    if (placedCount < totalChars) {
      showFeedback(
        `✅ Vas perfecte! Tots els personatges que has col·locat (${placedCount}/${totalChars}) estan al seu lloc correcte.`,
        'success'
      );
      return;
    }

    showFeedback(
      '🎉 Tauler 100% correcte! Ara ja pots clicar «Acusar el culpable» per resoldre el misteri!',
      'success'
    );
  }

  function resetBoard() {
    const victim = getVictim();
    state.placements = {};
    if (victim) {
      state.placements[victim.posicioCorrecta] = victim.id;
    }
    state.xMarks.clear();
    state.notes = {};
    state.selectedCharId = null;
    state.modeX = false;
    state.modeMaybe = false;

    saveState();
    hideFeedback();
    renderActiveTool();
    renderCharacters();
    renderBoard();
    closeModal('modal-reiniciar');
    showFeedback('↺ Tauler reiniciat. Bona sort amb la investigació!', 'info');
  }

  /* ------------------------------------------------------------------------
     MODALS (ACUSACIÓ, VICTÒRIA I REINICI)
     ------------------------------------------------------------------------ */

  function openModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.classList.remove('hidden');
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.classList.add('hidden');
  }

  function openAccuseModal() {
    state.pickedSuspectId = null;
    els.btnConfirmAccuse.disabled = true;
    els.accuseFeedback.className = 'modal-feedback hidden';
    els.accuseFeedback.textContent = '';

    renderSuspectsGrid();
    openModal('modal-acusar');
  }

  function renderSuspectsGrid() {
    els.suspectsGrid.innerHTML = '';

    GAME_CONFIG.personatges
      .filter((p) => !p.esVictima)
      .forEach((personatge) => {
        const pos = getCharacterPosition(personatge.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `suspect-option${state.pickedSuspectId === personatge.id ? ' is-picked' : ''}`;
        btn.id = `suspect-option-${personatge.id}`;

        const avatar = createAvatarElement(personatge, 'char-avatar');
        const info = document.createElement('div');

        const nameEl = document.createElement('span');
        nameEl.className = 'suspect-option-name';
        nameEl.textContent = personatge.nom;

        const posEl = document.createElement('span');
        posEl.className = 'suspect-option-pos';
        posEl.textContent = pos ? `Col·locat a ${pos}` : 'Encara no col·locat';

        info.appendChild(nameEl);
        info.appendChild(posEl);

        btn.appendChild(avatar);
        btn.appendChild(info);

        btn.addEventListener('click', () => {
          state.pickedSuspectId = personatge.id;
          els.btnConfirmAccuse.disabled = false;
          els.accuseFeedback.className = 'modal-feedback hidden';
          renderSuspectsGrid();
        });

        els.suspectsGrid.appendChild(btn);
      });
  }

  function handleConfirmAccusation() {
    if (!state.pickedSuspectId) return;

    const suspect = getCharacterById(state.pickedSuspectId);
    const victim = getVictim();
    if (!suspect) return;

    if (GAME_CONFIG.requereixTaulerComplet && !isBoardCompletelyCorrect()) {
      els.accuseFeedback.textContent =
        '📋 Encara no tens el tauler 9×9 completat correctament! Col·loca tots els personatges sense errors per poder demostrar la teva acusació.';
      els.accuseFeedback.className = 'modal-feedback is-warning';
      return;
    }

    if (!suspect.esCulpable) {
      els.accuseFeedback.textContent = `❌ Mmm... en ${suspect.nom} té coartada! Recorda que el culpable és l'única persona que es troba sola a la mateixa habitació que en ${victim ? victim.nom : 'la víctima'}.`;
      els.accuseFeedback.className = 'modal-feedback';
      return;
    }

    closeModal('modal-acusar');
    openVictoryModal(suspect);
  }

  function openVictoryModal(culprit) {
    const cfg = GAME_CONFIG.missatgeVictoria;
    const victim = getVictim();

    els.victoryTitle.textContent = cfg.titolModal;
    els.victoryGiftTitle.textContent = cfg.titolCarta;
    els.victoryGiftMessage.textContent = cfg.cosCarta;
    els.victoryGiftSignature.textContent = cfg.signatura;

    els.victoryCulpritCard.innerHTML = '';
    const avatar = createAvatarElement(culprit, 'char-avatar');
    const details = document.createElement('div');
    details.innerHTML = `
      <div class="victory-culprit-label">Culpable descobert!</div>
      <div class="victory-culprit-name">${culprit.nom} (${culprit.posicioCorrecta})</div>
      <div class="victory-culprit-note">Sol a la mateixa habitació que en ${victim ? victim.nom : 'la víctima'}!</div>
    `;
    els.victoryCulpritCard.appendChild(avatar);
    els.victoryCulpritCard.appendChild(details);

    openModal('modal-victoria');
    launchConfetti();
  }

  /* ------------------------------------------------------------------------
     ANIMACIÓ DE CONFETI (CANVAS PUR SENSE LLIBRERIES)
     ------------------------------------------------------------------------ */

  let confettiPieces = [];
  let confettiAnimId = null;

  function resizeConfettiCanvas() {
    els.confettiCanvas.width = window.innerWidth;
    els.confettiCanvas.height = window.innerHeight;
  }

  function launchConfetti() {
    resizeConfettiCanvas();
    const colors = ['#ff5e4d', '#ffd24c', '#5cd6b8', '#6ec1ff', '#ff9ebb', '#a78bfa'];
    const count = 160;

    for (let i = 0; i < count; i += 1) {
      const fromLeft = i % 2 === 0;
      confettiPieces.push({
        x: fromLeft ? window.innerWidth * 0.2 : window.innerWidth * 0.8,
        y: window.innerHeight * 0.45,
        vx: (Math.random() - 0.5) * 16 + (fromLeft ? 4 : -4),
        vy: Math.random() * -14 - 5,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        gravity: 0.32 + Math.random() * 0.14,
        drag: 0.985,
        alpha: 1,
        shape: Math.random() > 0.35 ? 'rect' : 'circle',
      });
    }

    if (!confettiAnimId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    const ctx = els.confettiCanvas.getContext('2d');
    ctx.clearRect(0, 0, els.confettiCanvas.width, els.confettiCanvas.height);

    confettiPieces = confettiPieces.filter((p) => p.alpha > 0.02 && p.y < window.innerHeight + 40);

    for (const p of confettiPieces) {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;

      if (p.y > window.innerHeight * 0.78) {
        p.alpha -= 0.025;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = '#1e1b18';
      ctx.lineWidth = 1.5;

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        ctx.strokeRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    if (confettiPieces.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
      ctx.clearRect(0, 0, els.confettiCanvas.width, els.confettiCanvas.height);
    }
  }

  /* ------------------------------------------------------------------------
     INICIALITZACIÓ I ESDEVENIMENTS GLOBALS
     ------------------------------------------------------------------------ */

  function bindEvents() {
    if (els.btnModeMaybe) {
      els.btnModeMaybe.addEventListener('click', handleToggleModeMaybe);
    }
    els.btnModeX.addEventListener('click', handleToggleModeX);
    els.btnCheck.addEventListener('click', handleCheckProgress);
    els.btnReset.addEventListener('click', () => openModal('modal-reiniciar'));
    els.btnConfirmReset.addEventListener('click', resetBoard);
    els.btnAccuse.addEventListener('click', openAccuseModal);
    els.btnConfirmAccuse.addEventListener('click', handleConfirmAccusation);
    els.btnMoreConfetti.addEventListener('click', launchConfetti);
    els.feedbackBanner.addEventListener('click', hideFeedback);

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.add('hidden');
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal-backdrop:not(.hidden)');
        if (openModals.length > 0) {
          openModals.forEach((m) => m.classList.add('hidden'));
        } else if (state.modeX || state.modeMaybe || state.selectedCharId) {
          state.modeX = false;
          state.modeMaybe = false;
          state.selectedCharId = null;
          renderActiveTool();
          renderCharacters();
          renderBoard();
        }
        return;
      }

      const anyModalOpen = Boolean(document.querySelector('.modal-backdrop:not(.hidden)'));
      if (!anyModalOpen) {
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          if (e.key === 'x' || e.key === 'X') {
            handleToggleModeX();
          } else if (e.key === '?' || e.key === 'q' || e.key === 'Q') {
            handleToggleModeMaybe();
          }
        }
      }
    });

    window.addEventListener('resize', resizeConfettiCanvas);

    // Bloqueja el zoom accidental en mòbils (pinch-to-zoom a iOS/Android)
    document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
    document.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches && e.touches.length > 1) {
          e.preventDefault();
        }
      },
      { passive: false }
    );
  }

  function init() {
    loadState();
    renderHeader();
    renderCoords();
    renderRoomsLegend();
    renderFurnitureLayer();
    renderActiveTool();
    renderCharacters();
    renderBoard();
    renderClues();
    syncConflictBanner();
    bindEvents();
    probeCustomImages();
  }

  init();
})();
