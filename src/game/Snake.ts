import type { Coord, Direction, SnakeBody } from '../game/GameState.js';

/** Pure snake logic. */
export class Snake {
  private body: SnakeBody;

  constructor(segments: Coord[], growing = 0) {
    this.body = { segments, growing };
  }

  /** Move the snake one cell in the given direction. Returns the new head. */
  move(dir: Direction): Coord {
    const head = this.body.segments[0];
    const newHead: Coord = { ...head };

    switch (dir) {
      case 'UP':    newHead.y -= 1; break;
      case 'DOWN':  newHead.y += 1; break;
      case 'LEFT':  newHead.x -= 1; break;
      case 'RIGHT': newHead.x += 1; break;
    }

    this.body.segments.unshift(newHead);

    if (this.body.growing > 0) {
      this.body.growing--;
    } else {
      this.body.segments.pop();
    }

    return newHead;
  }

  /** Check if the given coordinate collides with any body segment (excluding head). */
  collides(coord: Coord): boolean {
    for (let i = 1; i < this.body.segments.length; i++) {
      const seg = this.body.segments[i];
      if (seg.x === coord.x && seg.y === coord.y) {
        return true;
      }
    }
    return false;
  }

  grow(): void {
    this.body.growing++;
  }

  /** Get current head coordinate. */
  getHead(): Coord {
    return this.body.segments[0];
  }

  /** Get all segments (head first). */
  getSegments(): Coord[] {
    return [...this.body.segments];
  }

  /** Clone the body so mutations don't leak. */
  clone(): SnakeBody {
    return {
      segments: this.body.segments.map((s) => ({ ...s })),
      growing: this.body.growing,
    };
  }
}
