import Phaser from "phaser";

export default class Preload extends Phaser.Scene {
  constructor() {
    super({ key: "Preload" });
  }

  preload() {
    // Rutas correctas (están en src/assets/)
    this.load.image("background", "assets/background.png");
    this.load.image("button-pause", "assets/button-pause.png");
    this.load.image("button-start", "assets/button-start.png");
    this.load.image("candy", "assets/candy2.png");
    this.load.image("gameover", "assets/gameover.png");
    this.load.image("monster-cover", "assets/monster-cover.png");
    this.load.image("monster-idle", "assets/monster-idle.png");
    this.load.image("monster-eats", "assets/monster-eats.png");
    this.load.image("title", "assets/title.png");
    this.load.image("score-bg", "assets/score-bg.png");
    this.load.image("floor", "assets/floor.png");

    // Barra de carga simple (opcional)
    const { width, height } = this.scale;
    const loadingText = this.add.text(width / 2, height / 2, "Loading...", {
      font: "20px Arial",
      color: "#ffffff"
    }).setOrigin(0.5);
  }

  create() {
    this.scene.start("Menu");
  }
}
