import Phaser from "phaser";

// Game viewport — landscape, tablet-friendly
export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

// Brand palette (matches Caphè University)
export const COLORS = {
  dark:    0x0D1F2D,
  teal:    0x1A5C6B,
  tealLt:  0x2E8A9E,
  gold:    0xE8A020,
  sand:    0xF5EFE0,
  white:   0xFFFFFF,
  muted:   0x6B8291,
  success: 0x28a745,
  warning: 0xffc107,
  danger:  0xdc3545,
};

export const FONTS = {
  ui:   "Arial",
  body: "Georgia",
};

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "game-container",
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: "#0D1F2D",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: "arcade",
    arcade: { debug: false },
  },
};
