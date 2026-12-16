# Classic 3D Ludo — React + Vite

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Install and run
```bash
npm install
npm run dev
```

Vite runs on port **4000**. Open `http://localhost:4000/`.

For mobile testing on the same Wi-Fi, open the computer's LAN IP with port 4000, for example `http://192.168.x.x:4000/`.

## Production build
```bash
npm run build
npm run preview
```

The `dist` folder is a static web build and can be hosted or loaded by an Android WebView.

## Game rules implemented
- 2 players: Red and Yellow
- 3 players: Red, Green and Yellow
- 4 players: Red, Green, Yellow and Blue
- Roll 6 to bring a pawn out of the yard
- Exact dice number required to reach Home
- Capture opponent pawns on non-safe main-track squares
- Star squares are safe
- Extra turn for rolling 6, capturing, or reaching Home
- Three consecutive sixes cancel the turn
- First player to finish all four pawns wins


## Game session behavior
- Game navigation is handled inside React without a full-page reload.
- Current game progress is saved in browser local storage and restored after a browser refresh.
- Use the **New Game** button in the game header to reset the current game (confirmation is shown first).
