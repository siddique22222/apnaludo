
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const OPTIONS = [
  { count: 2, label: "2 Players", colors: ["red", "yellow"] },
  { count: 3, label: "3 Players", colors: ["red", "green", "yellow"] },
  { count: 4, label: "4 Players", colors: ["red", "green", "yellow", "blue"] },
];

export default function PlayerSelection({ onStart }) {
  const [playerCount, setPlayerCount] = useState(2);
  const navigate = useNavigate();

  return (
    <div className="player-selection-page">
      <div className="player-selection-card">
        <div className="home-dice-icon">🎲</div>
        <h1>Classic Ludo</h1>
        <p>Select the number of players</p>

        <div className="player-options">
          {OPTIONS.map((option) => (
            <button
              key={option.count}
              type="button"
              className={`player-option ${
                playerCount === option.count ? "active" : ""
              }`}
              onClick={() => setPlayerCount(option.count)}
              aria-pressed={playerCount === option.count}
            >
              <strong>{option.label}</strong>

              <span className="player-colors">
                {option.colors.map((color) => (
                  <i
                    key={color}
                    className={`player-color ${color}`}
                  />
                ))}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="start-game-btn"
          onClick={() => onStart(playerCount)}
        >
          Start Game
        </button>
     

      <div className="home-legal-links">
        <button className="btns" onClick={() => navigate('/privacy-policy')}>
          Privacy Policy
        </button>

        <button className="btns" onClick={() => navigate('/terms-conditions')}>
          Terms & Conditions
        </button>
      </div>
       </div>
    </div>
  );
}
