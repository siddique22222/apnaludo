
import React, { useEffect, useRef } from "react";
import Dice from "./Dice";
import {
  COLORS,
  SAFE_SQUARES,
  STARTS,
} from "../context/GameContext";

const TRACK = [
  [6, 1], [6, 2], [6, 3], [6, 4], [6, 5],
  [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6],
  [0, 7], [0, 8], [1, 8], [2, 8], [3, 8],
  [4, 8], [5, 8], [6, 9], [6, 10], [6, 11],
  [6, 12], [6, 13], [6, 14], [7, 14], [8, 14],
  [8, 13], [8, 12], [8, 11], [8, 10], [8, 9],
  [9, 8], [10, 8], [11, 8], [12, 8], [13, 8],
  [14, 8], [14, 7], [14, 6], [13, 6], [12, 6],
  [11, 6], [10, 6], [9, 6], [8, 5], [8, 4],
  [8, 3], [8, 2], [8, 1], [8, 0], [7, 0], [6, 0],
];

const HOME_PATHS = {
  red: [
    [7, 1], [7, 2], [7, 3],
    [7, 4], [7, 5], [7, 6],
  ],
  green: [
    [1, 7], [2, 7], [3, 7],
    [4, 7], [5, 7], [6, 7],
  ],
  yellow: [
    [7, 13], [7, 12], [7, 11],
    [7, 10], [7, 9], [7, 8],
  ],
  blue: [
    [13, 7], [12, 7], [11, 7],
    [10, 7], [9, 7], [8, 7],
  ],
};

const YARD_POSITIONS = {
  red: [
    [1, 1], [1, 4],
    [4, 1], [4, 4],
  ],
  green: [
    [1, 10], [1, 13],
    [4, 10], [4, 13],
  ],
  yellow: [
    [10, 10], [10, 13],
    [13, 10], [13, 13],
  ],
  blue: [
    [10, 1], [10, 4],
    [13, 1], [13, 4],
  ],
};

const key = (r, c) => `${r}-${c}`;

const trackMap = new Map(
  TRACK.map((position, index) => [
    key(...position),
    index,
  ])
);

const laneMap = new Map();

COLORS.forEach((color) => {
  HOME_PATHS[color].forEach((position) => {
    laneMap.set(key(...position), color);
  });
});

// =====================================
// GET TOKEN POSITION
// =====================================

function getTokenPosition(color, progress, tokenIndex) {
  if (progress === -1) {
    return YARD_POSITIONS[color][tokenIndex];
  }

  if (progress === 56) {
    return [7, 7];
  }

  if (progress >= 51) {
    return HOME_PATHS[color][progress - 51];
  }

  return TRACK[(STARTS[color] + progress) % 52];
}

// =====================================
// CELL CLASSES
// =====================================

function getCellClass(row, col) {
  const classes = ["cell"];

  // Four colored yards
  if (row < 6 && col < 6) classes.push("yard-red");
  if (row < 6 && col > 8) classes.push("yard-green");
  if (row > 8 && col > 8) classes.push("yard-yellow");
  if (row > 8 && col < 6) classes.push("yard-blue");

  // Inner white areas
  if (row >= 1 && row <= 4 && col >= 1 && col <= 4) {
    classes.push("yard-inner-red");
  }

  if (row >= 1 && row <= 4 && col >= 10 && col <= 13) {
    classes.push("yard-inner-green");
  }

  if (row >= 10 && row <= 13 && col >= 10 && col <= 13) {
    classes.push("yard-inner-yellow");
  }

  if (row >= 10 && row <= 13 && col >= 1 && col <= 4) {
    classes.push("yard-inner-blue");
  }

  // Circular token slots
  Object.entries(YARD_POSITIONS).forEach(([color, positions]) => {
    positions.forEach(([r, c]) => {
      if (row === r && col === c) {
        classes.push(`slot-${color}`);
      }
    });
  });

  // Track
  const trackIndex = trackMap.get(key(row, col));

  if (trackIndex !== undefined) {
    classes.push("track");

    if (SAFE_SQUARES.includes(trackIndex)) {
      classes.push("safe");
    }

    if (trackIndex === 0) classes.push("red-bg");
    if (trackIndex === 13) classes.push("green-bg");
    if (trackIndex === 26) classes.push("yellow-bg");
    if (trackIndex === 39) classes.push("blue-bg");
  }

  // Home lanes
  const laneColor = laneMap.get(key(row, col));

  if (laneColor) {
    classes.push(`lane-${laneColor}`);
  }

  // Center
  if (row === 7 && col === 7) {
    classes.push("center");
  }

  if (row === 6 && col === 6) classes.push("center-red");
  if (row === 6 && col === 8) classes.push("center-green");
  if (row === 8 && col === 8) classes.push("center-yellow");
  if (row === 8 && col === 6) classes.push("center-blue");

  return classes.join(" ");
}

// =====================================
// PLAYER CONFIGURATION
// =====================================

const PLAYER_CONFIG = {
  red: {
    position: "top-left",
    emoji: "🔴",
  },
  green: {
    position: "top-right",
    emoji: "🟢",
  },
  yellow: {
    position: "bottom-right",
    emoji: "🟡",
  },
  blue: {
    position: "bottom-left",
    emoji: "🔵",
  },
};

// =====================================
// PLAYER CORNER
// =====================================

function PlayerCorner({
  player,
  playerIndex,
  currentPlayer,
  waitingForMove,
  isMoving,
  gameOver,
  onRollDice,
}) {
  const active =
    playerIndex === currentPlayer && !gameOver;

  return (
    <div
      className={`player-corner ${
        PLAYER_CONFIG[player.color].position
      } ${player.color} ${active ? "active" : ""}`}
    >
      <div className="corner-player-info">
        {/* Player details can be displayed here */}
      </div>

      <div className="corner-dice">
        <Dice
          value={player.diceValue || 1}
          disabled={
            !active ||
            waitingForMove ||
            isMoving ||
            gameOver
          }
          onRoll={(result) =>
            onRollDice?.(playerIndex, result)
          }
        />

        {active && !gameOver && (
          <span className="active-turn">
            {isMoving ? "Moving..." : "Your Turn"}
          </span>
        )}
      </div>
    </div>
  );
}

// =====================================
// MAIN LUDO BOARD
// =====================================

export default function LudoBoard({
  players = [],
  currentPlayer = 0,
  waitingForMove = false,
  isMoving = false,
  legalTokens = [],
  onTokenSelect,
  onRollDice,
  gameOver = false,
}) {

  // Prevent duplicate automatic selection
  const autoMoveRef = useRef(null);

  const currentPlayerData = players[currentPlayer];

  const currentDiceValue = currentPlayerData?.diceValue;

  // =====================================
  // AUTOMATIC TOKEN MOVEMENT
  // =====================================

  useEffect(() => {

    // Reset auto move lock when move is completed
    if (!waitingForMove) {
      autoMoveRef.current = null;
      return;
    }

    if (isMoving || gameOver) {
      return;
    }

    // Dice result must be available
    if (currentDiceValue == null) {
      return;
    }

    // No legal token
    if (legalTokens.length === 0) {
      return;
    }

    // Dice 6 always requires manual selection
    if (currentDiceValue === 6) {
      return;
    }

    // Multiple legal tokens require manual selection
    if (legalTokens.length !== 1) {
      return;
    }

    // Only one legal token: automatically select it
    const tokenIndex = legalTokens[0];

    const moveKey = [
      currentPlayer,
      tokenIndex,
      currentDiceValue,
    ].join("-");

    // Prevent duplicate selection
    if (autoMoveRef.current === moveKey) {
      return;
    }

    autoMoveRef.current = moveKey;

    onTokenSelect?.(currentPlayer, tokenIndex);

  }, [
    waitingForMove,
    isMoving,
    gameOver,
    currentDiceValue,
    currentPlayer,
    legalTokens,
    onTokenSelect,
  ]);

  // =====================================
  // ORGANIZE TOKENS BY CELL
  // =====================================

  const tokensByCell = new Map();

  players.forEach((player, playerIndex) => {

    player.tokens.forEach((progress, tokenIndex) => {

      const position = getTokenPosition(
        player.color,
        progress,
        tokenIndex
      );

      const cellKey = key(...position);

      if (!tokensByCell.has(cellKey)) {
        tokensByCell.set(cellKey, []);
      }

      tokensByCell.get(cellKey).push({
        player,
        playerIndex,
        tokenIndex,
      });

    });

  });

  // =====================================
  // RENDER BOARD
  // =====================================

  return (
    <div className="board-wrapper">

      <div className="ludo-game-layout">

        {/* FOUR PLAYER CORNERS */}

        {players.map((player, index) => (

          <PlayerCorner
            key={player.color}
            player={player}
            playerIndex={index}
            currentPlayer={currentPlayer}
            waitingForMove={waitingForMove}
            isMoving={isMoving}
            gameOver={gameOver}
            onRollDice={onRollDice}
          />

        ))}

        {/* LUDO BOARD */}

        <div
          className="board"
          role="group"
          aria-label="Ludo game board"
        >

          {Array.from({ length: 15 }, (_, row) =>

            Array.from({ length: 15 }, (_, col) => {

              const cellKey = key(row, col);

              const tokens =
                tokensByCell.get(cellKey) || [];

              const trackIndex =
                trackMap.get(cellKey);

              return (

                <div
                  className={getCellClass(row, col)}
                  key={cellKey}
                >

                  {/* SAFE SQUARE */}

                  {SAFE_SQUARES.includes(trackIndex) && (
                    <span className="star">★</span>
                  )}

                  {/* CENTER TROPHY */}

                  {row === 7 && col === 7 && (
                    <span className="center-trophy">
                      🏆
                    </span>
                  )}

                  {/* TOKENS */}

                  {tokens.length > 0 && (

                    <div
                      className={`token-stack ${
                        tokens.length > 1 ? "multiple" : ""
                      }`}
                    >

                      {tokens.map(({
                        player,
                        playerIndex,
                        tokenIndex,
                      }) => {

                        const selectable =
                          waitingForMove &&
                          !isMoving &&
                          playerIndex === currentPlayer &&
                          legalTokens.includes(tokenIndex);

                        const isActiveToken =
                          isMoving &&
                          playerIndex === currentPlayer;

                        return (

                          <button
                            type="button"
                            key={`${player.color}-${tokenIndex}`}
                            className={`token ${player.color} ${
                              selectable ? "selectable" : ""
                            } ${
                              isActiveToken ? "moving-token" : ""
                            }`}
                            disabled={!selectable}
                            onClick={() =>
                              onTokenSelect?.(
                                playerIndex,
                                tokenIndex
                              )
                            }
                            aria-label={`${player.name} pawn ${
                              tokenIndex + 1
                            }`}
                            title={`${player.name} Pawn ${
                              tokenIndex + 1
                            }`}
                          >

                            <span className="token-base" />

                          </button>

                        );

                      })}

                    </div>

                  )}

                </div>

              );

            })

          )}

        </div>

      </div>

    </div>
  );
}
