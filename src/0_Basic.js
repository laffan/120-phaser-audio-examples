class Scene0_Basic extends Phaser.Scene {

  constructor() { super('0_Basic'); }

  preload() {
    this.load.audio('bells', 'assets/wav/bells.wav');
  }

  create() {
    this.cameras.main.setBackgroundColor('#eeeeee');

    const bells = this.sound.add('bells');

    const button = this.add.rectangle(400, 300, 160, 60, 0x333333).setInteractive();

    button.on('pointerdown',  () => bells.play());
  }
}
