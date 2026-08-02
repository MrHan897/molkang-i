# Plan: 3D Storyboard UI Revamp

## 1. Goal
Upgrade the visual fidelity of "Molkang-i" to match the generated storyboard, incorporating a nature background and 2.5D volumetric "gummy" effects for the slime.

## 2. Tasks
- **Task 1: SVG Environment Component**
  - Create `src/components/Environment.tsx`.
  - Draw a cute, pastel-colored outdoor scene (sky, slow-moving clouds, grassy hill).
- **Task 2: 2.5D Volumetric Slime Effects**
  - Update `src/components/MolkangSVG.tsx`.
  - Add SVG filters (`feGaussianBlur`, `feComposite`, `feOffset`) to create an inner shadow.
  - Add a specular highlight (shiny white curve) at the top of the slime to make it look like a 3D glossy gummy.
- **Task 3: Storyboard-style UI Components**
  - Update `src/App.tsx` and `src/components/MixingRoom.tsx`.
  - Redesign modals to look like the "Album" and "Crafting" popup panels from the storyboard (rounded corners, thick borders, playful fonts).

## 3. Verification
- Verify the 3D SVG filters do not cause performance drops (maintaining 60fps on mobile).
- Ensure the background scales correctly across different screen sizes.
