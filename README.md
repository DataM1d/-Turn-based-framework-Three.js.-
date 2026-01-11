🏁 Grid Engine: 
A high performance, turn based architectural framework built with Three.js. 

This repositpory demonstrates a scalable approach to building grid based games using a Decoupled Action Architecture. By separating game logic (Actions) from entity data (GameObjects), the engine enables complex turn based interactions while maintaining a clean, modular codebase. 


🚀 Key Architectural Pillars
1. Decoupled Action Pattern (Command Pattern):
The engine utilizes a Command based system where every character intent is encapsulated in an Action object.

  - Validation Phase (canPerform): Logic heavy checks (pathfinding, range, stamina) occur before any state changes.
  - Execution Phase (perform): Handles the asynchronus animation and state mutation.
  - Benefit: The game loop (combatManager): remains agnostic pf specific mechanics: It simply "awaits" the action's completion.

2. Spatial Indexing & Performance:
To avoid expensive scene graph traversals, the world state is mirrored in a private Object Map.

  - O(1) Lookups: Using a coordinate to string hashiong function (getKey), the engine can instantly determine tile occupancy.
  - GPU Memory Managment: Rigid lifecycle managment ensures that all Geometries and Materials are explicitly .dispose()'d, preventing memory leaks during world generation.

3. Asynchronus Input Bridging
The framework bridges the gap between the synchronous 3D render loop and asynchronous user intent using Promise. The InputManager utilizes Raycasting to translate 2D screen coordinates into 3D world space, 'pausing' logic execution until the user provides interaction data.

🕹 Core Systems
The CombatManager orchestrates the flow of play through a serialized loop:
1. Selection: Identify the active entity and provide visual feedback (Emissive higlightning).

2. Request: The entity (Human or AI) returns an Action.

3. Validation: The World state is checked via action.canPerform().

4. Execution: The 3D scene animates the result via action.perform().

Movement is handled via a Breadth First Search(BFS) algorithm that integrates directly with the World object map to identify traversable vs non travarsable tiles:
1. Breadcrumbs: Visual path preview using transparent sprite overlays.

2. Step Interpolation: Entities move tile by tile using timed intervals to maintain visual consistency.

UI & UX Integration:
1. Dynamic Action Bar: The HumanPlayer class dynamically generates HTML overlays based on the getActions() list of the entity.

2. World Overlay: Health bars and status text are rendered using THREE.Sprite textures generated from a hidden HTML5 Canvas for high performance text rendering 3D.

3. Developer Tooling: Integrated lil-gui controls for real time world regeneration, dimension, scaling, and color way testing. 

📈 Technical Specifications
Engine: Three.js (WebGL)

Logic: Asynchronous JavaScript (ES6+)

UI: HTML5 Canvas / lil-gui

Pathfinding: BFS / A*

Optimization: Layer-based raycasting, Object Mapping, Manual GPU disposal.


🗺️ The Game Plan
This roadmap tracks journey from a functional engine to a polished, immersive experience.

⚔️ Phase 1: Making Combat Feel Real (Current Focus)
Right now, i am focusing on the bread and butter of the game: moving and hitting things.

[ ] Who can I hit?: Teach the game to understand Range. If an enemy is too far away, the player should know they can't reach them yet.

[ ] Finish the Melee Logic: Connect the"Attack button to the health bars so enemies actually take damage and disappear when defeated.

[ ] Clean Targeting: Make it obvious who the player is aiming at. When you're in Attack Mode, enemies should light up or change color when you hover over them.

[ ] Smooth Pathfinding: Optimize the math behind the scenes so the game stays buttery smooth, even on massive maps.

🎨 Phase 2: Adding the (UX & Visuals)
Once the mechanics work, i want to make the game look and feel satisfying to play.

[ ] The Ghost Move: Before the player commits to a move, show a transparent version of them at the destination. No more accidental mis clicks!

[ ] Damage Numbers: Add those satisfying"pop up numbers when a hit connects so the player feels the impact of their stats.

[ ] Dynamic Camera: Create a Combat Cam that leans in closer during an attack to make the big moments feel more cinematic.

🧠 Phase 3: Building the World & the Brains
Moving away from random generation toward a curated game experience.

[ ] Hand crafted Levels: Build a way to load specific maps from files instead of just spawning trees randomly.

[ ] Save Your Progress: Let players save their state so they can pick up right where they left off.

[ ] Smarter Enemies: Give the AI some personality. Some enemies should charge at you, while others play it safe and stay back.

🧹 Phase 4: Under the Hood (Cleanup)
Cleaning up the engine to make it professional and bug free.

[ ] Performance Boost: Combine textures into a single Atlas to help the GPU run even faster.

[ ] Bug Proofing: Write tests for the pathfinding logic to make sure players never get stuck in a wall or wander off the map.