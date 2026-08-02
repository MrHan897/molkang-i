// SVG Path Definitions for 100x100 ViewBox

export const PATHS = {
  // A cute teardrop/blob shape
  idle: `
    M 50 20
    C 75 20, 90 50, 90 75
    C 90 95, 70 95, 50 95
    C 30 95, 10 95, 10 75
    C 10 50, 25 20, 50 20
  `,
  // Squished down, bulging out
  squished: `
    M 50 45
    C 95 45, 105 70, 95 90
    C 85 95, 70 95, 50 95
    C 30 95, 15 95, 5 90
    C -5 70, 5 45, 50 45
  `,
  // Stretched up (during release/bounce)
  stretched: `
    M 50 5
    C 65 5, 75 40, 75 70
    C 75 95, 65 95, 50 95
    C 35 95, 25 95, 25 70
    C 25 40, 35 5, 50 5
  `
};
