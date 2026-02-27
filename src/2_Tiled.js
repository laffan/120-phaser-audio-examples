class Scene2_Tiled extends BaseLevel {

  constructor() { super('2_Tiled'); }

  preload() {
    this.load.audioSprite('sfx', 'assets/wav/game-audio.json', 'assets/wav/game-audio.wav');
    this.load.tilemapTiledJSON('map', 'assets/tiled/tilemap.json');
  }

  playSpatialSound(spriteName, x, y, maxDistance, loop = false) {
    return this.sound.playAudioSprite('sfx', spriteName, {
      loop: loop,
      source: {
        x: x,
        y: y,
        distanceModel: 'linear',
        refDistance: 0,
        maxDistance: maxDistance,
        rolloffFactor: 1,
        panningModel: 'equalpower',
      }
    });
  }

  createEllipseZone(obj) {
    const sx = obj.x;
    const sy = obj.y;
    const sw = obj.width;
    const sh = obj.height;
    const cx = sx + sw / 2;
    const cy = sy + sh / 2;

    const geom = new Phaser.Geom.Ellipse(cx, cy, sw, sh);
    drawEllipseZone(this, cx, cy, sw, sh);

    const radius = (sw + sh) / 4;

    // Timer repeats sound while in zone
    const timer = this.time.addEvent({
      delay: 3200,
      loop: true,
      paused: true,
      callback: () => this.playSpatialSound('seagull', cx, cy, radius)
    });

    this.zones.push({ geom, playing: false, timer, cx, cy, radius });
  }

  createPointSource(obj, maxDistance) {
    const sx = obj.x;
    const sy = obj.y;

    drawPointZone(this, sx, sy);

    const sound = this.playSpatialSound('ambience', sx, sy, maxDistance, true);

    this.points.push({ sound });
  }

  create() {
    super.create();

    const POINT_RADIUS = 300;

    const map = this.make.tilemap({ key: 'map' });

    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.player.body.setCollideWorldBounds(true);
    this.player.setDepth(10);

    // Parse zones from tilemap
    this.zones  = [];
    this.points = [];

    map.getObjectLayer('Zones').objects.forEach(obj => {
      if (obj.ellipse) {
        this.createEllipseZone(obj);
      } else if (obj.point) {
        this.createPointSource(obj, POINT_RADIUS);
      }
    });
  }

  update() {
    super.update();

    // Update spatial audio listener
    this.sound.setListenerPosition(this.player.x, this.player.y);

    // Check ellipse zones
    this.zones.forEach(zone => {
      const inside = Phaser.Geom.Ellipse.Contains(zone.geom, this.player.x, this.player.y);

      if (inside && !zone.playing) {
        this.playSpatialSound('seagull', zone.cx, zone.cy, zone.radius);
        zone.timer.paused = false;
        zone.playing = true;

      } else if (!inside && zone.playing) {
        zone.timer.paused = true;
        zone.playing = false;
      }
    });
  }
}
