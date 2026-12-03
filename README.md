# tiny-dino-chomp

A polished, kid-friendly dinosaur chomp game for Liam with reliable level progression, evolution upgrades, and cheerful feedback.

## Run locally

No build step is required.

1. Clone/download the repo.
2. Open `/home/runner/work/tiny-dino-chomp/tiny-dino-chomp/index.html` in a modern browser.

Optional local server:

```bash
cd /home/runner/work/tiny-dino-chomp/tiny-dino-chomp
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Controls

- Move: **Arrow keys** or **WASD**
- Chomp blast: **Space** (or **Enter**)
- Pause/resume: **P** or Pause button
- Touch: on-screen direction pad + **CHOMP!** button

## Gameplay and evolution

- Clear a level by chomping all dinos.
- Completing a level reliably advances to the next level.
- Between levels, the dinosaur evolves and gains upgrades such as:
  - bigger chomp range,
  - score bonus per dino,
  - shield charges on advanced stages,
  - slower enemy pace relative to level difficulty.
- You recover a life (up to cap) on each level completion.
- Win by finishing all levels; lose when lives reach zero.

## UX and reliability improvements included

- Deterministic enemy pathfinding (no erratic random collisions).
- Stable game states (`ready`, `playing`, `paused`, `transition`, `gameover`, `victory`).
- Clear overlays for start, level complete/evolution, game over, and final victory.
- Improved HUD with level progress bar, evolution badge, and live status messaging.
- Chomp/damage/celebration effects plus lightweight browser-safe sound hooks.
- Focus-visible button styles, readable contrast, and reduced-motion support.

## Deployment

Every push to `main` publishes automatically through Cloudflare Pages in about half a minute. Live at https://tiny-dino-chomp.pages.dev

