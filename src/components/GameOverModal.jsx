import React from "react";

export default function GameOverModal({ winner, onRestart, onHome }) {
  if (!winner) return null;
  return (
    <div
      className="game-over-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="winner-title"
    >
      <div className="game-over-modal">
        <div className="winner-trophy">🏆</div>
        <h1 id="winner-title">Game Over!</h1>
        <h2>🎉 {winner.name} Wins!</h2>
        <p>Congratulations! All 4 pawns reached Home.</p>
        <button type="button" className="start-again-btn" onClick={onRestart}>
          ↻ Start Again
        </button>
        <button type="button" className="home-again-btn" onClick={onHome}>
          Back to Home
        </button>
      </div>
    </div>
  );
}
