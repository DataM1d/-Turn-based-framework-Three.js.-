import * as THREE from 'three';
import { updateStatus } from './utils.js';

class InputManager {
    raycaster = new THREE.Raycaster();
    camera = null;
    world = null;

    constructor() {
        this.raycaster.layers.disable(1); //Dont click on health bars
    }

    initialize(camera, world) {
        this.camera = camera;
        this.world = world;
    }

    async getTargetSquare() {
        updateStatus('Select a target square');
        return new Promise((resolve) => {
            const onMouseDown = (event) => {
                const coords = new THREE.Vector2(
                    (event.clientX / window.innerWidth) * 2 - 1,
                    - (event.clientY / window.innerHeight) * 2 + 1
                );
                this.raycaster.setFromCamera(coords, this.camera);
                const intersections = this.raycaster.intersectObject(this.world.terrain);
                if (intersections.length > 0) {
                    const selectedCoords = new THREE.Vector3(
                        Math.floor(intersections[0].point.x),
                        0,
                        Math.floor(intersections[0].point.z)
                    );
                    window.removeEventListener('mousedown', onMouseDown);
                    resolve(selectedCoords);
                }
            };
            window.addEventListener('mousedown', onMouseDown);
        });
    }

    async getTargetObject() {
        updateStatus('Select a target Object');
        return new Promise((resolve) => {
            const onMouseDown = (event) => {
                const coords = new THREE.Vector2(
                    (event.clientX / window.innerWidth) * 2 - 1,
                    - (event.clientY / window.innerHeight) * 2 + 1
                );
                this.raycaster.setFromCamera(coords, this.camera);
                //Intersect props and players 
                const intersections = this.raycaster.intersectObjects([this.world.props, this.world.players]);
                if (intersections.length > 0) {
                    const selectedObject = intersections[0].object.parent;
                    window.removeEventListener('mousedown', onMouseDown);
                    resolve(selectedObject);
                }
            };
            window.addEventListener('mousedown', onMouseDown);
        });
    }
}

const inputManager = new InputManager();
export default inputManager;