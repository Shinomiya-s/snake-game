import { CELL_SIZE, GRID_COLS, GRID_ROWS, CANVAS_WIDTH, CANVAS_HEIGHT } from '../game/GameConfig.js';
import type { Coord, Direction } from '../game/GameState.js';

/** Canvas renderer: draws grid, snake, food. */
export class Board {
  private ctx: CanvasRenderingContext2D;

  constructor(canvas: HTMLCanvasElement) {
    // Set actual pixel size to handle high-DPI displays
    const dpr = window.devicePixelRatio || 1;
    canvas.width = CANVAS_WIDTH * dpr;
    canvas.height = CANVAS_HEIGHT * dpr;
    canvas.style.width = `${CANVAS_WIDTH}px`;
    canvas.style.height = `${CANVAS_HEIGHT}px`;

    this.ctx = canvas.getContext('2d')!;
    this.ctx.scale(dpr, dpr);
  }

  /** Clear the canvas. */
  clear(): void {
    this.ctx.fillStyle = '#16213e';
    this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }

  /** Draw subtle grid lines. */
  drawGrid(): void {
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    this.ctx.lineWidth = 1;

    for (let x = 0; x <= GRID_COLS; x++) {
      this.ctx.beginPath();
      this.ctx.moveTo(x * CELL_SIZE, 0);
      this.ctx.lineTo(x * CELL_SIZE, CANVAS_HEIGHT);
      this.ctx.stroke();
    }

    for (let y = 0; y <= GRID_ROWS; y++) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y * CELL_SIZE);
      this.ctx.lineTo(CANVAS_WIDTH, y * CELL_SIZE);
      this.ctx.stroke();
    }
  }

  /** Draw a single cell with padding. */
  drawCell(coord: Coord, color: string, padding = 1): void {
    const x = coord.x * CELL_SIZE + padding;
    const y = coord.y * CELL_SIZE + padding;
    const size = CELL_SIZE - padding * 2;

    this.ctx.fillStyle = color;
    this.ctx.fillRect(x, y, size, size);
  }

  /** Draw the full snake with color gradient from tail to head. */
  drawSnake(segments: Coord[], direction: Direction): void {
    const colors = ['#4ecca3', '#3dbb92', '#2ea882', '#239675', '#1a8568'];

    for (let i = segments.length - 1; i >= 0; i--) {
      const color = i === 0
        ? '#5eebb5'  // head is brighter
        : colors[Math.min(i, colors.length - 1)];
      this.drawCell(segments[i], color, i === 0 ? 1 : 0.5);
    }

    // Draw eyes on the head
    if (segments.length > 0) {
      this.drawEyes(segments[0], direction);
    }
  }

  /** Draw two small eyes on the snake head. */
  private drawEyes(head: Coord, dir: Direction): void {
    const cx = head.x * CELL_SIZE + CELL_SIZE / 2;
    const cy = head.y * CELL_SIZE + CELL_SIZE / 2;
    const eyeRadius = 2;
    const offset = 4;

    this.ctx.fillStyle = '#1a1a2e';

    let eye1: Coord, eye2: Coord;
    switch (dir) {
      case 'UP':
        eye1 = { x: cx - offset, y: cy - offset };
        eye2 = { x: cx + offset, y: cy - offset };
        break;
      case 'DOWN':
        eye1 = { x: cx - offset, y: cy + offset };
        eye2 = { x: cx + offset, y: cy + offset };
        break;
      case 'LEFT':
        eye1 = { x: cx - offset, y: cy - offset };
        eye2 = { x: cx - offset, y: cy + offset };
        break;
      case 'RIGHT':
        eye1 = { x: cx + offset, y: cy - offset };
        eye2 = { x: cx + offset, y: cy + offset };
        break;
    }

    this.ctx.beginPath();
    this.ctx.arc(eye1.x, eye1.y, eyeRadius, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.beginPath();
    this.ctx.arc(eye2.x, eye2.y, eyeRadius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  /** Draw the food (apple-like red circle). */
  drawFood(food: Coord): void {
    const cx = food.x * CELL_SIZE + CELL_SIZE / 2;
    const cy = food.y * CELL_SIZE + CELL_SIZE / 2;
    const radius = CELL_SIZE / 2 - 2;

    this.ctx.fillStyle = '#e94560';
    this.ctx.beginPath();
    this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    this.ctx.fill();

    // Small leaf on top
    this.ctx.fillStyle = '#4ecca3';
    this.ctx.beginPath();
    this.ctx.ellipse(cx + 2, cy - radius + 1, 3, 1.5, Math.PI / 4, 0, Math.PI * 2);
    this.ctx.fill();
  }

  /** Full render: clear -> grid -> food -> snake. */
  render(segments: Coord[], food: Coord, direction: Direction): void {
    this.clear();
    this.drawGrid();
    this.drawFood(food);
    this.drawSnake(segments, direction);
  }
}
