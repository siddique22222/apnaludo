
import React from 'react';
import { useNavigate } from 'react-router-dom';

import LudoBoard from '../components/LudoBoard';
import GameOverModal from '../components/GameOverModal';
import { useGame } from '../context/GameContext';

export default function Game() {
  const navigate = useNavigate();

  const {
    players,
    currentPlayer,
    legalTokens,
    waitingForMove,
    isMoving,
    winner,
    gameOver,
    message,
    rollDice,
    selectToken,
    restartGame,
  } = useGame();

  if (!players.length) {
    return (
      <main className="game-empty">
        <h2>No Game Started</h2>

        <button
          type="button"
          onClick={() => navigate('/')}
        >
          Go Home
        </button>
      </main>
    );
  }

  const currentName = players[currentPlayer]?.name || '';

  return (
    <main className="game-page">

      {/* Game Header */}

      <header className="game-header">

        <button
          type="button"
          className="back-home-btn"
          onClick={() => navigate('/')}
        >
          ← Home
        </button>

        <h1>🎲 Classic Ludo</h1>

        <div className="game-header-actions">

          <span className="game-player-count">
            {players.length} Players
          </span>

          <button
            type="button"
            className="new-game-btn"
            onClick={() => {
              if (
                window.confirm(
                  'Current game will be reset. Start a new game?'
                )
              ) {
                restartGame();
              }
            }}
          >
            ↻ New Game
          </button>

        </div>

      </header>

      {/* Game Content */}

      <div className="game-content">

        {/* Game Status */}

        <div className="game-info">

          <h3 id="status">
            {gameOver
              ? `🏆 ${winner?.name} Wins!`
              : `${currentName} Player's Turn`}
          </h3>

          <p id="message" aria-live="polite">
            {message}
          </p>

        </div>

        {/* Ludo Board + Automatic Token Movement */}

        <LudoBoard
          players={players}
          currentPlayer={currentPlayer}
          waitingForMove={waitingForMove}
          isMoving={isMoving}
          legalTokens={legalTokens}
          onTokenSelect={selectToken}
          onRollDice={rollDice}
          gameOver={gameOver}
        />

      </div>

      {/* Game Over Modal */}

      <GameOverModal
        winner={winner}
        onRestart={restartGame}
        onHome={() => navigate('/')}
      />

    </main>
  );
}
