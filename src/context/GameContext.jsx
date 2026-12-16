
import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from 'react';

const GameContext = createContext(null);

export const COLORS = ['red', 'green', 'yellow', 'blue'];

export const STARTS = {
  red: 0,
  green: 13,
  yellow: 26,
  blue: 39,
};

export const SAFE_SQUARES = [0, 8, 13, 21, 26, 34, 39, 47];

// Movement animation speed
const MOVE_SPEED = 300;

const TRACK = [
  [6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],
  [0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],
  [6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],
  [10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],
  [10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]
];

// Delay helper
const sleep = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));

// Create players
function createPlayers(count) {
  const selected = count === 2
    ? ['red', 'yellow']
    : count === 3
      ? ['red', 'green', 'yellow']
      : COLORS;

  return selected.map(color => ({
    color,
    name: color[0].toUpperCase() + color.slice(1),
    tokens: [-1, -1, -1, -1],
    diceValue: 1,
  }));
}

// Initial state
function initialState() {
  return {
    players: [],
    currentPlayer: 0,
    dice: 1,
    pendingRoll: null,
    legalTokens: [],
    waitingForMove: false,
    isMoving: false,
    movingToken: null,
    moveId: 0,
    consecutiveSixes: 0,
    winner: null,
    gameOver: false,
    message: 'Choose 2, 3 or 4 players to start.',
  };
}

// Next player
function nextPlayer(state, message, extra = {}) {
  return {
    ...state,
    currentPlayer: (state.currentPlayer + 1) % state.players.length,
    pendingRoll: null,
    legalTokens: [],
    waitingForMove: false,
    isMoving: false,
    movingToken: null,
    message,
    ...extra,
  };
}

// Get legal tokens
function getLegalTokens(player, value) {
  return player.tokens.reduce((legal, progress, index) => {
    if (progress === 56) return legal;

    if (
      progress === -1
        ? value === 6
        : progress + value <= 56
    ) {
      legal.push(index);
    }

    return legal;
  }, []);
}

// Capture opponent tokens
function captureTokens(players, playerIndex, progress) {
  let captured = false;

  const player = players[playerIndex];

  if (progress < 0 || progress > 50) {
    return false;
  }

  const landingIndex =
    (STARTS[player.color] + progress) % 52;

  if (SAFE_SQUARES.includes(landingIndex)) {
    return false;
  }

  players.forEach((opponent, opponentIndex) => {
    if (opponentIndex === playerIndex) return;

    opponent.tokens = opponent.tokens.map(opponentProgress => {
      if (opponentProgress < 0 || opponentProgress > 50) {
        return opponentProgress;
      }

      const opponentPosition =
        (STARTS[opponent.color] + opponentProgress) % 52;

      if (opponentPosition === landingIndex) {
        captured = true;
        return -1;
      }

      return opponentProgress;
    });
  });

  return captured;
}

// Reducer
function reducer(state, action) {
  switch (action.type) {

    // START GAME
    case 'START': {
      const players = createPlayers(action.count);

      return {
        ...initialState(),
        players,
        moveId: action.moveId,
        message: `${players[0].name} Player — Roll your Dice!`,
      };
    }

    // ROLL DICE
    case 'ROLL': {
      if (
        !state.players.length ||
        state.gameOver ||
        state.waitingForMove ||
        state.isMoving
      ) {
        return state;
      }

      if (action.playerIndex !== state.currentPlayer) {
        return state;
      }

      const result = action.result;

      if (!Number.isInteger(result) || result < 1 || result > 6) {
        return state;
      }

      const players = state.players.map((player, index) =>
        index === state.currentPlayer
          ? { ...player, diceValue: result }
          : player
      );

      const rolledState = {
        ...state,
        players,
        dice: result,
      };

      const sixes =
        result === 6 ? state.consecutiveSixes + 1 : 0;

      // Three consecutive sixes
      if (sixes === 3) {
        return nextPlayer(
          rolledState,
          'Three consecutive 6s! Turn cancelled.',
          { consecutiveSixes: 0 }
        );
      }

      const legal = getLegalTokens(
        players[state.currentPlayer],
        result
      );

      // No legal move
      if (legal.length === 0) {
        if (result === 6) {
          return {
            ...rolledState,
            consecutiveSixes: sixes,
            message: 'No valid pawn to move. You rolled 6, so roll again!',
          };
        }

        return nextPlayer(
          rolledState,
          `Dice: ${result}. No valid move. Next player's turn.`,
          { consecutiveSixes: 0 }
        );
      }

      return {
        ...rolledState,
        consecutiveSixes: sixes,
        pendingRoll: result,
        legalTokens: legal,
        waitingForMove: true,
        message: `Dice: ${result} — Select a highlighted ${players[state.currentPlayer].name} pawn.`,
      };
    }

    // BEGIN TOKEN MOVEMENT
    case 'BEGIN_MOVE': {
      if (
        !state.waitingForMove ||
        state.gameOver ||
        state.isMoving
      ) {
        return state;
      }

      const { playerIndex, tokenIndex } = action;

      if (playerIndex !== state.currentPlayer) {
        return state;
      }

      if (!state.legalTokens.includes(tokenIndex)) {
        return state;
      }

      return {
        ...state,
        isMoving: true,

        // Keep dice disabled during animation
        waitingForMove: true,

        // Prevent selecting another token
        legalTokens: [],

        movingToken: {
          playerIndex,
          tokenIndex,
        },

        moveId: action.moveId,

        message: `${state.players[playerIndex].name} pawn is moving...`,
      };
    }

    // MOVE ONE BOX AT A TIME
    case 'MOVEMENT_STEP': {
      if (
        !state.isMoving ||
        state.moveId !== action.moveId
      ) {
        return state;
      }

      const players = state.players.map(player => ({
        ...player,
        tokens: [...player.tokens],
      }));

      const player = players[action.playerIndex];

      if (!player) return state;

      player.tokens[action.tokenIndex] = action.progress;

      return {
        ...state,
        players,
        message: `${player.name} pawn moved ${action.step} step(s).`,
      };
    }

    // FINISH MOVEMENT AND APPLY GAME RULES
    case 'FINISH_MOVE': {
      if (
        !state.isMoving ||
        state.moveId !== action.moveId
      ) {
        return state;
      }

      const players = state.players.map(player => ({
        ...player,
        tokens: [...player.tokens],
      }));

      const playerIndex = state.currentPlayer;
      const player = players[playerIndex];

      const progress = player.tokens[action.tokenIndex];

      // Capture opponent
      const captured = captureTokens(
        players,
        playerIndex,
        progress
      );

      const reachedHome = progress === 56;

      // Check winner
      const allFinished = player.tokens.every(
        tokenProgress => tokenProgress === 56
      );

      if (allFinished) {
        return {
          ...state,
          players,
          winner: player,
          gameOver: true,
          isMoving: false,
          movingToken: null,
          waitingForMove: false,
          pendingRoll: null,
          legalTokens: [],
          message: `Congratulations! ${player.name} completed all 4 pawns!`,
        };
      }

      // Extra turn rules
      const extraTurn =
        state.pendingRoll === 6 ||
        captured ||
        reachedHome;

      let message = `${player.name} moved successfully!`;

      if (captured) {
        message += ' Opponent captured!';
      }

      if (reachedHome) {
        message += ' Pawn reached Home!';
      }

      const updated = {
        ...state,
        players,
        isMoving: false,
        movingToken: null,
        waitingForMove: false,
        pendingRoll: null,
        legalTokens: [],

        message: extraTurn
          ? `${message} Roll again!`
          : message,

        consecutiveSixes:
          state.pendingRoll === 6
            ? state.consecutiveSixes
            : 0,
      };

      // Same player gets another turn
      if (extraTurn) {
        return updated;
      }

      // Next player
      const nextIndex =
        (state.currentPlayer + 1) % players.length;

      return {
        ...updated,
        currentPlayer: nextIndex,
        message: `${message} ${players[nextIndex].name}'s turn.`,
      };
    }

    // RESTART GAME
    case 'RESTART': {
      if (!state.players.length) {
        return initialState();
      }

      const players = createPlayers(state.players.length);

      return {
        ...initialState(),
        players,
        moveId: action.moveId,
        message: `${players[0].name} Player — New game started. Roll your Dice!`,
      };
    }

    default:
      return state;
  }
}

// Load saved game
function loadSavedState() {
  try {
    if (typeof window === 'undefined') {
      return initialState();
    }

    const saved = window.localStorage.getItem(
      'classic-ludo-game-state'
    );

    if (!saved) return initialState();

    const parsed = JSON.parse(saved);

    if (!parsed || !Array.isArray(parsed.players)) {
      return initialState();
    }

    // Recover safely if page was refreshed during animation
    if (parsed.isMoving) {
      return {
        ...initialState(),
        ...parsed,
        isMoving: false,
        movingToken: null,
        waitingForMove: false,
        pendingRoll: null,
        legalTokens: [],
      };
    }

    return {
      ...initialState(),
      ...parsed,
    };

  } catch {
    return initialState();
  }
}

// Game Provider
export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(
    reducer,
    undefined,
    loadSavedState
  );

  // Prevent duplicate movement
  const movingLock = useRef(false);

  // Cancel previous animation after restarting
  const moveSequenceRef = useRef(0);

  // Save game
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(
          'classic-ludo-game-state',
          JSON.stringify(state)
        );
      }
    } catch {
      // Storage unavailable
    }
  }, [state]);

  // Start game
  const startGame = (count) => {
    moveSequenceRef.current += 1;
    movingLock.current = false;

    dispatch({
      type: 'START',
      count,
      moveId: moveSequenceRef.current,
    });
  };

  // Roll dice
  const rollDice = (playerIndex, result) => {
    if (movingLock.current) return;

    dispatch({
      type: 'ROLL',
      playerIndex,
      result,
    });
  };

  // SELECT TOKEN WITH STEP-BY-STEP ANIMATION
  const selectToken = async (playerIndex, tokenIndex) => {
    if (movingLock.current) return;

    if (!state.waitingForMove || state.gameOver) {
      return;
    }

    if (playerIndex !== state.currentPlayer) {
      return;
    }

    if (!state.legalTokens.includes(tokenIndex)) {
      return;
    }

    const player = state.players[playerIndex];

    if (!player) return;

    const oldProgress = player.tokens[tokenIndex];
    const diceValue = state.pendingRoll;

    if (!diceValue) return;

    // If pawn is in yard, it comes out to start square.
    // Otherwise, move one box for every dice count.
    const movementSteps = oldProgress === -1
      ? [0]
      : Array.from(
          { length: diceValue },
          (_, index) => oldProgress + index + 1
        );

    // Unique animation ID
    const moveId = ++moveSequenceRef.current;

    movingLock.current = true;

    dispatch({
      type: 'BEGIN_MOVE',
      playerIndex,
      tokenIndex,
      moveId,
    });

    try {
      // Move one box at a time
      for (let index = 0; index < movementSteps.length; index++) {

        await sleep(MOVE_SPEED);

        // Stop old animation if game was restarted
        if (moveSequenceRef.current !== moveId) {
          return;
        }

        dispatch({
          type: 'MOVEMENT_STEP',
          playerIndex,
          tokenIndex,
          progress: movementSteps[index],
          step: index + 1,
          moveId,
        });
      }

      if (moveSequenceRef.current !== moveId) {
        return;
      }

      // Apply capture, home and extra-turn rules
      dispatch({
        type: 'FINISH_MOVE',
        playerIndex,
        tokenIndex,
        moveId,
      });

    } finally {
      if (moveSequenceRef.current === moveId) {
        movingLock.current = false;
      }
    }
  };

  // Restart game
  const restartGame = () => {
    moveSequenceRef.current += 1;
    movingLock.current = false;

    dispatch({
      type: 'RESTART',
      moveId: moveSequenceRef.current,
    });
  };

  return (
    <GameContext.Provider
      value={{
        ...state,
        startGame,
        rollDice,
        selectToken,
        restartGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

// Custom Hook
export function useGame() {
  const context = useContext(GameContext);

  if (!context) {
    throw new Error(
      'useGame must be used inside GameProvider'
    );
  }

  return context;
}
