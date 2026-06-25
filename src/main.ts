import { GRID_COLS, GRID_ROWS } from './game/GameConfig.js';
import type { GameState } from './game/GameState.js';
import { Snake } from './game/Snake.js';
import { Food } from './game/Food.js';
import { Game } from './game/Game.js';
import { Board } from './ui/Board.js';
import { UI } from './ui/UI.js';
import { InputController } from './input/InputController.js';
import './styles/main.css';

/** Bootstrap: create all objects, wire events, start. */
function createGame(): void {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;

  // Initial snake in center
  const startX = Math.floor(GRID_COLS / 2);
  const startY = Math.floor(GRID_ROWS / 2);
  const initialSegments = [
    { x: startX, y: startY },
    { x: startX - 1, y: startY },
    { x: startX - 2, y: startY },
  ];

  // Load high score
  const savedHighScore = localStorage.getItem('snake-high-score');
  const highScore = savedHighScore ? parseInt(savedHighScore, 10) : 0;

  // Create game state
  const state: GameState = {
    status: 'IDLE',
    snake: { segments: initialSegments, growing: 0 },
    food: { x: startX + 3, y: startY },
    direction: 'RIGHT',
    nextDirection: 'RIGHT',
    score: 0,
    highScore,
    foodEaten: 0,
  };

  // Create components
  const board = new Board(canvas);
  const ui = new UI();
  const snake = new Snake(initialSegments, 0);
  const food = new Food({ x: startX + 3, y: startY });

  // Create game (coordinator)
  const game = new Game(state, snake, food, board, ui);

  // Wire input: Game handles direction queuing via its own methods
  const input = new InputController((dir) => game.handleDirection(dir));
  input.setupKeyboard();
  input.setupTouch(canvas);

  // Game control keys (Space/P for pause, R for restart)
  window.addEventListener('keydown', (e: KeyboardEvent): void => {
    switch (e.key) {
      case 'r':
      case 'R':
        if (game.state.status === 'GAME_OVER') {
          game.reset();
        }
        break;

      case ' ':
      case 'p':
      case 'P':
        e.preventDefault();
        if (game.state.status === 'IDLE') {
          game.start();
        } else if (game.state.status === 'PLAYING') {
          game.pause();
        } else if (game.state.status === 'PAUSED') {
          game.resume();
        }
        break;

      case 'Enter':
        if (game.state.status === 'IDLE') {
          game.start();
        }
        break;
    }
  });
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', createGame);
