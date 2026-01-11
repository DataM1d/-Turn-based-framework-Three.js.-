# Basic To do List

- [x] World
    - [X] Terrain - Flat
    - [x] Trees
    - [x] Rocks
    - [x] Bushes 
    - [x] Prevent trees/rocks/bushes from intersecting each other 
- [x] Player Character
    - [x] Draw character on the screen 
    - [x] Point and click controls
    - [x] Navigation (avoid obstacles)
    - [x] A* algorithm (finding shortest path)
    - [ ] Imporved Navigation (obstacle avoidance)
- [ ] Enemies
    - [ ] Draw enemies on the screen
    - [ ] Patrol
- [ ] Combat


# Advanced To do List

⚔️ Combat & Gameplay Depth

[ ] Turn-Order Queue UI: A visual list (usually at the top or side of the screen) showing whose turn is next.

[ ] Action Points (AP) System: Instead of just "Move OR Attack," give players 2 3 AP to spend on a mix of both.

[ ] Status Effects: Logic for "Burning," "Stunned," or "Poisoned" that persists across turns.

[ ] Loot & Inventory System:

[ ] A backend Item class.

[ ] A UI panel to equip weapons that actually change the player's stats.

[ ] Ranged Combat & Line of Sight (LoS):

[ ] Bresenham's Line Algorithm: To check if a tree or rock is blocking the path between an archer and a target.

🧠 Advanced AI & NPC Logic
Moving beyond "Patrol" into "Intelligence."

[ ] Finite State Machines (FSM):

[ ] States: IDLE, WANDER, CHASE, ATTACK, FLEE.

[ ] Influence Maps: An algorithm that helps the AI find the "safest" square to stand on (e.g., away from the player but within range to shoot).

[ ] Aggro Radius: Logic to trigger combat only when the player gets too close.

🎨 Technical Visuals & Feedback (UX)
This is the "Juice" that makes the game feel professional.

[ ] Animation Controller:

[ ] Keyframes: Logic to switch between Idle, Walk, Attack, and Death animations (using THREE.AnimationMixer).

[ ] Particle Systems:

[ ] Sparkles for health pickups.

[ ] Dust clouds when walking.

[ ] Blood/Spark effects when hitting an enemy.

[ ] Grid Highlighting:

[ ] A "Hover" effect that shows exactly which tile your mouse is over.

[ ] Color coding: Blue for move range, Red for attack range.

⚙️ Engineering & Performance (Under the Hood)
Necessary for scaling the game without it lagging or crashing.

[ ] Frustum Culling & LOD (Level of Detail):

[ ] Automatically simplify or hide objects that are far away or off-screen.

[ ] Object Pooling:

[ ] Instead of destroying and creating health popups or projectiles, "disable" them and move them to a hidden pool to be reused. This prevents Garbage Collection (GC) spikes.

[ ] Spatial Partitioning (Quadtrees/Octrees):

[ ] If your world has 1,000+ trees, don't check collision against all of them. Only check the ones in the player's immediate sector.

[ ] Shaders (GLSL):

[ ] Custom shaders for the water, or a "dissolve" effect when enemies die.

🗺️ World Building & Persistence
[ ] Level Transition System: A way to move the player from "The Forest" to "The Cave" without refreshing the page.

[ ] State Serialization:

[ ] Save the player's HP, Position, and Inventory to JSON.

[ ] Dynamic Lighting:

[ ] A simple Day/Night cycle script that rotates the DirectionalLight and changes the AmbientLight color.