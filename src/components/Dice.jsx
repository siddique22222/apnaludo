
import React, { useState, useEffect, useRef } from 'react';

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

  const timerRef = useRef(null);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  // Load MP3 sound
  useEffect(() => {
    audioRef.current = new Audio('/sounds/dice-sound.mp3');
    audioRef.current.preload = 'auto';
    audioRef.current.volume = 0.8;

    return () => {
      clearTimeout(timerRef.current);
      clearInterval(intervalRef.current);

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  useEffect(() => {
    if (!rolling) {
      setDisplayValue(value);
    }
  }, [value, rolling]);

  const playDiceSound = () => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;

    audio.play().catch((error) => {
      console.warn('Dice sound could not play:', error);
    });
  };

  const stopDiceSound = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const handleRoll = () => {
    if (rolling || disabled) return;

    setRolling(true);

    // Play uploaded MP3 sound
    playDiceSound();

    // Change dice numbers while rolling
    intervalRef.current = setInterval(() => {
      const randomNumber = Math.floor(Math.random() * 6) + 1;
      setDisplayValue(randomNumber);
    }, 100);

    // Stop dice animation after 1.2 seconds
    timerRef.current = setTimeout(() => {
      clearInterval(intervalRef.current);

      const result = Math.floor(Math.random() * 6) + 1;

      setDisplayValue(result);
      setRolling(false);

      onRoll?.(result);

    }, 1200);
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
