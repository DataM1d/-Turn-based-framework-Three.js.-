import * as THREE from 'three';
import { GameObject } from '../objects/GameObject.js';
import { MovementAction } from '../actions/MovementAction.js';
import { WaitAction } from '../actions/WaitAction.js';
import { MeleeAttackAction } from '../actions/MeleeAttackAction.js';

const geometry = new THREE.CapsuleGeometry(0.25, 0.5);

export class Player extends GameObject {
  constructor(coords) {
    const material = new THREE.MeshStandardMaterial({ color: 0x4040c0 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0.5, 0.5, 0.5); 

    super(coords, mesh);
    this.name = 'Player';
    this.healthOverlay.visible = true;
  }

  getActions() {
    return [
      new MovementAction(this),
      new WaitAction(this),
      new MeleeAttackAction(this)
    ];
  }

  async getTargetSquare() { return null; }
  async getTargetObject() { return null; }
  async requestAction() { return null; }
}