import * as THREE from 'three';
import { GameObject } from './GameObject';

export class Tree extends GameObject {
    constructor(coords) {
        const mesh = new THREE.Mesh(
            new THREE.ConeGeometry(0.3, 1, 8),
            new THREE.MeshStandardMaterial({ color: 0x2d5a27})
        );
        super(coords, mesh);
        this.mesh.position.set(0.5, 0.5, 0.5);
    }
}