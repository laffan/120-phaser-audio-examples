
class Scene1_Triggers extends BaseLevel {

  constructor() { super('1_Triggers'); }

  preload() {
    this.load.audioSprite(
      'sfx',
      'assets/wav/game-audio.json',
      'assets/wav/game-audio.wav'
    );
  }

  create() {
    super.create();

    this.sound.playAudioSprite('sfx', 'ambience', { loop: true, volume: 0.4 });
    this.sound.playAudioSprite('sfx', 'simpsons');

    // ── Seagulls
    this.seagullZone = new Phaser.Geom.Rectangle(60, 150, 220, 180);
    this.add.rectangle(
      this.seagullZone.centerX, this.seagullZone.centerY,
      this.seagullZone.width, this.seagullZone.height,
      0x90ee90, 0.5
    );
    this.seagullTimer = null;

    // ── Xs
    this.alarmMarkers = [
      new AlarmMarker(this, 650, 180),
      new AlarmMarker(this, 700, 310),
      new AlarmMarker(this, 650, 440),
    ];

  }

  update() {
    super.update();

    // ── Check if in seagull zone
    const inZone = Phaser.Geom.Rectangle.Contains(this.seagullZone, this.player.x, this.player.y);

    if (inZone && !this.seagullTimer) {
      
      // repeats while inside
      this.sound.playAudioSprite('sfx', 'seagull');
      this.seagullTimer = this.time.addEvent({
        delay: 3000,
        loop: true,
        callback: () => {
          if (Phaser.Geom.Rectangle.Contains(this.seagullZone, this.player.x, this.player.y)) {
            this.sound.playAudioSprite('sfx', 'seagull');
          }
        }
      });
    } else if (!inZone && this.seagullTimer) {
      this.seagullTimer.remove();
      this.seagullTimer = null;
    }

    // ── x alarms
    this.alarmMarkers.forEach(marker => marker.update(this.player));
  }
}
