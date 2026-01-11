import { GameObject } from "../objects/GameObject";

export class Action {
    name = 'Base Action';

    /**
     * 
     * @param {GameObject} source 
     */

    constructor(source) {
        this.source = source;
    }

    /**
   * Logic to check if the action is valid (e.g., is the target in range?)
   * @param {World} world 
   * @returns {Promise<{value: boolean, reason: string?}>}
   */

    async canPerform(world) {
        return { value: true };
    }

    /**
   * Logic to actually execute the action in the 3D world
   * @param {World} world 
   */
  async perform(world) {

  }
}