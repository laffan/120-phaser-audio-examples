// prefabs/AlarmMarker.js
// An orange X that plays an alarm sound when the player steps within range.
// Call update(player) each frame from the scene's update().

class AlarmMarker {

  constructor(scene, x, y) {
    this.scene  = scene;
    this.active = false;
    this.sound  = null;

    // ── Visual: orange X ──────────────────────────────────────────────
    const g = scene.add.graphics();
    g.lineStyle(4, 0xff8800);
    g.beginPath();
    g.moveTo(x - 15, y - 15); g.lineTo(x + 15, y + 15);
    g.moveTo(x + 15, y - 15); g.lineTo(x - 15, y + 15);
    g.strokePath();

    // ── Physics circle for distance checks ───────────────────────────
    this.circle = scene.add.circle(x, y, 20, 0xffffff, 0);
    scene.physics.add.existing(this.circle, true);
  }

  update(player) {
    const dist = Phaser.Math.Distance.Between(player.x, player.y, this.circle.x, this.circle.y);

    if (dist < 22 && !this.active) {
      this.sound = this.scene.sound.playAudioSprite('sfx', 'alarm');
      this.active = true;
    } else if (dist >= 22 && this.active) {
      // Guard: the alarm is a short one-shot — it may have already finished
      // playing before the player left range. isPlaying lets us skip stop()
      // safely instead of crashing on a completed sound.
      if (this.sound && this.sound.isPlaying) {
        this.sound.stop();
      }
      this.active = false;
    }
  }
}
