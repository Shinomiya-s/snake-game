/** Immutable configuration constants for the game. */
export const GRID_COLS = 20;
export const GRID_ROWS = 20;
export const CELL_SIZE = 24;
export const CANVAS_WIDTH = GRID_COLS * CELL_SIZE;
export const CANVAS_HEIGHT = GRID_ROWS * CELL_SIZE;

/** Base tick interval in ms — lower is faster. */
export const BASE_INTERVAL = 180;
export const MIN_INTERVAL = 80;
export const SPEED_STEP = 5;

/** Swipe detection threshold in pixels. */
export const SWIPE_THRESHOLD = 30;

/** Points awarded per food. */
export const SCORE_PER_FOOD = 10;
