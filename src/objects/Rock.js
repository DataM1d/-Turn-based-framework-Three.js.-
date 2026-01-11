import * as THREE from 'three';
import { GameObject } from './GameObject';

export class Rock extends GameObject {
   constructor(coords) {
    const mesh = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.3, 0),
        new THREE.MeshStandardMaterial({ color: 0x7a7a7a})
    );
    super(coords, mesh);
    this.mesh.position.set(0.5, 0.3, 0.5);
  }
}
