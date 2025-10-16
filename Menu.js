import Phaser from "phaser";

export default class Menu extends Phaser.Scene {
  constructor() {
    super({ key: "Menu" });
  }

  create() {
    const { width, height } = this.scale;

    this.add.image(0, 0, "background").setOrigin(0, 0);
    this.add.image(0, 0, "title").setOrigin(0, 0);

    const cover = this.add.image(0, 0, "monster-cover").setOrigin(0, 0);
    cover.y = height - cover.height;

    const startBtn = this.add.image(0, 0, "button-start")
      .setInteractive({ useHandCursor: true })
      .setOrigin(0, 0);

    startBtn.x = width - startBtn.width - 16;
    startBtn.y = height - startBtn.height - 16;

    startBtn.on("pointerdown", () => {
      this.scene.start("Game");
    });
  }
}
