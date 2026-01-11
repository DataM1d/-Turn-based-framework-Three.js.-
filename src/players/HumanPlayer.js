import { Player } from './Player.js';
import inputManager from '../InputManager.js';

export class HumanPlayer extends Player {
  name = 'HumanPlayer';

  async getTargetSquare() {
    return inputManager.getTargetSquare();
  }

  async getTargetObject() {
    return inputManager.getTargetObject();
  }

  async requestAction() {
    const actionButtonContainer = document.getElementById('actions');
    actionButtonContainer.innerHTML = '';
    const actions = this.getActions();

    return new Promise((resolve) => {
      actions.forEach((action) => {
        const button = document.createElement('button');
        button.innerText = action.name;
        button.onclick = () => {
          actionButtonContainer.innerHTML = ''; // Clear buttons after choice
          resolve(action);
        };
        actionButtonContainer.appendChild(button);
      });
    });
  }
}