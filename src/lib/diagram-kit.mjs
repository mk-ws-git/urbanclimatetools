// The drawing kit for case study diagrams.
//
// Every diagram is the same street cross-section, 800 x 340, read left to right:
//   A  homes        x 20–170   (roof at y 50, basement below ground)
//   B  street       x 170–390  (pavement, road, sewer pipe underneath)
//   C  verge        x 390–490
//   D  open ground  x 490–800  (park, river, wetland, sea, reservoir…)
// Ground level is y 200. States switch features on and off; nothing is drawn
// outside this kit, so every case study looks like part of one set.
// Rules for writing a diagram are in docs/DIAGRAMS.md.

// Anchors: where numbered spots and labels can sit.
export const ANCHORS = {
  sky: [300, 70],
  roof: [95, 30],
  homes: [95, 120],
  basement: [95, 232],
  street: [290, 150],
  pipe: [360, 285],
  ground: [440, 300],
  verge: [440, 150],
  open: [645, 140],
  water: [645, 232],
  far: [760, 90],
  deep: [650, 272],
};

const tree = (x, y = 200, r = 18, h = 38, cls = '') =>
  `<g class="tree ${cls}"><line x1="${x}" y1="${y}" x2="${x}" y2="${y - h}"/><circle cx="${x}" cy="${y - h - r * 0.6}" r="${r}"/></g>`;
const person = (x, y = 200, cls = '') =>
  `<g class="person ${cls}"><circle cx="${x}" cy="${y - 25}" r="4"/><path d="M${x} ${y - 21} v12 M${x} ${y - 9} l-4 9 M${x} ${y - 9} l4 9 M${x - 6} ${y - 17} h12"/></g>`;
const car = (x, y = 194) =>
  `<g class="car"><path d="M${x} ${y} v-10 l8 -8 h22 l8 8 v10 Z"/><circle cx="${x + 9}" cy="${y}" r="4"/><circle cx="${x + 29}" cy="${y}" r="4"/></g>`;
const wave = (x, y, w, cls) =>
  `<path class="${cls}" d="M${x} ${y} q${w / 8} -6 ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0"/>`;
const reeds = (x0, x1, y) =>
  Array.from({ length: Math.floor((x1 - x0) / 14) }, (_, i) => `<path class="reed" d="M${x0 + i * 14} ${y} q-3 -14 2 -22 M${x0 + i * 14 + 4} ${y} q4 -12 0 -18"/>`).join('');
const arrows = (pts, cls) => pts.map(([x, y, dx, dy]) => `<path class="${cls}" d="M${x} ${y} l${dx} ${dy}" marker-end="url(#dk-${cls})"/>`).join('');

// Features. Each is a group of SVG; a state lists the ones it shows.
export const FEATURES = {
  // Weather
  rain: Array.from({ length: 30 }, (_, i) => `<line class="drop" x1="${30 + i * 26}" y1="${-20 - (i % 4) * 16}" x2="${22 + i * 26}" y2="${0 - (i % 4) * 16}" style="animation-delay:${(i % 7) * -0.17}s"/>`).join(''),
  sun: `<g class="sun"><circle cx="720" cy="48" r="20"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180; return `<line x1="${720 + Math.cos(r) * 28}" y1="${48 + Math.sin(r) * 28}" x2="${720 + Math.cos(r) * 38}" y2="${48 + Math.sin(r) * 38}"/>`; }).join('')}</g>`,
  'heat-haze': [190, 250, 310, 560, 640, 720].map((x, i) => wave(x, 150 + (i % 2) * 14, 44, 'hot-line')).join(''),
  'cool-air': [190, 260, 330, 560, 640, 720].map((x, i) => wave(x, 150 + (i % 2) * 14, 44, 'cool-line')).join(''),

  // A: homes
  'green-roof': `<rect class="veg-fill" x="20" y="40" width="150" height="10"/>${reeds(28, 165, 40)}`,
  'blue-roof': `<rect class="veg-fill" x="20" y="34" width="150" height="10"/><rect class="w" x="20" y="44" width="150" height="6"/>${reeds(28, 165, 34)}`,
  'cool-roof': `<rect class="cool-roof" x="20" y="44" width="150" height="6"/>${arrows([[60, 40, 14, -22], [110, 40, 14, -22]], 'arrow-hot')}`,
  'hot-roof': `<rect class="hot-roof" x="20" y="44" width="150" height="6"/>${arrows([[60, 20, 0, 18], [110, 20, 0, 18]], 'arrow-hot')}`,
  'green-facade': `<g class="facade">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M170 ${60 + i * 22} q8 6 0 12 q-8 6 0 10"/>`).join('')}</g>`,
  'rain-tank': `<path class="ln" d="M170 52 h10 v100"/><rect class="tank" x="174" y="150" width="28" height="44" rx="3"/><rect class="w" x="176" y="166" width="24" height="26"/>`,
  'hot-inside': `<g class="thermo hot"><rect x="86" y="140" width="12" height="40" rx="6"/><circle cx="92" cy="182" r="9"/><rect class="fillbar" x="89" y="148" width="6" height="30"/></g>`,
  'cool-inside': `<g class="thermo cool"><rect x="86" y="140" width="12" height="40" rx="6"/><circle cx="92" cy="182" r="9"/><rect class="fillbar" x="89" y="166" width="6" height="12"/></g>`,
  'cooling-centre': `<rect class="door" x="80" y="166" width="30" height="34"/>${person(60)}${person(128)}<path class="snow" d="M95 150 v-16 M88 138 l14 8 M88 146 l14 -8"/>`,
  'ac-units': `<rect class="ac" x="170" y="80" width="22" height="16"/><rect class="ac" x="170" y="130" width="22" height="16"/>${arrows([[196, 88, 22, 0], [196, 138, 22, 0]], 'arrow-hot')}`,
  alert: `<g class="alert"><path d="M300 6 l18 30 h-36 Z"/><line x1="300" y1="16" x2="300" y2="26"/><circle cx="300" cy="31" r="1.6"/></g>`,
  officer: `<g class="badge"><circle cx="210" cy="96" r="16"/>${person(210, 128)}</g>`,
  'flood-basement': `<rect class="w" x="31" y="226" width="128" height="25"/>`,
  'house-removed': `<rect class="ghost" x="20" y="50" width="150" height="150"/>`,
  'tap': `<g class="tap"><path d="M150 168 h18 v8"/><path class="w" d="M168 180 q-3 6 0 9 q3 -3 0 -9"/></g>`,
  'tap-limited': `<g class="tap"><path d="M150 168 h18 v8"/><line x1="160" y1="160" x2="176" y2="186" class="no"/></g>`,

  // B: street
  cars: car(220) + car(290) + car(345),
  people: person(230) + person(262) + person(300) + person(352) + `<path class="ln" d="M318 200 v-10 h26 v10 M316 190 h30"/>`,
  'street-trees': tree(240, 194, 16, 34) + tree(330, 194, 16, 34),
  shade: `<path class="shade" d="M216 120 h150 l-10 12 h-130 Z"/><line class="ln" x1="226" y1="132" x2="226" y2="194"/><line class="ln" x1="356" y1="132" x2="356" y2="194"/>`,
  mist: Array.from({ length: 14 }, (_, i) => `<circle class="mist" cx="${240 + (i % 7) * 18}" cy="${150 + Math.floor(i / 7) * 16}" r="2.5"/>`).join('') + `<line class="ln" x1="300" y1="194" x2="300" y2="168"/>`,
  fountain: `<path class="ln" d="M372 194 v-22 h8"/><path class="w-line" d="M380 172 q6 2 6 10"/>`,
  'flood-street': `<rect class="w" x="170" y="178" width="320" height="16"/>`,
  'water-steered': arrows([[230, 186, 120, 0]], 'arrow-water') + `<rect class="w" x="210" y="190" width="180" height="4"/>`,
  'cool-pavement': `<rect class="cool-roof" x="210" y="194" width="180" height="6"/>`,
  'raised-road': `<rect class="pave" x="210" y="182" width="180" height="12"/><rect class="pump" x="360" y="204" width="22" height="26"/>${arrows([[371, 224, 0, -20]], 'arrow-water')}`,
  pump: `<rect class="pump" x="372" y="204" width="22" height="26"/><path class="ln" d="M383 204 v-16 h40"/>`,
  'backflow-valve': `<circle class="valve" cx="420" cy="276" r="8"/><path class="ln" d="M320 278 h92 M428 276 h60"/>`,
  expressway: `<rect class="deck" x="170" y="96" width="630" height="14"/>${[230, 360, 500, 640, 760].map((x) => `<rect class="deck" x="${x - 5}" y="110" width="10" height="90"/>`).join('')}${car(260, 96)}${car(560, 96)}`,

  // Underground
  pipe: `<circle class="pipe" cx="300" cy="278" r="20"/><circle class="w" cx="300" cy="278" r="16"/><line class="drain" x1="300" y1="200" x2="300" y2="258"/>`,
  'pipe-empty': `<circle class="pipe" cx="300" cy="278" r="20"/><line class="drain" x1="300" y1="200" x2="300" y2="258"/>`,
  'pipe-big': `<circle class="pipe" cx="300" cy="270" r="44"/><path class="w" d="M262 285 A40 40 0 0 0 338 285 Z"/><line class="drain" x1="300" y1="200" x2="300" y2="226"/>`,
  'sewer-overflow': arrows([[322, 280, 150, -24]], 'arrow-dirty'),
  well: `<line class="well" x1="440" y1="200" x2="440" y2="330"/><rect class="pump" x="430" y="182" width="20" height="18"/>${arrows([[448, 320, 0, -100]], 'arrow-water')}`,
  aquifer: `<rect class="w aquifer" x="0" y="314" width="800" height="26"/>`,
  'aquifer-low': `<rect class="w aquifer" x="0" y="330" width="800" height="10"/>`,
  sinking: `${arrows([[600, 120, 0, 40], [700, 120, 0, 40]], 'arrow-hot')}<line class="old-ground" x1="490" y1="184" x2="800" y2="184"/>`,

  // C: verge
  'rain-garden': `<path class="bed" d="M390 200 L405 214 L475 214 L490 200 Z"/><path class="w" d="M398 204 L405 214 L475 214 L482 204 Z"/>${reeds(410, 470, 212)}`,
  asphalt: `<rect class="sealed" x="390" y="194" width="100" height="6"/>`,

  // D: open ground
  park: tree(560, 200, 22, 40) + tree(650, 200, 18, 36) + tree(750, 200, 24, 44) + `<rect class="veg-fill" x="490" y="194" width="310" height="6"/>`,
  'park-basin': `<path class="bed" d="M490 200 L540 240 L740 240 L790 200 Z"/><path class="w" d="M512 216 L540 240 L740 240 L768 216 Z"/>${tree(510, 200, 16, 34)}${tree(780, 200, 18, 38)}`,
  'water-square': `<path class="plaza" d="M500 200 v30 h70 v-14 h60 v-16 h40 v30 h90 v-30"/><rect class="w" x="501" y="214" width="68" height="16"/><rect class="w" x="651" y="210" width="88" height="20"/>${person(690, 230)}`,
  'water-square-dry': `<path class="plaza" d="M500 200 v30 h70 v-14 h60 v-16 h40 v30 h90 v-30"/>${person(520, 230)}${person(545, 230)}<path class="ln" d="M720 230 v-30 h8 M716 206 h16"/>`,
  'underground-tank': `<rect class="tank" x="560" y="250" width="180" height="40" rx="4"/><rect class="w" x="562" y="266" width="176" height="22"/>`,
  river: `<path class="w" d="M560 200 L590 232 L710 232 L740 200 Z"/>${wave(600, 212, 100, 'w-line')}`,
  'river-silted': `<path class="w" d="M560 200 L590 232 L710 232 L740 200 Z"/><path class="silt" d="M590 232 Q650 206 710 232 Z"/><g class="waste"><rect x="610" y="206" width="10" height="7"/><rect x="660" y="203" width="8" height="9"/><circle cx="690" cy="210" r="5"/></g>`,
  'river-wide': `<path class="w" d="M520 200 L560 246 L740 246 L780 200 Z"/>${wave(570, 214, 160, 'w-line')}`,
  'river-banks-green': reeds(500, 560, 200) + reeds(760, 800, 200) + tree(520, 200, 14, 28) + tree(788, 200, 14, 28),
  'river-culvert': `<rect class="sealed" x="490" y="194" width="310" height="6"/><rect class="pipe" x="560" y="212" width="180" height="22"/><rect class="w" x="562" y="222" width="176" height="10"/>`,
  wetland: `<path class="w" d="M500 200 q40 14 80 4 t80 6 t80 -4 t60 0 v8 h-300 Z"/>${reeds(500, 800, 200)}`,
  'built-over': `<rect class="bld" x="520" y="130" width="60" height="70"/><rect class="bld" x="610" y="110" width="70" height="90"/><rect class="bld" x="710" y="140" width="60" height="60"/>`,
  'informal-homes': `<path class="bld" d="M560 200 v-26 l16 -12 l16 12 v26 Z"/><path class="bld" d="M640 200 v-22 l14 -10 l14 10 v22 Z"/><path class="bld" d="M710 200 v-26 l16 -12 l16 12 v26 Z"/>`,
  sea: `<rect class="w" x="560" y="206" width="240" height="64"/>${wave(580, 214, 200, 'w-line')}<path class="beach" d="M490 200 L560 206 L560 270 L490 270 Z"/>`,
  'sea-high': `<rect class="w" x="520" y="180" width="280" height="90"/>${wave(540, 188, 240, 'w-line')}`,
  'sea-wall': `<rect class="wall" x="548" y="150" width="14" height="120"/>`,
  'flood-wall-park': `<rect class="wall" x="500" y="160" width="12" height="40"/>${tree(560, 200, 16, 34)}${tree(620, 200, 14, 30)}`,
  mangroves: Array.from({ length: 6 }, (_, i) => `<g class="mangrove"><path d="M${580 + i * 36} 230 q-6 -16 0 -30 M${574 + i * 36} 236 q6 -10 6 -24 M${586 + i * 36} 236 q-6 -10 -6 -24"/><circle cx="${580 + i * 36}" cy="186" r="14"/></g>`).join(''),
  erosion: `<path class="beach eroded" d="M490 200 L520 216 L520 270 L490 270 Z"/>${arrows([[620, 222, -70, 0]], 'arrow-water')}`,
  forest: [520, 560, 600, 640, 680, 720, 760].map((x, i) => tree(x, 200, 16 + (i % 3) * 4, 34 + (i % 2) * 8)).join(''),
  saplings: [530, 580, 630, 680, 730, 780].map((x) => tree(x, 200, 7, 14, 'small')).join(''),
  stumps: [530, 590, 650, 710, 770].map((x) => `<rect class="stump" x="${x - 4}" y="192" width="8" height="8"/>`).join(''),
  landslide: `<path class="slide" d="M600 200 l60 -40 l80 0 l60 40 Z"/>`,
  reservoir: `<path class="bed" d="M500 200 L540 260 L760 260 L800 200 Z"/><path class="w" d="M512 218 L540 260 L760 260 L788 218 Z"/>`,
  'reservoir-low': `<path class="bed" d="M500 200 L540 260 L760 260 L800 200 Z"/><path class="w" d="M533 250 L540 260 L760 260 L767 250 Z"/><path class="crack" d="M560 230 l10 6 l-6 8 M700 226 l-8 8 l6 6"/>`,
  'schoolyard-asphalt': `<rect class="sealed" x="490" y="194" width="310" height="6"/><path class="ln" d="M520 200 v-60 h240 v60" stroke-dasharray="4 4"/>${person(600)}${person(640)}`,
  'schoolyard-green': `<rect class="veg-fill" x="490" y="194" width="310" height="6"/><path class="ln" d="M520 200 v-60 h240 v60" stroke-dasharray="4 4"/>${tree(560, 200, 18, 36)}${tree(720, 200, 20, 40)}${person(620)}${person(650)}${person(680)}<path class="w" d="M600 200 h40 v-4 h-40 Z"/>`,
  'cooled-path': `<path class="shade" d="M500 130 h300 v8 h-300 Z"/>${[520, 620, 720].map((x) => `<line class="ln" x1="${x}" y1="138" x2="${x}" y2="194"/>`).join('')}${person(570)}${person(670)}${Array.from({ length: 8 }, (_, i) => `<circle class="mist" cx="${530 + i * 34}" cy="150" r="2.5"/>`).join('')}`,
  data: `<g class="chart"><rect x="560" y="70" width="160" height="90" rx="4"/><path d="M576 140 l28 -22 l26 10 l30 -36 l26 12"/><circle cx="686" cy="104" r="3"/></g>`,
  'tree-tags': [530, 580, 630, 680, 730, 780].map((x) => `<g class="tag"><circle cx="${x}" cy="176" r="5"/></g>`).join(''),
};

// Plain-text labels the drawing can carry. A state lists label keys;
// the text comes from the diagram's own data.
export const LABEL_SPOTS = ANCHORS;
