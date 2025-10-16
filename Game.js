import Phaser from "phaser";

export default class Game extends Phaser.Scene {
  constructor() {
    super({ key: "Game" });
    this.score = 0;
    this.timeCreated = 0;
  }

  create() {
    const { width, height } = this.scale;

    this.physics.world.gravity.y = 200;

    this.add.image(0, 0, "background").setOrigin(0, 0);

    // Piso
    const floor = this.physics.add.staticImage(width / 2, height - 20, "floor")
      .setOrigin(0.5, 1);
    floor.refreshBody();

    // Grupo de caramelos
    this.candies = this.physics.add.group();

    // Texto puntaje
    this.scoreText = this.add.text(16, 16, "0", {
      font: "40px Arial",
      color: "#FFCC00",
      stroke: "#333333",
      strokeThickness: 5
    });

    // Colisión con el piso: destruir caramelo
    this.physics.add.collider(this.candies, floor, (candy) => {
      candy.destroy();
    });

    // Click en caramelo suma
    this.input.on("gameobjectdown", (_pointer, gameObject) => {
      if (gameObject.getData("isCandy")) {
        this.score++;
        this.scoreText.setText(String(this.score));
        gameObject.destroy();
      }
    });
  }

  update(_time, delta) {
    this.timeCreated += delta;
    if (this.timeCreated > 1000) {
      this.timeCreated = 0;

      const x = Phaser.Math.Between(40, this.scale.width - 40);
      const candy = this.candies.create(x, -20, "candy");
      candy.setData("isCandy", true);
      candy.setBounce(0.2);
      candy.setInteractive({ useHandCursor: true });
      candy.setVelocity(Phaser.Math.Between(-30, 30), 0);
      candy.setAngularVelocity(Phaser.Math.Between(-90, 90));
    }
  }
}
