import { Action } from './Action.js';

export class MeleeAttackAction extends Action {
    name = 'Melee Attack';

    async canPerform(world) {
        this.target = await this.source.getTargetObject();

        if (!this.target || this.target === this.source) {
            return { value: false, reason: 'Invalid target' };
        }

        const distance = this.source.coords.distanceTo(this.target.coords);
        if (distance > 1.5) {
            return { value: false, reason: 'Target too far away' };
        }

        return { value: true };
    }

    async perform() {
        this.target.hit(3);
    }
}