// main.js
// Phaser game config. Scenes are registered here.
// loadScene() is called from index.html nav links.

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  physics: {
    default: 'arcade',
    arcade: { debug: false }
  },
  // Scenes registered after scripts load
  scene: []
};

let game = null;

function loadScene(sceneKey) {
  // Destroy existing game instance before starting a new one
  if (game) {
    game.destroy(true);
    game = null;
  }

  const sceneMap = {
    '0_Basic':     Scene0_Basic,
    '1_Triggers':  Scene1_Triggers,
    '2_Tiled':     Scene2_Tiled,
    '3_ToneBasic': Scene3_ToneBasic,
    '4_Tone':      Scene4_Tone,
  };

  const SceneClass = sceneMap[sceneKey];
  if (!SceneClass) return console.warn('Unknown scene:', sceneKey);

  game = new Phaser.Game({ ...config, scene: [SceneClass] });
}
