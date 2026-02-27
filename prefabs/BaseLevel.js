// BaseLevel.js
// Shared base class for all demo scenes.
// Provides: a #eeeeee background, a 20px red dot, arrow-key movement.

class BaseLevel extends Phaser.Scene {

  constructor(key) {
    super({ key });
  }

  create() {
    // Background
    this.cameras.main.setBackgroundColor('#eeeeee');

    // Player dot
    this.player = this.add.circle(400, 300, 10, 0xff0000);
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);

    // Cursor keys
    this.cursors = this.input.keyboard.createCursorKeys();
  }

  update() {
    const speed = 160;
    const body = this.player.body;

    body.setVelocity(0);

    if (this.cursors.left.isDown)  body.setVelocityX(-speed);
    if (this.cursors.right.isDown) body.setVelocityX(speed);
    if (this.cursors.up.isDown)    body.setVelocityY(-speed);
    if (this.cursors.down.isDown)  body.setVelocityY(speed);
  }
}
