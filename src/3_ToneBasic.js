class Scene3_ToneBasic extends Phaser.Scene {

  constructor() { super('3_ToneBasic'); }

  create() {
    this.cameras.main.setBackgroundColor('#eeeeee');

    // Create a simple Tone.js synthesizer
    // .toDestination() routes the audio to the speakers
    const synth = new Tone.Synth().toDestination();

    // Three notes to play in sequence
    const notes = ['C4', 'E4', 'G4'];

    // Create a button
    const button = this.add.rectangle(400, 300, 160, 60, 0x333333).setInteractive();

    button.on('pointerdown', () => {
      // Tone.start() must be called in a user interaction to enable audio
      Tone.start().then(() => {
        const now = Tone.now();
        // Schedule each note with a 0.3 second delay between them
        notes.forEach((note, index) => {
          // triggerAttackRelease(note, duration, time)
          synth.triggerAttackRelease(note, '8n', now + index * 0.3);
        });
      });
    });
  }
}
