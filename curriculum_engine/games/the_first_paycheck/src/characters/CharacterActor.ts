import Phaser from "phaser";
import type { CharacterConfig } from "./character-config";
import type { CharacterState } from "./DialogueSystem";

export class CharacterActor {
  private sprite: Phaser.GameObjects.Image;
  private currentState: CharacterState = "idle";

  constructor(
    scene: Phaser.Scene,
    private config: CharacterConfig,
    x: number,
    y: number
  ) {
    this.sprite = scene.add.image(x, y, config.textures.idle);
    this.sprite.setOrigin(0.5, 1);
    this.sprite.setScale(config.scale);
  }

  setState(state: CharacterState): void {
    if (this.currentState === state) return;
    this.currentState = state;
    this.sprite.setTexture(this.config.textures[state]);
  }

  setPosition(x: number, y: number): void {
    this.sprite.setPosition(x, y);
  }

  setVisible(visible: boolean): void {
    this.sprite.setVisible(visible);
  }

  destroy(): void {
    this.sprite.destroy();
  }
}
