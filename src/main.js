import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import Stats from 'three/examples/jsm/libs/stats.module';
import { GUI } from 'three/examples/jsm/libs/lil-gui.module.min.js';
import { World } from './world.js';
import inputManager from './InputManager.js';
import { CombatManager } from './CombatManager.js';
import { HumanPlayer } from './players/HumanPlayer.js';
import { AIPlayer } from './players/AIPlayer.js';

const gui = new GUI();
const stats = new Stats();
document.body.appendChild(stats.dom);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x80b0ff); 
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x80b0ff, 10, 50); // Adds depth

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(10, 10, 10);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(5, 0, 5);
controls.update();

const world = new World(10, 10);
scene.add(world);

camera.layers.enable(1);
inputManager.initialize(camera, world);

const player1 = new HumanPlayer(new THREE.Vector3(0, 0, 0));
world.players.add(player1);

const enemy = new AIPlayer(new THREE.Vector3(8, 0, 8));
world.players.add(enemy);

const combatManager = new CombatManager();
combatManager.takeTurns(world);

const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(5, 10, 5);
scene.add(sun);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

function animate() {
  controls.update();
  stats.update();
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const worldfolder = gui.addFolder('World Settings');
const worldParams = {
  terrainColor: 0x42b333
};

worldfolder.add(world, 'width', 1, 50, 1).name('Width').onChange(() => {
  world.createTerrain();
  world.terrain.material.color.set(worldParams.terrainColor);
});

worldfolder.add(world, 'height', 1, 50, 1).name('Height').onChange(() => {
  world.createTerrain();
  world.terrain.material.color.set(worldParams.terrainColor);
});
worldfolder.add(world, 'treeCount', 0, 100, 1).name('Trees').onFinishChange(() => world.generate());
worldfolder.add(world, 'rockCount', 0, 100, 1).name('Rocks').onFinishChange(() => world.generate());
worldfolder.add(world, 'bushCount', 0, 100, 1).name('Bushes').onFinishChange(() => world.generate());

worldfolder.addColor(worldParams, 'terrainColor').name('Terrain Color').onChange((value) => {
  if (world.terrain) world.terrain.material.color.set(value);
});

worldfolder.add(world, 'generate').name('Regenerate World').onFinishChange(() => {
  if (world.terrain) world.terrain.material.color.set(worldParams.terrainColor);
});

