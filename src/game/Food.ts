import type { Coord } from '../game/GameState.js';
import { GRID_COLS, GRID_ROWS } from '../game/GameConfig.js';

/** Pure food logic: random placement avoiding a set of forbidden coordinates. */
export class Food {
  private pos: Coord;

  constructor(pos: Coord) {
    this.pos = pos;
  }

  getPos(): Coord {
    return { ...this.pos };
  }

  /** Spawn a new food at a random coordinate not in `forbidden`. */
  spawn(forbidden: Coord[]): void {
    const blocked = new Set(forbidden.map((c) => `${c.x},${c.y}`));
    let x: number, y: number;

    do {
      x = Math.floor(Math.random() * GRID_COLS);
      y = Math.floor(Math.random() * GRID_ROWS);
    } while (blocked.has(`${x},${y}`));

    this.pos = { x, y };
  }

  /** Check if the given coordinate matches this food position. */
  collides(coord: Coord): boolean {
    return this.pos.x === coord.x && this.pos.y === coord.y;
  }
}
