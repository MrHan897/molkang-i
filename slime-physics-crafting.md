# Plan: Slime Physics, Real Crafting, and Dynamic ASMR

## 1. Goal
Replace the static SVG morphing with a realistic soft-body physics simulation using particle-springs and Metaball (Gooey) effects. Implement a real drag-and-drop crafting system for slime recipes. Add dynamic pitch shifting to ASMR based on touch speed/pressure, and support landscape/portrait layouts.

## 2. Tasks
- **Task 1: Soft-Body Physics Engine (Metaballs + Verlet Integration)**
  - Replace `MolkangSVG.tsx` with `MolkangPhysics.tsx`.
  - Implement a 2D particle system where nodes are connected by springs.
  - Apply an SVG Gooey filter (`feGaussianBlur` + `feColorMatrix` contrast) to merge particles visually into a single slime blob.
  - Add logic: if the pointer drags a particle past a max distance, the spring breaks, splitting the slime into two independent blobs.
- **Task 2: Dynamic ASMR Audio**
  - Update `src/utils/audio.ts`.
  - Calculate pointer velocity (dx/dy over time) during drag.
  - Map velocity to the oscillator's frequency/detune or filter cutoff to modulate the squish sound dynamically.
- **Task 3: Real Crafting Mode (Drag & Drop Ingredients)**
  - Update `MixingRoom.tsx`.
  - Research and define real slime ingredients:
    - Base: PVA Glue (물풀), Clear Glue (투명풀)
    - Activator: Borax (붕사), Baking Soda + Contact Lens Solution
    - Add-ins: Shaving Cream (쉐이빙폼 - for Cloud/Fluffy), Clay (천사점토 - for Butter), Glitter (반짝이), Sand (모래)
  - Create a UI with draggable ingredient bottles dropping into a mixing bowl.
- **Task 4: Responsive Layout (Landscape/Portrait)**
  - Update CSS/styles in `App.tsx` and components to dynamically shift layout based on `window.innerWidth > window.innerHeight`.

## 3. Verification
- Verify the soft body physics run at 60fps.
- Verify the gooey filter doesn't cause severe GPU lag on mobile.
- Verify audio pitch shifts smoothly without clipping.
