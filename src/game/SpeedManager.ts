import { BASE_INTERVAL, MIN_INTERVAL, SPEED_STEP } from './GameConfig.js';

/** Computes the current tick interval based on food eaten. */
export class SpeedManager {
  /** Calculate interval in ms for the given food count. */
  static compute(foodEaten: number): number {
    return Math.max(
      MIN_INTERVAL,
      BASE_INTERVAL - foodEaten * SPEED_STEP,
    );
  }
}
