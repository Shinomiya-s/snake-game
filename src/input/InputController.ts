import type { Direction } from '../game/GameState.js';
import { SWIPE_THRESHOLD } from '../game/GameConfig.js';

/** Callback invoked when a valid direction is produced. */
type OnDirection = (dir: Direction) => void;

/** Unified input controller: keyboard + touch swipe. */
export class InputController {
  private onDirection: OnDirection;
  private touchStartX = 0;
  private touchStartY = 0;

  constructor(onDirection: OnDirection) {
    this.onDirection = onDirection;
  }

  /** Wire up keyboard listeners (call once). */
  setupKeyboard(): void {
    const keyMap: Record<string, Direction> = {
      ArrowUp: 'UP', ArrowDown: 'DOWN', ArrowLeft: 'LEFT', ArrowRight: 'RIGHT',
      w: 'UP', W: 'UP',
      s: 'DOWN', S: 'DOWN',
      a: 'LEFT', A: 'LEFT',
      d: 'RIGHT', D: 'RIGHT',
    };

    window.addEventListener('keydown', (e: KeyboardEvent): void => {
      const dir = keyMap[e.key];
      if (dir) {
        e.preventDefault();
        this.onDirection(dir);
      }
    });
  }

  /** Wire up touch swipe listeners on the canvas (call once). */
  setupTouch(canvas: HTMLCanvasElement): void {
    canvas.addEventListener('touchstart', (e: TouchEvent): void => {
      const t = e.touches[0];
      this.touchStartX = t.clientX;
      this.touchStartY = t.clientY;
    }, { passive: false });

    canvas.addEventListener('touchend', (e: TouchEvent): void => {
      const t = e.changedTouches[0];
      const dx = t.clientX - this.touchStartX;
      const dy = t.clientY - this.touchStartY;

      // Ignore taps (insufficient movement)
      if (Math.abs(dx) < SWIPE_THRESHOLD && Math.abs(dy) < SWIPE_THRESHOLD) {
        return;
      }

      // Determine dominant axis
      let dir: Direction | null = null;
      if (Math.abs(dx) > Math.abs(dy)) {
        dir = dx > 0 ? 'RIGHT' : 'LEFT';
      } else {
        dir = dy > 0 ? 'DOWN' : 'UP';
      }

      if (dir) {
        e.preventDefault();
        this.onDirection(dir);
      }
    }, { passive: false });
  }
}
