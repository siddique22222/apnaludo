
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
  const audioContextRef = useRef(null);

  // Generate dice rolling sound using Web Audio API
  const playDiceSound = (frequency = 180, duration = 0.045) => {
    try {
      const AudioContext =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContext) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext();
      }

      const ctx = audioContextRef.current;

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        65,
        ctx.currentTime + duration
      );

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.10,
        ctx.currentTime + 0.005
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + duration
      );

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start();
      oscillator.stop(ctx.currentTime + duration);
    } catch (error) {
      console.warn('Dice audio unavailable:', error);
    }
  };

  useEffect(() => {
    if (!rolling) {
      setDisplayValue(value);
    }
  }, [value, rolling]);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      clearInterval(intervalRef.current);
    };
  }, []);

  const handleRoll = () => {
    if (rolling || disabled) return;

    setRolling(true);

    // Rolling sound + changing dice numbers
    intervalRef.current = setInterval(() => {
      const randomNumber = Math.floor(Math.random() * 6) + 1;

      setDisplayValue(randomNumber);

      // Dice tumbling sound
      playDiceSound(
        150 + Math.random() * 100,
        0.045
      );
    }, 100);

    // Stop rolling after 1.2 seconds
    timerRef.current = setTimeout(() => {
      clearInterval(intervalRef.current);

      const result = Math.floor(Math.random() * 6) + 1;

      setDisplayValue(result);
      setRolling(false);

      // Final dice landing sound
      playDiceSound(110, 0.12);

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
