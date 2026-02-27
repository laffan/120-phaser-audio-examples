// helpers/visualizeZone.js
// Draws debug visuals for audio zones on a Phaser scene.

function drawEllipseZone(scene, cx, cy, width, height) {
  const g = scene.add.graphics().setDepth(3);
  g.lineStyle(2, 0x0000aa, 0.8);
  g.fillStyle(0x0000ff, 0.1);
  g.fillEllipse(cx, cy, width, height);
  g.strokeEllipse(cx, cy, width, height);
}

function drawPointZone(scene, x, y) {
  const g = scene.add.graphics().setDepth(3);
  g.lineStyle(2, 0xaa0000, 0.9);
  g.strokeCircle(x, y, 6);
  g.lineBetween(x - 10, y, x + 10, y);
  g.lineBetween(x, y - 10, x, y + 10);
}
