/** A coordinate on the grid. */
export interface Coord {
  x: number;
  y: number;
}

/** Direction the snake can move. */
export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

/** Opposite directions (for blocking 180-degree turns). */
export const OPPOSITE: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

/** Game state machine status. */
export type GameStatus = 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

/** The snake body: array of coordinates + growth counter. */
export interface SnakeBody {
  segments: Coord[];
  growing: number;
}

/** Full game state. */
export interface GameState {
  status: GameStatus;
  snake: SnakeBody;
  food: Coord;
  direction: Direction;
  nextDirection: Direction;
  score: number;
  highScore: number;
  foodEaten: number;
}
