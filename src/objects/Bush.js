import * as THREE from 'three';
import { GameObject } from './GameObject';


export class Bush extends GameObject {
    constructor(coords) {
        const mesh = new THREE.Mesh(
            new THREE.SphereGeometry(0.25, 8, 8),
            new THREE.MeshStandardMaterial({ color: 0x5a8a31})
        );
        super(coords, mesh);
        this.mesh.position.set(0.5, 0.25, 0.5);
    }
}