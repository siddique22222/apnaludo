
import React, { useState, useEffect } from 'react';

const PATTERNS = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

export default function Dice({
  value = 1,
  disabled = false,
  onRoll,
}) {
  const [rolling, setRolling] = useState(false);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!rolling) {
      setDisplayValue(value);
    }
  }, [value, rolling]);

  const handleRoll = async () => {
    if (rolling || disabled) return;

    setRolling(true);

    // Dice rolling animation: 1.1 seconds
    await new Promise(resolve => {
      window.setTimeout(resolve, 1100);
    });

    const result = Math.floor(Math.random() * 6) + 1;

    setDisplayValue(result);
    setRolling(false);

    onRoll?.(result);
  };

  return (
    <button
      type="button"
      className={`dice-button ${rolling ? 'rolling' : ''} ${
        !disabled ? 'active' : ''
      }`}
      onClick={handleRoll}
      disabled={disabled || rolling}
      aria-label={`Roll dice. Current value ${displayValue}`}
    >
      <span className="dice" aria-hidden="true">

        {Array.from({ length: 9 }, (_, index) => (
          <i
            key={index}
            className={`dice-dot ${
              PATTERNS[displayValue]?.includes(index)
                ? 'visible'
                : ''
            }`}
          />
        ))}

      </span>
    </button>
  );
}
