# Wordle React Game

A responsive Wordle-style word puzzle built with React and Vite.

## Features
- Six attempts and five letters per guess
- Physical keyboard and clickable on-screen keyboard
- Backspace and Enter handling
- Green, yellow, and gray feedback
- Duplicate-letter-aware evaluation
- Win/loss modal and restart button
- Reusable GameBoard, Row, Tile, Keyboard, and GameOver components

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open Terminal and run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite, usually http://localhost:5173.

## Build check
Run `npm run build`.

## Notes
The demo answer is fixed as CRANE so the game can be demonstrated consistently. It checks five-letter length but does not include a full dictionary validator.
