import React from 'react';

export default function NotFound({ onNavigate }) {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <div className="not-found-icon">🎲</div>
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry! The page you are looking for does not exist.</p>
        <button type="button" onClick={() => onNavigate('/')}>Back to Home</button>
      </div>
    </main>
  );
}
