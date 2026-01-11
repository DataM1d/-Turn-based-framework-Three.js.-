import * as THREE from 'three';
import { Player } from './Player.js';
import { MovementAction } from '../actions/MovementAction.js';

export class AIPlayer extends Player {
    name = 'AIPlayer';

    constructor(coords) {
        super(coords);
        this.mesh.material.color.set(0xff4444);
    }

    async requestAction(world) {
        console.log('AI is thinking...');
        await new Promise(resolve => setTimeout(resolve, 1000));
        return new (this.getActions().find(a => a.name === 'Wait').constructor)(this);
    }
}