# Cold War Tetris

Portrait, Cold War-inspired Tetris-like game built with Next.js 13+ (App Router), TypeScript, and Tailwind-free custom styles.

## Features
- 10x20 board with classic 7 tetrominos, random spawn, rotation, and collision checks.
- 100 levels with speed curve (~900ms → ~120ms). Level up every 10 cleared lines.
- Smooth CSS transitions, iPhone-like frame, gradient background, and animated game-over overlay.
- Keyboard controls: ArrowLeft/ArrowRight to move, Space to rotate.
- PDF button (prints current screen via `window.print()`).

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build
```bash
npm run build
npm start
```

## Deploy (Vercel)
```bash
vercel link --project cold-war-tetris
vercel --prod
```
