// Small line icons for the five parts of the city (src/data/city-parts.mjs),
// used on the case study map. Drawn on a 24px grid in currentColor.
const svg = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const PART_ICONS = {
  // A building with windows
  buildings: svg('<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M11 21v-3h2v3"/>'),
  // A street running into the distance
  streets: svg('<path d="M8 21 10.5 3M16 21 13.5 3M12 7v2M12 13v2M12 19v1"/>'),
  // A tree
  parks: svg('<path d="M12 21v-6"/><path d="M12 3a5 5 0 0 0-5 5 4 4 0 0 0 1 7h8a4 4 0 0 0 1-7 5 5 0 0 0-5-5Z"/>'),
  // Water
  nature: svg('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 15c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),
  // A map, for plans and data covering the whole city
  city: svg('<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20Z"/><path d="M9 4v13.5M15 6.5V20"/>'),
};
