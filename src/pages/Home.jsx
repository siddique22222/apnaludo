
import React from 'react';
import { useNavigate } from 'react-router-dom';
import PlayerSelection from '../components/PlayerSelection';
import { useGame } from '../context/GameContext';

export default function Home() {
  const { startGame } = useGame();
  const navigate = useNavigate();

  const handleStart = (count) => {
    startGame(count);
    navigate('/game');
  };

  return (
    <main className="home-page">
      <PlayerSelection onStart={handleStart} />
    </main>
  );
}
