// Which part of the city (src/data/city-parts.mjs) a tool or case study belongs to.
// Listed entries use their listed part; anything else falls back by category
// (tools) or first theme (case studies), the same rule the homepage drawing uses.
import { CITY_PARTS, FALLBACK } from '../data/city-parts.mjs';

const listed = (key) => new Map(CITY_PARTS.flatMap((p) => p[key].map((slug) => [slug, p.id])));
const toolMap = listed('tools');
const studyMap = listed('studies');

export const PARTS = CITY_PARTS.map((p, i) => ({
  id: p.id,
  name: p.name,
  short: p.short ?? p.name,
  lede: p.lede,
  num: String(i + 1).padStart(2, '0'),
}));

export const partById = (id) => PARTS.find((p) => p.id === id);

export const toolPart = (tool) =>
  partById(toolMap.get(tool.id) ?? FALLBACK[tool.data.category] ?? 'city');

export const studyPart = (study) =>
  partById(studyMap.get(study.id) ?? FALLBACK[study.data.themes[0]] ?? 'city');
