# Molkang-i SVG Morphing & Customization Plan

## Overview
Upgrade the "Molkang-i" game with Option C features:
1. **SVG Morphing**: Smooth shape transitions using Framer Motion SVG paths for squish and stretch.
2. **Expressions**: Dynamic face changes (e.g., happy, dizzy, squished) based on interaction.
3. **Parts Customization (Crafting)**: A new UI where players can mix bases, textures, and add-ins to create custom Molkang-is.

## Project Type
WEB (Mobile-Optimized Web App)

## Success Criteria
- [ ] SVG Molkang-i correctly morphs its path when tapped (no physics engine overhead).
- [ ] Face expressions change instantly upon interaction.
- [ ] Players can open a "Mixing Room" UI, select a base color, texture, and decoration, and see it applied.
- [ ] Smooth 60fps performance on mobile browsers.

## Tech Stack
- **React + TypeScript**: Core framework.
- **Framer Motion**: For SVG path morphing (`<motion.path d={...} />`) and UI transitions.
- **CSS / Tailwind / Inline Styles**: For styling the Mixing Room UI.

## File Structure
```
src/
├── components/
│   ├── MolkangSVG.tsx       (New SVG-based Molkang-i component)
│   ├── Face.tsx             (Dynamic SVG face expressions)
│   ├── MixingRoom.tsx       (UI for customizing the Molkang-i)
│   └── Collection.tsx       (Existing)
├── utils/
│   ├── svgPaths.ts          (Definitions for normal, squished, stretched paths)
│   └── audio.ts             (Existing)
└── App.tsx                  (Updated to include MixingRoom state)
```

## Task Breakdown

### Task 1: SVG Path Definitions & Face Component
- **Agent**: `frontend-specialist`
- **Skills**: `frontend-design`, `react`
- **Priority**: P1
- **INPUT**: Current `Molkang.tsx` blob shape.
- **OUTPUT**: `svgPaths.ts` with SVG path strings for idle, squish, and stretch. `Face.tsx` with variants for idle, happy, squished.
- **VERIFY**: SVG renders correctly at 160x140 size.

### Task 2: Implement `MolkangSVG.tsx`
- **Agent**: `frontend-specialist`
- **Skills**: `framer-motion`
- **Priority**: P1
- **Dependencies**: Task 1
- **INPUT**: `svgPaths.ts`, `Face.tsx`.
- **OUTPUT**: `MolkangSVG.tsx` using `<motion.svg>` and `<motion.path>` to animate `d` attribute on tap.
- **VERIFY**: Clicking the SVG triggers a buttery smooth shape morph and face change.

### Task 3: Build the Mixing Room UI
- **Agent**: `frontend-specialist`
- **Skills**: `frontend-design`
- **Priority**: P2
- **INPUT**: Requirement for base colors, textures (opacity/filters), and decorations.
- **OUTPUT**: `MixingRoom.tsx` modal with selectable items. State lifts up to `App.tsx`.
- **VERIFY**: Selecting "Blue" + "Glitter" updates the Molkang-i appearance in real-time.

### Task 4: Integrate and Update `App.tsx`
- **Agent**: `orchestrator` / `frontend-specialist`
- **Priority**: P2
- **Dependencies**: Task 2, Task 3
- **INPUT**: New components.
- **OUTPUT**: `App.tsx` manages the custom Molkang-i state. Random spawn vs Custom spawn logic handled.
- **VERIFY**: The game loop remains intact, sounds play, and custom Molkang-is can be played with.

## Phase X: Verification
- [ ] Build: `npm run build` succeeds without TS errors.
- [ ] UX Audit: Verify UI touch targets in the Mixing Room are large enough for mobile.
- [ ] Manual Test: Tap animation feels organic and "slimy".
