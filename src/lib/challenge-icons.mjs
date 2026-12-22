// Line icons for the six challenges (tool categories), drawn on a 24px grid.
const svg = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const CHALLENGE_ICONS = {
  // Sun
  heat: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  // Rain over rising water
  flood: svg('<path d="M8 3v4M12 2v4M16 3v4"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),
  // A wave
  coastal: svg('<path d="M2 16c3 0 3-6 7-6 3 0 3 3 1 4 3 0 5-2 7-2s3 2 5 2"/><path d="M2 20h20"/>'),
  // A leaf
  green: svg('<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>'),
  // Bar chart
  data: svg('<path d="M4 20h16"/><rect x="5" y="12" width="3" height="6"/><rect x="10.5" y="7" width="3" height="11"/><rect x="16" y="10" width="3" height="8"/>'),
  // A plan on a clipboard
  planning: svg('<rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 4V3h6v1M8.5 10h7M8.5 14h7M8.5 18h4"/>'),
};
