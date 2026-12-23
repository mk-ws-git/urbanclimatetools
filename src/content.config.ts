import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { FEATURES, ANCHORS } from './lib/diagram-kit.mjs';

// Case study diagrams: see docs/DIAGRAMS.md. Every feature and anchor must come
// from the shared kit, so the build rejects anything drawn outside the set.
const featureEnum = z.enum(Object.keys(FEATURES) as [string, ...string[]]);
const anchorEnum = z.enum(Object.keys(ANCHORS) as [string, ...string[]]);
const diagramSchema = z.object({
  title: z.string(),
  intro: z.string().optional(),
  states: z.array(z.object({
    id: z.string(),
    label: z.string().max(22),
    status: z.string().optional(),
    kind: z.enum(['problem', 'past', 'rejected', 'chosen', 'now', 'goal']).optional(),
    figure: z.string().optional(),
    caption: z.string(),
    show: z.array(featureEnum).min(1),
    labels: z.array(z.object({ at: anchorEnum, text: z.string().max(24), tone: z.enum(['water', 'hot']).optional() })).max(4).default([]),
    spots: z.array(z.object({ at: anchorEnum, title: z.string().max(40), text: z.string().max(160) })).min(2).max(4),
  })).min(2).max(3),
  compare: z.object({
    bars: z.array(z.object({ state: z.string(), label: z.string(), value: z.number(), display: z.string().optional(), note: z.string().optional() })),
    source: z.string().optional(),
  }).optional(),
});

const categoryEnum = z.enum(['heat', 'flood', 'coastal', 'green', 'data', 'planning']);
const licenseEnum  = z.enum(['MIT', 'Apache-2.0', 'GPL-3.0', 'BSD-2-Clause', 'CC-BY-4.0', 'Free-to-use', 'Open-Source']);

const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: z.object({
    title:        z.string(),
    tagline:      z.string(),
    category:     categoryEnum,
    tags:         z.array(z.string()),
    license:      licenseEnum,
    language:     z.string().optional(),
    homepage:     z.string().url().optional(),
    github:       z.string().url().optional(),
    difficulty:   z.enum(['beginner', 'intermediate', 'advanced']),
    // What a user needs in hand to get a first result (Tools picker "What do you have to start with?").
    // place = a place name, address or area; city = maps, GIS layers or city-wide data;
    // site = detailed measurements of a site (tree inventory, roof specs, drainage network, 3D model).
    // Optional so older drafts still build; a missing value logs a build warning.
    startWith:    z.enum(['place', 'city', 'site']).optional(),
    lastUpdated:  z.string(),
    featured:     z.boolean().default(false),
    published:    z.string().optional(),      // YYYY-MM-DD, set when the entry goes live
    dataInputs:   z.array(z.string()),
    outputs:      z.array(z.string()),
    ogImage:      z.string().optional(),      // per-page Open Graph image override; falls back to /og/tools-<slug>.png
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    city:       z.string(),
    country:    z.string(),
    continent:  z.string(),
    lat:        z.number(),
    lng:        z.number(),
    title:      z.string(),
    tagline:    z.string(),
    themes:     z.array(z.string()),
    toolsUsed:  z.array(z.string()),
    population: z.string(),
    year:       z.number(),
    impact:     z.string(),
    // Optional pull-out of the single headline figure (drawn from `impact`) for the
    // fact-sheet hero stat and OG image. `impact` remains the full sourced statement.
    statValue:  z.string().optional(),
    statLabel:  z.string().optional(),
    featured:   z.boolean().default(false),
    published:  z.string().optional(),      // YYYY-MM-DD, set when the entry goes live
    ogImage:    z.string().optional(),      // per-page Open Graph image override; falls back to /og/case-studies-<slug>.png
    image:      z.string().optional(),      // e.g. /images/cities/phoenix.jpg — falls back to a gradient hero when absent
    imageAlt:   z.string().optional(),
    imageCredit: z.string().optional(),
    imageCreditUrl: z.string().url().optional(),
    diagram:    diagramSchema.optional(),
  }),
});

export const collections = { tools, 'case-studies': caseStudies };
