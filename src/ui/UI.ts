import type { GameStatus } from '../game/GameState.js';

/** DOM-based UI: score display and overlay. */
export class UI {
  private scoreText: HTMLElement;
  private highScoreText: HTMLElement;
  private overlay: HTMLElement;
  private overlayTitle: HTMLElement;
  private overlaySubtitle: HTMLElement;

  constructor() {
    this.scoreText = document.getElementById('score-text')!;
    this.highScoreText = document.getElementById('high-score-text')!;
    this.overlay = document.getElementById('overlay')!;
    this.overlayTitle = document.getElementById('overlay-title')!;
    this.overlaySubtitle = document.getElementById('overlay-subtitle')!;
  }

  /** Update score and high score display. */
  updateScore(score: number, highScore: number): void {
    this.scoreText.textContent = `分数: ${score}`;
    this.highScoreText.textContent = `最高分: ${highScore}`;
  }

  /** Show the overlay with title and subtitle. */
  showOverlay(status: GameStatus, score?: number): void {
    this.overlay.classList.add('visible');

    switch (status) {
      case 'IDLE':
        this.overlayTitle.textContent = '贪吃蛇';
        this.overlaySubtitle.textContent = '按空格键或点击开始';
        break;

      case 'PLAYING':
        this.overlay.classList.remove('visible');
        break;

      case 'PAUSED':
        this.overlayTitle.textContent = '暂停';
        this.overlaySubtitle.textContent = '按空格键继续';
        break;

      case 'GAME_OVER':
        this.overlayTitle.textContent = '游戏结束';
        this.overlaySubtitle.textContent = `得分: ${score}  — 按 R 键或点击重新开始`;
        break;
    }
  }

  /** Hide the overlay. */
  hideOverlay(): void {
    this.overlay.classList.remove('visible');
  }

  /** Wire overlay click to onOverlayClick callback. */
  onOverlayClick(callback: () => void): void {
    this.overlay.addEventListener('click', callback);
  }
}
