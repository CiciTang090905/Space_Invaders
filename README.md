[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/g-31pIge)
# Space Invaders

An implementation of the classic arcade game [Space Invaders](https://en.wikipedia.org/wiki/Space_Invaders) with the following behavior:

- The tank (player's spaceship) should move right and left at the bottom of the screen when you press the left/right arrow keys.
- The tank should fire missiles straight up from its current position when you press the space bar.
- The invaders (enemy's spaceships) should appear randomly along the top of the screen and move down on a straight vertical trajectory.
- When a missile hits an invader, it destroys it.
- When an invader reaches the bottom of the screen, the game is over.

## Getting Started

Clone this repository, install dependencies, and run in development mode.

```text
git clone <repo-url> hw3-space-invaders
cd hw3-space-invaders
pnpm install
pnpm dev
```