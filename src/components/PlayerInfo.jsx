import React from "react";
import Dice from "./Dice";

const EMOJIS = { red: "🔴", green: "🟢", yellow: "🟡", blue: "🔵" };

export default function PlayerInfo({
  players = [],
  currentPlayer = 0,
  onRollDice,
  waitingForMove = false,
  gameOver = false,
}) {
  return (
    <section className="players" aria-label="Players and dice">
      {players.map((player, index) => {
        const finished = player.tokens.filter(
          (progress) => progress === 56,
        ).length;
        const active = index === currentPlayer && !gameOver;
        return (
          <div
            className={`player-card ${active ? "active" : ""}`}
            key={player.color}
          >
            <div className="player-title">
              {EMOJIS[player.color]} {player.name} ({finished}/4)
            </div>
            <Dice
              value={player.diceValue || 1}
              disabled={!active || waitingForMove || gameOver}
              onRoll={(result) => onRollDice(index, result)}
            />
            <div
              className="token-progress"
              aria-label={`${finished} of 4 pawns home`}
            >
              {player.tokens.map((progress, tokenIndex) => (
                <i
                  key={tokenIndex}
                  className={`progress-token ${player.color} ${progress === 56 ? "completed" : ""}`}
                />
              ))}
            </div>
            {active && <small className="active-turn">Your Turn</small>}
          </div>
        );
      })}
    </section>
  );
}
