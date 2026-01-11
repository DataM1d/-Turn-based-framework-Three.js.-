import * as THREE from 'three';
import { getKey } from './utils.js';

export function search(start, end, world) {
    const startKey = getKey(start);
    const endKey = getKey(end);

    const queue = [start];
    const cameFrom = new Map();
    cameFrom.set(startKey, null);

    while (queue.length > 0) {
        const current = queue.shift();
        const currentKey = getKey(current);

        if (currentKey === endKey) break;

        const neighbors = [
            new THREE.Vector3(current.x + 1, 0, current.z),
            new THREE.Vector3(current.x - 1, 0, current.z),
            new THREE.Vector3(current.x, 0, current.z + 1),
            new THREE.Vector3(current.x, 0, current.z - 1),
        ];

        for (const neighbor of neighbors) {
            const key = getKey(neighbor);
            if (neighbor.x < 0 || neighbor.x >= world.width || neighbor.z < 0 || neighbor.z >= world.height) continue;
            if (world.getObject(neighbor)) continue;

            if (!cameFrom.has(key)) {
                cameFrom.set(key, current);
                queue.push(neighbor);
            }
        }
    }

    if (!cameFrom.has(endKey)) return null;

    const path = [];
    let curr = end;
    while (curr !== null) {
        path.push(curr);
        curr = cameFrom.get(getKey(curr));
    }
    return path.reverse();
}