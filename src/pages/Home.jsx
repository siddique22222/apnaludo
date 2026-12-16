import React from 'react';
import PlayerSelection from '../components/PlayerSelection';
import { useGame } from '../context/GameContext';

export default function Home({ onNavigate }) {
  const { startGame } = useGame();
  const handleStart = (count) => {
    startGame(count);
    onNavigate('/game');
  };
  return <main className="home-page"><PlayerSelection onStart={handleStart} /></main>;
}
