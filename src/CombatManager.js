import * as THREE from 'three';
import { updateStatus } from './utils.js';

export class CombatManager {
    async takeTurns(world) {
        while (true) {
            for (const player of world.players.children) {
                if (player.isDead) continue;

                let actionPerformed = false;

                // Highlight active player yellow
                player.mesh.material.color.set(0xffff00);
                updateStatus(`Waiting for ${player.name}`);

                do {
                    const action = await player.requestAction();
                    const result = await action.canPerform(world);
                    if (result.value) {
                        await action.perform(world);
                        actionPerformed = true;
                    } else {
                        updateStatus(result.reason);
                    }
                } while (!actionPerformed);
                // Reset player color to blue/original
                player.mesh.material.color.set(0x4040c0)
            }
        }
    }
}