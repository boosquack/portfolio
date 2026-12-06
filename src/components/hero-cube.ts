/*
 * Where the shrinking square of the home hero scene is, shared between the layers that dissolve
 * into it. hero-sky.tsx writes this every time it draws; pixel-grass.tsx reads it so the hero grass
 * (and the kites above it) erode away outside the square with exactly the same rule as the clouds,
 * and the whole scene empties into the one block together. Coordinates are css px relative to the
 * hero section. A plain object, not state: nothing re-renders, the layers just read it per frame.
 */
export const heroCube = {
  active: false,
  x: 0,
  y: 0,
  r: 0, // half the square's edge
  band: 1, // how far past the square the dissolve takes to finish
  bias: 0, // extra dissolve applied everywhere outside, so nothing is left once the square lands
  rev: 0, // bumps whenever any of the above changed
};
