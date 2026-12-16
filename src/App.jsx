import React, { useEffect, useState } from 'react';
import { GameProvider } from './context/GameContext';
import Home from './pages/Home';
import Game from './pages/Game';
import NotFound from './pages/NotFound';

function AppContent() {
  const [path, setPath] = useState(window.location.pathname);

  const navigate = (nextPath) => {
    if (window.location.pathname !== nextPath) window.history.pushState({}, '', nextPath);
    setPath(nextPath);
  };

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (path === '/') return <Home onNavigate={navigate} />;
  if (path === '/game') return <Game onNavigate={navigate} />;
  return <NotFound onNavigate={navigate} />;
}

export default function App() {
  return <GameProvider><AppContent /></GameProvider>;
}
