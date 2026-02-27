
class Scene4_Tone extends BaseLevel {

  constructor() { super('4_Tone'); }

  create() {
    super.create();

    // ── Synth ─────────────────────────────────────────────────────────
    // Tone.Synth is a single-voice synthesizer.
    // oscillator.type sets the waveform: 'sine', 'square', 'triangle', 'sawtooth'
    // .toDestination() routes audio to the speakers.
    this.synth = new Tone.Synth({ oscillator: { type: 'triangle' } }).toDestination();

    // ── Song ──────────────────────────────────────────────────────────
    // Tone.PolySynth wraps any synth type to allow multiple notes at once (chords).
    const songSynth = new Tone.PolySynth(Tone.Synth).toDestination();

    // .set() updates synth parameters after creation.
    // envelope.release controls how long a note fades out after it ends.
    songSynth.set({ oscillator: { type: 'sine' }, envelope: { release: 0.5 } });

    // Tone.js uses musical time notation: 'bar:beat:sixteenth'
    // e.g. '1:2' = bar 1, beat 2.  '4n' = quarter note, '2n' = half note, '1n' = whole note.
    const notes = [
      { time: '0:0', note: 'C4', dur: '4n' },
      { time: '0:1', note: 'E4', dur: '4n' },
      { time: '0:2', note: 'G4', dur: '4n' },
      { time: '0:3', note: 'B4', dur: '4n' },
      { time: '1:0', note: 'A4', dur: '2n' },
      { time: '1:2', note: 'F4', dur: '2n' },
      // Passing an array of notes to PolySynth triggers a chord.
      { time: '2:0', note: ['C4','E4','G4'], dur: '1n' },
      { time: '3:0', note: 'G3', dur: '4n' },
      { time: '3:1', note: 'B3', dur: '4n' },
      { time: '3:2', note: 'D4', dur: '4n' },
      { time: '3:3', note: 'F4', dur: '4n' },
    ];

    // Tone.Part schedules a list of events against the Transport timeline.
    // The callback fires for each event, receiving its scheduled time and value.
    // Always use the 'time' argument (not Tone.now()) inside a Part — it keeps everything in sync.
    this.song = new Tone.Part((time, val) => {
      songSynth.triggerAttackRelease(val.note, val.dur, time);
    }, notes);

    // loop: true makes the Part repeat. loopEnd sets where it loops back from.
    this.song.loop    = true;
    this.song.loopEnd = '4m'; // 4 measures

    this.songPlaying  = false;
    this.songStarting = false;

    // ── Song zone (left) ──────────────────────────────────────────────
    this.songZone = new Phaser.Geom.Rectangle(60, 130, 280, 320);
    this.add.rectangle(
      this.songZone.centerX, this.songZone.centerY,
      this.songZone.width,   this.songZone.height,
      0x00aa44, 0.15
    );

    // ── Note zones (right column) ─────────────────────────────────────
    const zoneX  = 660;
    const zoneW  = 140;
    const zoneH  = 88;
    const startY = 68;
    const gap    = 100;

    const zoneDefs = [
      { note: 'C4',                             color: 0x8844cc },
      { note: 'E4',                             color: 0x4488cc },
      { note: 'G4',                             color: 0x44aacc },
      { note: 'C5',                             color: 0x44cc88 },
      { melody: ['C4','D4','E4','G4','A4','C5'], color: 0xcc8844 },
    ];

    this.noteZones = zoneDefs.map((def, index) => {
      const y    = startY + index * gap;
      const rect = new Phaser.Geom.Rectangle(zoneX - zoneW / 2, y, zoneW, zoneH);
      this.add.rectangle(zoneX, y + zoneH / 2, zoneW, zoneH, def.color, 0.25);
      return { rect, ...def, inside: false };
    });
  }

  update() {
    super.update();

    // ── Song zone ─────────────────────────────────────────────────────
    const inSong = Phaser.Geom.Rectangle.Contains(this.songZone, this.player.x, this.player.y);

    if (inSong && !this.songPlaying && !this.songStarting) {
      this.songStarting = true;
      // Browsers block audio until the user interacts. Tone.start() resumes
      // the AudioContext — always call it inside a user gesture or, here,
      // on first entry into the zone.
      Tone.start().then(() => {
        // Tone.Transport is the global clock. Everything syncs to it.
        // .start() begins playback from the current position.
        Tone.Transport.start();
        // .start(0) tells the Part to begin at transport time 0.
        this.song.start(0);
        this.songPlaying  = true;
        this.songStarting = false;
      });
    } else if (!inSong && this.songPlaying) {
      // .stop() halts the Part. Tone.Transport.stop() resets the clock.
      this.song.stop();
      Tone.Transport.stop();
      this.songPlaying = false;
    }

    // ── Note zones ────────────────────────────────────────────────────
    this.noteZones.forEach(zone => {
      const inside = Phaser.Geom.Rectangle.Contains(zone.rect, this.player.x, this.player.y);

      if (inside && !zone.inside) {
        Tone.start().then(() => {
          if (zone.melody) {
            const now = Tone.now();
            // Tone.now() returns the current audio context time in seconds.
            // Offsetting each note by a fixed interval sequences them as a melody.
            zone.melody.forEach((note, index) => {
              this.synth.triggerAttackRelease(note, '8n', now + index * 0.18);
            });
          } else {
            // triggerAttackRelease(note, duration) plays a note for a set length.
            // '8n' = eighth note duration.
            this.synth.triggerAttackRelease(zone.note, '8n');
          }
        });
      }
      zone.inside = inside;
    });
  }

  // Dispose frees the audio nodes from memory when the scene is destroyed.
  shutdown() {
    this.song?.stop();
    this.song?.dispose();
    this.synth?.dispose();
    Tone.Transport.stop();
  }
}
