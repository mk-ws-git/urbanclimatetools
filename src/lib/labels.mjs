// Shared, framework-free label helpers.
// Imported by the detail pages (.astro) AND scripts/generate-og.mjs so the
// human-readable wording for categories / licenses never drifts between the
// on-page fact sheet and its Open Graph image.

/** Human-readable name for each tool/case-study category slug. */
export const CATEGORY_LABEL = {
  heat:     'Extreme Heat',
  flood:    'Flooding',
  coastal:  'Coastal & Sea Level',
  green:    'Green Infrastructure',
  data:     'Climate Data',
  planning: 'Planning & Policy',
};

export function categoryLabel(cat) {
  return CATEGORY_LABEL[cat] ?? cat;
}

/** Short cost/openness summary derived from the license enum. */
export function licenseSummary(license) {
  switch (license) {
    case 'CC-BY-4.0':
      return 'Free · Open data';
    case 'Free-to-use':
      return 'Free to use';
    default: // MIT, Apache-2.0, GPL-3.0, BSD-2-Clause, Open-Source
      return 'Free · Open-source';
  }
}

export const DIFFICULTY_LABEL = {
  beginner:     'Beginner',
  intermediate: 'Intermediate',
  advanced:     'Advanced',
};

export function difficultyLabel(d) {
  return DIFFICULTY_LABEL[d] ?? d;
}

/** Tools picker step "What do you have to start with?" (tool frontmatter `startWith`). */
export const START_WITH = {
  place: { label: 'Just a Place', hint: 'A place name, address or area is enough.' },
  city:  { label: 'City Data',    hint: 'Maps, GIS layers or city-wide figures.' },
  site:  { label: 'Site Details', hint: 'Measurements of a site: trees, roofs, drains or a 3D model.' },
};

export function startWithLabel(s) {
  return START_WITH[s]?.label ?? s;
}
