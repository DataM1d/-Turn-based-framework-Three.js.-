import * as THREE from 'three';
import { Action } from './Action.js';
import { updateStatus } from '../utils.js';
import { search } from '../pathFinding.js'

const breadcrumb = new THREE.Mesh(
  new THREE.SphereGeometry(0.1),
  new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })
);

export class MovementAction extends Action {
  name = 'Move';
  path = [];
  pathIndex = 0;
  pathUpdater = null;

  constructor(source) {
    super(source);
  }

  async canPerform(world) {
    // Wait for player to click a tile via the InputManager (called through player)
    const selectedCoords = await this.source.getTargetSquare();

    if (!selectedCoords) {
      return { value: false, reason: 'No square selected' };
    }

    // Find path using A* search
    this.path = search(
      this.source.coords,
      selectedCoords,
      world
    );

    if (this.path === null) {
      return { value: false, reason: 'Path blocked or too far.' };
    }

    if (this.path.length === 0) {
      return { value: false, reason: 'Already at destination.' };
    }

    return { value: true };
  }

  async perform(world) {
    return new Promise((resolve) => {
      // Internal function to move step-by-step
      const updateSourcePosition = () => {
        if (this.pathIndex === this.path.length) {
          // Finished moving
          clearInterval(this.pathUpdater);
          while(world.path.children.length > 0){ world.path.remove(world.path.children[0]); }
          resolve();
        } else {
          // Move to next tile in the path
          const nextCoords = this.path[this.pathIndex++];
          this.source.moveTo(nextCoords);
        }
      };

      // Clear any old movement intervals
      clearInterval(this.pathUpdater);
      updateStatus('Moving...');

      this.path.forEach((coords) => {
        const node = breadcrumb.clone();
        node.position.set(coords.x + 0.5, 0.1, coords.z + 0.5);
        world.path.add(node);
      });

      this.pathIndex = 0;
      this.pathUpdater = setInterval(updateSourcePosition, 300);
    });
  }
}