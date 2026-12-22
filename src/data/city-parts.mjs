// The five parts of the city on the homepage drawing (src/components/CityIndex.astro).
// Each lists the case studies and tools that belong to it, in the order they show:
// the first three case studies with a headline figure become the cards.
//
// A new tool or case study that is not listed here still shows up: it lands in the
// part its category (or first theme) points to in FALLBACK, and the build prints a
// note so it can be placed by hand.

export const CITY_PARTS = [
  {
    id: 'buildings',
    name: 'Buildings',
    lede: 'Roofs, walls and the buildings themselves: kept cooler, made greener, catching rain and using less energy.',
    helps: ['Heat', 'Stormwater', 'Energy'],
    pos: [67.92, 34.02],
    studies: ['tokyo-japan', 'amsterdam-netherlands', 'singapore', 'toronto-canada', 'mexico-city-mexico'],
    tools: ['roof-savings-calculator', 'city-energy-project', 'google-eie', 'open-climate-fix'],
  },
  {
    id: 'streets',
    name: 'Streets',
    lede: 'Where people walk and wait: tree canopy, shade and cooler surfaces above ground, and the drains below it.',
    helps: ['Heat', 'Flooding', 'Air quality'],
    pos: [50.19, 58.53],
    studies: [
      'vienna-austria', 'barcelona-spain', 'medellin-colombia', 'melbourne-australia', 'milan-italy',
      'bogota-colombia', 'freetown-sierra-leone', 'philadelphia-usa', 'doha-qatar', 'athens-greece-urban-releaf',
    ],
    tools: ['i-tree', 'tree-equity-score', 'envi-met', 'epa-swmm', 'osmnx'],
  },
  {
    id: 'parks',
    name: 'Parks and public spaces',
    short: 'Parks and squares',
    lede: 'Squares, schoolyards and parks that cool a neighbourhood on hot days and hold water when it pours.',
    helps: ['Heat', 'Flooding', 'Nature'],
    pos: [55.84, 72.99],
    studies: ['rotterdam-netherlands', 'paris-france', 'bangkok-thailand', 'santiago-chile', 'wuhan-china'],
    tools: ['stormwater-calculator', 'invest', 'georgetown-gi-toolkit', 'global-forest-watch'],
  },
  {
    id: 'nature',
    name: 'Natural features',
    lede: 'The rivers, wetlands, coastlines and green corridors the city is built around, working with the water instead of against it.',
    helps: ['Flooding', 'Sea level rise', 'Coastal erosion', 'Nature'],
    pos: [33.64, 74.25],
    studies: [
      'seoul-south-korea', 'new-york-usa', 'kigali-rwanda', 'miami-usa', 'jakarta-indonesia',
      'dhaka-bangladesh', 'accra-ghana', 'auckland-new-zealand', 'lagos-nigeria',
    ],
    tools: [
      'coastal-resilience', 'noaa-slr', 'google-flood-hub', 'glofas', 'noaa-digital-coast',
      'fema-flood-hazard-layer', 'floodmap-net', 'wri-aqueduct',
    ],
  },
  {
    id: 'city',
    name: 'The whole city',
    short: 'Whole city',
    lede: 'Plans, maps, data and the people in charge: the work that decides where everything else goes.',
    helps: ['Heat', 'Flooding', 'Water supply', 'Planning'],
    pos: [27.4, 16.93],
    studies: ['ahmedabad-india', 'athens-greece', 'phoenix-usa', 'cape-town-south-africa', 'copenhagen-denmark'],
    tools: [
      'climate-adapt', 'thinkhazard', 'copernicus-c3s', 'qgis', 'climate-just', 'climate-central',
      'climate-resilience-toolkit', 'curb-tool', 'fema-national-risk-index', 'heat-gov',
      'eea-urban-heat-island', 'un-habitat-crpt', 'unep-urban-resilience', 'urban-releaf-toolkit',
    ],
  },
];

/** Where an unlisted tool (by category) or case study (by first theme) goes. */
export const FALLBACK = {
  heat: 'streets',
  green: 'parks',
  flood: 'nature',
  coastal: 'nature',
  data: 'city',
  planning: 'city',
};
