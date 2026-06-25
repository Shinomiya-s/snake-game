import type { Coord, Direction, GameState } from './GameState.js';
import { OPPOSITE } from './GameState.js';
import { SCORE_PER_FOOD, GRID_COLS, GRID_ROWS } from './GameConfig.js';
import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { SpeedManager } from './SpeedManager.js';
import { Board } from '../ui/Board.js';
import { UI } from '../ui/UI.js';

/**
 * Central game coordinator.
 * Manages the state machine, game loop, and orchestrates tick logic.
 */
export class Game {
  private _state: GameState;
  private snake: Snake;
  private food: Food;
  private board: Board;
  private ui: UI;
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    initialState: GameState,
    snake: Snake,
    food: Food,
    board: Board,
    ui: UI,
  ) {
    this._state = initialState;
    this.snake = snake;
    this.food = food;
    this.board = board;
    this.ui = ui;

    // Initial render
    this.render();
    this.ui.showOverlay(this.state.status);
    this.ui.onOverlayClick(() => this.handleOverlayClick());
  }

  /** Current game state (read-only). */
  get state(): GameState {
    return this._state;
  }

  /** Public method to queue a direction from input. */
  handleDirection(dir: Direction): void {
    this.queueDirection(dir);
  }

  /** Queue a direction (only if not opposite of current). */
  private queueDirection(dir: Direction): void {
    if (this.state.status !== 'PLAYING') return;
    if (OPPOSITE[dir] === this.state.direction) return; // block 180-turn
    this._state.nextDirection = dir;
  }

  /** Handle overlay click for IDLE, PAUSED, and GAME_OVER states. */
  private handleOverlayClick(): void {
    switch (this.state.status) {
      case 'IDLE':
        this.start();
        break;
      case 'PAUSED':
        this.resume();
        break;
      case 'GAME_OVER':
        this.reset();
        break;
    }
  }

  /** Start the game from IDLE. */
  start(): void {
    this._state.status = 'PLAYING';
    this.ui.showOverlay('PLAYING');
    this.tick();
  }

  /** Pause the game. */
  pause(): void {
    if (this.state.status !== 'PLAYING') return;
    this._state.status = 'PAUSED';
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.ui.showOverlay('PAUSED');
  }

  /** Resume from PAUSED. */
  resume(): void {
    if (this.state.status !== 'PAUSED') return;
    this._state.status = 'PLAYING';
    this.ui.showOverlay('PLAYING');
    this.tick();
  }

  /** Reset to initial IDLE state. */
  reset(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    this._state.status = 'IDLE';
    this._state.score = 0;
    this._state.direction = 'RIGHT';
    this._state.nextDirection = 'RIGHT';
    this._state.foodEaten = 0;

    // Reset snake to center
    const startX = Math.floor(GRID_COLS / 2);
    const startY = Math.floor(GRID_ROWS / 2);
    const initialSegments: Coord[] = [
      { x: startX, y: startY },
      { x: startX - 1, y: startY },
      { x: startX - 2, y: startY },
    ];

    this.snake = new Snake(initialSegments, 0);
    this.food = new Food({ x: startX + 3, y: startY });
    this._state.snake = this.snake.clone();

    this.render();
    this.ui.showOverlay('IDLE');
  }

  /** Execute one game tick. */
  private tick = (): void => {
    if (this.state.status !== 'PLAYING') return;

    // Apply queued direction
    this._state.direction = this.state.nextDirection;

    // Move snake
    const newHead = this.snake.move(this.state.direction);
    this._state.snake = this.snake.clone();

    // Check wall collision
    if (
      newHead.x < 0 ||
      newHead.x >= GRID_COLS ||
      newHead.y < 0 ||
      newHead.y >= GRID_ROWS
    ) {
      this.gameOver();
      return;
    }

    // Check self collision
    if (this.snake.collides(newHead)) {
      this.gameOver();
      return;
    }

    // Check food
    if (this.food.collides(newHead)) {
      this.snake.grow();
      this._state.foodEaten++;
      this._state.score += SCORE_PER_FOOD;

      // Update high score
      if (this.state.score > this.state.highScore) {
        this._state.highScore = this.state.score;
        localStorage.setItem('snake-high-score', String(this.state.highScore));
      }

      // Spawn new food
      const forbidden = this.snake.getSegments();
      this.food.spawn(forbidden);

      // Update state
      this._state.snake = this.snake.clone();
    }

    // Render
    this.render();
    this.ui.updateScore(this.state.score, this.state.highScore);

    // Schedule next tick
    const interval = SpeedManager.compute(this.state.foodEaten);
    this.timer = setTimeout(this.tick, interval);
  };

  /** Transition to GAME_OVER state. */
  private gameOver(): void {
    this._state.status = 'GAME_OVER';
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    // Render final state showing the full snake
    this.render();
    this.ui.showOverlay('GAME_OVER', this.state.score);
  }

  /** Draw current state to canvas. */
  private render(): void {
    const segments = this.snake.getSegments();
    const food = this.food.getPos();
    this.board.render(segments, food, this.state.direction);
  }
}
