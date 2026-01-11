import * as THREE from 'three';
import { Tree } from './objects/Tree.js';
import { Rock } from './objects/Rock.js';
import { Bush } from './objects/Bush.js';
import { getKey } from './utils.js';

export class World extends THREE.Group {
  #objectMap = new Map();

  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;

    this.treeCount = 15;
    this.rockCount = 20;
    this.bushCount = 15;
    
    this.terrain = null;
    this.props = new THREE.Group();
    this.add(this.props);

    this.players = new THREE.Group();
    this.add(this.players);

    this.path = new THREE.Group();
    this.add(this.path);
    
    this.generate();
  }

  generate() {
    this.clear();
    this.createTerrain();
    this.spawnProps(Tree, this.treeCount);
    this.spawnProps(Rock, this.rockCount);
    this.spawnProps(Bush, this.bushCount);
  }

  clear() {
    this.#objectMap.clear();

    this.props.children.forEach(obj => {
      obj.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) child.material.dispose();
      });
    });
    this.props.clear();

    this.removeTerrain();
  }

  removeTerrain() {
    if (this.terrain) {
      this.terrain.geometry.dispose();
      this.terrain.material.dispose();
      this.remove(this.terrain);
      this.terrain = null;
    }
  }
 
  createTerrain() {
    this.removeTerrain();

    const geo = new THREE.BoxGeometry(this.width, 0.1, this.height);
    const mat = new THREE.MeshStandardMaterial({ color: 0x42b333 });
    this.terrain = new THREE.Mesh(geo, mat);

    this.terrain.position.set(this.width / 2, -0.05, this.height / 2);
    this.add(this.terrain);
  }

  getObject(coords) {
    return this.#objectMap.get(getKey(coords)) ?? null;
  }

  spawnProps(ClassReference, count) {
    for (let i = 0; i < count; i++) {
      const coords = new THREE.Vector3(
        Math.floor(Math.random() * this.width),
        0,
        Math.floor(Math.random() * this.height)
      );

      const key = getKey(coords);

      //skip if the tile is occupied 
      if (this.#objectMap.has(key)) continue;

      const obj = new ClassReference(coords);
      this.props.add(obj);
      this.#objectMap.set(key, obj);
    }
  }
}