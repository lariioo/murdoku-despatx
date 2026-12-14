/* ==========================================================================
   CONFIGURACIÓ DEL JOC (EDITA AQUÍ PER PERSONALITZAR EL TEU AMIC INVISIBLE!)
   ========================================================================== */

const GAME_CONFIG = {
  // 1. Títol, etiqueta superior i premissa del cas
  titol: 'El misteri del tàper de croquetes',
  subtitol: "EXPEDIENT D'AMIC INVISIBLE",
  premissa:
    "Algú s'ha menjat el tàper de croquetes d'en Jordi. Només hi pot haver un personatge per fila i un per columna. El culpable és l'única persona que es troba sola a la mateixa habitació que en Jordi.",

  // 2. Imatge de fons del tauler 9x9
  // Si el fitxer no existeix encara, el joc mostrarà automàticament un plànol de reserva
  // amb les 6 habitacions pintades i els 3 objectes (☕ C3, 🪴 I4, 🖨️ B5).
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
      "Enhorabona! Has descobert qui no s'ha pogut resistir a les croquetes d'en Jordi.\n\nEspero que t'hagis divertit resolent aquest petit Murdoku del despatx fet especialment per a tu. Ara ja et mereixes el teu regal real... i unes bones croquetes!",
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
      id: 'jordi',
      nom: 'Jordi',
      descripcio: 'Només volia dinar tranquil.',
      imatge: 'assets/personatge_1.png',
      inicials: 'JO',
      color: '#ffd166',
      posicioCorrecta: 'B1',
      esVictima: true,
      esCulpable: false,
    },
    {
      id: 'marc',
      nom: 'Marc',
      descripcio: 'Sempre atrapat en una reunió.',
      imatge: 'assets/personatge_2.png',
      inicials: 'MA',
      color: '#8ecae6',
      posicioCorrecta: 'F2',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'marta',
      nom: 'Marta',
      descripcio: 'Sospitosament fan de les croquetes.',
      imatge: 'assets/personatge_3.png',
      inicials: 'MT',
      color: '#ff9ebb',
      posicioCorrecta: 'D3',
      esVictima: false,
      esCulpable: true,
    },
    {
      id: 'laia',
      nom: 'Laia',
      descripcio: 'Es coneix tots els xafardeigs del passadís.',
      imatge: 'assets/personatge_4.png',
      inicials: 'LA',
      color: '#cdb4db',
      posicioCorrecta: 'H4',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'pau',
      nom: 'Pau',
      descripcio: "Enganxat a l'Excel des de les 8 del matí.",
      imatge: 'assets/personatge_5.png',
      inicials: 'PA',
      color: '#95d5b2',
      posicioCorrecta: 'A5',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'anna',
      nom: 'Anna',
      descripcio: 'Desapareix misteriosament cada migdia.',
      imatge: 'assets/personatge_6.png',
      inicials: 'AN',
      color: '#80ed99',
      posicioCorrecta: 'G6',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'pol',
      nom: 'Pol',
      descripcio: 'Diu que està treballant però mira memes.',
      imatge: 'assets/personatge_7.png',
      inicials: 'PO',
      color: '#ffb703',
      posicioCorrecta: 'E7',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'clara',
      nom: 'Clara',
      descripcio: "Surt a prendre l'aire cada 20 minuts.",
      imatge: 'assets/personatge_8.png',
      inicials: 'CL',
      color: '#ffa69e',
      posicioCorrecta: 'C8',
      esVictima: false,
      esCulpable: false,
    },
    {
      id: 'david',
      nom: 'David',
      descripcio: "Sempre arriba tard d'esmorzar.",
      imatge: 'assets/personatge_9.png',
      inicials: 'DA',
      color: '#a9def9',
      posicioCorrecta: 'I9',
      esVictima: false,
      esCulpable: false,
    },
  ],

  // 6. Pistes del cas (amb casella de verificació per anar-les ratllant)
  pistes: [
    "En David és a l'extrem inferior dret del tauler (I9, al Carrer).",
    "La Laia és al Passadís, just a l'esquerra de la Planta gegant (I4).",
    "En Pau és al Despatx, just a l'esquerra de la Impressora (B5).",
    'La Clara és al Carrer, a la mateixa columna que la Cafetera (C3).',
    'La Marta és just a la dreta de la Cafetera (C3).',
    "L'Anna és al Bany.",
    "En Pol és al Despatx, exactament una fila per sota de l'Anna.",
    "En Marc és a la Sala de reunions, i en Pol és a la columna immediatament a l'esquerra d'en Marc.",
  ],

  // 7. Definició del plànol de reserva (només s'utilitza si no existeix assets/tauler.png)
  habitacionsFallback: [
    {
      id: 'cuina',
      nom: 'Cuina',
      classe: 'room-cuina',
      filaIni: 1,
      filaFi: 3,
      colIni: 'A',
      colFi: 'D',
      etiqueta: { topPct: 1.2, leftPct: 1.2 },
    },
    {
      id: 'reunions',
      nom: 'Sala de reunions',
      classe: 'room-reunions',
      filaIni: 1,
      filaFi: 3,
      colIni: 'E',
      colFi: 'I',
      etiqueta: { topPct: 1.2, leftPct: 45.6 },
    },
    {
      id: 'passadis',
      nom: 'Passadís',
      classe: 'room-passadis',
      filaIni: 4,
      filaFi: 4,
      colIni: 'A',
      colFi: 'I',
      etiqueta: { topPct: 34.4, leftPct: 1.2 },
    },
    {
      id: 'despatx',
      nom: 'Despatx',
      classe: 'room-despatx',
      filaIni: 5,
      filaFi: 7,
      colIni: 'A',
      colFi: 'F',
      etiqueta: { topPct: 73.2, leftPct: 1.2 },
    },
    {
      id: 'bany',
      nom: 'Bany',
      classe: 'room-bany',
      filaIni: 5,
      filaFi: 7,
      colIni: 'G',
      colFi: 'I',
      etiqueta: { topPct: 45.6, leftPct: 67.8 },
    },
    {
      id: 'carrer',
      nom: 'Carrer',
      classe: 'room-carrer',
      filaIni: 8,
      filaFi: 9,
      colIni: 'A',
      colFi: 'I',
      etiqueta: { topPct: 78.8, leftPct: 1.2 },
    },
  ],

  // 8. Objectes de referència del plànol de reserva
  objectesFallback: [
    { coord: 'C3', emoji: '☕', nom: 'Cafetera' },
    { coord: 'I4', emoji: '🪴', nom: 'Planta' },
    { coord: 'B5', emoji: '🖨️', nom: 'Impressora' },
  ],
};

/* ==========================================================================
   MOTOR DEL JOC MURDOKU 9x9
   ========================================================================== */

(() => {
  const COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
  const ROWS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const STORAGE_KEY = `murdoku_estat_${GAME_CONFIG.titol.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;

  // Estat de la partida
  const state = {
    placements: {}, // { 'B1': 'jordi', 'D3': 'marta', ... }
    xMarks: new Set(), // Set<'A1' | ...>
    checkedClues: new Set(), // Set<number>
    selectedCharId: null,
    modeX: false,
    pickedSuspectId: null,
    imageStatus: {}, // { charId: true | false }
    customBoardLoaded: false,
  };

  // Referències al DOM
  const els = {
    caseSubtitle: document.getElementById('case-subtitle'),
    caseTitle: document.getElementById('case-title'),
    casePremise: document.getElementById('case-premise'),
    placedCount: document.getElementById('placed-count'),
    charactersList: document.getElementById('characters-list'),
    activeToolBar: document.getElementById('active-tool-bar'),
    activeToolValue: document.getElementById('active-tool-value'),
    btnModeX: document.getElementById('btn-mode-x'),
    feedbackBanner: document.getElementById('feedback-banner'),
    coordCols: document.getElementById('coord-cols'),
    coordRows: document.getElementById('coord-rows'),
    boardStage: document.getElementById('board-stage'),
    roomLabelsLayer: document.getElementById('room-labels-layer'),
    boardGrid: document.getElementById('board-grid'),
    legendObjects: document.getElementById('legend-objects'),
    btnCheck: document.getElementById('btn-check'),
    btnReset: document.getElementById('btn-reset'),
    btnAccuse: document.getElementById('btn-accuse'),
    cluesList: document.getElementById('clues-list'),
    cluesProgress: document.getElementById('clues-progress'),
    // Modals
    modalAcusar: document.getElementById('modal-acusar'),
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
    btnConfirmReset: document.getElementById('btn-confirm-reset'),
    confettiCanvas: document.getElementById('confetti-canvas'),
  };

  /* ------------------------------------------------------------------------
     UTILITATS DE PERSONATGES I COORDENADES
     ------------------------------------------------------------------------ */

  function getCharacterById(id) {
    return GAME_CONFIG.personatges.find((p) => p.id === id) || null;
  }

  function getVictim() {
    return GAME_CONFIG.personatges.find((p) => p.esVictima) || GAME_CONFIG.personatges[0];
  }

  function getCulprit() {
    return GAME_CONFIG.personatges.find((p) => p.esCulpable) || null;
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
      GAME_CONFIG.habitacionsFallback.find((room) => {
        const cIni = COLS.indexOf(room.colIni);
        const cFi = COLS.indexOf(room.colFi);
        return rowNum >= room.filaIni && rowNum <= room.filaFi && colIdx >= cIni && colIdx <= cFi;
      }) || null
    );
  }

  function getObjectAt(coord) {
    return GAME_CONFIG.objectesFallback.find((obj) => obj.coord === coord) || null;
  }

  function isFixedCell(coord) {
    const victim = getVictim();
    return victim && victim.posicioCorrecta === coord;
  }

  /* ------------------------------------------------------------------------
     PERSISTÈNCIA LOCAL (PER NO PERDRE EL PROGRÉS SI ES RECARREGA LA PÀGINA)
     ------------------------------------------------------------------------ */

  function saveState() {
    try {
      const payload = {
        placements: state.placements,
        xMarks: Array.from(state.xMarks),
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
    state.checkedClues = new Set();

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.placements && typeof parsed.placements === 'object') {
            for (const [coord, charId] of Object.entries(parsed.placements)) {
              if (getCharacterById(charId)) {
                state.placements[coord] = charId;
              }
            }
          }
          if (Array.isArray(parsed.xMarks)) {
            parsed.xMarks.forEach((coord) => state.xMarks.add(coord));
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
    }
  }

  /* ------------------------------------------------------------------------
     DETECCIÓ D'IMATGES PERSONALITZADES (AMB RESERVA AUTOMÀTICA)
     ------------------------------------------------------------------------ */

  function probeCustomImages() {
    // 1. Imatge de fons del tauler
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

    // 2. Retrats dels 9 personatges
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
    document.title = `Murdoku — ${GAME_CONFIG.titol}`;
    els.caseSubtitle.textContent = GAME_CONFIG.subtitol;
    els.caseTitle.textContent = GAME_CONFIG.titol;
    els.casePremise.textContent = GAME_CONFIG.premissa;

    els.legendObjects.textContent = GAME_CONFIG.objectesFallback
      .map((obj) => `${obj.emoji} ${obj.coord}`)
      .join(' · ');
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

  function renderRoomLabels() {
    els.roomLabelsLayer.innerHTML = '';
    GAME_CONFIG.habitacionsFallback.forEach((room) => {
      const tag = document.createElement('span');
      tag.className = 'room-label-tag';
      tag.textContent = room.nom;
      tag.style.top = `${room.etiqueta.topPct}%`;
      tag.style.left = `${room.etiqueta.leftPct}%`;
      els.roomLabelsLayer.appendChild(tag);
    });
  }

  function renderActiveTool() {
    els.btnModeX.classList.toggle('is-active', state.modeX);
    els.btnModeX.setAttribute('aria-pressed', String(state.modeX));

    els.activeToolBar.classList.remove('is-mode-x', 'is-char-active');

    if (state.modeX) {
      els.activeToolBar.classList.add('is-mode-x');
      els.activeToolValue.textContent = 'Mode ✕ (clica caselles per descartar)';
      return;
    }

    if (state.selectedCharId) {
      const char = getCharacterById(state.selectedCharId);
      els.activeToolBar.classList.add('is-char-active');
      els.activeToolValue.textContent = `Col·locant: ${char.nom}`;
      return;
    }

    els.activeToolValue.textContent = 'Selecciona un personatge';
  }

  function renderCharacters() {
    els.charactersList.innerHTML = '';
    const placedTotal = Object.keys(state.placements).length;
    els.placedCount.textContent = String(placedTotal);

    GAME_CONFIG.personatges.forEach((personatge) => {
      const pos = getCharacterPosition(personatge.id);
      const isSelected = !state.modeX && state.selectedCharId === personatge.id;
      const isFixed = Boolean(personatge.esVictima);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'char-card';
      card.id = `char-card-${personatge.id}`;
      card.setAttribute('role', 'option');
      card.setAttribute('aria-selected', String(isSelected));

      if (isFixed) card.classList.add('is-fixed');
      if (isSelected) card.classList.add('is-selected');
      if (pos && !isFixed) card.classList.add('is-placed');

      const avatar = createAvatarElement(personatge, 'char-avatar');

      const info = document.createElement('div');
      info.className = 'char-info';

      const nameRow = document.createElement('div');
      nameRow.className = 'char-name-row';

      const nameEl = document.createElement('span');
      nameEl.className = 'char-name';
      nameEl.textContent = personatge.nom;
      nameRow.appendChild(nameEl);

      if (isFixed) {
        const badge = document.createElement('span');
        badge.className = 'char-status-badge badge-fixed';
        badge.textContent = `🔒 ${personatge.posicioCorrecta} · Víctima`;
        nameRow.appendChild(badge);
      } else if (isSelected) {
        const badge = document.createElement('span');
        badge.className = 'char-status-badge badge-selected';
        badge.textContent = pos ? `Mou (${pos})` : 'Seleccionat';
        nameRow.appendChild(badge);
      } else if (pos) {
        const badge = document.createElement('span');
        badge.className = 'char-status-badge badge-placed';
        badge.textContent = `✓ ${pos}`;
        nameRow.appendChild(badge);
      }

      const descEl = document.createElement('p');
      descEl.className = 'char-desc';
      descEl.textContent = personatge.descripcio;

      info.appendChild(nameRow);
      info.appendChild(descEl);

      card.appendChild(avatar);
      card.appendChild(info);

      card.addEventListener('click', () => handleCharacterClick(personatge));
      els.charactersList.appendChild(card);
    });
  }

  function renderBoard() {
    const { conflictCols, conflictRows } = computeConflicts();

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
        const obj = getObjectAt(coord);
        const placedCharId = state.placements[coord] || null;
        const placedChar = placedCharId ? getCharacterById(placedCharId) : null;
        const hasX = state.xMarks.has(coord);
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
        if (obj) ariaParts.push(obj.nom);
        if (placedChar) {
          ariaParts.push(fixed ? `${placedChar.nom} (fix)` : placedChar.nom);
        } else if (hasX) {
          ariaParts.push('descartada amb X');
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

        // Objecte del plànol de reserva (☕, 🪴, 🖨️)
        if (obj) {
          const objEl = document.createElement('div');
          objEl.className = 'cell-object';
          objEl.innerHTML = `<span class="cell-object-emoji" aria-hidden="true">${obj.emoji}</span><span class="cell-object-name">${obj.nom}</span>`;
          cell.appendChild(objEl);
        }

        // Fitxa de personatge o marca X
        if (placedChar) {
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
        } else {
          cell.title = room ? `${coord} (${room.nom})` : coord;
        }

        cell.addEventListener('click', () => handleCellLeftClick(coord));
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
        `🔒 ${personatge.nom} és la víctima i sempre resta fix a la casella ${personatge.posicioCorrecta}.`,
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
  }

  function toggleXMark(coord) {
    if (isFixedCell(coord) || state.placements[coord]) {
      return;
    }
    if (state.xMarks.has(coord)) {
      state.xMarks.delete(coord);
    } else {
      state.xMarks.add(coord);
    }
    saveState();
    renderBoard();
  }

  function handleCellLeftClick(coord) {
    if (isFixedCell(coord)) {
      const victim = getVictim();
      showFeedback(
        `🔒 ${victim.nom} és fix a ${victim.posicioCorrecta} i no es pot moure.`,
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
        '👆 Primer selecciona un personatge al panell de sospitosos, o activa el Mode X.',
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

  function handleToggleModeX() {
    state.modeX = !state.modeX;
    if (state.modeX) {
      state.selectedCharId = null;
    }
    renderActiveTool();
    renderCharacters();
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
    state.selectedCharId = null;
    state.modeX = false;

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
    if (!suspect) return;

    // Si la configuració exigeix el tauler complet i correcte, ho comprovem primer
    // per no revelar el culpable abans d'hora
    if (GAME_CONFIG.requereixTaulerComplet && !isBoardCompletelyCorrect()) {
      els.accuseFeedback.textContent =
        '📋 Encara no tens el tauler 9×9 completat correctament! Col·loca tots els personatges sense errors per poder demostrar la teva acusació.';
      els.accuseFeedback.className = 'modal-feedback is-warning';
      return;
    }

    if (!suspect.esCulpable) {
      els.accuseFeedback.textContent = `❌ Mmm... ${suspect.nom} té coartada! Recorda que el culpable és l'única persona que es troba sola a la mateixa habitació que en Jordi.`;
      els.accuseFeedback.className = 'modal-feedback';
      return;
    }

    // VICTÒRIA!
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
      <div class="victory-culprit-note">Sola a la mateixa habitació que en ${victim ? victim.nom : 'Jordi'}!</div>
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
    els.btnModeX.addEventListener('click', handleToggleModeX);
    els.btnCheck.addEventListener('click', handleCheckProgress);
    els.btnReset.addEventListener('click', () => openModal('modal-reiniciar'));
    els.btnConfirmReset.addEventListener('click', resetBoard);
    els.btnAccuse.addEventListener('click', openAccuseModal);
    els.btnConfirmAccuse.addEventListener('click', handleConfirmAccusation);
    els.btnMoreConfetti.addEventListener('click', launchConfetti);

    // Botons de tancament dels modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    // Tancar modal en clicar el fons fosc
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.add('hidden');
        }
      });
    });

    // Dreceres de teclat (Escape per tancar modals, X per alternar Mode X)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((m) => {
          m.classList.add('hidden');
        });
        return;
      }

      const anyModalOpen = Boolean(document.querySelector('.modal-backdrop:not(.hidden)'));
      if (!anyModalOpen && (e.key === 'x' || e.key === 'X')) {
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          handleToggleModeX();
        }
      }
    });

    window.addEventListener('resize', resizeConfettiCanvas);
  }

  function init() {
    loadState();
    renderHeader();
    renderCoords();
    renderRoomLabels();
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
